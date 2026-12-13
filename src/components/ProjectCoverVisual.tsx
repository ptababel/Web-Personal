import { useState } from 'react';
import type { PortfolioProject, ProjectCoverVariant } from '../data/projects';

interface ProjectCoverVisualProps {
  project: PortfolioProject;
  priority?: boolean;
}

function EditorialPlate({
  variant,
  title,
  category,
}: {
  variant: ProjectCoverVariant;
  title: string;
  category: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#172133] to-[#111317] p-6 text-white">
      {/* Architectural SVG Motif tailored per category */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(148,163,184,0.28)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${variant})`} />

        {variant === 'leadership' && (
          <g stroke="#60A5FA" fill="none" strokeWidth="1.5">
            <circle cx="240" cy="135" r="68" opacity="0.65" />
            <circle cx="290" cy="135" r="46" opacity="0.45" />
            <circle cx="195" cy="135" r="46" opacity="0.45" />
            <line x1="120" y1="135" x2="360" y2="135" strokeDasharray="4 4" />
          </g>
        )}

        {variant === 'public-service' && (
          <g stroke="#60A5FA" fill="none" strokeWidth="1.5">
            <rect x="170" y="65" width="160" height="150" rx="2" opacity="0.55" />
            <line x1="205" y1="65" x2="205" y2="215" opacity="0.5" />
            <line x1="250" y1="65" x2="250" y2="215" opacity="0.5" />
            <line x1="295" y1="65" x2="295" y2="215" opacity="0.5" />
            <line x1="150" y1="215" x2="350" y2="215" />
          </g>
        )}

        {variant === 'digital' && (
          <g stroke="#60A5FA" fill="none" strokeWidth="1.5">
            <rect x="165" y="60" width="95" height="65" rx="6" opacity="0.7" />
            <rect x="275" y="110" width="95" height="65" rx="6" opacity="0.5" />
            <rect x="195" y="165" width="110" height="60" rx="6" opacity="0.6" />
            <path d="M 260 92 L 322 92 L 322 110" strokeDasharray="3 3" />
          </g>
        )}

        {variant === 'creative' && (
          <g stroke="#60A5FA" fill="none" strokeWidth="1.5">
            <rect x="180" y="55" width="145" height="190" opacity="0.45" />
            <circle cx="252" cy="150" r="56" opacity="0.7" />
            <line x1="180" y1="55" x2="325" y2="245" opacity="0.35" />
          </g>
        )}

        {(variant === 'personal' || variant === 'aerospace') && (
          <g stroke="#60A5FA" fill="none" strokeWidth="1.5">
            <path d="M 140 210 L 245 75 L 350 210 Z" opacity="0.55" />
            <circle cx="245" cy="150" r="38" opacity="0.7" />
            <line x1="120" y1="210" x2="370" y2="210" opacity="0.5" />
          </g>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-slate-400">
        <span>{category}</span>
        <span>Case Study</span>
      </div>

      <div className="relative z-10 mt-auto max-w-[90%]">
        <p className="font-display text-lg font-semibold leading-snug text-white/95">
          {title}
        </p>
        <p className="mt-1.5 text-xs text-slate-400">
          Verified Project Record · Ramadhana Kurnia
        </p>
      </div>
    </div>
  );
}

export function ProjectCoverVisual({ project, priority = false }: ProjectCoverVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    const fitClass =
      project.imageFit === 'contain'
        ? 'object-contain'
        : `object-cover ${project.imagePosition ?? 'object-center'}`;

    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full ${fitClass} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
      />
    );
  }

  return (
    <EditorialPlate
      variant={project.coverVariant}
      title={project.title}
      category={project.category}
    />
  );
}
