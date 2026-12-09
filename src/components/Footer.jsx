import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data';
import MagneticButton from './MagneticButton';

export default function Footer({ onScrollTop, onPreview404 }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 py-8 dark:border-slate-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400 sm:justify-start">
          <span className="font-mono">
            © {year} {portfolioData.meta.fullName}
          </span>
          <span className="hidden sm:inline">·</span>
          <span className="font-mono text-[11px] text-slate-500">
            Built with React, Three.js, GSAP &amp; Framer Motion
          </span>
          <button
            type="button"
            onClick={onPreview404}
            className="font-mono text-[11px] text-cyan-600 underline-offset-4 hover:underline dark:text-cyan-400"
          >
            /404
          </button>
        </div>

        <MagneticButton
          type="button"
          onClick={onScrollTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2 font-mono text-xs font-medium text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </MagneticButton>
      </div>
    </footer>
  );
}
