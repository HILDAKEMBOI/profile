import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, User } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-zinc-200 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-12 md:pt-16 md:pb-16">
        {/* Two-column asymmetric split with matched height */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <p className="text-sm font-medium text-zinc-600">
                {PORTFOLIO_OWNER.role}
                <span aria-hidden="true" className="mx-2 text-zinc-400">
                  ·
                </span>
                <span>{PORTFOLIO_OWNER.location}</span>
              </p>

              <h1
                className="mt-6 font-display font-bold tracking-tight text-zinc-950 text-balance"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)', lineHeight: 1.06 }}
              >
                {PORTFOLIO_OWNER.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 md:text-lg">
                {PORTFOLIO_OWNER.lead}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#biography"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 py-2 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:text-blue-600 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-sm"
              >
                <span>Read Biography</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 lg:min-h-[480px]">
              {!imgError ? (
                <img
                  src={PORTFOLIO_OWNER.portrait}
                  alt={PORTFOLIO_OWNER.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 p-8 text-center">
                  <User className="h-12 w-12 text-zinc-400" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-zinc-800">
                    {PORTFOLIO_OWNER.name}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">{PORTFOLIO_OWNER.role}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column metric strip directly below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 md:grid-cols-4 md:gap-8">
          {PORTFOLIO_OWNER.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-mono text-2xl font-medium tracking-tight text-zinc-950 tabular-nums md:text-3xl">
                {metric.value}
              </span>
              <span className="mt-1.5 text-sm text-zinc-600">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle architectural marquee divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-zinc-200 bg-white py-3 text-xs font-medium text-zinc-500 select-none"
      >
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
              <span>Selected Works</span>
              <span className="text-zinc-300">·</span>
              <span>System Architecture</span>
              <span className="text-zinc-300">·</span>
              <span>Design Engineering</span>
              <span className="text-zinc-300">·</span>
              <span>Distributed Backends</span>
              <span className="text-zinc-300">·</span>
              <span>Developer Tooling</span>
              <span className="text-zinc-300">·</span>
              <span>Accessibility &amp; Performance</span>
              <span className="text-zinc-300">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
