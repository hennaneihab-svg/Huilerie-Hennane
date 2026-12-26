import { type ReactNode, useEffect, useRef, useState } from 'react';
import { MOTION, revealStyle, staggerDelay } from '@/lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  staggerIndex?: number;
  durationMs?: number;
}

/**
 * SSR-safe, one-shot GPU-accelerated scroll reveal (`transform` + `opacity` only).
 * Uses the unified Huilerie Hennane organic curve (`cubic-bezier(0.22, 1, 0.36, 1)`),
 * triggers strictly once (`once: true`), and disables motion under `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  className = '',
  delayMs = 0,
  staggerIndex = 0,
  durationMs = MOTION.durationMs,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'visible' | 'hidden' | 'revealed'>('visible');

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = node.getBoundingClientRect();
    // Keep above-the-fold content visible immediately (0ms LCP), animate below-the-fold sections once
    if (rect.top <= window.innerHeight * 0.94) return;

    setPhase('hidden');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase('revealed');
            observer.unobserve(entry.target);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const totalDelay = staggerDelay(staggerIndex, delayMs);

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
