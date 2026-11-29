// In-page anchors: smooth scroll with Lenis (native in calm mode), open FAQ items,
// and move keyboard focus to the target heading once the scroll lands.
import { openDetails } from './faq';

export type ScrollToFn = (y: number | HTMLElement, onDone?: () => void) => void;

function focusTarget(el: HTMLElement) {
  const focusable =
    el.matches('h1,h2,[tabindex]') ? el : el instanceof HTMLDetailsElement ? el.querySelector('summary') : el.querySelector<HTMLElement>('h1[tabindex],h2[tabindex]');
  (focusable as HTMLElement | null)?.focus({ preventScroll: true });
}

export function goToHash(hash: string, scrollTo: ScrollToFn, opts: { focus: boolean }) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;
  if (el.classList.contains('nojs-msg')) return false; // no-JS form result messages
  openDetails(el);
  // Let layout settle after opening a details element.
  requestAnimationFrame(() => {
    scrollTo(el, () => opts.focus && focusTarget(el));
  });
  return true;
}

export function initNav(scrollTo: ScrollToFn) {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const hash = a.getAttribute('href')!;
    if (hash.length < 2) return;
    if (goToHash(hash, scrollTo, { focus: true })) {
      e.preventDefault();
      history.pushState(null, '', hash);
    }
  });
  window.addEventListener('hashchange', () => goToHash(location.hash, scrollTo, { focus: true }));
}
