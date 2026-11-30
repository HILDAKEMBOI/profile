import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SKILL_DOMAINS } from '../data/portfolioData';

export function SkillsSection() {
  const [expandedSkill, setExpandedSkill] = useState<string | null>('TypeScript & React 19');

  const toggleSkill = (name: string) => {
    setExpandedSkill((prev) => (prev === name ? null : name));
  };

  return (
    <section id="skills" className="border-b border-zinc-200 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-600">03. Technical Capabilities</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 text-balance md:text-4xl">
            Core stack, systems depth, and engineering craft.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Select any capability below to inspect production scope and architectural focus areas.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SKILL_DOMAINS.map((domain) => (
            <div
              key={domain.id}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6"
            >
              <div className="border-b border-zinc-200 pb-5">
                <h3 className="font-display text-lg font-semibold text-zinc-950">
                  {domain.index}. {domain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {domain.description}
                </p>
              </div>

              <div className="divide-y divide-zinc-200/80">
                {domain.items.map((item) => {
                  const isOpen = expandedSkill === item.name;
                  return (
                    <div key={item.name} className="py-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleSkill(item.name)}
                        className="flex min-h-[44px] w-full items-center justify-between gap-3 py-3 text-left transition-colors hover:text-blue-600 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-sm text-zinc-950">{item.name}</div>
                          <div className="mt-0.5 font-mono text-xs text-zinc-500 tabular-nums">
                            {item.scope}
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-blue-600' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <p className="pb-3 text-sm leading-relaxed text-zinc-600">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
