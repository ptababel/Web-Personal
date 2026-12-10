import { ArrowUp, Instagram, Linkedin, Mail } from 'lucide-react';
import { CONTACT_CHANNELS, PROFILE_DATA } from '../data/profile';

export function Footer() {
  const emailChannel = CONTACT_CHANNELS.find((c) => c.id === 'email');
  const linkedinChannel = CONTACT_CHANNELS.find((c) => c.id === 'linkedin');
  const instagramChannel = CONTACT_CHANNELS.find((c) => c.id === 'instagram');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111317] text-slate-300">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">
            {PROFILE_DATA.fullName}
          </p>
          <p className="mt-1 text-sm text-slate-400">{PROFILE_DATA.copyrightText}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {emailChannel && (
            <a
              href={emailChannel.href}
              aria-label="Email Ramadhana Kurnia"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          {linkedinChannel && (
            <a
              href={linkedinChannel.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {instagramChannel && (
            <a
              href={instagramChannel.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <Instagram className="h-4 w-4" />
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
