import React, { useEffect, useState } from 'react';
import { Check, Copy, Github, Mail, Send, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormInput,
} from '../../utils/portfolio';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedDraft, setSubmittedDraft] = useState<ContactFormInput | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleChange = (field: keyof ContactFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedDraft({ ...form });
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) {
      return;
    }
    const text = [
      `Subject: ${submittedDraft.subject || `Inquiry from ${submittedDraft.name}`}`,
      `From: ${submittedDraft.name} (${submittedDraft.email})`,
      '',
      submittedDraft.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedDraft
    ? buildMailtoHref(PROFILE.contactEmail, submittedDraft)
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04020A]/84 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-panel border-lavender-glow relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[2rem] p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close message composer"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C89BFF]/28 bg-[#0C0618]/80 text-[#F6F2FF] transition-colors hover:border-[#C89BFF] hover:text-[#D8B8FF]"
        >
          <X className="h-4 w-4" />
        </button>

        {!submittedDraft ? (
          <>
            <div className="glass-badge inline-flex items-center gap-2 rounded-full px-3.5 py-1">
              <span className="text-[11px] font-medium tracking-wide text-[#EFE6FF]">
                Get in Touch
              </span>
              <Sparkles className="h-3 w-3 text-[#E2C2FF]" aria-hidden="true" />
            </div>

            <h2
              id="contact-modal-title"
              className="mt-3 font-display text-3xl font-semibold text-[#F6F2FF]"
            >
              Start a{' '}
              <span className="text-lavender-gradient">Conversation</span>
            </h2>
            <p className="mt-2 text-sm text-[#CFC3E6]">
              Open to entry-level AI/ML Engineer opportunities, collaborative learning projects, and thoughtful discussions.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[#E2D8F5]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(event) => handleChange('name', event.target.value)}
                    placeholder="Priya Sharma"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl border border-[#C89BFF]/20 bg-[#0B0617]/85 px-4 py-2.5 text-sm text-[#F6F2FF] placeholder:text-[#A697C4]/55 focus:border-[#C89BFF] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs text-[#F5B7FF]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[#E2D8F5]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(event) => handleChange('email', event.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl border border-[#C89BFF]/20 bg-[#0B0617]/85 px-4 py-2.5 text-sm text-[#F6F2FF] placeholder:text-[#A697C4]/55 focus:border-[#C89BFF] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs text-[#F5B7FF]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-[#E2D8F5]"
                >
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(event) => handleChange('subject', event.target.value)}
                  placeholder="AI/ML Opportunity or Collaboration"
                  className="w-full rounded-xl border border-[#C89BFF]/20 bg-[#0B0617]/85 px-4 py-2.5 text-sm text-[#F6F2FF] placeholder:text-[#A697C4]/55 focus:border-[#C89BFF] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium tracking-wide text-[#E2D8F5]"
                  >
                    Message
                  </label>
                  <span
                    className={`text-[11px] tabular-nums ${
                      form.message.trim().length >= 12
                        ? 'text-[#D8B8FF]'
                        : 'text-[#A697C4]'
                    }`}
                  >
                    {form.message.trim().length} / 12 min
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(event) => handleChange('message', event.target.value)}
                  placeholder="Share a quick note about the role, project, or idea you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-[#C89BFF]/20 bg-[#0B0617]/85 px-4 py-2.5 text-sm leading-relaxed text-[#F6F2FF] placeholder:text-[#A697C4]/55 focus:border-[#C89BFF] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs text-[#F5B7FF]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-lavender-glow inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5"
                >
                  <span>Prepare Message</span>
                  <Send className="h-4 w-4" />
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4C9E8] transition-colors hover:text-[#F6F2FF]"
                >
                  <Github className="h-4 w-4 text-[#C89BFF]" />
                  <span>Or reach out on GitHub</span>
                </a>
              </div>
            </form>
          </>
        ) : (
          <div className="space-y-5 py-2" data-testid="contact-confirmation">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C89BFF]/45 bg-[#C89BFF]/18">
              <Check className="h-6 w-6 text-[#E2C2FF]" />
            </div>
            <h2
              id="contact-modal-title"
              className="font-display text-3xl font-semibold text-[#F6F2FF]"
            >
              Message ready, {submittedDraft.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#D4C9E8]">
              This static portfolio prepares your note locally instead of sending it to a server. You can copy the draft below or connect directly on GitHub.
            </p>

            <div className="rounded-2xl border border-[#C89BFF]/16 bg-[#0B0617]/80 p-4 text-sm text-[#E2D8F5]">
              <p className="text-xs text-[#A697C4]">
                From: {submittedDraft.name} · {submittedDraft.email}
              </p>
              {submittedDraft.subject && (
                <p className="mt-1 font-medium text-[#F6F2FF]">
                  {submittedDraft.subject}
                </p>
              )}
              <p className="mt-2 whitespace-pre-wrap leading-relaxed">
                {submittedDraft.message}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopyDraft}
                className="btn-lavender-glow inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Copied Draft' : 'Copy Message'}</span>
              </button>

              {mailtoHref && (
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#C89BFF]/40 px-5 py-2 text-sm font-medium text-[#F6F2FF] transition-colors hover:bg-[#C89BFF]/16"
                >
                  <Mail className="h-4 w-4 text-[#D8B8FF]" />
                  <span>Open Email Draft</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => {
                  setSubmittedDraft(null);
                  setForm(INITIAL_FORM);
                  setCopied(false);
                }}
                className="inline-flex min-h-[42px] items-center rounded-full border border-[#C89BFF]/20 px-5 py-2 text-sm font-medium text-[#D4C9E8] transition-colors hover:border-[#C89BFF]/50 hover:text-[#F6F2FF]"
              >
                Write Another
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
