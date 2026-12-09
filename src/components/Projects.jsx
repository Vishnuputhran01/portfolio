import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lock,
  Maximize2,
  X,
} from 'lucide-react';
import { portfolioData } from '../data';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

function TiltProjectCard({ project, index, onOpen }) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotionPreference();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 9,
      rotateY: (px - 0.5) * 9,
    });
    setGlowPos({ x: px * 100, y: py * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ perspective: 1100 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition:
            tilt.rotateX === 0 && tilt.rotateY === 0
              ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 0.1s ease-out',
        }}
        className="glass-card gradient-border-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 shadow-lg"
      >
        {/* Dynamic spotlight glow on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(380px circle at ${glowPos.x}% ${glowPos.y}%, rgba(34, 211, 238, 0.12), transparent 60%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative z-10">
          {/* Header meta */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
              <Lock className="h-3 w-3" />
              {project.category}
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {project.date}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.summary}
          </p>

          {/* Tech badges */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((badge) => (
              <span
                key={badge}
                className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Bullet highlights */}
          <ul className="mt-5 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {project.highlights.slice(0, 3).map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions footer */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-violet-500/50 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-violet-400/40 dark:hover:text-violet-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Demo / Specs</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-cyan-600 transition hover:text-cyan-500 dark:text-cyan-300"
            aria-label={`Inspect ${project.title} architecture details`}
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card gradient-border-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-[#090f20] dark:text-slate-100 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-cyan-500/50 hover:text-cyan-500 dark:border-slate-700 dark:text-slate-400"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full bg-cyan-500/15 px-3 py-0.5 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300">
                {project.category}
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {project.date}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.summary}
            </p>

            {/* Architecture Note */}
            <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                <Layers className="h-4 w-4" />
                <span>Architecture Overview</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {project.architecture}
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Implementation Highlights
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Security Controls */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Security &amp; Reliability Controls
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.securityControls.map((ctrl) => (
                  <span
                    key={ctrl}
                    className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 font-mono text-xs text-violet-700 dark:text-violet-300"
                  >
                    {ctrl}
                  </span>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyber-gradient px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110"
              >
                <Github className="h-4 w-4" />
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            {projects.badge}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {projects.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {projects.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.items.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
