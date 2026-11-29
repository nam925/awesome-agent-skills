// Lenis driven by GSAP's ticker so smooth scroll, ScrollTrigger and the 3D
// render share one frame loop (pattern from the Lenis README, checked via Context7).
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function createLenis() {
  const lenis = new Lenis({ lerp: 0.1, autoRaf: false, anchors: false, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf, false, true); // prioritise: scroll first, then conductor and render
  gsap.ticker.lagSmoothing(0);
  return {
    lenis,
    destroy() {
      gsap.ticker.remove(raf);
      lenis.destroy();
    },
  };
}

export type LenisHandle = ReturnType<typeof createLenis>;
