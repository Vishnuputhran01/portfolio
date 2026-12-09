import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { portfolioData } from '../data';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, toggleTheme, onNavigate, onOpenShell }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((i) => i.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate?.(`#${id}`);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/80 py-3 shadow-sm backdrop-blur-xl dark:border-slate-800/70 dark:bg-[#050811]/80'
          : 'bg-transparent py-5'
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        {/* Brand Monogram */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="group flex items-center gap-2.5 focus-visible:rounded-lg"
          aria-label="Vishnuputhran R home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/40 bg-slate-900 font-display text-sm font-bold tracking-tight text-white shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-transform group-hover:scale-105 dark:bg-[#0a0f1e]">
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              {portfolioData.meta.initials}
            </span>
          </span>
          <span className="hidden font-mono text-xs font-medium text-slate-600 dark:text-slate-300 sm:inline-block">
            vishnuputhran<span className="text-cyan-500">.dev</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/60 px-2 py-1 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/50 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-cyan-500/15 ring-1 ring-cyan-500/40 dark:bg-cyan-400/15 dark:ring-cyan-400/35"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenShell}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white/70 px-2.5 py-1.5 font-mono text-[11px] text-slate-600 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300 lg:inline-flex"
            title="Tip: try typing 'sudo' anywhere or click to open terminal"
            aria-label="Open security shell Easter egg"
          >
            <Terminal className="h-3.5 w-3.5 text-cyan-500" />
            <span>sudo</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-[#050811]/95 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    activeSection === item.id
                      ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
