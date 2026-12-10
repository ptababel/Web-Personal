import {
  Check,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { CONTACT_CHANNELS, PROFILE_DATA } from '../data/profile';
import {
  type ContactFormErrors,
  type ContactFormValues,
  hasContactFormErrors,
  validateContactForm,
} from '../utils/portfolioLogic';

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const CHANNEL_ICONS = {
  email: Mail,
  linkedin: Linkedin,
  instagram: Instagram,
} as const;

export function ContactSection() {
  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedEntry, setSubmittedEntry] = useState<ContactFormValues | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formValues);
    if (hasContactFormErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedEntry({
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      subject: formValues.subject.trim(),
      message: formValues.message.trim(),
    });
    setFormValues(INITIAL_FORM);
  };

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const primaryEmail =
    CONTACT_CHANNELS.find((channel) => channel.id === 'email')?.value ??
    PROFILE_DATA.email;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-slate-200 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
              Contact &amp; Collaboration
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#111317] [text-wrap:balance]"
            >
              {PROFILE_DATA.contactTitle}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
              {PROFILE_DATA.contactSubtitle}
            </p>

            <div className="mt-8 space-y-3.5">
              {CONTACT_CHANNELS.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id];
                const isCopied = copiedId === channel.id;

                return (
                  <div
                    key={channel.id}
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8F9FA] p-4"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-500">
                          {channel.label}
                        </p>
                        {channel.href.startsWith('http') ||
                        channel.href.startsWith('mailto:') ? (
                          <a
                            href={channel.href}
                            target={channel.href.startsWith('http') ? '_blank' : undefined}
                            rel={
                              channel.href.startsWith('http')
                                ? 'noopener noreferrer'
                                : undefined
                            }
                            className="block truncate text-base font-semibold text-[#111317] hover:text-[#2563EB] transition-colors"
                          >
                            {channel.value}
                          </a>
                        ) : (
                          <p className="truncate text-base font-semibold text-[#111317]">
                            {channel.value}
                          </p>
                        )}
                        <p className="text-xs text-slate-500 truncate">
                          {channel.helperNote}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(channel.id, channel.value)}
                      aria-label={`Copy ${channel.label} value`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#111317] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4 text-[#2563EB]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Contact Form Column */}
          <div className="lg:col-span-7" id="contact-form">
            <div className="rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6 sm:p-10">
              {submittedEntry ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="contact-success-panel"
                  className="space-y-6"
                >
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
                      Message Prepared
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#111317]">
                      Thank you, {submittedEntry.name}.
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-600">
                      Your message draft has been recorded in this session. You can also
                      launch your email client directly with the message pre-filled.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-5 text-base text-slate-700 space-y-2">
                    <p>
                      <span className="font-semibold text-[#111317]">From:</span>{' '}
                      {submittedEntry.name} ({submittedEntry.email})
                    </p>
                    <p>
                      <span className="font-semibold text-[#111317]">Subject:</span>{' '}
                      {submittedEntry.subject}
                    </p>
                    <p className="border-t border-slate-100 pt-2 text-slate-600">
                      {submittedEntry.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${primaryEmail}?subject=${encodeURIComponent(
                        submittedEntry.subject
                      )}&body=${encodeURIComponent(
                        `From: ${submittedEntry.name} (${submittedEntry.email})\n\n${submittedEntry.message}`
                      )}`}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedEntry(null)}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-base font-semibold text-[#111317] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#111317]">
                      Send a Direct Message
                    </h3>
                    <p className="mt-1 text-base text-slate-600">
                      Share an inquiry, collaboration idea, or professional introduction.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#111317]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formValues.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your full name"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-base text-[#111317] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                          errors.name ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-sm font-medium text-red-700"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#111317]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formValues.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="name@organization.com"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-base text-[#111317] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                          errors.email ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-sm font-medium text-red-700"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#111317]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formValues.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Topic or collaboration inquiry"
                      className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-base text-[#111317] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                        errors.subject ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-sm font-medium text-red-700"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#111317]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formValues.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Write your message here..."
                      className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-base text-[#111317] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                        errors.message ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-sm font-medium text-red-700"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#111317] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
