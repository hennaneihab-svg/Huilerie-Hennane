import { type ReactNode, useEffect, useRef, useState } from 'react';
import { MOTION, revealStyle, staggerDelay } from '@/lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  staggerIndex?: number;
  durationMs?: number;
  /** Keep immediately visible (for above-the-fold Hero elements, 0ms LCP, zero reflow). */
  immediate?: boolean;
}

/**
 * SSR-safe, one-shot GPU-accelerated scroll reveal (`transform` + `opacity` only).
 * - Avoids permanent inline `transform: translate3d(0,0,0)` layers by clearing inline style
 *   once the transition finishes (prevents backdrop-filter isolation & WebGL dom-snapshot churn).
 * - Triggers strictly once (`once: true`) and disables motion under `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  className = '',
  delayMs = 0,
  staggerIndex = 0,
  durationMs = MOTION.durationMs,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'visible' | 'hidden' | 'revealed'>('visible');

  const totalDelay = staggerDelay(staggerIndex, delayMs);

  useEffect(() => {
    if (immediate) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let settleTimer = 0;
    let initialized = false;

    const finish = () => {
      if (settleTimer) {
        window.clearTimeout(settleTimer);
        settleTimer = 0;
      }
      setPhase('visible');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (!initialized) {
          initialized = true;
          // Already inside or above the viewport on first tick: keep visible immediately (0ms LCP)
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.94) {
            observer.disconnect();
            return;
          }
          setPhase('hidden');
          return;
        }

        if (entry.isIntersecting) {
          setPhase('revealed');
          observer.disconnect();
          settleTimer = window.setTimeout(finish, totalDelay + durationMs + 80);
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, [immediate, totalDelay, durationMs]);

  return (
    <div
      ref={ref}
      style={
        phase !== 'visible'
          ? revealStyle(phase === 'hidden', totalDelay, durationMs)
          : undefined
      }
      className={className}
    >
      {children}
    </div>
  );
}
