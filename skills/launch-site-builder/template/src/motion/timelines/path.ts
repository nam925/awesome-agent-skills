// 2.4 How it works: each step becomes current as the light packet reaches its
// station in the 3D scene; the progress line fills with the packet.
import { PATH_STEPS } from '../../content/chapters';

export function createPathSection() {
  const list = document.querySelector<HTMLElement>('#path .steps')!;
  const items = [...list.querySelectorAll<HTMLElement>('.step')];
  let lastActive = -2;
  let lastFill = -1;

  return {
    update(packet: number) {
      let active = -1;
      PATH_STEPS.forEach((s, i) => {
        if (packet >= s.at) active = i;
      });
      if (active !== lastActive) {
        items.forEach((el, i) => {
          if (i === active) el.setAttribute('aria-current', 'step');
          else el.removeAttribute('aria-current');
          el.classList.toggle('is-done', i < active);
        });
        lastActive = active;
      }
      const fill = Math.round(packet * 200) / 200;
      if (fill !== lastFill) {
        list.style.setProperty('--fill', String(fill));
        lastFill = fill;
      }
    },
  };
}
