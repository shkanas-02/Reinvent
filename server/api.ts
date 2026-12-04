import crypto from 'node:crypto';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const FALLBACK_RUNTIME_SECRET = crypto.randomBytes(32).toString('hex');

const VALID_STATUSES = ['new', 'in_progress', 'resolved'] as const;
type InquiryStatus = (typeof VALID_STATUSES)[number];

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let cachedSupabaseUrl = '';
let cachedSupabaseKey = '';
let cachedSupabaseClient: SupabaseClient | null = null;
let memoryAdminHash: string | null = null;

function cleanEnvValue(raw: string | undefined, expectedKeyPrefix?: string): string {
  if (!raw) return '';
  let val = raw.trim().replace(/^["']|["']$/g, '').trim();
  if (expectedKeyPrefix && val.startsWith(`${expectedKeyPrefix}=`)) {
    val = val.slice(expectedKeyPrefix.length + 1).trim().replace(/^["']|["']$/g, '').trim();
  }
  return val;
}

function getSessionSecret(): string {
  const explicit = process.env.SESSION_SECRET?.trim();
  if (explicit) return explicit;
  const derivedSource =
    cleanEnvValue(process.env.SUPABASE_SERVICE_ROLE_KEY, 'SUPABASE_SERVICE_ROLE_KEY') ||
    cleanEnvValue(process.env.SUPABASE_SECRET_KEY, 'SUPABASE_SECRET_KEY') ||
    cleanEnvValue(process.env.ADMIN_PASSCODE);
  if (derivedSource) {
    return crypto
      .createHmac('sha256', 'reinvent-career-session-key-v1')
      .update(derivedSource)
      .digest('hex');
  }
  return FALLBACK_RUNTIME_SECRET;
}

type UrlIssue = 'none' | 'missing' | 'postgres_uri' | 'invalid_format';

export function resolveSupabaseConfig(): {
  url: string | null;
  key: string | null;
  hasRawUrl: boolean;
  hasRawKey: boolean;
  urlValid: boolean;
  urlIssue: UrlIssue;
  usingAnonFallback: boolean;
} {
  const rawUrl =
    cleanEnvValue(process.env.SUPABASE_URL, 'SUPABASE_URL') ||
    cleanEnvValue(process.env.VITE_SUPABASE_URL, 'VITE_SUPABASE_URL') ||
    cleanEnvValue(process.env.NEXT_PUBLIC_SUPABASE_URL, 'NEXT_PUBLIC_SUPABASE_URL') ||
    cleanEnvValue(process.env.SUPABASE_PROJECT_URL, 'SUPABASE_PROJECT_URL');

  const serviceKey =
    cleanEnvValue(process.env.SUPABASE_SERVICE_ROLE_KEY, 'SUPABASE_SERVICE_ROLE_KEY') ||
    cleanEnvValue(process.env.SUPABASE_SECRET_KEY, 'SUPABASE_SECRET_KEY') ||
    cleanEnvValue(process.env.SUPABASE_SERVICE_KEY, 'SUPABASE_SERVICE_KEY') ||
    cleanEnvValue(process.env.SUPABASE_KEY, 'SUPABASE_KEY');

  const anonKey =
    cleanEnvValue(process.env.SUPABASE_ANON_KEY, 'SUPABASE_ANON_KEY') ||
    cleanEnvValue(process.env.VITE_SUPABASE_ANON_KEY, 'VITE_SUPABASE_ANON_KEY') ||
    cleanEnvValue(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, 'NEXT_PUBLIC_SUPABASE_ANON_KEY');

  const rawKey = serviceKey || anonKey;
  const usingAnonFallback = !serviceKey && Boolean(anonKey);

  const hasRawUrl =
    Boolean(rawUrl) &&
    rawUrl !== 'MY_SUPABASE_URL' &&
    !rawUrl.includes('your-project');

  const hasRawKey =
    Boolean(rawKey) &&
    rawKey !== 'MY_SUPABASE_SERVICE_ROLE_KEY' &&
    !rawKey.includes('your-service-role') &&
    !rawKey.includes('your-anon-key');

  let normalizedUrl: string | null = null;
  let urlValid = false;
  let urlIssue: UrlIssue = hasRawUrl ? 'invalid_format' : 'missing';

  if (hasRawUrl) {
    let candidate = rawUrl;

    if (/^postgres(ql)?:\/\//i.test(candidate)) {
      const dbHostMatch = candidate.match(/@db\.([a-z0-9]+)\.supabase\.co/i);
      if (dbHostMatch?.[1]) {
        candidate = `https://${dbHostMatch[1]}.supabase.co`;
      } else {
        urlIssue = 'postgres_uri';
        candidate = '';
      }
    }

    const dashboardMatch = candidate.match(
      /^https?:\/\/(?:app\.)?supabase\.com\/dashboard\/project\/([a-z0-9]+)/i
    );
    if (dashboardMatch?.[1]) {
      candidate = `https://${dashboardMatch[1]}.supabase.co`;
    }

    if (/^[a-z0-9]{15,30}$/i.test(candidate)) {
      candidate = `https://${candidate}.supabase.co`;
    }

    const dbHostUrlMatch = candidate.match(/^https?:\/\/db\.([a-z0-9]+)\.supabase\.co/i);
    if (dbHostUrlMatch?.[1]) {
      candidate = `https://${dbHostUrlMatch[1]}.supabase.co`;
    }

    if (candidate) {
      if (!candidate.startsWith('http://') && !candidate.startsWith('https://')) {
        candidate = `https://${candidate}`;
      }
      try {
        const parsed = new URL(candidate);
        if (
          (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
          parsed.hostname.includes('.')
        ) {
          normalizedUrl = parsed.origin;
          urlValid = true;
          urlIssue = 'none';
        }
      } catch {
        urlValid = false;
      }
    }
  }

  return {
    url: urlValid ? normalizedUrl : null,
    key: hasRawKey ? rawKey : null,
    hasRawUrl,
    hasRawKey,
    urlValid,
    urlIssue,
    usingAnonFallback,
  };
}

function getSupabaseAdminClient(): SupabaseClient | null {
  const { url, key } = resolveSupabaseConfig();
  if (!url || !key) {
    return null;
  }

  if (
    cachedSupabaseClient &&
    cachedSupabaseUrl === url &&
    cachedSupabaseKey === key
  ) {
    return cachedSupabaseClient;
  }

  cachedSupabaseUrl = url;
  cachedSupabaseKey = key;
  cachedSupabaseClient = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return cachedSupabaseClient;
}

function getEnvAdminPasscode(): string | null {
  const raw = cleanEnvValue(process.env.ADMIN_PASSCODE);
  if (!raw || raw.startsWith('MY_')) return null;
  return raw;
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasswordHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function constantTimeCompareStrings(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function createAdminToken(): string {
  const secret = getSessionSecret();
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const secret = getSessionSecret();
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

async function getStoredAdminHash(supabase: SupabaseClient | null): Promise<string | null> {
  if (!supabase) return memoryAdminHash;
  try {
    const { data, error } = await supabase
      .from('app_admin_config')
      .select('password_hash')
      .eq('id', 'primary')
      .maybeSingle();

    if (error) {
      return memoryAdminHash;
    }
    return typeof data?.password_hash === 'string' ? data.password_hash : memoryAdminHash;
  } catch {
    return memoryAdminHash;
  }
}

function isMissingTableError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return (
    error.code === '42P01' ||
    error.code === 'PGRST205' ||
    Boolean(error.message && error.message.toLowerCase().includes('does not exist')) ||
    Boolean(error.message && error.message.toLowerCase().includes('could not find the table'))
  );
}

function isRlsOrAuthError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  const msg = (error.message || '').toLowerCase();
  return (
    error.code === '42501' ||
    msg.includes('row-level security') ||
    msg.includes('invalid api key') ||
    msg.includes('jwt')
  );
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  next();
}

function inspectKeyMetadata(key: string | null): {
  isPublishableOrAnon: boolean;
  jwtRef: string | null;
} {
  if (!key) return { isPublishableOrAnon: false, jwtRef: null };
  if (key.startsWith('sb_publishable_')) {
    return { isPublishableOrAnon: true, jwtRef: null };
  }
  const parts = key.split('.');
  if (parts.length === 3 && parts[1]) {
    try {
      const payload = JSON.parse(
        Buffer.from(parts[1], 'base64url').toString('utf8')
      ) as { role?: string; ref?: string };
      return {
        isPublishableOrAnon: payload.role === 'anon',
        jwtRef: typeof payload.ref === 'string' ? payload.ref : null,
      };
    } catch {
      return { isPublishableOrAnon: false, jwtRef: null };
    }
  }
  return { isPublishableOrAnon: false, jwtRef: null };
}

export function createApiApp() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  /* ------------------------------------------------------------------------ */
  /* PUBLIC CONTACT SUBMISSION -> SUPABASE                                    */
  /* ------------------------------------------------------------------------ */
  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({ error: 'Full name must be between 2 and 120 characters.' });
      return;
    }
    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (phone) {
      const cleaned = phone.replace(/[\s\-().+]/g, '');
      if (!/^\d{7,15}$/.test(cleaned) || phone.length > 30) {
        res.status(400).json({ error: 'Phone number must contain 7 to 15 digits.' });
        return;
      }
    }
    if (subject.length < 3 || subject.length > 180) {
      res.status(400).json({ error: 'Subject must be between 3 and 180 characters.' });
      return;
    }
    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({ error: 'Message must be between 10 and 4000 characters.' });
      return;
    }

    const cfg = resolveSupabaseConfig();
    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      const missing: string[] = [];
      if (!cfg.urlValid) missing.push('SUPABASE_URL');
      if (!cfg.hasRawKey) missing.push('SUPABASE_SERVICE_ROLE_KEY');
      res.status(503).json({
        error: `Supabase connection is not configured yet (${missing.join(' and ')} missing or invalid in environment variables).`,
      });
      return;
    }

    try {
      const { data, error } = await supabase
        .from('contact_submissions')
        .insert({
          full_name: fullName,
          email,
          phone: phone || null,
          subject,
          message,
          status: 'new',
        })
        .select('id, created_at')
        .single();

      if (error) {
        console.error('Supabase insert error:', error.code || error.message);
        if (isMissingTableError(error)) {
          res.status(503).json({
            error:
              'The contact_submissions table does not exist in Supabase yet. Run the SQL schema from /inquiries in your Supabase SQL Editor.',
          });
          return;
        }
        if (isRlsOrAuthError(error)) {
          res.status(503).json({
            error:
              'Supabase rejected the API key or RLS blocked the insert. Ensure SUPABASE_SERVICE_ROLE_KEY is set to your Supabase service_role (or Secret) key.',
          });
          return;
        }
        res.status(500).json({ error: 'Unable to save your message right now. Please try again.' });
        return;
      }

      res.status(201).json({
        id: data.id,
        createdAt: data.created_at,
        message:
          'Thank you for reaching out to Reinvent Career. Your inquiry has been saved to our database.',
      });
    } catch (err) {
      console.error('Unexpected error saving contact inquiry:', err);
      res.status(500).json({ error: 'Unable to save your message right now. Please try again.' });
    }
  });

  /* ------------------------------------------------------------------------ */
  /* ADMIN AUTH STATUS / CLAIM / LOGIN                                        */
  /* ------------------------------------------------------------------------ */
  app.get('/api/admin/status', async (_req: Request, res: Response) => {
    const cfg = resolveSupabaseConfig();
    const supabase = getSupabaseAdminClient();
    const envPasscode = getEnvAdminPasscode();
    const keyMeta = inspectKeyMetadata(cfg.key);

    let urlRef: string | null = null;
    if (cfg.url) {
      const m = cfg.url.match(/^https?:\/\/([a-z0-9]+)\.supabase\.co/i);
      if (m?.[1]) urlRef = m[1];
    }
    const keyRefMismatch = Boolean(
      keyMeta.jwtRef && urlRef && keyMeta.jwtRef !== urlRef
    );

    let tableReady = false;
    let tableIssue:
      | 'none'
      | 'missing_table'
      | 'auth_error'
      | 'connection_error'
      | 'not_configured' = 'not_configured';
    let tableMessage = '';

    if (supabase) {
      try {
        const { error, status, statusText } = await supabase
          .from('contact_submissions')
          .select('id')
          .limit(1);
        if (!error) {
          tableReady = true;
          tableIssue = 'none';
        } else {
          console.error(
            'Supabase status check error:',
            status,
            error.code || 'NO_CODE',
            error.message || statusText || 'NO_MSG'
          );
          if (isMissingTableError(error) || status === 404) {
            tableIssue = 'missing_table';
            tableMessage = error.message || 'Table contact_submissions not found.';
          } else if (isRlsOrAuthError(error) || status === 401 || status === 403) {
            tableIssue = 'auth_error';
            tableMessage =
              error.message || statusText || `HTTP ${status} from Supabase.`;
          } else {
            tableIssue = 'connection_error';
            tableMessage =
              error.message || statusText || `HTTP ${status || 'error'} reaching Supabase.`;
          }
        }
      } catch (err) {
        console.error(
          'Supabase status check exception:',
          err instanceof Error ? err.message : String(err)
        );
        tableIssue = 'connection_error';
        tableMessage = err instanceof Error ? err.message : 'Network error reaching Supabase.';
      }
    }

    const base = {
      supabaseConfigured: Boolean(supabase),
      hasUrl: cfg.hasRawUrl,
      urlValid: cfg.urlValid,
      urlIssue: cfg.urlIssue,
      hasKey: cfg.hasRawKey,
      usingAnonFallback: cfg.usingAnonFallback || keyMeta.isPublishableOrAnon,
      keyRefMismatch,
      tableReady,
      tableIssue,
      tableMessage,
      usingEnvPasscode: Boolean(envPasscode),
    };

    if (envPasscode) {
      res.json({
        ...base,
        needsClaim: false,
      });
      return;
    }

    const storedHash = await getStoredAdminHash(supabase);
    res.json({
      ...base,
      needsClaim: !storedHash,
    });
  });

  app.post('/api/admin/claim', async (req: Request, res: Response) => {
    const envPasscode = getEnvAdminPasscode();
    if (envPasscode) {
      res.status(409).json({
        error: 'Admin passcode is already managed via environment secrets.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password.trim() : '';

    if (password.length < 8 || password.length > 128) {
      res.status(400).json({
        error: 'Admin password must be between 8 and 128 characters.',
      });
      return;
    }

    const supabase = getSupabaseAdminClient();
    const existingHash = await getStoredAdminHash(supabase);
    if (existingHash) {
      res.status(409).json({
        error: 'An admin password has already been claimed. Please sign in instead.',
      });
      return;
    }

    const hashed = hashPassword(password);

    if (supabase) {
      try {
        const { error } = await supabase
          .from('app_admin_config')
          .insert({ id: 'primary', password_hash: hashed });

        if (error) {
          if (error.code === '23505') {
            res.status(409).json({
              error: 'An admin password has already been claimed. Please sign in instead.',
            });
            return;
          }
          if (!isMissingTableError(error)) {
            console.error('Supabase claim error:', error.code || error.message);
            res.status(500).json({ error: 'Unable to save admin credentials.' });
            return;
          }
        }
      } catch (err) {
        console.error('Unexpected claim error:', err);
        res.status(500).json({ error: 'Unable to save admin credentials.' });
        return;
      }
    }

    memoryAdminHash = hashed;
    const token = createAdminToken();
    res.status(201).json({ token });
  });

  app.post('/api/admin/login', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password.trim() : '';

    if (!password) {
      res.status(400).json({ error: 'Please enter your admin passcode.' });
      return;
    }

    const envPasscode = getEnvAdminPasscode();
    if (envPasscode) {
      if (!constantTimeCompareStrings(password, envPasscode)) {
        res.status(401).json({ error: 'Invalid passcode.' });
        return;
      }
      res.json({ token: createAdminToken() });
      return;
    }

    const supabase = getSupabaseAdminClient();
    const storedHash = await getStoredAdminHash(supabase);
    if (!storedHash) {
      res.status(409).json({
        error: 'No admin password has been set yet. Please complete first-run setup.',
      });
      return;
    }

    if (!verifyPasswordHash(password, storedHash)) {
      res.status(401).json({ error: 'Invalid password.' });
      return;
    }

    res.json({ token: createAdminToken() });
  });

  app.get('/api/admin/verify', requireAdmin, (_req: Request, res: Response) => {
    res.json({ valid: true });
  });

  /* ------------------------------------------------------------------------ */
  /* PROTECTED INQUIRY MANAGEMENT ROUTES -> SUPABASE                          */
  /* ------------------------------------------------------------------------ */
  app.get('/api/inquiries', requireAdmin, async (req: Request, res: Response) => {
    const cfg = resolveSupabaseConfig();
    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      const missing: string[] = [];
      if (!cfg.urlValid) missing.push('SUPABASE_URL');
      if (!cfg.hasRawKey) missing.push('SUPABASE_SERVICE_ROLE_KEY');
      res.status(503).json({
        error: `Supabase is not configured (${missing.join(' and ')} missing or invalid in environment variables).`,
      });
      return;
    }

    const rawStatus = typeof req.query.status === 'string' ? req.query.status.trim() : '';
    const rawSearch = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';

    try {
      let query = supabase
        .from('contact_submissions')
        .select('id, full_name, email, phone, subject, message, status, notes, created_at, updated_at')
        .order('created_at', { ascending: false })
        .limit(200);

      if (rawStatus && rawStatus !== 'all') {
        if (!VALID_STATUSES.includes(rawStatus as InquiryStatus)) {
          res.status(400).json({ error: 'Invalid status filter.' });
          return;
        }
        query = query.eq('status', rawStatus);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Supabase fetch inquiries error:', error.code || error.message);
        if (isMissingTableError(error)) {
          res.status(503).json({
            error:
              'The contact_submissions table was not found in Supabase. Please copy and run the SQL schema above in your Supabase SQL Editor.',
          });
          return;
        }
        if (isRlsOrAuthError(error)) {
          res.status(503).json({
            error:
              error.code === '42501'
                ? 'Permission denied on contact_submissions in Supabase. Run the GRANT statements from /inquiries in your Supabase SQL Editor and verify SUPABASE_SERVICE_ROLE_KEY.'
                : 'Supabase rejected the API key or RLS blocked access. Make sure SUPABASE_SERVICE_ROLE_KEY is your Supabase service_role (or Secret) key.',
          });
          return;
        }
        res.status(500).json({ error: 'Unable to load inquiries from Supabase.' });
        return;
      }

      const rows = (data ?? []).filter((item) => {
        if (!rawSearch) return true;
        return (
          item.full_name.toLowerCase().includes(rawSearch) ||
          item.email.toLowerCase().includes(rawSearch) ||
          item.subject.toLowerCase().includes(rawSearch) ||
          item.message.toLowerCase().includes(rawSearch)
        );
      });

      res.json({ inquiries: rows });
    } catch (err) {
      console.error('Unexpected error loading inquiries:', err);
      res.status(500).json({ error: 'Unable to load inquiries from Supabase.' });
    }
  });

  app.patch('/api/inquiries/:id', requireAdmin, async (req: Request, res: Response) => {
    const id = req.params.id;
    if (!id || !UUID_REGEX.test(id)) {
      res.status(400).json({ error: 'Invalid inquiry ID.' });
      return;
    }

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      res.status(503).json({ error: 'Supabase is not configured.' });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const updates: { status?: InquiryStatus; notes?: string | null; updated_at: string } = {
      updated_at: new Date().toISOString(),
    };

    if (body.status !== undefined) {
      if (
        typeof body.status !== 'string' ||
        !VALID_STATUSES.includes(body.status as InquiryStatus)
      ) {
        res.status(400).json({ error: 'Invalid status value.' });
        return;
      }
      updates.status = body.status as InquiryStatus;
    }

    if (body.notes !== undefined) {
      if (body.notes !== null && typeof body.notes !== 'string') {
        res.status(400).json({ error: 'Notes must be a string.' });
        return;
      }
      const trimmedNotes = typeof body.notes === 'string' ? body.notes.trim() : '';
      if (trimmedNotes.length > 2000) {
        res.status(400).json({ error: 'Notes cannot exceed 2000 characters.' });
        return;
      }
      updates.notes = trimmedNotes || null;
    }

    if (updates.status === undefined && updates.notes === undefined) {
      res.status(400).json({ error: 'No valid fields provided to update.' });
      return;
    }

    try {
      const { data, error } = await supabase
        .from('contact_submissions')
        .update(updates)
        .eq('id', id)
        .select('id, full_name, email, phone, subject, message, status, notes, created_at, updated_at')
        .single();

      if (error) {
        console.error('Supabase update error:', error.code || error.message);
        res.status(500).json({ error: 'Unable to update inquiry.' });
        return;
      }

      res.json({ inquiry: data });
    } catch (err) {
      console.error('Unexpected error updating inquiry:', err);
      res.status(500).json({ error: 'Unable to update inquiry.' });
    }
  });

  app.delete('/api/inquiries/:id', requireAdmin, async (req: Request, res: Response) => {
    const id = req.params.id;
    if (!id || !UUID_REGEX.test(id)) {
      res.status(400).json({ error: 'Invalid inquiry ID.' });
      return;
    }

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      res.status(503).json({ error: 'Supabase is not configured.' });
      return;
    }

    try {
      const { error } = await supabase.from('contact_submissions').delete().eq('id', id);

      if (error) {
        console.error('Supabase delete error:', error.code || error.message);
        res.status(500).json({ error: 'Unable to delete inquiry.' });
        return;
      }

      res.json({ deleted: true, id });
    } catch (err) {
      console.error('Unexpected error deleting inquiry:', err);
      res.status(500).json({ error: 'Unable to delete inquiry.' });
    }
  });

  return app;
}
