import { Award, Building2, ChevronDown, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import {
  AWARD_GROUPS,
  CERTIFICATIONS_LIST,
  EDUCATION_HISTORY,
  EXPERIENCE_MILESTONES,
  ORGANIZATION_GROUPS,
  VOLUNTEER_EXPERIENCE,
} from '../data/experience';

type JourneyTab = 'work' | 'education' | 'organizations' | 'awards';

const JOURNEY_TABS: { id: JourneyTab; label: string }[] = [
  { id: 'work', label: 'Work & Internship' },
  { id: 'education', label: 'Education' },
  { id: 'organizations', label: 'Organizations & Volunteer' },
  { id: 'awards', label: 'Certifications & Awards' },
];

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<JourneyTab>('work');
  const [selectedWorkId, setSelectedWorkId] = useState<string>(
    EXPERIENCE_MILESTONES[0]?.id ?? ''
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-y border-slate-200 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
              Background &amp; Track Record
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#111317] [text-wrap:balance]"
            >
              Experience, Education &amp; Honors
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-600">
            Career progression across judicial public service infrastructure, aerospace
            and M/E engineering, academic credentials, and honors.
          </p>
        </div>

        {/* Category Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Career record sections"
          className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6"
        >
          {JOURNEY_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isSelected
                    ? 'bg-[#111317] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#111317]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Work & Internship */}
        {activeTab === 'work' && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <ol className="space-y-4">
                {EXPERIENCE_MILESTONES.map((item) => {
                  const isSelected = item.id === selectedWorkId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedWorkId(item.id)}
                        aria-expanded={isSelected}
                        className={`w-full rounded-xl border p-6 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isSelected
                            ? 'border-[#2563EB] bg-[#F8FAFC] shadow-sm'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-500">
                              <span className="font-mono tabular-nums font-medium text-[#2563EB]">
                                {item.order}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{item.period}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.sector}</span>
                            </div>

                            <h3 className="mt-2 font-display text-xl font-bold text-[#111317]">
                              {item.organization}
                            </h3>
                            {item.subOrganization && (
                              <p className="mt-0.5 text-sm font-semibold text-[#2563EB]">
                                {item.subOrganization}
                              </p>
                            )}
                            <p className="mt-1.5 text-base font-medium text-slate-700">
                              {item.role}
                            </p>
                          </div>

                          <ChevronDown
                            aria-hidden="true"
                            className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                              isSelected ? 'rotate-180 text-[#2563EB]' : ''
                            }`}
                          />
                        </div>

                        {isSelected && (
                          <div className="mt-4 border-t border-slate-200 pt-4 lg:hidden">
                            {item.roleStages && (
                              <div className="mb-4 space-y-2 rounded-lg border border-slate-200 bg-white p-4">
                                {item.roleStages.map((stage) => (
                                  <div
                                    key={stage.title}
                                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center"
                                  >
                                    <span className="text-sm font-semibold text-[#111317]">
                                      {stage.title}
                                    </span>
                                    <span className="font-mono text-sm tabular-nums text-slate-500">
                                      {stage.period}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {item.reportingTo && (
                              <p className="mb-2 text-sm font-medium text-slate-500">
                                Reporting to: {item.reportingTo}
                              </p>
                            )}
                            <p className="text-base leading-relaxed text-slate-600">
                              {item.summary}
                            </p>
                            <ul className="mt-3 space-y-2 text-base text-slate-700">
                              {item.focusAreas.map((area) => (
                                <li key={area} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                                  />
                                  <span>{area}</span>
                                </li>
                              ))}
                            </ul>
                            {item.siteProjects && (
                              <div className="mt-4 border-t border-slate-200 pt-3">
                                <p className="text-sm font-semibold text-slate-500">
                                  Site Engineering Assignments
                                </p>
                                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                                  {item.siteProjects.map((site) => (
                                    <li key={site}>· {site}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="hidden lg:block lg:col-span-6">
              {(() => {
                const active =
                  EXPERIENCE_MILESTONES.find((m) => m.id === selectedWorkId) ??
                  EXPERIENCE_MILESTONES[0];

                return (
                  <div className="sticky top-24 rounded-xl border border-slate-200 bg-[#0F172A] p-8 text-white">
                    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-[#60A5FA]">
                          <Building2 className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-mono text-sm text-slate-300 tabular-nums">
                            {active.period}
                          </p>
                          <p className="text-sm font-medium text-[#60A5FA]">
                            {active.sector}
                          </p>
                        </div>
                      </div>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold text-white">
                      {active.organization}
                    </h3>
                    {active.subOrganization && (
                      <p className="mt-1 text-base font-semibold text-[#60A5FA]">
                        {active.subOrganization}
                      </p>
                    )}
                    <p className="mt-2 text-base font-medium text-slate-200">
                      {active.role}
                    </p>
                    {active.reportingTo && (
                      <p className="mt-1 text-sm text-slate-400">
                        Reporting to: {active.reportingTo}
                      </p>
                    )}

                    {active.roleStages && (
                      <div className="mt-5 space-y-2.5 rounded-lg border border-white/10 bg-white/5 p-4">
                        {active.roleStages.map((stage) => (
                          <div
                            key={stage.title}
                            className="flex flex-col justify-between gap-1 border-b border-white/10 pb-2 last:border-b-0 last:pb-0"
                          >
                            <span className="text-sm font-semibold text-white">
                              {stage.title}
                            </span>
                            <span className="font-mono text-sm tabular-nums text-[#60A5FA]">
                              {stage.period}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="mt-5 text-base leading-relaxed text-slate-300">
                      {active.summary}
                    </p>

                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="text-sm font-semibold tracking-wide text-slate-400">
                        Key Responsibilities
                      </p>
                      <ul className="mt-3 space-y-2.5 text-base text-slate-200">
                        {active.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {active.siteProjects && (
                      <div className="mt-6 border-t border-white/10 pt-5">
                        <p className="text-sm font-semibold tracking-wide text-slate-400">
                          Industrial Site Experience
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                          {active.siteProjects.map((site) => (
                            <li key={site}>· {site}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* Tab 2: Educational Background */}
        {activeTab === 'education' && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION_HISTORY.map((edu, index) => {
              const isHigherEd = edu.level === 'Higher Education';
              return (
                <article
                  key={edu.id}
                  className={`rounded-xl border p-7 ${
                    isHigherEd
                      ? 'border-slate-200 bg-[#0F172A] text-white'
                      : 'border-slate-200 bg-[#F8F9FA] text-[#111317]'
                  } ${index === EDUCATION_HISTORY.length - 1 ? 'md:col-span-2' : ''}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`text-sm font-semibold ${
                        isHigherEd ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                      }`}
                    >
                      {edu.level}
                    </span>
                    <span
                      className={`font-mono text-sm tabular-nums ${
                        isHigherEd ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {edu.period}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <GraduationCap
                      aria-hidden="true"
                      className={`mt-1 h-5 w-5 shrink-0 ${
                        isHigherEd ? 'text-[#60A5FA]' : 'text-slate-600'
                      }`}
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        {edu.institution}
                      </h3>
                      <p
                        className={`mt-1 text-base font-medium ${
                          isHigherEd ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        {edu.degree}
                      </p>
                      {edu.detail && (
                        <p
                          className={`mt-2 text-sm ${
                            isHigherEd ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {edu.detail}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Tab 3: Organizations & Volunteer */}
        {activeTab === 'organizations' && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Organizational Leadership & Campus */}
            <div className="space-y-6 lg:col-span-7">
              {ORGANIZATION_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-slate-200 bg-[#F8F9FA] p-6 sm:p-7"
                >
                  <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3">
                    <Users className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-[#111317]">
                      {group.groupTitle}
                    </h3>
                  </div>

                  <ul className="mt-4 divide-y divide-slate-200/80">
                    {group.items.map((entry, idx) => (
                      <li
                        key={`${entry.organization}-${idx}`}
                        className="flex flex-col justify-between gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
                      >
                        <div>
                          <p className="text-base font-semibold text-[#111317]">
                            {entry.organization}
                          </p>
                          <p className="text-sm text-slate-600">{entry.role}</p>
                        </div>
                        <span className="font-mono text-sm tabular-nums text-slate-500 whitespace-nowrap shrink-0">
                          {entry.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Volunteer Experience */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-[#0F172A] p-6 sm:p-8 text-white">
                <p className="text-sm font-semibold tracking-wide text-[#60A5FA]">
                  Community &amp; Outreach
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold">
                  Volunteer Experience
                </h3>

                <ul className="mt-6 space-y-5 divide-y divide-white/10">
                  {VOLUNTEER_EXPERIENCE.map((vol) => (
                    <li key={vol.id} className="pt-5 first:pt-0">
                      <div className="flex items-center justify-between gap-3 text-sm text-slate-400">
                        <span className="font-medium text-[#60A5FA]">{vol.role}</span>
                        <span className="font-mono tabular-nums">{vol.period}</span>
                      </div>
                      <p className="mt-1.5 font-display text-lg font-semibold text-white">
                        {vol.program}
                      </p>
                      {vol.description && (
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                          {vol.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Certifications & Awards */}
        {activeTab === 'awards' && (
          <div className="mt-10 space-y-8">
            {/* Certifications Grid */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-[#111317]">
                  Certifications &amp; Licenses
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {CERTIFICATIONS_LIST.map((cert) => (
                  <article
                    key={cert.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0F172A] p-6 text-white"
                  >
                    <div>
                      <p className="font-mono text-sm tabular-nums text-[#60A5FA]">
                        {cert.year ?? 'ISO Standard'}
                      </p>
                      <h4 className="mt-2 font-display text-base font-bold leading-snug text-white">
                        {cert.title}
                      </h4>
                    </div>
                    <p className="mt-4 border-t border-white/10 pt-3 text-sm text-slate-300">
                      {cert.issuer}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Awards & Achievements */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-[#111317]">
                  Awards &amp; Achievements
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {AWARD_GROUPS.map((group) => (
                  <article
                    key={group.id}
                    className="rounded-xl border border-slate-200 bg-[#F8F9FA] p-6 sm:p-7"
                  >
                    <h4 className="font-display text-lg font-bold text-[#111317] border-b border-slate-200 pb-3">
                      {group.institution}
                    </h4>
                    <ul className="mt-4 space-y-3 text-base text-slate-700">
                      {group.items.map((award) => (
                        <li key={award} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                          />
                          <span>{award}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
