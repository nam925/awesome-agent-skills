// Progress gauge: a 2 px rail on the right edge that drains as you scroll.
import { gsap } from 'gsap';

export function createRail() {
  const fill = document.querySelector<HTMLElement>('.rail__fill');
  if (!fill) return { kill() {} };
  const tween = gsap.fromTo(
    fill,
    { scaleY: 1 },
    { scaleY: 0, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } },
  );
  return { kill: () => tween.scrollTrigger?.kill() };
}
