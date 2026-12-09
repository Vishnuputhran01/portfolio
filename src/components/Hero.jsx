import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, ShieldAlert } from 'lucide-react';
import { portfolioData } from '../data';
import HeroCanvas from './HeroCanvas';
import TypewriterRoles from './TypewriterRoles';
import MagneticButton from './MagneticButton';

export default function Hero({ theme, onNavigate }) {
  const { hero, meta, socials } = portfolioData;

  const iconForSocial = (name) => {
    if (name === 'GitHub') return <Github className="h-4 w-4" />;
    if (name === 'LinkedIn') return <Linkedin className="h-4 w-4" />;
    return <Mail className="h-4 w-4" />;
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Interactive 3D Particle/Network Canvas */}
      <HeroCanvas theme={theme} />

      {/* Subtle Radial Vignettes */}
      <div
        className="pointer-events-none absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-cyan-500/15 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-96 w-96 rounded-full bg-violet-500/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Live-status strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-7 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-cyan-500/25 bg-white/75 px-3.5 py-1.5 text-xs backdrop-blur-md dark:border-cyan-400/20 dark:bg-slate-900/70"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-slate-700 dark:text-slate-300">
            <strong className="font-semibold text-cyan-600 dark:text-cyan-300">LIVE:</strong>{' '}
            Learning {meta.currentlyLearning.join(' · ')}
          </span>
          <span className="hidden h-3 w-px bg-slate-300 dark:bg-slate-700 sm:inline-block" />
          <span className="hidden font-mono text-[11px] text-slate-500 dark:text-slate-400 sm:inline-block">
            {meta.availability}
          </span>
        </motion.div>

        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400"
          >
            {hero.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl"
          >
            {hero.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-4 min-h-[2rem]"
          >
            <TypewriterRoles roles={hero.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-5 text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-200 sm:text-xl"
          >
            {hero.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base"
          >
            {hero.intro}
          </motion.p>

          {/* CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              as="a"
              href={hero.ctas.primary.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(hero.ctas.primary.href);
              }}
              className="group inline-flex items-center gap-2 rounded-xl bg-cyber-gradient px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_28px_rgba(34,211,238,0.28)] transition hover:brightness-110"
            >
              <span>{hero.ctas.primary.label}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={hero.ctas.secondary.href}
              download="Vishnuputhran_R_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition hover:border-cyan-500/60 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
            >
              <Download className="h-4 w-4" />
              <span>{hero.ctas.secondary.label}</span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href={hero.ctas.tertiary.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(hero.ctas.tertiary.href);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-white/60 dark:text-slate-300 dark:hover:border-slate-800 dark:hover:bg-slate-900/50"
            >
              <ShieldAlert className="h-4 w-4 text-violet-500 dark:text-violet-400" />
              <span>{hero.ctas.tertiary.label}</span>
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.name === 'Email' ? undefined : '_blank'}
                rel={social.name === 'Email' ? undefined : 'noopener noreferrer'}
                aria-label={`${social.name}: ${social.handle}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white/70 px-3 py-2 text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
              >
                {iconForSocial(social.name)}
                <span>{social.name}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
