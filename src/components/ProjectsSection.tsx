import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Web Platforms',
  'Design Systems',
  'Developer Tools',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Work') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="border-b border-zinc-200 bg-[#FAFAFA] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-blue-600">02. Projects Showcase</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 text-balance md:text-4xl">
              Selected engineering work &amp; systems.
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isFeaturedBento = activeCategory === 'All Work' && index === 0;
            const hasImage = Boolean(project.image) && !failedImages[project.id];

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isFeaturedBento ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Visual frame */}
                {hasImage ? (
                  <div
                    className={`w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 ${
                      isFeaturedBento ? 'aspect-[16/9] lg:aspect-[16/8.5]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  /* Intentional Typographic Architecture Visual for slot 6 / image fallback */
                  <div className="flex aspect-[4/3] w-full flex-col justify-between border-b border-zinc-200 bg-zinc-950 p-6 text-white">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span>{project.year} · Spec Engine</span>
                      <Layers className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    </div>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-3 border-t border-zinc-800 pt-4">
                        {project.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="font-mono text-base font-medium text-white tabular-nums">
                              {m.value}
                            </div>
                            <div className="text-[11px] text-zinc-400">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Card Copy: Clean unboxed metadata + title + concise summary */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                      </div>

                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-zinc-950 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-zinc-100 pt-4 text-xs font-medium text-zinc-500">
                    {project.stack.join(' · ')}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
