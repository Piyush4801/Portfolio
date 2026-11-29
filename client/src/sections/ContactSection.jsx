import { useRef, useState } from 'react';
import axios from 'axios';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { publicApi } from '../services/api';
import { usePortfolio } from '../context/PortfolioContext';
import { useBackground } from '../context/BackgroundContext';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  websiteTrap: '',
};

const PLACEHOLDER_EMAIL = 'hello@example.com';

export const ContactSection = () => {
  const { profile, settings } = usePortfolio();
  const { setContactFocused, triggerContactSuccessPulse } = useBackground();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });
  const formStartRef = useRef(Date.now());

  const configuredEmail = (
    import.meta.env.VITE_FORMSUBMIT_EMAIL ||
    settings?.socialLinks?.email ||
    profile?.email ||
    ''
  ).trim();

  const hasLiveEmailTarget =
    Boolean(configuredEmail) && configuredEmail.toLowerCase() !== PLACEHOLDER_EMAIL;

  const validateClientForm = () => {
    if (form.name.trim().length < 2) return 'Please enter your name (at least 2 characters).';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return 'Please enter a valid email address.';
    if (form.subject.trim().length < 3) return 'Please enter a subject (at least 3 characters).';
    if (form.message.trim().length < 10)
      return 'Please write a message of at least 10 characters.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateClientForm();
    if (validationError) {
      setStatus({ type: 'error', message: validationError });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const dbPromise = publicApi.submitContact({
        ...form,
        formElapsedMs: Date.now() - formStartRef.current,
      });

      const emailPromise = hasLiveEmailTarget
        ? axios.post(
            `https://formsubmit.co/ajax/${encodeURIComponent(configuredEmail)}`,
            {
              name: form.name.trim(),
              email: form.email.trim(),
              subject: form.subject.trim(),
              message: form.message.trim(),
              _subject: `[Portfolio] ${form.subject.trim()}`,
              _replyto: form.email.trim(),
              _template: 'table',
              _honey: form.websiteTrap,
            },
            {
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
            }
          )
        : Promise.resolve(null);

      const [dbResult, emailResult] = await Promise.allSettled([dbPromise, emailPromise]);

      if (dbResult.status === 'rejected' && emailResult.status === 'rejected') {
        throw dbResult.reason;
      }

      const formSubmitFailed =
        hasLiveEmailTarget &&
        (emailResult.status === 'rejected' ||
          emailResult.value?.data?.success === 'false' ||
          emailResult.value?.data?.success === false);

      const formSubmitNote =
        emailResult.status === 'fulfilled' && emailResult.value?.data?.message
          ? ` (${emailResult.value.data.message})`
          : '';

      const emailWarning = formSubmitFailed
        ? formSubmitNote ||
          ' (Saved to /admin Inbox; email forwarding via FormSubmit could not be completed.)'
        : !hasLiveEmailTarget
        ? ' (Saved to /admin Inbox. Set your real email in /admin -> Settings to enable FormSubmit email delivery.)'
        : '';

      setStatus({
        type: 'success',
        message: `Your message has been delivered. Thank you for reaching out!${emailWarning}`,
      });
      triggerContactSuccessPulse();
      setForm(INITIAL_FORM);
      formStartRef.current = Date.now();
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err.response?.data?.message ||
          'Unable to send message right now. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="05 // Contact"
        title="Let's build something meaningful together."
        subtitle="Have an engineering role, collaboration idea, or open-source project in mind? Send a message directly to my inbox."
      />

      <Reveal className="bento-card rounded-2xl p-6 sm:p-8 max-w-3xl">
        <form
          onSubmit={handleSubmit}
          onFocus={() => setContactFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setContactFocused(false);
            }
          }}
          noValidate
          className="space-y-4"
        >
          {/* Hidden Honeypot for Spam Protection */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="websiteTrap">Website</label>
            <input
              id="websiteTrap"
              name="websiteTrap"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.websiteTrap}
              onChange={(e) => setForm((f) => ({ ...f, websiteTrap: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Jane Doe"
                className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent-purple"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="jane@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent-purple"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
              placeholder="Software Engineering Opportunity / Project Collaboration"
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent-purple"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Tell me about what you are building..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent-purple resize-y"
            />
          </div>

          {status.message && (
            <div
              role="status"
              className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-sm ${
                status.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                  : 'bg-rose-500/10 border-rose-500/40 text-rose-400'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium shadow-glow hover:opacity-95 disabled:opacity-60 transition-opacity w-full sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      </Reveal>
    </section>
  );
};
