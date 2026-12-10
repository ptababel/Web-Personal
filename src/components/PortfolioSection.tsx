import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  PROJECT_CATEGORIES,
} from '../data/projects';
import {
  filterProjectsByCategory,
  type ProjectFilter,
} from '../utils/portfolioLogic';
import { ProjectCoverVisual } from './ProjectCoverVisual';
import { ProjectModal } from './ProjectModal';

const FILTER_OPTIONS: readonly ProjectFilter[] = ['All', ...PROJECT_CATEGORIES];

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleProjects = filterProjectsByCategory(PORTFOLIO_PROJECTS, activeCategory);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="border-y border-slate-200 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
              Selected Works &amp; Case Studies
            </p>
            <h2
              id="portfolio-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#111317] [text-wrap:balance]"
            >
              Featured Projects &amp; Portfolio
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-600">
            Representative initiatives across engineering improvement, organizational
            leadership, public service, and creative digital design.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'bg-[#111317] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#111317]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
            <p className="text-base text-slate-600">
              No projects listed under this category yet.
            </p>
          </div>
        ) : (
          <div
            data-testid="portfolio-grid"
            className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0F172A]">
                  <ProjectCoverVisual project={project} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {project.category}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#111317]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
