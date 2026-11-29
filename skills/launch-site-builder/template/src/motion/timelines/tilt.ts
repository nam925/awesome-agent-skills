// 2.2 Tilt to switch: pinned for 300vh (240vh on phones). Each third of the pin
// is one account. In calm mode the beats are stacked blocks instead.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Account } from '../../content/chapters';

const ORDER: Account[] = ['kiro', 'bedrock', 'copilot'];

export function createTilt(opts: { reduce: boolean; mobile: boolean }) {
  const section = document.getElementById('tilt')!;
  const beats = new Map(ORDER.map((a) => [a, section.querySelector<HTMLElement>(`.tilt__beat[data-beat="${a}"]`)!]));
  const radios = [...section.querySelectorAll<HTMLInputElement>('input[name="account"]')];
  let current: Account | null = null;

  function setAccount(a: Account, animate = true) {
    if (a === current) return;
    const prev = current;
    current = a;
    section.dataset.account = a;
    for (const r of radios) r.checked = r.value === a;
    if (opts.reduce) return; // calm mode: all beats visible, no cross-fade
    const next = beats.get(a)!;
    const old = prev ? beats.get(prev)! : null;
    if (!animate) {
      for (const [k, el] of beats) {
        el.classList.toggle('is-active', k === a);
        gsap.set(el, { autoAlpha: k === a ? 1 : 0, overwrite: true });
      }
      return;
    }
    if (old) {
      old.classList.remove('is-active');
      gsap.to(old, { autoAlpha: 0, duration: 0.21, ease: 'power2.in', overwrite: true });
    }
    next.classList.add('is-active');
    gsap.to(next, { autoAlpha: 1, duration: 0.35, ease: 'power3.out', overwrite: true });
  }

  let pin: ScrollTrigger | null = null;
  const blockTriggers: ScrollTrigger[] = [];

  const fromProgress = (p: number) => ORDER[Math.min(2, Math.max(0, Math.floor(p * 3)))];
  let syncOnRefresh: (() => void) | null = null;

  if (!opts.reduce) {
    setAccount('kiro', false);
    pin = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${innerHeight * (opts.mobile ? 2.4 : 3)}`,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => setAccount(fromProgress(self.progress)),
    });
    // After a reload at depth or a resize, snap the caption to the scroll position.
    syncOnRefresh = () => pin && setAccount(fromProgress(pin.progress), false);
    ScrollTrigger.addEventListener('refresh', syncOnRefresh);
  } else {
    for (const a of ORDER) {
      blockTriggers.push(
        ScrollTrigger.create({
          trigger: beats.get(a)!,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => self.isActive && setAccount(a, false),
        }),
      );
    }
    current = null;
    setAccount('kiro', false);
  }

  return {
    pin,
    setAccount,
    radios,
    order: ORDER,
    get account() {
      return current;
    },
    kill() {
      if (syncOnRefresh) ScrollTrigger.removeEventListener('refresh', syncOnRefresh);
      pin?.kill(true);
      blockTriggers.forEach((t) => t.kill());
      for (const el of beats.values()) gsap.set(el, { clearProps: 'opacity,visibility' });
    },
  };
}

export type Tilt = ReturnType<typeof createTilt>;
