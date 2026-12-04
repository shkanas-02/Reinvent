import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';

type InquiryStatus = 'new' | 'in_progress' | 'resolved';

interface InquiryRecord {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: InquiryStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

interface AdminStatusResponse {
  supabaseConfigured: boolean;
  hasUrl?: boolean;
  urlValid?: boolean;
  urlIssue?: 'none' | 'missing' | 'postgres_uri' | 'invalid_format';
  hasKey?: boolean;
  usingAnonFallback?: boolean;
  tableReady?: boolean;
  tableIssue?: 'none' | 'missing_table' | 'auth_error' | 'connection_error' | 'not_configured';
  tableMessage?: string;
  usingEnvPasscode: boolean;
  needsClaim: boolean;
}

const SUPABASE_SQL_SNIPPET = `create extension if not exists pgcrypto;

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_admin_config (
  id text primary key,
  password_hash text not null,
  updated_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;
alter table public.app_admin_config enable row level security;

grant usage on schema public to service_role;
grant all on table public.contact_submissions to service_role;
grant all on table public.app_admin_config to service_role;`;

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: 'New',
  in_progress: 'In Progress',
  resolved: 'Resolved',
};

const STATUS_STYLES: Record<InquiryStatus, string> = {
  new: 'border-[#C8694A]/40 bg-[#C8694A]/10 text-[#A4482B]',
  in_progress: 'border-[#C9A24B]/50 bg-[#C9A24B]/15 text-[#8B6718]',
  resolved: 'border-[#1B4D3E]/30 bg-[#E6EBDD] text-[#1B4D3E]',
};

export default function Inquiries() {
  const [adminStatus, setAdminStatus] = useState<AdminStatusResponse | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);
  const [authToken, setAuthToken] = useState<string | null>(null);

  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [notesDrafts, setNotesDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);
  const [showSchemaHelp, setShowSchemaHelp] = useState(false);

  const loadAdminStatus = useCallback(async () => {
    setStatusLoading(true);
    try {
      const res = await fetch('/api/admin/status');
      const data = (await res.json()) as AdminStatusResponse;
      setAdminStatus(data);
    } catch {
      setAdminStatus({
        supabaseConfigured: false,
        usingEnvPasscode: false,
        needsClaim: false,
      });
    } finally {
      setStatusLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAdminStatus();
  }, [loadAdminStatus]);

  const fetchInquiries = useCallback(
    async (token: string, filter: 'all' | InquiryStatus, search: string) => {
      setListLoading(true);
      setListError('');
      try {
        const params = new URLSearchParams();
        if (filter !== 'all') params.set('status', filter);
        if (search.trim()) params.set('search', search.trim());

        const res = await fetch(`/api/inquiries?${params.toString()}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = (await res.json().catch(() => ({}))) as {
          inquiries?: InquiryRecord[];
          error?: string;
        };

        if (res.status === 401) {
          setAuthToken(null);
          setAuthError('Your session expired. Please sign in again.');
          return;
        }

        if (!res.ok) {
          setListError(data.error || 'Unable to load inquiries from Supabase.');
          return;
        }

        const rows = data.inquiries ?? [];
        setInquiries(rows);
        setNotesDrafts(
          rows.reduce<Record<string, string>>((acc, row) => {
            acc[row.id] = row.notes ?? '';
            return acc;
          }, {})
        );
      } catch {
        setListError('Network error while loading inquiries.');
      } finally {
        setListLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (authToken) {
      void fetchInquiries(authToken, statusFilter, searchQuery);
    }
  }, [authToken, statusFilter, searchQuery, fetchInquiries]);

  const handleAuthSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError('');

    if (adminStatus?.needsClaim) {
      if (passwordInput.trim().length < 8) {
        setAuthError('Please choose a password of at least 8 characters.');
        return;
      }
      if (passwordInput !== confirmPasswordInput) {
        setAuthError('Passwords do not match.');
        return;
      }
    } else if (!passwordInput.trim()) {
      setAuthError('Please enter your admin passcode.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const endpoint = adminStatus?.needsClaim ? '/api/admin/claim' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        error?: string;
      };

      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Unable to sign in.');
        return;
      }

      setAuthToken(data.token);
      setPasswordInput('');
      setConfirmPasswordInput('');
    } catch {
      setAuthError('Network error during authentication.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleUpdateInquiry = async (
    id: string,
    payload: { status?: InquiryStatus; notes?: string }
  ) => {
    if (!authToken) return;
    setSavingId(id);
    setListError('');
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        inquiry?: InquiryRecord;
        error?: string;
      };

      if (res.status === 401) {
        setAuthToken(null);
        return;
      }
      if (!res.ok || !data.inquiry) {
        setListError(data.error || 'Unable to update inquiry.');
        return;
      }

      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? data.inquiry! : item))
      );
    } catch {
      setListError('Network error while saving changes.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!authToken) return;
    setSavingId(id);
    setListError('');
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        setAuthToken(null);
        return;
      }
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setListError(data.error || 'Unable to delete inquiry.');
        return;
      }
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
    } catch {
      setListError('Network error while deleting inquiry.');
    } finally {
      setSavingId(null);
    }
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SQL_SNIPPET);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const inputClass =
    'mt-1.5 block w-full rounded-xl border border-[#D3DDD1] bg-[#F7F1E3]/60 px-4 py-2.5 text-sm text-[#14231E] placeholder:text-[#4A5A53]/70 focus:border-[#C9A24B] focus:bg-[#FFFBF0] focus:outline-none focus:ring-2 focus:ring-[#C9A24B]/25';

  return (
    <>
      <PageMeta
        title="Manage Inquiries"
        description="View and manage contact submissions stored in Supabase for Reinvent Career."
      />

      {/* Header — Soft Sage (#E6EBDD) */}
      <section className="border-b border-[#D3DDD1] bg-[#E6EBDD] py-9 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#A4482B]">
                Supabase Inquiry Management
              </p>
              <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14231E]">
                Contact <span className="text-[#1B4D3E]">Submissions.</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#4A5A53]">
                Review, organize, and track inquiries submitted through the Reinvent Career Contact page.
              </p>
            </div>

            {authToken && (
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSchemaHelp((prev) => !prev)}
                >
                  <Database className="h-4 w-4 text-[#8B6718]" aria-hidden="true" />
                  {showSchemaHelp ? 'Hide SQL' : 'SQL Schema'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setAuthToken(null);
                    setInquiries([]);
                  }}
                >
                  <LogOut className="h-4 w-4 text-[#A4482B]" aria-hidden="true" />
                  Sign Out
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content — Warm Cream (#F7F1E3) */}
      <section className="bg-[#F7F1E3] py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          {statusLoading ? (
            <div className="flex items-center justify-center rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-12">
              <Loader2 className="h-6 w-6 animate-spin text-[#1B4D3E]" aria-hidden="true" />
            </div>
          ) : (
            <>
              {/* Supabase Setup Instructions Card (shown when env secrets aren't configured, table isn't created yet, OR toggled open) */}
              {(!adminStatus?.supabaseConfigured || adminStatus?.tableReady === false || showSchemaHelp) && (
                <div className="rounded-2xl border border-[#C9A24B]/45 bg-[#FFFBF0] p-6 sm:p-7 shadow-sm shadow-[#0F2E26]/[0.05]">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#8B6718]">
                        Supabase Setup Guide
                      </p>
                      <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#14231E]">
                        {adminStatus?.supabaseConfigured && adminStatus?.tableReady
                          ? 'Supabase Table SQL Reference'
                          : 'Finish Connecting Your Supabase Project'}
                      </h2>
                      <p className="mt-1.5 text-sm text-[#4A5A53]">
                        Run this SQL once in your Supabase SQL Editor, then add{' '}
                        <code className="rounded bg-[#E6EBDD] px-1.5 py-0.5 font-mono text-xs text-[#14231E]">
                          SUPABASE_URL
                        </code>{' '}
                        and{' '}
                        <code className="rounded bg-[#E6EBDD] px-1.5 py-0.5 font-mono text-xs text-[#14231E]">
                          SUPABASE_SERVICE_ROLE_KEY
                        </code>{' '}
                        in AI Studio Settings &rarr; Secrets.
                      </p>
                      {adminStatus && (!adminStatus.supabaseConfigured || adminStatus.tableReady === false) && (
                        <ul className="mt-3 flex flex-wrap gap-2 text-xs">
                          <li
                            className={`rounded-lg border px-2.5 py-1 font-medium ${
                              adminStatus.urlValid
                                ? 'border-[#1B4D3E]/30 bg-[#E6EBDD] text-[#1B4D3E]'
                                : 'border-[#C8694A]/40 bg-[#C8694A]/10 text-[#A4482B]'
                            }`}
                          >
                            SUPABASE_URL:{' '}
                            {adminStatus.urlValid
                              ? 'Configured'
                              : adminStatus.urlIssue === 'postgres_uri'
                              ? 'Postgres URI detected — use HTTPS Project URL (https://...supabase.co)'
                              : adminStatus.hasUrl
                              ? 'Invalid URL — use https://<project-ref>.supabase.co'
                              : 'Missing'}
                          </li>
                          <li
                            className={`rounded-lg border px-2.5 py-1 font-medium ${
                              adminStatus.hasKey && !adminStatus.usingAnonFallback && adminStatus.tableIssue !== 'auth_error'
                                ? 'border-[#1B4D3E]/30 bg-[#E6EBDD] text-[#1B4D3E]'
                                : 'border-[#C8694A]/40 bg-[#C8694A]/10 text-[#A4482B]'
                            }`}
                          >
                            SUPABASE_SERVICE_ROLE_KEY:{' '}
                            {adminStatus.usingAnonFallback
                              ? 'Using anon key (use service_role key)'
                              : adminStatus.tableIssue === 'auth_error'
                              ? adminStatus.tableMessage || 'Permission denied — run the SQL grants below'
                              : adminStatus.hasKey
                              ? 'Configured'
                              : 'Missing'}
                          </li>
                          {adminStatus.supabaseConfigured && (
                            <li
                              className={`rounded-lg border px-2.5 py-1 font-medium ${
                                adminStatus.tableReady
                                  ? 'border-[#1B4D3E]/30 bg-[#E6EBDD] text-[#1B4D3E]'
                                  : 'border-[#C8694A]/40 bg-[#C8694A]/10 text-[#A4482B]'
                              }`}
                            >
                              Table contact_submissions:{' '}
                              {adminStatus.tableReady
                                ? 'Ready'
                                : adminStatus.tableIssue === 'missing_table'
                                ? 'Not created yet — run the SQL below in Supabase'
                                : 'Unavailable'}
                            </li>
                          )}
                        </ul>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleCopySql}
                      className="shrink-0"
                    >
                      {copiedSql ? (
                        <>
                          <Check className="h-4 w-4 text-[#1B4D3E]" aria-hidden="true" />
                          Copied SQL
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy SQL
                        </>
                      )}
                    </Button>
                  </div>

                  <pre className="mt-4 overflow-x-auto rounded-xl border border-[#D3DDD1] bg-[#0F2E26] p-4 font-mono text-xs leading-relaxed text-[#F7F1E3]">
                    {SUPABASE_SQL_SNIPPET}
                  </pre>
                </div>
              )}

              {/* Authentication Gate */}
              {!authToken ? (
                <div className="mx-auto max-w-md rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-6 sm:p-8 shadow-sm shadow-[#0F2E26]/[0.05]">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]">
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#14231E]">
                    {adminStatus?.needsClaim
                      ? 'Set Admin Password'
                      : 'Sign In to Manage Inquiries'}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4A5A53]">
                    {adminStatus?.needsClaim
                      ? 'Create an admin password (at least 8 characters) to protect visitor inquiries.'
                      : 'Enter your admin passcode to view and update stored contact submissions.'}
                  </p>

                  {authError && (
                    <div
                      role="alert"
                      className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#C8694A]/40 bg-[#C8694A]/10 p-3.5 text-sm text-[#8A3B22]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="admin-password"
                        className="block text-sm font-semibold text-[#14231E]"
                      >
                        {adminStatus?.needsClaim ? 'New Admin Password' : 'Admin Passcode'}
                      </label>
                      <input
                        id="admin-password"
                        type="password"
                        required
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder={
                          adminStatus?.needsClaim
                            ? 'Minimum 8 characters'
                            : 'Enter passcode'
                        }
                        className={inputClass}
                      />
                    </div>

                    {adminStatus?.needsClaim && (
                      <div>
                        <label
                          htmlFor="admin-password-confirm"
                          className="block text-sm font-semibold text-[#14231E]"
                        >
                          Confirm Password
                        </label>
                        <input
                          id="admin-password-confirm"
                          type="password"
                          required
                          value={confirmPasswordInput}
                          onChange={(e) => setConfirmPasswordInput(e.target.value)}
                          placeholder="Re-enter password"
                          className={inputClass}
                        />
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={authSubmitting}
                      className="w-full"
                    >
                      {authSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Verifying...
                        </>
                      ) : adminStatus?.needsClaim ? (
                        'Create Password & Continue'
                      ) : (
                        'Sign In'
                      )}
                    </Button>
                  </form>
                </div>
              ) : (
                /* Authenticated Management Workspace */
                <div className="space-y-6">
                  {/* Toolbar */}
                  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-4 sm:p-5 lg:flex-row lg:items-center">
                    <div
                      role="tablist"
                      aria-label="Filter inquiries by status"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {(['all', 'new', 'in_progress', 'resolved'] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          role="tab"
                          aria-selected={statusFilter === tab}
                          onClick={() => setStatusFilter(tab)}
                          className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            statusFilter === tab
                              ? 'bg-[#C9A24B] text-[#0F2E26]'
                              : 'bg-[#E6EBDD]/60 text-[#4A5A53] hover:bg-[#E6EBDD] hover:text-[#14231E]'
                          }`}
                        >
                          {tab === 'all' ? 'All Inquiries' : STATUS_LABELS[tab]}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                      <div className="relative">
                        <Search
                          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5A53]"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search name, email, or subject..."
                          aria-label="Search inquiries"
                          className="w-full sm:w-64 rounded-xl border border-[#D3DDD1] bg-[#F7F1E3]/60 py-2 pl-9 pr-3 text-sm text-[#14231E] placeholder:text-[#4A5A53]/70 focus:border-[#C9A24B] focus:bg-[#FFFBF0] focus:outline-none"
                        />
                      </div>

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          authToken && void fetchInquiries(authToken, statusFilter, searchQuery)
                        }
                        disabled={listLoading}
                      >
                        <RefreshCw
                          className={`h-4 w-4 ${listLoading ? 'animate-spin' : ''}`}
                          aria-hidden="true"
                        />
                        Refresh
                      </Button>
                    </div>
                  </div>

                  {listError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-[#C8694A]/40 bg-[#C8694A]/10 p-4 text-sm text-[#8A3B22]"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{listError}</span>
                    </div>
                  )}

                  {/* Inquiry List */}
                  {listLoading && inquiries.length === 0 ? (
                    <div className="flex items-center justify-center rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-12">
                      <Loader2 className="h-6 w-6 animate-spin text-[#1B4D3E]" aria-hidden="true" />
                    </div>
                  ) : listError ? null : inquiries.length === 0 ? (
                    <div className="rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-10 text-center">
                      <CheckCircle2
                        className="mx-auto h-8 w-8 text-[#1B4D3E]"
                        aria-hidden="true"
                      />
                      <p className="mt-3 font-display text-lg font-bold text-[#14231E]">
                        No Inquiries Found
                      </p>
                      <p className="mt-1 text-sm text-[#4A5A53]">
                        New messages submitted from the Contact page will appear here automatically.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map((item) => {
                        const isSaving = savingId === item.id;
                        const isConfirmingDelete = confirmDeleteId === item.id;

                        return (
                          <article
                            key={item.id}
                            className="rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-5 sm:p-6 shadow-xs shadow-[#0F2E26]/[0.04]"
                          >
                            <div className="flex flex-col justify-between gap-4 border-b border-[#E6EBDD] pb-4 md:flex-row md:items-start">
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2.5">
                                  <h3 className="font-display text-lg font-bold text-[#14231E]">
                                    {item.subject}
                                  </h3>
                                  <span
                                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                      STATUS_STYLES[item.status]
                                    }`}
                                  >
                                    {STATUS_LABELS[item.status]}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#4A5A53]">
                                  <span className="font-semibold text-[#14231E]">
                                    {item.full_name}
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <Mail className="h-3.5 w-3.5 text-[#1B4D3E]" aria-hidden="true" />
                                    {item.email}
                                  </span>
                                  {item.phone && (
                                    <span className="inline-flex items-center gap-1">
                                      <Phone className="h-3.5 w-3.5 text-[#8B6718]" aria-hidden="true" />
                                      {item.phone}
                                    </span>
                                  )}
                                  <span>
                                    {new Date(item.created_at).toLocaleString()}
                                  </span>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 shrink-0">
                                <label htmlFor={`status-${item.id}`} className="sr-only">
                                  Status for {item.full_name}
                                </label>
                                <select
                                  id={`status-${item.id}`}
                                  value={item.status}
                                  disabled={isSaving}
                                  onChange={(e) =>
                                    void handleUpdateInquiry(item.id, {
                                      status: e.target.value as InquiryStatus,
                                    })
                                  }
                                  className="rounded-lg border border-[#D3DDD1] bg-[#F7F1E3] px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#14231E] focus:border-[#C9A24B] focus:outline-none"
                                >
                                  <option value="new">New</option>
                                  <option value="in_progress">In Progress</option>
                                  <option value="resolved">Resolved</option>
                                </select>

                                {!isConfirmingDelete ? (
                                  <button
                                    type="button"
                                    disabled={isSaving}
                                    onClick={() => setConfirmDeleteId(item.id)}
                                    aria-label={`Delete inquiry from ${item.full_name}`}
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#C8694A]/35 bg-[#C8694A]/10 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#A4482B] transition-colors hover:bg-[#C8694A]/20 cursor-pointer"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    Delete
                                  </button>
                                ) : (
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={isSaving}
                                      onClick={() => void handleDeleteInquiry(item.id)}
                                      className="rounded-lg bg-[#A4482B] px-3 py-1.5 text-xs font-semibold text-[#F7F1E3] hover:bg-[#8A3B22] cursor-pointer"
                                    >
                                      Confirm Delete
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isSaving}
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="rounded-lg border border-[#D3DDD1] bg-[#F7F1E3] px-2.5 py-1.5 text-xs font-semibold text-[#4A5A53] cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>

                            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[#14231E]">
                              {item.message}
                            </p>

                            <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E6EBDD] pt-4 sm:flex-row sm:items-end">
                              <div className="flex-1">
                                <label
                                  htmlFor={`notes-${item.id}`}
                                  className="block text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]"
                                >
                                  Internal Notes
                                </label>
                                <input
                                  id={`notes-${item.id}`}
                                  type="text"
                                  value={notesDrafts[item.id] ?? ''}
                                  onChange={(e) =>
                                    setNotesDrafts((prev) => ({
                                      ...prev,
                                      [item.id]: e.target.value,
                                    }))
                                  }
                                  placeholder="Add follow-up notes..."
                                  className={inputClass}
                                />
                              </div>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={isSaving}
                                onClick={() =>
                                  void handleUpdateInquiry(item.id, {
                                    notes: notesDrafts[item.id] ?? '',
                                  })
                                }
                              >
                                {isSaving ? 'Saving...' : 'Save Note'}
                              </Button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
