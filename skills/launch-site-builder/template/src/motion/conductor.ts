// Native scroll is the source of truth. The conductor turns scrollY into a
// fractional chapter value (e.g. 2.35) using positions measured by ScrollTrigger,
// and keeps two values: `target` (exact) and `smooth` (damped, camera only).
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTER_IDS, CUBE_SIZE, CAMERA_KEYS, mobilePose, type ChapterId } from '../content/chapters';
import { framingFor, prepareLayout, type Layout } from '../scene/state';
import { monotone, type Monotone } from './spline';

const LAMBDA = 5.2;
/** Tangent scale at each composed camera key: below 1 the camera lingers on the
 *  composed shot while its copy is read, then glides faster between shots. */
const DWELL = 0.5;
const DWELL_TILT = 0.65;

export interface ConductorState {
  /** Exact fractional chapter from scroll (DOM state, tests, accessibility). */
  target: number;
  /** Damped value for the camera and visuals. */
  smooth: number;
  chapterIndex: number;
  chapter: ChapterId;
  layout: Layout;
  /** Pixels scrolled past the last anchor (the footer). The cube rides up with the page. */
  tailPx: number;
}

export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export function createConductor() {
  const sections = CHAPTER_IDS.map((id) => document.getElementById(id)!);
  const anchors = new Array<number>(sections.length).fill(0);
  const state: ConductorState = {
    target: 0,
    smooth: 0,
    chapterIndex: 0,
    chapter: 'wake',
    layout: prepareLayout({ tiltBeatFraction: 0.75, mobile: false }),
    tailPx: 0,
  };

  let triggers: ScrollTrigger[] = [];
  let pin: ScrollTrigger | null = null;
  let reduce = false;
  let initialised = false;

  /** C1 scroll -> chapter curve (normal mode). Null in calm mode: linear there. */
  let curve: Monotone | null = null;

  function cAt(y: number) {
    if (curve) return curve(y);
    const n = anchors.length;
    if (y <= anchors[0]) return 0;
    for (let i = 0; i < n - 1; i++) {
      if (y < anchors[i + 1]) return i + (y - anchors[i]) / (anchors[i + 1] - anchors[i]);
    }
    return n - 1;
  }

  function chapterAt(y: number) {
    const probe = y + innerHeight / 2;
    let idx = 0;
    for (let i = 0; i < anchors.length; i++) if (anchors[i] <= probe) idx = i;
    return idx;
  }

  function measure() {
    const max = ScrollTrigger.maxScroll(window);
    const vh = innerHeight;
    for (let i = 0; i < sections.length; i++) anchors[i] = i === 1 && pin ? pin.start : (triggers[i]?.start ?? 0);
    anchors[0] = 0;
    anchors[anchors.length - 1] = Math.min(anchors[anchors.length - 1], max);
    for (let i = 1; i < anchors.length; i++) anchors[i] = Math.max(anchors[i], anchors[i - 1] + 1);

    const layout: Layout = { tiltBeatFraction: 0.75, mobile: innerWidth < 900 || vh > innerWidth * 1.1 };

    curve = null;
    if (pin) {
      const f = Math.min(1, Math.max(0.2, (pin.end - anchors[1]) / (anchors[2] - anchors[1])));
      layout.tiltBeatFraction = f;
      if (!reduce) curve = buildCurve(f, layout.mobile, vh);
    } else {
      // Calm mode: beats are stacked blocks. Fit f so the middle block's centre is b = 0.5.
      const mid = document.querySelector<HTMLElement>('.tilt__beat[data-beat="bedrock"]');
      if (mid) {
        const r = mid.getBoundingClientRect();
        const y = r.top + scrollY + r.height / 2 - vh / 2;
        const c = cAt(y);
        layout.tiltBeatFraction = Math.min(1, Math.max(0.2, (c - 1) / 0.5));
      }
    }

    // Front-facing shots: frame the cube in the free band above the copy.
    const fov = (k: number) => (layout.mobile ? mobilePose(CAMERA_KEYS[k]).fov : CAMERA_KEYS[k].desktop.fov);
    const heroCopy = document.querySelector<HTMLElement>('#wake .hero__title');
    const wlTitle = document.querySelector<HTMLElement>('#waitlist-title');
    const framing: Layout['framing'] = {};
    if (heroCopy) {
      const top = heroCopy.getBoundingClientRect().top + scrollY; // viewport top at scroll 0
      framing[0] = framingFor(top - 16, vh, fov(0), CUBE_SIZE);
    }
    if (wlTitle) {
      wlTop = wlTitle.getBoundingClientRect().top + scrollY - anchors[anchors.length - 1];
      wlFov = fov(CAMERA_KEYS.length - 1);
      minBand = layout.mobile ? 0.13 : 0.18;
      framing[CHAPTER_IDS.length - 1] = framingFor(wlTop - 16 - lastTail, vh, wlFov, CUBE_SIZE, 0, minBand);
    }
    layout.framing = framing;
    state.layout = prepareLayout(layout);
  }

  /**
   * One continuous camera move: knots sit where each chapter's copy is at rest
   * (the composed shot), not at section tops, and the curve is C1 in scroll, so
   * the camera never changes speed abruptly at a section boundary (sections have
   * very different heights, so a per-section linear map jumps in speed there).
   */
  function buildCurve(f: number, mobile: boolean, vh: number) {
    const xs: number[] = [0];
    const ys: number[] = [0];
    const k: number[] = [DWELL];
    const span = pin!.end - pin!.start;
    for (const b of [1 / 6, 3 / 6, 5 / 6]) {
      xs.push(pin!.start + b * span);
      ys.push(1 + b * f);
      k.push(DWELL_TILT);
    }
    const last = anchors.length - 1;
    for (let i = 2; i < last; i++) {
      // Desktop copy is centred (or sticky) in its section: it reads best halfway
      // through the part of the section taller than the viewport. Phones read the
      // copy as it arrives under the cube, at the section top.
      const extra = Math.max(0, anchors[i + 1] - anchors[i] - vh);
      xs.push(anchors[i] + (mobile ? 0 : extra / 2));
      ys.push(i);
      k.push(DWELL);
    }
    xs.push(anchors[last]);
    ys.push(last);
    k.push(0); // ease into the closing shot: past it the value holds, so arrive at zero speed
    for (let i = 1; i < xs.length; i++) xs[i] = Math.max(xs[i], xs[i - 1] + 1);
    return monotone(xs, ys, k);
  }

  // Past the last anchor the footer scrolls in and the heading rises: re-fit the
  // closing shot to the band that is left, so the cube never sits on the copy.
  let wlTop = 0;
  let wlFov = 22;
  /** Phones keep the closing cube whole in a smaller band rather than cropping it. */
  let minBand = 0.18;
  let lastTail = 0;
  function refitTail(tail: number) {
    if (Math.abs(tail - lastTail) < 0.5 || !state.layout.framing) return;
    lastTail = tail;
    state.layout.framing[CHAPTER_IDS.length - 1] = framingFor(wlTop - 16 - tail, innerHeight, wlFov, CUBE_SIZE, 0, minBand);
    prepareLayout(state.layout);
  }

  function setup(opts: { reduce: boolean; pin: ScrollTrigger | null }) {
    reduce = opts.reduce;
    pin = opts.pin;
    triggers = sections.map((el) => ScrollTrigger.create({ trigger: el, start: 'top top', refreshPriority: -10 }));
    ScrollTrigger.addEventListener('refresh', measure);
    return () => {
      ScrollTrigger.removeEventListener('refresh', measure);
      triggers.forEach((t) => t.kill());
      triggers = [];
      pin = null;
    };
  }

  function update(dt: number, y = scrollY) {
    state.target = cAt(y);
    state.tailPx = Math.max(0, y - anchors[anchors.length - 1]);
    refitTail(state.tailPx);
    state.chapterIndex = chapterAt(y);
    state.chapter = CHAPTER_IDS[state.chapterIndex];
    if (!initialised) {
      state.smooth = state.target;
      initialised = true;
    } else if (reduce) {
      // Calm mode: jump to the nearest composed camera key.
      // In-between keys (`at`) only shape the move; calm mode rests on composed shots.
      const pos = state.layout.positions!.filter((_, i) => CAMERA_KEYS[i].at === undefined);
      let best = pos[0];
      for (const p of pos) if (Math.abs(p - state.target) < Math.abs(best - state.target)) best = p;
      state.smooth = best;
    } else {
      state.smooth = damp(state.smooth, state.target, LAMBDA, Math.min(dt, 1 / 30));
      if (Math.abs(state.smooth - state.target) < 1e-4) state.smooth = state.target;
    }
    return state;
  }

  /** Scroll position where the tilt beat k (0..2) is centred. */
  function tiltBeatY(k: number) {
    if (pin) return pin.start + ((k + 0.5) / 3) * (pin.end - pin.start);
    const el = document.querySelector<HTMLElement>(`.tilt__beat[data-beat="${['kiro', 'bedrock', 'copilot'][k]}"]`);
    if (!el) return anchors[1];
    const r = el.getBoundingClientRect();
    return r.top + scrollY + r.height / 2 - innerHeight / 2;
  }

  return { state, setup, measure, update, anchors, tiltBeatY, cAt };
}

export type Conductor = ReturnType<typeof createConductor>;
