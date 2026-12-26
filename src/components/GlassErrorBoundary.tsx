import {
  Component,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';

// Shared singleton scroll-activity detector (1 single passive listener for the entire page)
let scrolling = false;
let scrollTimer = 0;
const scrollListeners = new Set<() => void>();

function notifyScrollListeners() {
  for (const listener of scrollListeners) {
    listener();
  }
}

function handleWindowScroll() {
  if (!scrolling) {
    scrolling = true;
    notifyScrollListeners();
  }
  if (scrollTimer) {
    window.clearTimeout(scrollTimer);
  }
  scrollTimer = window.setTimeout(() => {
    scrollTimer = 0;
    scrolling = false;
    notifyScrollListeners();
  }, 150);
}

/**
 * Returns `true` while the user is actively scrolling, then resets to `false`
 * 150ms after scroll stops. Used to pause `live` WebGL DOM re-captures during scroll.
 */
export function useIsScrolling(): boolean {
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onChange = () => setIsScrolling(scrolling);
    if (scrollListeners.size === 0) {
      window.addEventListener('scroll', handleWindowScroll, { passive: true });
    }
    scrollListeners.add(onChange);
    return () => {
      scrollListeners.delete(onChange);
      if (scrollListeners.size === 0) {
        window.removeEventListener('scroll', handleWindowScroll);
        if (scrollTimer) {
          window.clearTimeout(scrollTimer);
          scrollTimer = 0;
        }
        scrolling = false;
      }
    };
  }, []);

  return isScrolling;
}

interface GlassErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface GlassErrorBoundaryState {
  hasError: boolean;
}

/**
 * Isolates WebGL2 / liquid-glass controls so any shader or context failure
 * falls back silently to lightweight CSS glass (`backdrop-filter`) without crashing the page.
 */
export class GlassErrorBoundary extends Component<
  GlassErrorBoundaryProps,
  GlassErrorBoundaryState
> {
  state: GlassErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): GlassErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Silent graceful degradation to CSS fallback
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface GlassSafeProps {
  enabled: boolean;
  fallback: ReactNode;
  children: ReactNode;
  /** Keep mounted without viewport gating (for always-visible fixed headers). */
  alwaysActive?: boolean;
  /** Optional class on the IntersectionObserver wrapper (e.g. `h-full w-full`). */
  className?: string;
}

/**
 * Progressive, viewport-aware WebGL2 wrapper:
 * 1. Renders the CSS fallback during SSR and initial hydration (zero hydration mismatches).
 * 2. Uses IntersectionObserver (`rootMargin: '200px'`) to pause/unmount off-screen WebGL2
 *    views so only visible `liquid-glass` controls run in `requestAnimationFrame`.
 * 3. Wraps lazy-loaded WebGL2 chunks in Suspense + ErrorBoundary for instant first paint.
 */
export function GlassSafe({
  enabled,
  fallback,
  children,
  alwaysActive = false,
  className,
}: GlassSafeProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(alwaysActive);

  useEffect(() => {
    if (!enabled) return;
    if (alwaysActive) {
      setInView(true);
      return;
    }
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
      },
      { rootMargin: '200px 0px 200px 0px', threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, alwaysActive]);

  const active = enabled && inView;

  if (alwaysActive) {
    if (!active) return <>{fallback}</>;
    return (
      <GlassErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>{children}</Suspense>
      </GlassErrorBoundary>
    );
  }

  return (
    <div ref={hostRef} className={className ?? 'contents'}>
      {active ? (
        <GlassErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>{children}</Suspense>
        </GlassErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
