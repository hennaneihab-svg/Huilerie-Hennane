import { Component, type ErrorInfo, type ReactNode } from 'react';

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
}

/**
 * Renders the CSS fallback during SSR and first hydration pass (preventing hydration mismatches),
 * then progressively mounts the WebGL2 liquid-glass control inside a dedicated ErrorBoundary.
 */
export function GlassSafe({ enabled, fallback, children }: GlassSafeProps) {
  if (!enabled) {
    return <>{fallback}</>;
  }
  return <GlassErrorBoundary fallback={fallback}>{children}</GlassErrorBoundary>;
}
