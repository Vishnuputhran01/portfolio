import { ArrowLeft, ShieldOff } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function NotFound({ onGoHome }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-50 px-4 text-center text-slate-900 dark:bg-[#050811] dark:text-slate-100">
      <div className="bg-cyber-grid pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-cyan-500/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="glass-card gradient-border-card max-w-md rounded-2xl p-8 shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-500">
          <ShieldOff className="h-7 w-7" />
        </div>

        <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
          HTTP 404 // ROUTE_NOT_FOUND
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
          Endpoint Blocked
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The requested path is not mapped on this server. Return to the main portfolio interface to inspect projects and credentials.
        </p>

        <div className="mt-7 flex justify-center">
          <MagneticButton
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 rounded-xl bg-cyber-gradient px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </MagneticButton>
        </div>
      </div>
    </main>
  );
}
