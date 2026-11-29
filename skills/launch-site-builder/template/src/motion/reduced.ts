// Calm mode (SPEC 4.5 / 7.4): when the visitor asks for reduced motion.
export const reduceQuery = '(prefers-reduced-motion: reduce)';

export function prefersReduced() {
  return matchMedia(reduceQuery).matches;
}

/** Canvas cross-fade (200 ms) used instead of camera flights. */
export function snapFade(stage: HTMLElement) {
  stage.classList.add('is-snapping');
  requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.remove('is-snapping')));
}
