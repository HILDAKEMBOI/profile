import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div className="text-sm text-zinc-600">
          <span className="font-display font-semibold text-zinc-950">{PORTFOLIO_OWNER.name}</span>
          <span aria-hidden="true" className="mx-2 text-zinc-400">
            ·
          </span>
          <span>© 2026</span>
          <span aria-hidden="true" className="mx-2 text-zinc-400">
            ·
          </span>
          <span>Nairobi &amp; Remote</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
          <a href="#biography" className="hover:text-zinc-950 transition-colors whitespace-nowrap">
            Biography
          </a>
          <a href="#projects" className="hover:text-zinc-950 transition-colors whitespace-nowrap">
            Projects
          </a>
          <a href="#skills" className="hover:text-zinc-950 transition-colors whitespace-nowrap">
            Skills
          </a>
          <a href="#profiles" className="hover:text-zinc-950 transition-colors whitespace-nowrap">
            Profiles
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-medium text-zinc-900 hover:text-blue-600 transition-colors whitespace-nowrap"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
