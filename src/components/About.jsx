import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import { portfolioData } from '../data';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

function CountUpStat({ value, decimals = 0, suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotionPreference();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!inView) return undefined;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return undefined;
    }

    const duration = 1200;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, prefersReducedMotion]);

  return (
    <div
      ref={ref}
      className="glass-card gradient-border-card rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        <span className="bg-gradient-to-r from-cyan-500 to-violet-500 bg-clip-text text-transparent dark:from-cyan-400 dark:to-violet-400">
          {decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue)}
          {suffix}
        </span>
      </div>
      <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">{label}</p>
    </div>
  );
}

function TerminalAboutWidget({ commands }) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [activeIndex, setActiveIndex] = useState(0);
  const [typedCmd, setTypedCmd] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);

  const activeEntry = commands[activeIndex];

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedCmd(activeEntry.cmd);
      setShowOutput(true);
      return undefined;
    }

    setTypedCmd('');
    setShowOutput(false);

    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      setTypedCmd(activeEntry.cmd.slice(0, idx));
      if (idx >= activeEntry.cmd.length) {
        clearInterval(interval);
        setTimeout(() => setShowOutput(true), 160);
      }
    }, 48);

    return () => clearInterval(interval);
  }, [activeEntry.cmd, activeIndex, replaySeed, prefersReducedMotion]);

  return (
    <div className="glass-card gradient-border-card overflow-hidden rounded-2xl shadow-xl">
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-100/80 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            <TerminalIcon className="h-3 w-3 text-cyan-500" />
            vishnu@sec-node:~
          </span>
        </div>

        <button
          type="button"
          onClick={() => setReplaySeed((s) => s + 1)}
          className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] text-slate-500 transition hover:bg-slate-200 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-cyan-300"
          aria-label="Replay terminal command"
        >
          <RotateCcw className="h-3 w-3" />
          <span>replay</span>
        </button>
      </div>

      {/* Command Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200/70 bg-slate-50/70 px-4 py-2 dark:border-slate-800/70 dark:bg-slate-900/40">
        {commands.map((item, idx) => (
          <button
            key={item.cmd}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
              idx === activeIndex
                ? 'bg-cyan-500/15 text-cyan-700 ring-1 ring-cyan-500/40 dark:text-cyan-300'
                : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            $ {item.cmd}
          </button>
        ))}
      </div>

      {/* Terminal Body */}
      <div className="min-h-[176px] bg-slate-950 p-5 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
        <div className="flex items-center gap-2 text-cyan-400">
          <span className="text-violet-400">vr@backend</span>
          <span className="text-slate-500">:~$</span>
          <span>{typedCmd}</span>
          {!showOutput && (
            <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400" aria-hidden="true" />
          )}
        </div>

        {showOutput && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-3 space-y-1.5 text-slate-300"
          >
            {activeEntry.output.map((line) => (
              <p key={line} className="break-words">
                {line}
              </p>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="grid gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Column: Narrative + Stats */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              {about.badge}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {about.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            {/* Count-up Stats Grid */}
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-2">
              {about.stats.map((stat) => (
                <CountUpStat key={stat.label} {...stat} />
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Terminal Widget */}
          <div className="lg:col-span-6 lg:pt-8">
            <TerminalAboutWidget commands={about.terminalCommands} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
