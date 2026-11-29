// Read-only state for Playwright (dev/test builds only; stripped from production
// because __TEST_HOOKS__ is false there and this module is never imported).

export interface TkmSnapshot {
  ready: boolean;
  chapter: string;
  progress: number;
  smooth: number;
  glow: number;
  /** Glow at the exact (undamped) scroll value. */
  glowTarget: number;
  account: string | null;
  packet: number;
  quality: string | null;
  fps: number;
  calls: number;
  triangles: number;
  dpr: number;
  bloom: boolean;
  shadows: boolean;
  lenis: boolean;
  reduce: boolean;
  live: boolean;
  fallback: boolean;
  wakeDone: boolean;
}

export function installTestHooks(get: () => TkmSnapshot) {
  Object.defineProperty(window, '__tkm', {
    configurable: true,
    get: () => Object.freeze({ ...get() }),
  });
}
