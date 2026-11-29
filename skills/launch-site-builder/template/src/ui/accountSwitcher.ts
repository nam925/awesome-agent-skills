// DOM mirror of the tilt: choosing an account scrolls to that beat, so keyboard
// and screen reader users drive the same state as scrolling.
import type { Account } from '../content/chapters';

export function initAccountSwitcher(opts: {
  radios: HTMLInputElement[];
  order: Account[];
  scrollToBeat: (index: number) => void;
}) {
  for (const r of opts.radios) {
    r.addEventListener('change', () => {
      if (!r.checked) return;
      opts.scrollToBeat(opts.order.indexOf(r.value as Account));
    });
  }
}
