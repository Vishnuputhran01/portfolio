import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Server, ShieldCheck, Wrench } from 'lucide-react';
import { portfolioData } from '../data';

const ICON_MAP = {
  Code2,
  Server,
  Database,
  ShieldCheck,
  Wrench,
  Cpu,
};

const MARQUEE_TOKENS = [
  'Java',
  'Node.js',
  'Express.js',
  'MySQL',
  'MongoDB',
  'JWT Auth',
  'Twilio MFA',
  'JDBC',
  'Multithreading',
  'Rate Limiting',
  'Fraud Detection',
  'Audit Logging',
  'bcrypt',
  'Functional Programming',
  'Distributed Systems',
];

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            {skills.badge}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {skills.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {skills.subtitle}
          </p>
        </motion.div>

        {/* Subtle Tech Marquee */}
        <div
          className="relative mt-10 overflow-hidden rounded-xl border border-slate-200/80 bg-white/60 py-3 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-900/40"
          aria-hidden="true"
        >
          <div className="flex w-max animate-marquee gap-6 whitespace-nowrap px-4">
            {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, i) => (
              <span
                key={`${token}-${i}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                {token}
              </span>
            ))}
          </div>
        </div>

        {/* Grouped Skill Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.categories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card gradient-border-card group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-slate-950 shadow-sm transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-xl border border-slate-200/70 bg-slate-50/70 px-3.5 py-2.5 transition-colors group-hover:border-cyan-500/20 dark:border-slate-800/80 dark:bg-slate-950/50 dark:group-hover:border-cyan-400/25"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                          {item.name}
                        </span>
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
