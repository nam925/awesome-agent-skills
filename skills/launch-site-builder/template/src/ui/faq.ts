// 2.7 FAQ: native <details>, with a GSAP height tween on open/close
// (350 ms power2.out; content fades in over the last 200 ms). Instant in calm mode.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let refreshTimer = 0;
const refreshSoon = () => {
  clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 60);
};

export function initFaq(reduce: () => boolean) {
  const items = [...document.querySelectorAll<HTMLDetailsElement>('.faq details')];
  for (const d of items) {
    const summary = d.querySelector('summary')!;
    const body = d.querySelector<HTMLElement>('.faq__body')!;
    summary.addEventListener('click', (e) => {
      if (reduce()) {
        // Let the native toggle happen; layout height changes, so re-measure.
        requestAnimationFrame(refreshSoon);
        return;
      }
      e.preventDefault();
      // The visitor's intent flips on every click, even mid-animation; the
      // running tween is replaced and continues from the current height.
      const opening = d.dataset.intent ? d.dataset.intent !== 'open' : !d.open;
      d.dataset.intent = opening ? 'open' : 'closed';
      gsap.killTweensOf(body);
      if (opening) {
        const from = d.open ? body.offsetHeight : 0;
        d.open = true;
        gsap.set(body, { height: 'auto' });
        const h = body.scrollHeight;
        gsap.fromTo(body, { height: from }, { height: h, duration: 0.35, ease: 'power2.out', onComplete: done });
        if (from === 0) gsap.fromTo(body.children, { opacity: 0 }, { opacity: 1, duration: 0.2, delay: 0.15, ease: 'none', overwrite: true });
        // The attribute is set at once, so assistive tech hears "expanded" immediately.
      } else {
        gsap.to(body, {
          height: 0,
          duration: 0.21,
          ease: 'power2.in',
          onComplete: () => {
            d.open = false;
            done();
          },
        });
      }
      function done() {
        gsap.set(body, { clearProps: 'height' });
        delete d.dataset.intent;
        refreshSoon();
      }
    });
  }
}

/** Opens a details element by id without animation (used for #hash links). */
export function openDetails(el: Element | null) {
  if (el instanceof HTMLDetailsElement && !el.open) {
    el.open = true;
    refreshSoon();
    return true;
  }
  return false;
}
