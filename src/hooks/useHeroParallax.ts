import { useEffect, type RefObject } from 'react';

/**
 * Gentle, organic GPU-accelerated floating parallax (`translate3d` only, no sudden zoom)
 * for the Hero bottles showcase. Automatically disabled on mobile (< 1024px)
 * and under `prefers-reduced-motion: reduce`.
 */
export function useHeroParallax(
  targetRef: RefObject<HTMLElement | null>,
  enabled: boolean
): void {
  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    if (!enabled) {
      el.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let rafId = 0;
    const maxOffset = -22;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const limit = Math.max(window.innerHeight, 640);
      if (scrollY <= limit) {
        const progress = Math.min(Math.max(scrollY / limit, 0), 1);
        const offset = Math.round(progress * maxOffset * 100) / 100;
        el.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    };

    const onScroll = () => {
      const limit = Math.max(window.innerHeight, 640);
      if (window.scrollY > limit + 120) return;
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
