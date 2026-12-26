import type { CSSProperties } from 'react';

/**
 * Single organic motion system for Huilerie Hennane.
 * Slow, fluid, oil-like easing with zero bounce, zero blink, and GPU-only properties (`transform`, `opacity`).
 */
export const MOTION = {
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  durationMs: 750,
  durationFastMs: 650,
  durationSlowMs: 850,
  staggerMs: 80,
  translateYPx: 20,
} as const;

export function staggerDelay(index: number, baseMs = 0): number {
  return Math.max(0, baseMs + index * MOTION.staggerMs);
}

export function revealStyle(
  hidden: boolean,
  delayMs = 0,
  durationMs: number = MOTION.durationMs
): CSSProperties {
  return {
    transitionProperty: 'transform, opacity',
    transitionDuration: `${durationMs}ms`,
    transitionTimingFunction: MOTION.ease,
    transitionDelay: `${delayMs}ms`,
    transform: hidden
      ? `translate3d(0, ${MOTION.translateYPx}px, 0)`
      : 'translate3d(0, 0, 0)',
    opacity: hidden ? 0 : 1,
    willChange: hidden ? 'transform, opacity' : 'auto',
  };
}
