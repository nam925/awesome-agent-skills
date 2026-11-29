// 2.8 Waitlist: the success "refill" flash — the glow sweeps back to mint for
// 900 ms, then returns to red. Skipped in calm mode.
import { gsap } from 'gsap';

export function refillFlash(target: { flash: number }, reduce: boolean) {
  if (reduce) return;
  gsap
    .timeline()
    .to(target, { flash: 1, duration: 0.45, ease: 'power2.out' })
    .to(target, { flash: 0, duration: 0.45, ease: 'power2.in' });
}
