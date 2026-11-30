import { useState } from 'react';
import { FileText, X } from 'lucide-react';
import { BIOGRAPHY_CONTENT, PORTFOLIO_OWNER } from '../data/portfolioData';

export function BiographySection() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="biography" className="border-b border-zinc-200 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Narrative Biography */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-600">01. Biography</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 text-balance md:text-4xl">
              Craft grounded in systems thinking.
            </h2>

            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-zinc-600">
              {BIOGRAPHY_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6">
              {BIOGRAPHY_CONTENT.education.map((edu) => (
                <div key={edu.institution} className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-zinc-500 tabular-nums">
                    <span>{edu.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{edu.institution}</span>
                  </div>
                  <p className="font-semibold text-zinc-900">{edu.degree}</p>
                  <p className="text-sm text-zinc-600">{edu.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:border-zinc-300 hover:bg-zinc-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <FileText className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span>View Curriculum Vitae</span>
              </button>
            </div>
          </div>

          {/* Right column: Experience Timeline separated cleanly by hairline dividers */}
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-zinc-200 pb-4">
              <h3 className="font-display text-xl font-semibold text-zinc-950">
                Career Experience
              </h3>
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                2018 – 2026
              </span>
            </div>

            <div className="divide-y divide-zinc-200">
              {BIOGRAPHY_CONTENT.experience.map((item) => (
                <article key={item.organization} className="py-7 first:pt-6 last:pb-0">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <h4 className="font-display text-lg font-semibold text-zinc-950">
                      {item.role}
                    </h4>
                    <span className="font-mono text-xs font-medium text-zinc-500 tabular-nums whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-zinc-700">
                    {item.organization}
                    <span aria-hidden="true" className="mx-2 text-zinc-400">
                      ·
                    </span>
                    <span className="font-normal text-zinc-500">{item.location}</span>
                  </p>

                  <p className="mt-3 text-[15px] leading-relaxed text-zinc-600">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Printable / Readable CV Modal */}
      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5">
              <div>
                <h3 id="cv-modal-title" className="font-display text-2xl font-bold text-zinc-950">
                  {PORTFOLIO_OWNER.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  {PORTFOLIO_OWNER.role} · {PORTFOLIO_OWNER.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close curriculum vitae"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm text-zinc-700">
              <div>
                <h4 className="font-display text-base font-semibold text-zinc-950">Summary</h4>
                <p className="mt-2 leading-relaxed text-zinc-600">
                  {BIOGRAPHY_CONTENT.paragraphs[0]}
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-zinc-950">Experience</h4>
                <div className="mt-3 space-y-4">
                  {BIOGRAPHY_CONTENT.experience.map((exp) => (
                    <div key={exp.organization} className="border-t border-zinc-100 pt-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-semibold text-zinc-900">
                          {exp.role} — {exp.organization}
                        </span>
                        <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-1.5 text-zinc-600">{exp.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-zinc-950">Education</h4>
                {BIOGRAPHY_CONTENT.education.map((edu) => (
                  <div key={edu.institution} className="mt-2">
                    <p className="font-medium text-zinc-900">
                      {edu.degree} — {edu.institution} ({edu.period})
                    </p>
                    <p className="mt-1 text-zinc-600">{edu.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-end gap-3 border-t border-zinc-200 pt-5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 cursor-pointer"
              >
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                className="inline-flex min-h-[40px] items-center rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
