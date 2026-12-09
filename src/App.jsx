import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';

import { useTheme } from './hooks/useTheme';
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference';
import { useEasterEgg } from './hooks/useEasterEgg';

import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import EducationTimeline from './components/EducationTimeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import EasterEggModal from './components/EasterEggModal';
import NotFound from './components/NotFound';

gsap.registerPlugin(ScrollTrigger);

function isKnownHomePath(pathname) {
  return pathname === '/' || pathname === '/index.html';
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotionPreference();
  const { triggered, triggerSource, closeEasterEgg, openEasterEgg } = useEasterEgg();
  const lenisRef = useRef(null);

  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const redirected = sessionStorage.getItem('vr-spa-redirect');
      if (redirected) {
        sessionStorage.removeItem('vr-spa-redirect');
        window.history.replaceState(null, '', redirected);
        return !isKnownHomePath(new URL(redirected, window.location.origin).pathname);
      }
    } catch {
      // Ignore storage errors
    }
    return !isKnownHomePath(window.location.pathname);
  });

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setIsNotFound(!isKnownHomePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (isNotFound || prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isNotFound, prefersReducedMotion]);

  const handleNavigate = useCallback((href) => {
    if (!href?.startsWith('#')) return;
    const targetId = href.slice(1);
    const el = document.getElementById(targetId);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, [prefersReducedMotion]);

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, [prefersReducedMotion]);

  const handlePreview404 = useCallback(() => {
    window.history.pushState(null, '', '/404');
    setIsNotFound(true);
    window.scrollTo(0, 0);
  }, []);

  const handleGoHome = useCallback(() => {
    window.history.pushState(null, '', '/');
    setIsNotFound(false);
    window.scrollTo(0, 0);
  }, []);

  if (isNotFound) {
    return (
      <MotionConfig reducedMotion="user">
        <CustomCursor />
        <NotFound onGoHome={handleGoHome} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050811] dark:text-slate-100">
        {/* Background cyber grid */}
        <div className="bg-cyber-grid pointer-events-none fixed inset-0 -z-20" aria-hidden="true" />

        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <Preloader />
        <CustomCursor />
        <ScrollProgress />

        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          onNavigate={handleNavigate}
          onOpenShell={openEasterEgg}
        />

        <main id="main-content">
          <Hero theme={theme} onNavigate={handleNavigate} />
          <About />
          <Skills />
          <Projects />
          <Achievements />
          <EducationTimeline />
          <Contact />
        </main>

        <Footer onScrollTop={handleScrollTop} onPreview404={handlePreview404} />

        <EasterEggModal
          isOpen={triggered}
          triggerSource={triggerSource}
          onClose={closeEasterEgg}
        />
      </div>
    </MotionConfig>
  );
}
