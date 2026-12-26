import { useEffect, useState } from 'react';

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: 'change', listener: () => void) => void;
  removeEventListener?: (type: 'change', listener: () => void) => void;
}

interface GlassCapability {
  canUseWebGLGlass: boolean;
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

function detectDesktopHardwareWebGL2(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  if (isSlowOrSaveDataConnection()) {
    return false;
  }

  // Strictly gate WebGL2 liquid-glass to desktop / fine-pointer devices (>= 1024px)
  // so mobile & tablet touch scrolling stays locked at 60-120fps with zero 250KB WebGL overhead.
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  if (isCoarsePointer || window.innerWidth < 1024) {
    return false;
  }

  const nav = navigator as Navigator & { deviceMemory?: number };
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', {
      powerPreference: 'default',
      failIfMajorPerformanceCaveat: true,
    });
    if (!gl) return false;

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = String(
        gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? ''
      ).toLowerCase();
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

/**
 * SSR-safe capability hook:
 * - Initializes to `{ canUseWebGLGlass: false }` for zero hydration mismatches.
 * - Keeps WebGL2 off on mobile/touch/slow-network devices (instant CSS glass at 60fps).
 * - On capable desktops, defers the WebGL2 probe + liquid-glass chunk load until first
 *   user interaction OR browser idle (`requestIdleCallback`, max 1600ms) so LCP/FCP is never blocked.
 */
export function useGlassCapability(): GlassCapability {
  const [state, setState] = useState<GlassCapability>({
    canUseWebGLGlass: false,
    prefersReducedMotion: false,
    isDesktop: false,
  });

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const conn = (navigator as Navigator & { connection?: NetworkInfoLike }).connection;

    let unlocked = false;
    let gpuOk: boolean | null = null;
    let idleId = 0;
    let fallbackTimer = 0;

    const sync = () => {
      const reduced = reducedMq.matches;
      const desktop = desktopMq.matches;
      const slow = isSlowOrSaveDataConnection();
      if (unlocked && gpuOk === null && !reduced && desktop && !slow) {
        gpuOk = detectDesktopHardwareWebGL2();
      }
      setState({
        canUseWebGLGlass: unlocked && !reduced && desktop && !slow && gpuOk === true,
        prefersReducedMotion: reduced,
        isDesktop: desktop,
      });
    };

    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      cleanupUnlockListeners();
      sync();
    };

    const interactionEvents = ['pointermove', 'pointerdown', 'keydown', 'scroll'] as const;
    const cleanupUnlockListeners = () => {
      for (const evt of interactionEvents) {
        window.removeEventListener(evt, unlock);
      }
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId) {
        win.cancelIdleCallback?.(idleId);
        idleId = 0;
      }
      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = 0;
      }
    };

    // Immediate non-WebGL state sync (isDesktop + prefersReducedMotion)
    sync();

    if (desktopMq.matches && !reducedMq.matches && !isSlowOrSaveDataConnection()) {
      for (const evt of interactionEvents) {
        window.addEventListener(evt, unlock, { passive: true, once: true });
      }
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(unlock, { timeout: 1600 });
      } else {
        fallbackTimer = window.setTimeout(unlock, 1200);
      }
    }

    reducedMq.addEventListener('change', sync);
    desktopMq.addEventListener('change', sync);
    conn?.addEventListener?.('change', sync);

    return () => {
      cleanupUnlockListeners();
      reducedMq.removeEventListener('change', sync);
      desktopMq.removeEventListener('change', sync);
      conn?.removeEventListener?.('change', sync);
    };
  }, []);

  return state;
}
