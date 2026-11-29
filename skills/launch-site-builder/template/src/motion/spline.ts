// Monotone cubic Hermite interpolation (Fritsch–Carlson).
// Used wherever a value must follow scroll with no kinks: the value and its
// first derivative are continuous at every knot, and it never overshoots.

export interface Monotone {
  (x: number): number;
  xs: readonly number[];
  ys: readonly number[];
}

/**
 * @param xs strictly increasing knot positions
 * @param ys knot values (monotone, or the curve may still wiggle between knots)
 * @param slopeScale per-knot factor applied to the Fritsch–Carlson tangent.
 *   Values below 1 make the curve linger near that knot ("dwell") and move
 *   faster between knots, while staying C1 and monotone.
 */
export function monotone(xs: readonly number[], ys: readonly number[], slopeScale?: readonly number[]): Monotone {
  const n = xs.length;
  const d: number[] = []; // secants
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  const m: number[] = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    if (n === 1) break;
    if (i === 0) m[i] = d[0];
    else if (i === n - 1) m[i] = d[n - 2];
    else if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else {
      // Weighted harmonic mean (Fritsch–Butland): monotone and smooth for uneven spacing.
      const h0 = xs[i] - xs[i - 1];
      const h1 = xs[i + 1] - xs[i];
      const w0 = 2 * h1 + h0;
      const w1 = h1 + 2 * h0;
      m[i] = (w0 + w1) / (w0 / d[i - 1] + w1 / d[i]);
    }
    if (slopeScale) m[i] *= slopeScale[i] ?? 1;
  }
  // Fritsch–Carlson limiter: keeps every segment monotone.
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }

  const f = ((x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let lo = 0;
    let hi = n - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (xs[mid] <= x) lo = mid;
      else hi = mid;
    }
    const h = xs[hi] - xs[lo];
    const t = (x - xs[lo]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[lo] +
      (t3 - 2 * t2 + t) * h * m[lo] +
      (-2 * t3 + 3 * t2) * ys[hi] +
      (t3 - t2) * h * m[hi]
    );
  }) as Monotone;
  f.xs = xs;
  f.ys = ys;
  return f;
}
