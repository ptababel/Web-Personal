import { useState } from 'react';
import { PROFILE_DATA } from '../data/profile';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F8F9FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column — proportioned 3:4 frame matching natural portrait aspect */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-[#162033] via-[#111827] to-[#0B0E14] shadow-sm">
              <div className="aspect-[3/4] w-full overflow-hidden">
                {!imageError ? (
                  <img
                    src={PROFILE_DATA.aboutPortrait}
                    alt={PROFILE_DATA.aboutPortraitAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-end p-8 text-white">
                    <p className="font-mono text-sm text-slate-400">Portrait</p>
                    <p className="mt-2 font-display text-2xl font-bold">
                      {PROFILE_DATA.fullName}
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 bg-[#0B0E14]/95 px-6 py-4 text-white">
                <p className="font-display text-base font-semibold">
                  {PROFILE_DATA.fullName}
                </p>
                <p className="mt-0.5 text-sm text-slate-300">
                  {PROFILE_DATA.originBirth}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Bio Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
              Personal Profile &amp; Perspective
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#111317] [text-wrap:balance]"
            >
              {PROFILE_DATA.aboutTitle}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
              <span>Called {PROFILE_DATA.nickname}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE_DATA.email}</span>
            </div>

            <div className="mt-7 space-y-4 text-base sm:text-lg leading-relaxed text-slate-700">
              {PROFILE_DATA.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Hobbies & Personal Details */}
            <div className="mt-6 border-t border-slate-200 pt-5 text-base text-slate-600">
              <p className="text-sm font-semibold tracking-wide text-slate-500">
                Hobbies &amp; Personal Interests
              </p>
              <p className="mt-1.5 text-slate-800">
                {PROFILE_DATA.hobbies.join(' · ')}
              </p>
            </div>

            {/* Personal Statement & Reference */}
            <div className="mt-6 grid grid-cols-1 gap-6 border-y border-slate-200 py-6 sm:grid-cols-12">
              <figure className="sm:col-span-7">
                <figcaption className="text-sm font-semibold tracking-wide text-slate-500">
                  Personal Statement
                </figcaption>
                <blockquote className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                  &ldquo;{PROFILE_DATA.personalStatement}&rdquo;
                </blockquote>
              </figure>

              <div className="sm:col-span-5 sm:border-l sm:border-slate-200 sm:pl-6">
                <p className="text-sm font-semibold tracking-wide text-slate-500">
                  Professional Reference
                </p>
                <p className="mt-1.5 font-display text-base font-bold text-[#111317]">
                  {PROFILE_DATA.professionalReference.name}
                </p>
                <p className="mt-0.5 text-sm text-slate-600">
                  {PROFILE_DATA.professionalReference.title}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#experience"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#111317] px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Explore Career &amp; Credentials
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-[#111317] whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Connect Directly
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
