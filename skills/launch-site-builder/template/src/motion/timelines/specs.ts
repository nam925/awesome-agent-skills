// 2.6 Specs: battery bar fills 0 -> 100% while the meter itself scrolls into view
// (scrubbed), so it reads full by the time the spec sheet is at rest on screen.
// Calm mode: no scrubbing, the bar is set full when the section enters.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function createSpecs(opts: { reduce: boolean }) {
  const root = document.querySelector<HTMLElement>('#specs .battery')!;
  const track = root.querySelector<HTMLElement>('.battery__track')!;
  const value = root.querySelector<HTMLElement>('.battery__value')!;
  const state = { level: 0 };
  let last = -1;

  const render = () => {
    const pct = Math.round(state.level * 100);
    root.style.setProperty('--battery', String(state.level));
    if (pct !== last) {
      track.setAttribute('aria-valuenow', String(pct));
      value.textContent = `${pct}%`;
      last = pct;
    }
  };

  if (opts.reduce) {
    const st = ScrollTrigger.create({
      trigger: '#specs',
      start: 'top 70%',
      onEnter: () => {
        state.level = 1;
        render();
      },
      onLeaveBack: () => {
        state.level = 0;
        render();
      },
    });
    render();
    return { kill: () => st.kill() };
  }

  const tl = gsap.timeline({
    scrollTrigger: { trigger: track, start: 'top bottom', end: 'bottom 88%', scrub: 1 },
  });
  tl.to(state, { level: 1, duration: 1, ease: 'none', onUpdate: render });
  render();
  return { kill: () => tl.scrollTrigger?.kill() };
}
