import {
  Component,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';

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
  /** Mount immediately after hydration without waiting for IntersectionObserver. */
  alwaysActive?: boolean;
  /** Layout class on the IntersectionObserver wrapper (must have a layout box, never `contents`). */
  className?: string;
}

/**
 * Progressive, mount-once WebGL2 wrapper:
 * 1. Renders the CSS fallback during SSR and initial hydration (zero hydration mismatches).
 * 2. Defers off-screen first mount via IntersectionObserver (`once: true`, disconnects immediately),
 *    so WebGL views are NEVER repeatedly destroyed and recreated during scroll.
 * 3. Wraps lazy-loaded WebGL2 chunks in Suspense + ErrorBoundary.
 */
export function GlassSafe({
  enabled,
  fallback,
  children,
  alwaysActive = false,
  className,
}: GlassSafeProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(alwaysActive);

  useEffect(() => {
    if (!enabled || mounted) return;
    if (alwaysActive) {
      setMounted(true);
      return;
    }
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMounted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px 250px 0px', threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, alwaysActive, mounted]);

  const active = enabled && mounted;

  if (alwaysActive) {
    if (!active) return <>{fallback}</>;
    return (
      <GlassErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>{children}</Suspense>
      </GlassErrorBoundary>
    );
  }

  return (
    <div ref={hostRef} className={className ?? 'block w-full'}>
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
