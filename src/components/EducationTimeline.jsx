import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

gsap.registerPlugin(ScrollTrigger);

export default function EducationTimeline() {
  const { education } = portfolioData;
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    if (!section || !path) return undefined;

    if (prefersReducedMotion) {
      path.style.strokeDashoffset = '0';
      return undefined;
    }

    const ctx = gsap.context(() => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          end: 'bottom 65%',
          scrub: 0.7,
        },
      });

      gsap.from('.timeline-card', {
        opacity: 0,
        x: 24,
        duration: 0.65,
        stagger: 0.18,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="education" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            {education.badge}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {education.heading}
          </h2>
        </div>

        <div className="relative mt-12 pl-10 sm:pl-14">
          {/* GSAP SVG Line-Drawing Track */}
          <svg
            className="pointer-events-none absolute bottom-4 left-3 top-2 h-[calc(100%-24px)] w-4 sm:left-5"
            viewBox="0 0 16 400"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="timelineLineGrad" x1="0" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            {/* Background guide line */}
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="400"
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-800"
              strokeWidth="2"
            />
            {/* Animated drawing line */}
            <path
              ref={pathRef}
              d="M8 0 L8 400"
              stroke="url(#timelineLineGrad)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-8">
            {education.items.map((item) => (
              <div key={item.title} className="timeline-card relative">
                {/* Timeline node */}
                <span
                  className="absolute -left-[34px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-400 bg-white shadow-[0_0_12px_rgba(34,211,238,0.55)] dark:bg-[#050811] sm:-left-[42px]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-violet-500" />
                </span>

                <div className="glass-card gradient-border-card rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cyan-600 dark:text-cyan-300">
                      <GraduationCap className="h-4 w-4" />
                      {item.period}
                    </span>
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                      {item.highlight}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {item.institution}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
