import { useEffect, type RefObject } from 'react';

/**
 * Subtle GPU-accelerated vertical parallax (`translate3d`) for the Hero backdrop.
 * Automatically disabled on mobile (< 1024px) and under `prefers-reduced-motion: reduce`.
 */
export function useHeroParallax(
  targetRef: RefObject<HTMLElement | null>,
  enabled: boolean
): void {
  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    if (!enabled) {
      el.style.transform = 'translate3d(0, 0, 0) scale(1)';
      return;
    }

    let rafId = 0;
    const maxOffset = 28;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const limit = Math.max(window.innerHeight, 600);
      if (scrollY <= limit) {
        const progress = Math.min(Math.max(scrollY / limit, 0), 1);
        const offset = Math.round(progress * maxOffset * 100) / 100;
        el.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      el.style.transform = '';
    };
  }, [targetRef, enabled]);
}
