import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-xs md:p-8"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media header */}
        {project.image && !imgError ? (
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100">
            <img
              src={project.image}
              alt={project.imageAlt ?? project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/7] w-full flex-col justify-end border-b border-zinc-200 bg-zinc-950 p-8 text-white">
            <p className="font-mono text-xs text-zinc-400">Architecture Monograph</p>
            <p className="mt-2 font-display text-3xl font-bold">{project.title}</p>
          </div>
        )}

        {/* Body */}
        <div className="p-6 md:p-8">
          <h3 id="project-modal-title" className="font-display text-2xl font-bold text-zinc-950 md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">{project.summary}</p>

          {/* Metrics Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-y border-zinc-200 py-5 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-mono text-xl font-medium text-zinc-950 tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-xs text-zinc-500">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* Case Study Narrative */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <h4 className="font-display text-sm font-semibold text-zinc-950">Challenge</h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.challenge}</p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-zinc-950">Architecture</h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.architecture}</p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-zinc-950">Outcome</h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.outcome}</p>
            </div>
          </div>

          {/* Stack & Actions */}
          <div className="mt-8 flex flex-col justify-between gap-6 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center">
            <p className="text-xs font-medium text-zinc-500">
              {project.stack.join(' · ')}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0"
              >
                <span>Source Repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                <span>Live Case Preview</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
