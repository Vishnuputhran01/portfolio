import { useEffect, useRef, useState } from 'react';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const prefersReducedMotion = useReducedMotionPreference();
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let glowX = -100;
    let glowY = -100;
    let frameId;

    const onMouseMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!isVisible) setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = event.target;
      const interactive = target?.closest('a, button, [role="button"], input, textarea, [data-cursor="expand"]');
      setIsExpanded(Boolean(interactive));
    };

    const onMouseLeave = () => setIsVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      glowX += (mouseX - glowX) * 0.1;
      glowY += (mouseY - glowY) * 0.1;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${isExpanded ? 1.65 : 1})`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%) scale(${isExpanded ? 1.3 : 1})`;
      }
      frameId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(frameId);
    };
  }, [prefersReducedMotion, isExpanded, isVisible]);

  if (prefersReducedMotion) return null;

  return (
    <div
      className={`custom-cursor-layer pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Ambient glow trail */}
      <div
        ref={glowRef}
        className="fixed left-0 top-0 h-28 w-28 rounded-full bg-gradient-to-tr from-cyan-500/15 to-violet-500/15 blur-2xl transition-transform duration-200"
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 h-9 w-9 rounded-full border transition-[border-color,background-color] duration-200 ${
          isExpanded
            ? 'border-cyan-400/90 bg-cyan-400/10'
            : 'border-cyan-400/45 bg-transparent'
        }`}
      />
      {/* Precision center dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]"
      />
    </div>
  );
}
