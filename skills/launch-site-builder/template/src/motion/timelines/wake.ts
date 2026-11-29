// 2.1 Hero: the page's single orchestrated non-scroll animation (SPEC 4.4),
// plus the scroll cue that fills over the first 8% of the page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface WakeState {
  screen: number;
  core: number;
  pool: number;
}

const actionEls = () => [...document.querySelectorAll<HTMLElement>('[data-wake-actions]')];

let textShown = false;

/** Finish the hero immediately (calm mode, slow WebGL, or no WebGL). */
export function showHeroText(animate: boolean) {
  if (textShown) return;
  textShown = true;
  const title = document.querySelector<HTMLElement>('.hero__title');
  const from = title ? getComputedStyle(title).color : '';
  document.documentElement.classList.add('wake-done');
  if (animate && title) gsap.fromTo(title, { color: from }, { color: getComputedStyle(title).color, duration: 0.4, ease: 'power1.out', clearProps: 'color' });
  if (animate) gsap.fromTo(actionEls(), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power1.out' });
  else gsap.set(actionEls(), { opacity: 1 });
}

/** 1.6 s load moment. Resolves when finished. */
export function playWake(wake: WakeState, opts: { withText: boolean }): Promise<void> {
  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: () => resolve() });
    wake.screen = 0;
    wake.core = 0;
    wake.pool = 0;
    // 0–450 ms: screen flickers on in three irregular steps, then full.
    tl.set(wake, { screen: 0.2 }, 0)
      .set(wake, { screen: 0.05 }, 0.11)
      .set(wake, { screen: 0.6 }, 0.21)
      .to(wake, { screen: 1, duration: 0.14, ease: 'power1.out' }, 0.31)
      // 450–1050 ms: glow core rises, pool spreads across the desk.
      .to(wake, { core: 1, pool: 1, duration: 0.6, ease: 'power2.out' }, 0.45);

    if (opts.withText && !textShown) {
      textShown = true;
      const title = document.querySelector<HTMLElement>('.hero__title');
      gsap.set(actionEls(), { opacity: 0 });
      const unlit = title ? getComputedStyle(title).color : '';
      document.documentElement.classList.add('wake-done');
      // 900–1500 ms: the cube lights the headline, Dust -> Linen (text was readable all along).
      if (title) {
        tl.fromTo(
          title,
          { color: unlit },
          { color: getComputedStyle(title).color, duration: 0.6, ease: 'power1.out', clearProps: 'color' },
          0.9,
        );
      }
      // 1200–1600 ms: buttons fade in.
      tl.to(actionEls(), { opacity: 1, duration: 0.4, ease: 'power1.out' }, 1.2);
    }
  });
}

export function scrollCue(reduce: boolean) {
  const fill = document.querySelector<HTMLElement>('.scroll-cue__fill');
  const cue = document.querySelector<HTMLElement>('.scroll-cue');
  if (!fill || !cue) return;
  if (reduce) {
    gsap.set(cue, { autoAlpha: 0 });
    return;
  }
  const tl = gsap.timeline({
    scrollTrigger: { start: 0, end: () => ScrollTrigger.maxScroll(window) * 0.12, scrub: 1 },
  });
  tl.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 0.4 / 0.6 }).to(cue, { autoAlpha: 0, ease: 'none', duration: 0.2 / 0.6 });
}
