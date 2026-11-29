// Boot: styles, motion, DOM sections and the waitlist load first (small);
// Three.js and the world load right after first paint as a separate chunk.
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACCOUNTS, CHAPTER_IDS, type ChapterId } from './content/chapters';
import { createConductor } from './motion/conductor';
import { glowAt, glowCss } from './motion/glow';
import type { LenisHandle } from './motion/lenis';
import { prefersReduced, reduceQuery, snapFade } from './motion/reduced';
import { createGlowSection } from './motion/timelines/glow';
import { createPathSection } from './motion/timelines/path';
import { createRail } from './motion/timelines/rail';
import { createSpecs } from './motion/timelines/specs';
import { createTilt, type Tilt } from './motion/timelines/tilt';
import { playWake, scrollCue, showHeroText, type WakeState } from './motion/timelines/wake';
import { refillFlash } from './motion/timelines/waitlist';
import { detectTier } from './scene/quality';
import { packetAt } from './scene/state';
import type { World } from './scene/index';
import { initAccountSwitcher } from './ui/accountSwitcher';
import { initFaq } from './ui/faq';
import { goToHash, initNav, type ScrollToFn } from './ui/nav';
import { initWaitlistForm } from './ui/waitlist/form';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.8 });
ScrollTrigger.config({ ignoreMobileResize: true });

const dclTime = performance.now();
const root = document.documentElement;
const stage = document.querySelector<HTMLElement>('.stage')!;
const canvas = document.querySelector<HTMLCanvasElement>('.stage__canvas')!;
const posterSource = stage.querySelector<HTMLSourceElement>('source')!;
const posterImg = stage.querySelector<HTMLImageElement>('img')!;

const conductor = createConductor();
const glowSection = createGlowSection();
const pathSection = createPathSection();

let reduce = prefersReduced();
let lenis: LenisHandle | null = null;
let tilt: Tilt | null = null;
let world: World | null = null;
let live = false;
let fallback = false;
let wakeDone = false;
const wake: WakeState = { screen: 1, core: 1, pool: 1 };
const fx = { flash: 0 };

let resolveWake!: () => void;
const wakeFinished = new Promise<void>((r) => (resolveWake = r));
const markWakeDone = () => {
  if (wakeDone) return;
  wakeDone = true;
  resolveWake();
};

// ---------- Scrolling helper (Lenis when active, native otherwise) ----------
const scrollTo: ScrollToFn = (target, onDone) => {
  if (lenis) {
    lenis.lenis.scrollTo(target, { duration: 1.1, force: true, onComplete: () => onDone?.() });
    return;
  }
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY;
  window.scrollTo({ top: y, behavior: 'auto' });
  onDone?.();
};

// ---------- Media contexts: desktop / mobile / calm ----------
const mm = gsap.matchMedia();
const setupMotion = () => mm.add({ desktop: '(min-width: 900px)', mobile: '(max-width: 899px)', reduce: reduceQuery }, (ctx) => {
  const { mobile, reduce: r } = ctx.conditions as { mobile: boolean; reduce: boolean };
  reduce = r;
  root.classList.toggle('reduce', reduce);
  let active = true;

  tilt = createTilt({ reduce, mobile });
  const cleanupConductor = conductor.setup({ reduce, pin: tilt.pin });
  scrollCue(reduce);
  const specs = createSpecs({ reduce });
  const rail = createRail();

  if (!reduce) {
    // Lenis starts after the load moment (native scroll works meanwhile); loaded on demand.
    wakeFinished
      .then(() => import('./motion/lenis'))
      .then(({ createLenis }) => {
        if (active && !lenis) lenis = createLenis();
      });
  }
  // ScrollTrigger refreshes itself on `load`; only re-measure here when a media
  // context changes later (resize across the breakpoint, motion preference).
  if (document.readyState === 'complete') ScrollTrigger.refresh();

  return () => {
    active = false;
    cleanupConductor();
    specs.kill();
    rail.kill();
    tilt?.kill();
    tilt = null;
    lenis?.destroy();
    lenis = null;
  };
});
// Motion setup (ScrollTrigger, pin, Lenis) runs in its own task right after first
// paint, so it does not extend the boot task (Total Blocking Time).
let motionReady = false;
requestAnimationFrame(() =>
  setTimeout(() => {
    setupMotion();
    motionReady = true;
    restoreScroll();
  }, 0),
);

// Scroll restoration is ours: the browser would restore the raw offset before the
// tilt pin adds its 300vh of spacing, landing in the wrong chapter after a reload.
history.scrollRestoration = 'manual';
const SCROLL_KEY = 'tkm:scroll';
addEventListener('pagehide', () => sessionStorage.setItem(SCROLL_KEY, String(scrollY)));
let restored = false;
function restoreScroll() {
  if (restored || !motionReady || document.readyState !== 'complete') return;
  restored = true;
  const saved = Number(sessionStorage.getItem(SCROLL_KEY));
  sessionStorage.removeItem(SCROLL_KEY);
  if (location.hash || !saved) return;
  ScrollTrigger.refresh();
  window.scrollTo(0, saved);
}

// ---------- UI ----------
initFaq(() => reduce);
initNav(scrollTo);
initAccountSwitcher({
  radios: [...document.querySelectorAll<HTMLInputElement>('#tilt input[name="account"]')],
  order: [...ACCOUNTS],
  scrollToBeat: (i) => scrollTo(conductor.tiltBeatY(i)),
});
initWaitlistForm({ onSuccess: () => refillFlash(fx, reduce) });

if (reduce) showHeroText(false);

window.addEventListener('load', () => {
  requestAnimationFrame(restoreScroll);
  // Preloaded fonts normally finish before `load` (covered by ScrollTrigger's own
  // load refresh). If they arrive later, re-measure once when they do.
  if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => ScrollTrigger.refresh());
  if (location.hash) {
    requestAnimationFrame(() =>
      goToHash(location.hash, (t) => {
        const y = typeof t === 'number' ? t : t.getBoundingClientRect().top + scrollY;
        window.scrollTo(0, y);
      }, { focus: false }),
    );
  }
});

// ---------- Pointer: hover, click-to-switch, parallax ----------
const finePointer = matchMedia('(pointer: fine)').matches;
const pointer = { x: 0, y: 0, inside: false };
const parallax: [number, number] = [0, 0];
let hover = false;

const isInteractive = (el: EventTarget | null) =>
  el instanceof Element && !!el.closest('a,button,input,label,summary,select,textarea,details[open] .faq__body,.panel');

window.addEventListener(
  'pointermove',
  (e) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / innerHeight) * 2 + 1;
    pointer.inside = true;
    hover = !!world && live && !isInteractive(e.target) && world.hitCube(pointer.x, pointer.y);
    document.body.style.cursor = hover && conductor.state.chapter === 'tilt' ? 'pointer' : '';
  },
  { passive: true },
);
document.addEventListener('pointerleave', () => {
  pointer.inside = false;
  hover = false;
});
window.addEventListener('click', (e) => {
  if (!world || !live || isInteractive(e.target) || conductor.state.chapter !== 'tilt' || !tilt) return;
  const x = (e.clientX / innerWidth) * 2 - 1;
  const y = -(e.clientY / innerHeight) * 2 + 1;
  if (!world.hitCube(x, y)) return;
  const idx = (ACCOUNTS.indexOf(tilt.account ?? 'kiro') + 1) % ACCOUNTS.length;
  scrollTo(conductor.tiltBeatY(idx));
});

// ---------- Fallback stills (no WebGL / lost context) ----------
let stillFor: ChapterId | null = null;
function setStill(id: ChapterId) {
  if (stillFor === id) return;
  stillFor = id;
  posterSource.srcset = `${import.meta.env.BASE_URL}poster/${id}.avif`;
  posterImg.src = `${import.meta.env.BASE_URL}poster/${id}.webp`;
}
function enterFallback() {
  fallback = true;
  live = false;
  stage.classList.remove('is-live');
  stage.classList.add('is-fallback');
  showHeroText(false);
  markWakeDone();
}

// ---------- One frame loop: Lenis (prioritised) -> conductor -> DOM -> 3D ----------
/** Every element whose styles read --glow / --glow-color (SPEC 5.3: the cube is the only light). */
const glowScopes = [
  ...document.querySelectorAll<HTMLElement>(
    '.skip-link, .rail, .scroll-cue, .hero__title, .hero__actions, #tilt .switcher, #glow .legend, #glow .badge, #path .steps, #sources .sources, #specs .battery, #waitlist .panel, main .link, .site-footer',
  ),
];
let lastScrollY = scrollY;
window.addEventListener('scroll', () => (lastScrollY = scrollY), { passive: true });
let lastGlowCss = '';
let lastGlowVar = '';
let lastChapter = '';
let lastSmooth = -1;

gsap.ticker.add((time, deltaTime) => {
  if (document.hidden) return;
  const dt = Math.min(deltaTime / 1000, 0.1);
  // Read the scroll position without forcing layout: Lenis's own value when it
  // is driving, otherwise the value captured by the passive scroll listener.
  const s = conductor.update(dt, lenis ? lenis.lenis.scroll : lastScrollY);

  // Glow for the page follows the same damped value as the cube, so the button,
  // rail and legend change colour in step with the light in the scene (stepped
  // per chapter in calm mode, where smooth snaps to the composed keys).
  const g = glowAt(s.smooth) * (1 - fx.flash);
  // Quantised to 100 steps: a :root custom property change restyles the whole
  // page, so it must not change on every scrolled frame (visually identical).
  const gVar = g.toFixed(2);
  if (gVar !== lastGlowVar) {
    // Set on the few small elements that use the glow, not on :root, so a step
    // restyles a handful of nodes instead of the whole document.
    const css = glowCss(Number(gVar));
    for (const el of glowScopes) {
      el.style.setProperty('--glow', gVar);
      if (css !== lastGlowCss) el.style.setProperty('--glow-color', css);
    }
    lastGlowCss = css;
    lastGlowVar = gVar;
  }
  if (s.chapter !== lastChapter) {
    root.dataset.chapter = lastChapter = s.chapter;
    if (fallback) setStill(s.chapter);
  }

  glowSection.update(reduce ? s.smooth : s.target, g);
  pathSection.update(packetAt(s.target));
  updateSources(s.target);

  if (reduce && live && lastSmooth >= 0 && s.smooth !== lastSmooth) snapFade(stage);
  lastSmooth = s.smooth;

  // Pointer parallax: desktop fine pointer only; off during the tilt pin and in the form.
  const allow =
    finePointer && !reduce && pointer.inside && !(tilt?.pin?.isActive ?? false) && !document.activeElement?.closest('.panel');
  const tx = allow ? pointer.x * 1.5 * (Math.PI / 180) : 0;
  const ty = allow ? pointer.y * 1.0 * (Math.PI / 180) : 0;
  const k = 1 - Math.exp(-4 * dt);
  parallax[0] += (tx - parallax[0]) * k;
  parallax[1] += (ty - parallax[1]) * k;

  if (world && live) {
    world.frame({
      c: s.smooth,
      layout: s.layout,
      dt,
      time,
      hover,
      wake,
      flash: fx.flash,
      reduceMotion: reduce,
      parallax,
    });
  }
});

// ---------- v3: sources list follows the adapter shown on the cube ----------
const sourceItems = [...document.querySelectorAll<HTMLElement>('#sources [data-source]')];
const sourceReadout = document.querySelector<HTMLElement>('[data-source-readout]');
let lastSource = -1;
function updateSources(c: number) {
  const n = sourceItems.length;
  const i = c < 3.55 ? 0 : Math.min(n - 1, Math.max(0, Math.floor(((c - 3.6) / 0.95) * n)));
  if (i === lastSource) return;
  lastSource = i;
  sourceItems.forEach((el, k) => el.toggleAttribute('data-active', k === i));
  if (sourceReadout) sourceReadout.textContent = sourceItems[i].dataset.readout ?? '';
}

// ---------- Load the 3D world after first paint ----------
function webglAvailable() {
  if (new URLSearchParams(location.search).has('nowebgl')) return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

async function startScene() {
  if (!webglAvailable()) {
    enterFallback();
    return;
  }
  // If WebGL is slow to start, show the text on its own (SPEC 4.4).
  const textTimer = window.setTimeout(() => showHeroText(!reduce), Math.max(0, 1200 - (performance.now() - dclTime)));
  try {
    performance.mark('tkm:scene-import');
    const mod = await import('./scene/index');
    performance.mark('tkm:scene-create');
    world = await mod.createScene(canvas, detectTier());
    performance.mark('tkm:scene-created');
  } catch (err) {
    console.warn('3D scene unavailable, showing stills instead.', err);
    clearTimeout(textTimer);
    enterFallback();
    return;
  }

  let lostTimer = 0;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    live = false;
    lostTimer = window.setTimeout(enterFallback, 2000);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    clearTimeout(lostTimer);
    if (!fallback) live = true;
  });
  window.addEventListener('resize', () => world?.resize());

  await document.fonts?.ready; // the screen texture uses the display face
  if (!reduce) {
    wake.screen = 0;
    wake.core = 0;
    wake.pool = 0;
  }
  const s = conductor.update(0);
  performance.mark('tkm:warmup');
  await world.warmUp({ c: s.smooth, layout: s.layout, dt: 0, time: 0, hover: false, wake, flash: 0, reduceMotion: reduce, parallax });
  performance.mark('tkm:live');
  live = true;
  stage.classList.add('is-live');

  if (reduce) {
    clearTimeout(textTimer);
    showHeroText(false);
    markWakeDone();
    return;
  }
  // Only play the full wake when the visitor is still at the top.
  if (s.target < 0.5) {
    clearTimeout(textTimer);
    await playWake(wake, { withText: true });
  } else {
    wake.screen = wake.core = wake.pool = 1;
    showHeroText(false);
  }
  markWakeDone();
}

requestAnimationFrame(() => setTimeout(startScene, 0));

// ---------- Test hooks (dev/test builds only) ----------
if (__TEST_HOOKS__) {
  // Scroll position for a chapter value c (binary search on the conductor's map),
  // so tests can target the story's own coordinates instead of section tops.
  (window as unknown as { __tkmYAt: (c: number) => number }).__tkmYAt = (c: number) => {
    let lo = 0;
    let hi = document.documentElement.scrollHeight - innerHeight;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (conductor.cAt(mid) < c) lo = mid;
      else hi = mid;
    }
    return Math.round(hi);
  };
  import('./debug/testHooks').then(({ installTestHooks }) => {
    installTestHooks(() => {
      const s = conductor.state;
      const info = world?.info();
      return {
        ready: live || fallback,
        chapter: s.chapter,
        progress: s.target,
        smooth: s.smooth,
        glow: glowAt(s.smooth),
        glowTarget: glowAt(s.target),
        account: tilt?.account ?? null,
        packet: packetAt(s.target),
        quality: info?.tier ?? null,
        fps: info?.fps ?? 0,
        calls: info?.calls ?? 0,
        triangles: info?.triangles ?? 0,
        dpr: info?.dpr ?? 0,
        bloom: info?.bloom ?? false,
        shadows: info?.shadows ?? false,
        lenis: !!lenis,
        reduce,
        live,
        fallback,
        wakeDone,
      };
    });
  });
}

export { CHAPTER_IDS };
