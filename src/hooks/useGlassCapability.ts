import { useEffect, useState } from 'react';

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: 'change', listener: () => void) => void;
  removeEventListener?: (type: 'change', listener: () => void) => void;
}

interface GlassCapability {
  canUseWebGLGlass: boolean;
  canPlayAmbientVideo: boolean;
  prefersReducedMotion: boolean;
  isDesktop: boolean;
}

function isSlowOrSaveDataConnection(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkInfoLike }).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  if (
    conn.effectiveType === 'slow-2g' ||
    conn.effectiveType === '2g' ||
    conn.effectiveType === '3g'
  ) {
    return true;
  }
  return false;
}

function detectWebGL2AndGpu(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: NetworkInfoLike;
  };
  if (nav.connection?.saveData) {
    return false;
  }

  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const isSmallScreen = window.innerWidth < 768;

  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) {
    return false;
  }
  if (
    (isCoarsePointer || isSmallScreen) &&
    typeof nav.hardwareConcurrency === 'number' &&
    nav.hardwareConcurrency <= 4
  ) {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', {
      powerPreference: 'default',
      failIfMajorPerformanceCaveat: true,
    });
    if (!gl) {
      return false;
    }

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? '').toLowerCase();
      if (
        renderer.includes('swiftshader') ||
        renderer.includes('llvmpipe') ||
        renderer.includes('software')
      ) {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return false;
      }
    }

    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function useGlassCapability(): GlassCapability {
  const [state, setState] = useState<GlassCapability>(() => {
    if (typeof window === 'undefined') {
      return {
        canUseWebGLGlass: false,
        canPlayAmbientVideo: false,
        prefersReducedMotion: false,
        isDesktop: true,
      };
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const slowConn = isSlowOrSaveDataConnection();
    const desktop = window.innerWidth >= 1024;
    return {
      canUseWebGLGlass: !reduced && detectWebGL2AndGpu(),
      canPlayAmbientVideo: !reduced && !slowConn,
      prefersReducedMotion: reduced,
      isDesktop: desktop,
    };
  });

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const conn = (navigator as Navigator & { connection?: NetworkInfoLike }).connection;
    const gpuOk = detectWebGL2AndGpu();

    const update = () => {
      const reduced = reducedMq.matches;
      const slowConn = isSlowOrSaveDataConnection();
      setState({
        canUseWebGLGlass: !reduced && gpuOk,
        canPlayAmbientVideo: !reduced && !slowConn,
        prefersReducedMotion: reduced,
        isDesktop: desktopMq.matches,
      });
    };

    update();
    reducedMq.addEventListener('change', update);
    desktopMq.addEventListener('change', update);
    conn?.addEventListener?.('change', update);
    return () => {
      reducedMq.removeEventListener('change', update);
      desktopMq.removeEventListener('change', update);
      conn?.removeEventListener?.('change', update);
    };
  }, []);

  return state;
}
