import { describe, expect, it } from 'vitest';
import { monotone } from '../../src/motion/spline';
import { glowAt, glowSrgb255 } from '../../src/motion/glow';
import { GLOW_KEYS, GLOW_STOPS } from '../../src/content/chapters';

const deriv = (f: (x: number) => number, x: number, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);

describe('monotone spline', () => {
  const xs = [0, 900, 1800, 4500, 5400, 7200];
  const ys = [0, 1, 1.5, 2, 3, 4];
  const f = monotone(xs, ys, [0.5, 0.65, 0.65, 0.5, 0.5, 0.5]);

  it('passes through every knot', () => {
    xs.forEach((x, i) => expect(f(x)).toBeCloseTo(ys[i], 9));
  });

  it('never goes backwards', () => {
    let prev = -Infinity;
    for (let x = 0; x <= 7200; x += 7) {
      const v = f(x);
      expect(v).toBeGreaterThanOrEqual(prev - 1e-9);
      prev = v;
    }
  });

  it('has a continuous first derivative at the knots (no speed jumps)', () => {
    for (const x of xs.slice(1, -1)) {
      const left = (f(x) - f(x - 1e-3)) / 1e-3;
      const right = (f(x + 1e-3) - f(x)) / 1e-3;
      expect(Math.abs(left - right)).toBeLessThan(1e-5);
    }
  });
});

describe('glow', () => {
  it('still hits every chapter key', () => {
    for (const [c, g] of GLOW_KEYS) expect(glowAt(c)).toBeCloseTo(g, 9);
  });

  it('changes rate smoothly across chapter keys', () => {
    for (const [c] of GLOW_KEYS.slice(1, -1)) {
      expect(Math.abs(deriv(glowAt, c - 1e-3) - deriv(glowAt, c + 1e-3))).toBeLessThan(0.01);
    }
  });

  it('keeps the four stop colours exact', () => {
    for (const s of GLOW_STOPS) {
      const hex = s.hex.replace('#', '');
      const want = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      glowSrgb255(s.at).forEach((v, i) => expect(Math.abs(v - want[i])).toBeLessThanOrEqual(1));
    }
  });
});
