import {
  Award,
  Code2,
  Compass,
  Cpu,
  Globe,
  Palette,
  Settings2,
  Users,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { LANGUAGE_PROFICIENCIES, SKILL_CATEGORIES } from '../data/skills';

const SKILL_ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  'engineering-improvement': Settings2,
  'quality-process': Award,
  'web-digital': Code2,
  'graphic-design-content': Palette,
  'leadership-management': Users,
  'analytical-mindset': Compass,
  'digital-technology': Cpu,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#F8F9FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
              Technical, Analytical &amp; Creative
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#111317] [text-wrap:balance]"
            >
              Skills &amp; Expertise
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-600">
            Aerospace CAD and enterprise tools, Six Sigma and ISO quality systems,
            front-end web &amp; SEO craft, and collaborative leadership.
          </p>
        </div>

        {/* Language Proficiency Bar */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {LANGUAGE_PROFICIENCIES.map((lang) => (
            <div key={lang.language} className="flex items-center gap-3.5 px-6 py-4">
              <Globe className="h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <div>
                <p className="font-display text-base font-bold text-[#111317]">
                  {lang.language}
                </p>
                <p className="text-sm text-slate-600">{lang.level}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 6 Capability Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((skill) => {
            const Icon = SKILL_ICON_MAP[skill.id] ?? Settings2;

            return (
              <article
                key={skill.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 transition-colors duration-150 hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-sm tabular-nums text-slate-400">
                      {skill.index}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#111317]">
                    {skill.title}
                  </h3>

                  <p className="mt-2 text-base leading-relaxed text-slate-600">
                    {skill.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-4 text-sm font-medium text-slate-700">
                  {skill.capabilities.map((capability) => (
                    <li key={capability} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
