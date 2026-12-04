import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { ContactFlowDiagram } from '../components/Artwork';

interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (data: ContactFormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (data.phone.trim()) {
      const cleanedPhone = data.phone.replace(/[\s\-().+]/g, '');
      if (!/^\d{7,15}$/.test(cleanedPhone)) {
        nextErrors.phone = 'Please enter a valid phone number (7 to 15 digits) or leave blank.';
      }
    }

    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject for your inquiry.';
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before submitting.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus('error');
        setStatusMessage(
          data.error ||
            'Unable to submit your message right now. Please try again shortly.'
        );
        return;
      }

      setStatus('success');
      setStatusMessage(
        data.message ||
          'Thank you for reaching out to Reinvent Career. Your inquiry has been saved.'
      );
      setValues(INITIAL_VALUES);
    } catch {
      setStatus('error');
      setStatusMessage(
        'Network error while sending your message. Please check your connection and try again.'
      );
    }
  };

  const inputBaseClass = (hasError: boolean) =>
    `mt-1.5 block w-full rounded-xl border px-4 py-2.5 text-sm text-[#14231E] placeholder:text-[#4A5A53]/70 bg-[#F7F1E3]/60 transition-colors duration-150 focus:outline-none focus:bg-[#FFFBF0] focus:ring-2 ${
      hasError
        ? 'border-[#C8694A] focus:border-[#C8694A] focus:ring-[#C8694A]/25'
        : 'border-[#D3DDD1] hover:border-[#1B4D3E]/45 focus:border-[#C9A24B] focus:ring-[#C9A24B]/25'
    }`;

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Have questions or want to explore how Reinvent Career can support your development journey? Connect with our team."
      />

      {/* Institutional Header — Soft Sage (#E6EBDD) with 3-Step Flow */}
      <section className="border-b border-[#D3DDD1] bg-[#E6EBDD] py-9 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#A4482B]">
              Contact Us
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-extrabold tracking-tight text-[#14231E] leading-[1.12]">
              Let&apos;s Build Your{' '}
              <span className="text-[#1B4D3E]">Next Opportunity.</span>
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#4A5A53]">
              Have questions or want to explore how{' '}
              <span className="font-semibold text-[#14231E]">Reinvent Career</span> can support your development journey? We&apos;d love to hear from you.
            </p>
          </div>

          <ContactFlowDiagram />
        </div>
      </section>

      {/* Contact Form & Placeholders — Warm Cream (#F7F1E3) */}
      <section className="bg-[#F7F1E3] py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            {/* Contact Info Placeholders Column */}
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-6 sm:p-7 shadow-sm shadow-[#0F2E26]/[0.05]">
                <h2 className="font-display text-xl font-bold text-[#14231E]">
                  Contact <span className="text-[#1B4D3E]">Information</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5A53]">
                  Placeholder contact channels for inquiries regarding programs, methodology, or institutional collaboration.
                </p>

                <dl className="mt-5 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
                        Email
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#14231E]">
                        contact@reinventcareer.example
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#8B6718]">
                        Phone
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#14231E]">
                        +1 (000) 000-0000 (Placeholder)
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C8694A]/30 bg-[#C8694A]/10 text-[#A4482B]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#A4482B]">
                        Location
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#14231E]">
                        Learning Studio &amp; Campus Address (Placeholder)
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-5 pt-4 border-t border-[#E6EBDD]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5A53]">
                    Social Channels (Placeholders)
                  </p>
                  <div className="mt-3 flex items-center gap-2.5">
                    <a
                      href="#linkedin-placeholder"
                      onClick={(e) => e.preventDefault()}
                      aria-label="LinkedIn placeholder"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D3DDD1] bg-[#F7F1E3] text-[#14231E] transition-colors hover:border-[#C9A24B] hover:bg-[#1B4D3E] hover:text-[#F7F1E3]"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#web-placeholder"
                      onClick={(e) => e.preventDefault()}
                      aria-label="Website placeholder"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D3DDD1] bg-[#F7F1E3] text-[#14231E] transition-colors hover:border-[#C9A24B] hover:bg-[#1B4D3E] hover:text-[#F7F1E3]"
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#social-placeholder"
                      onClick={(e) => e.preventDefault()}
                      aria-label="Community placeholder"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D3DDD1] bg-[#F7F1E3] text-[#14231E] transition-colors hover:border-[#C9A24B] hover:bg-[#1B4D3E] hover:text-[#F7F1E3]"
                    >
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Forest Green Highlight Card (#1B4D3E) */}
              <div className="rounded-2xl border border-[#C9A24B]/30 bg-[#1B4D3E] p-6 text-[#F7F1E3] shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#DFBA61]">
                  Brand Commitment
                </p>
                <p className="mt-2 font-display text-lg font-bold leading-snug text-[#F7F1E3]">
                  Transforming Potential into{' '}
                  <span className="text-[#DFBA61]">Professional Excellence</span>
                </p>
                <p className="mt-2 text-sm text-[#C5D1C9]">
                  <span className="text-[#F7F1E3]">Learn.</span>{' '}
                  <span className="text-[#DFBA61]">Lead.</span>{' '}
                  <span className="text-[#E4896A]">Build.</span>{' '}
                  <span className="text-[#F7F1E3]">Become Employable.</span>
                </p>
              </div>
            </Reveal>

            {/* Form Column */}
            <Reveal delay={0.05} className="lg:col-span-7">
              <div className="rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-6 sm:p-7 shadow-sm shadow-[#0F2E26]/[0.05]">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#14231E]">
                  Send a <span className="text-[#1B4D3E]">Message</span>
                </h2>
                <p className="mt-1.5 text-sm text-[#4A5A53]">
                  Fill in your details below and share what you are looking to explore.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-semibold text-[#14231E]"
                      >
                        Full Name <span className="text-[#A4482B]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={inputBaseClass(Boolean(errors.fullName))}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 text-xs font-medium text-[#A4482B]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-[#14231E]"
                      >
                        Email Address <span className="text-[#A4482B]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={inputBaseClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-xs font-medium text-[#A4482B]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-[#14231E]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+1 (000) 000-0000"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={inputBaseClass(Boolean(errors.phone))}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-xs font-medium text-[#A4482B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-semibold text-[#14231E]"
                      >
                        Subject <span className="text-[#A4482B]">*</span>
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={values.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        placeholder="How can we help?"
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'subject-error' : undefined}
                        className={inputBaseClass(Boolean(errors.subject))}
                      />
                      {errors.subject && (
                        <p id="subject-error" className="mt-1.5 text-xs font-medium text-[#A4482B]">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-[#14231E]"
                    >
                      Message <span className="text-[#A4482B]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us about your learning goals or questions..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={inputBaseClass(Boolean(errors.message))}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1.5 text-xs font-medium text-[#A4482B]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'success' && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-xl border border-[#1B4D3E]/25 bg-[#E6EBDD] p-4 text-[#14231E]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#1B4D3E]"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-semibold text-[#0F2E26]">Inquiry Received</p>
                        <p className="mt-1 text-[#4A5A53]">{statusMessage}</p>
                      </div>
                    </div>
                  )}

                  {status === 'error' && statusMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-[#C8694A]/40 bg-[#C8694A]/10 p-4 text-[#14231E]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#A4482B]"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-semibold text-[#8A3B22]">Unable to Submit</p>
                        <p className="mt-1 text-[#4A5A53]">{statusMessage}</p>
                      </div>
                    </div>
                  )}

                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={status === 'submitting'}
                      className="w-full sm:w-auto"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
