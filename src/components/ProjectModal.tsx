import { X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { PortfolioProject } from '../data/projects';
import { ProjectCoverVisual } from './ProjectCoverVisual';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) {
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0E14]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <p className="text-sm font-medium text-slate-500">
            {project.category} <span aria-hidden="true">·</span> {project.context}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#111317] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Visual Header */}
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#0F172A]">
          <ProjectCoverVisual project={project} priority />
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#111317]"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-700">
            {project.fullDescription}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200 pt-6 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-slate-500">
                Core Objectives
              </h4>
              <ul className="mt-3 space-y-2.5 text-base text-slate-700">
                {project.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold tracking-wide text-slate-500">
                Key Deliverables
              </h4>
              <ul className="mt-3 space-y-2.5 text-base text-slate-700">
                {project.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F172A]"
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <p className="text-sm text-slate-500">
              {project.isTemplatePlaceholder
                ? 'Editable portfolio entry — customize details and photo in src/data/projects.ts.'
                : 'Verified portfolio highlight · Ramadhana Kurnia Putra Wijayanto'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#111317] px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
