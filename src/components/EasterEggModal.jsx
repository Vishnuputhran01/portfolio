import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldAlert, Terminal, X } from 'lucide-react';

const AUDIT_LOGS = [
  '[00.012s] ELEVATION_REQUEST :: source=USER_TRIGGER -> verifying signature...',
  '[00.084s] AUTH_CHECK        :: JWT rotation + bcrypt salt rounds=12 [VERIFIED]',
  '[00.145s] LEDGER_AUDIT      :: SecureBank ACID isolation -> 0 orphan writes',
  '[00.219s] WORKER_POOL       :: TaskFlow synchronized priority queue [HEALTHY]',
  '[00.302s] FRAUD_ENGINE      :: Velocity anomalies = 0 | Risk score = 0.02 (PASS)',
  '[00.388s] ROOT_SHELL        :: Welcome, visitor. Access level: READ_ONLY_ADMIN.',
];

export default function EasterEggModal({ isOpen, triggerSource, onClose }) {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setVisibleLines(0);
      return undefined;
    }

    const timers = AUDIT_LOGS.map((_, index) =>
      setTimeout(() => setVisibleLines(index + 1), (index + 1) * 180)
    );

    return () => timers.forEach(clearTimeout);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Security audit console"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-cyan-400/50 bg-[#040812] text-cyan-100 shadow-[0_0_50px_rgba(34,211,238,0.22)]"
          >
            <div className="flex items-center justify-between border-b border-cyan-500/25 bg-cyan-950/30 px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                <ShieldAlert className="h-4 w-4 text-emerald-400" />
                <span>SUDO // {triggerSource || 'SECURITY_CONSOLE'}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close security console"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 font-mono text-xs leading-relaxed sm:p-6">
              <div className="mb-3 flex items-center gap-2 text-emerald-400">
                <Terminal className="h-4 w-4" />
                <span>$ sudo ./inspect-backend-integrity.sh</span>
              </div>

              <div className="space-y-2 rounded-xl border border-slate-800 bg-black/60 p-4">
                {AUDIT_LOGS.slice(0, visibleLines).map((line) => (
                  <p key={line} className="text-slate-200">
                    <span className="text-cyan-400">&gt;</span> {line}
                  </p>
                ))}
                {visibleLines < AUDIT_LOGS.length && (
                  <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400" />
                )}
              </div>

              <div className="mt-5 flex items-center justify-between text-[11px] text-slate-400">
                <span>Press ESC or click outside to exit root view.</span>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-cyan-300 hover:bg-cyan-500/20"
                >
                  exit(0)
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
