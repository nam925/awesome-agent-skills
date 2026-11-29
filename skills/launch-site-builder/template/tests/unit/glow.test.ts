import { describe, expect, it } from 'vitest';
import { glowAt, glowCss, glowLabel, glowSrgb255 } from '../../src/motion/glow';

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

describe('glow ramp', () => {
  it('hits the authored stops exactly', () => {
    expect(glowSrgb255(0)).toEqual(hex('#5FD6A0'));
    expect(glowSrgb255(0.45)).toEqual(hex('#E8C547'));
    expect(glowSrgb255(0.7)).toEqual(hex('#F08A3C'));
    expect(glowSrgb255(1)).toEqual(hex('#F2555A'));
  });

  it('stays bright in the middle (OKLab, no muddy amber)', () => {
    for (let g = 0; g <= 1; g += 0.05) {
      const [r, gg, b] = glowSrgb255(g);
      expect(Math.max(r, gg, b)).toBeGreaterThan(180);
    }
  });

  it('clamps outside 0..1 and formats CSS', () => {
    expect(glowSrgb255(-1)).toEqual(glowSrgb255(0));
    expect(glowSrgb255(2)).toEqual(glowSrgb255(1));
    expect(glowCss(0)).toBe('rgb(95 214 160)');
  });

  it('rises monotonically with scroll, 0 at the top and 1 at the bottom', () => {
    let prev = -1;
    for (let c = 0; c <= 9; c += 0.1) {
      const g = glowAt(c);
      expect(g).toBeGreaterThanOrEqual(prev);
      prev = g;
    }
    expect(glowAt(0)).toBe(0);
    expect(glowAt(2)).toBeCloseTo(0.25);
    expect(glowAt(3)).toBeCloseTo(0.7);
    expect(glowAt(9)).toBe(1);
  });

  it('labels meaning in words', () => {
    expect(glowLabel(0)).toBe('Plenty');
    expect(glowLabel(0.5)).toBe('Pace yourself');
    expect(glowLabel(0.9)).toBe('Running out');
  });
});
