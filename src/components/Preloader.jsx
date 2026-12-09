import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export default function Preloader({ onComplete }) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [visible, setVisible] = useState(!prefersReducedMotion);
  const [stepIndex, setStepIndex] = useState(0);

  const bootLines = [
    'INIT_TLS_CONTEXT // OK',
    'VERIFY_LEDGER_INTEGRITY // OK',
    'MOUNT_VR_PORTFOLIO // READY',
  ];

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }

    const t1 = setTimeout(() => setStepIndex(1), 420);
    const t2 = setTimeout(() => setStepIndex(2), 840);
    const t3 = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1550);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050811] text-slate-100"
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center">
            {/* Ambient radial glow */}
            <div className="absolute -inset-12 rounded-full bg-gradient-to-r from-cyan-500/20 to-violet-500/20 blur-3xl" />

            {/* VR Monogram Draw-In SVG */}
            <svg
              viewBox="0 0 120 120"
              className="relative h-28 w-28"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="preloaderGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <motion.rect
                x="6"
                y="6"
                width="108"
                height="108"
                rx="24"
                stroke="url(#preloaderGrad)"
                strokeWidth="2.5"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
              />
              {/* Letter V */}
              <motion.path
                d="M27 38L44 82L61 38"
                stroke="url(#preloaderGrad)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
              />
              {/* Letter R */}
              <motion.path
                d="M68 82V38H85C91.5 38 95.5 42 95.5 48.2C95.5 53.8 91.8 57.6 85.8 58.6L96 82M68 59H84"
                stroke="#f8fafc"
                strokeWidth="5.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, delay: 0.3, ease: 'easeOut' }}
              />
            </svg>

            <div className="relative mt-6 flex flex-col items-center gap-1.5 font-mono text-xs text-cyan-300/90">
              <span className="tracking-widest">{bootLines[stepIndex]}</span>
              <div className="mt-2 h-0.5 w-44 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 to-violet-500"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.35, ease: 'easeInOut' }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete?.();
              }}
              className="mt-6 font-mono text-[11px] text-slate-400 underline-offset-4 hover:text-cyan-300 hover:underline"
            >
              Skip intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
