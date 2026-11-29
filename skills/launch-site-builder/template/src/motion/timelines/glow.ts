// 2.3 Glow: legend marker, plain-language state, live count and the reset badge.
// Values come from the conductor's exact scroll state, so DOM and 3D agree.
import { glowLabel } from '../glow';
import { COPILOT } from '../../content/chapters';

export function createGlowSection() {
  const label = document.querySelector<HTMLElement>('[data-glow-label]')!;
  const count = document.querySelector<HTMLElement>('[data-glow-count]')!;
  const badge = document.querySelector<HTMLElement>('#glow .badge')!;
  let lastLabel = '';
  let lastCount = '';
  let lastPulse = '';

  return {
    update(c: number, glow: number) {
      const l = glowLabel(glow);
      if (l !== lastLabel) label.textContent = lastLabel = l;
      const s = COPILOT;
      const t = Math.min(1, Math.max(0, c - 2));
      const n = Math.round(s.start + (s.end - s.start) * t).toLocaleString('en-US');
      if (n !== lastCount) count.textContent = lastCount = n;
      // Pulse from 75% through the glow chapter until it leaves (SPEC 4.3).
      const pulse = c >= 2.75 && c < 3.4 ? 'on' : 'off';
      if (pulse !== lastPulse) badge.dataset.resetPulse = lastPulse = pulse;
    },
  };
}
