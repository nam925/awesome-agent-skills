import { test, expect } from '@playwright/test';
import { cssVar, gotoReady, scrollToC, scrollToY, sectionTop, tkm } from './helpers';

// Expected colour from the OKLab ramp at a glow value, computed in the page by
// the same module the site uses would be circular; instead check against the
// four authored stops with a tolerance (ΔE-ish in sRGB distance).
const STOPS: [number, [number, number, number]][] = [
  [0, [0x5f, 0xd6, 0xa0]],
  [0.45, [0xe8, 0xc5, 0x47]],
  [0.7, [0xf0, 0x8a, 0x3c]],
  [1, [0xf2, 0x55, 0x5a]],
];

test.describe('2.3 Glow and reset reminders', () => {
  test.beforeEach(async ({ page }) => gotoReady(page));

  test('glow rises monotonically from ~0.25 to ~0.70 across the section @journey', async ({ page }) => {
    // In chapter coordinates: the glow chapter runs from c = 2 to c = 3.
    const values: number[] = [];
    for (const f of [0, 0.25, 0.5, 0.75, 1]) {
      await scrollToC(page, 2 + f);
      values.push(Number(await cssVar(page, '--glow')));
    }
    for (let i = 1; i < values.length; i++) expect(values[i]).toBeGreaterThanOrEqual(values[i - 1]);
    expect(values[0]).toBeCloseTo(0.25, 1);
    expect(values[values.length - 1]).toBeCloseTo(0.7, 1);
  });

  test('--glow-color matches the authored stops at the stop positions', async ({ page }) => {
    // Glow 0 at the top, 0.7 at the path chapter, 1.0 at the bottom.
    const checks: [() => Promise<void>, number][] = [
      [() => scrollToY(page, 0), 0],
      [() => scrollToC(page, 3), 0.7],
      [async () => scrollToY(page, await page.evaluate(() => document.documentElement.scrollHeight)), 1],
    ];
    for (const [go, glow] of checks) {
      await go();
      const css = await cssVar(page, '--glow-color');
      const rgb = css.match(/\d+/g)!.map(Number);
      const want = STOPS.find(([g]) => g === glow)![1];
      const dist = Math.hypot(rgb[0] - want[0], rgb[1] - want[1], rgb[2] - want[2]);
      expect(dist, `glow ${glow}: got ${css}`).toBeLessThan(6);
    }
  });

  test('legend marker tracks --glow and the label is written out', async ({ page }) => {
    await scrollToY(page, await sectionTop(page, 'glow'));
    const glow = Number(await cssVar(page, '--glow'));
    const pos = await page.evaluate(() => {
      const bar = document.querySelector('.legend__bar')!.getBoundingClientRect();
      const m = document.querySelector('.legend__marker')!.getBoundingClientRect();
      return (m.left + m.width / 2 - bar.left) / bar.width;
    });
    expect(Math.abs(pos - glow)).toBeLessThan(0.02);
    await expect(page.locator('[data-glow-label]')).toHaveText(/Plenty|Pace yourself|Running out/);
  });

  test('reset badge pulses after 75% of the section and stops when it leaves', async ({ page }) => {
    await scrollToC(page, 2.5);
    await expect(page.locator('#glow .badge')).toHaveAttribute('data-reset-pulse', 'off');
    await scrollToC(page, 2.85);
    await expect(page.locator('#glow .badge')).toHaveAttribute('data-reset-pulse', 'on');
    await scrollToY(page, await sectionTop(page, 'trust'));
    await expect(page.locator('#glow .badge')).toHaveAttribute('data-reset-pulse', 'off');
    expect((await tkm(page)).chapter).toBe('trust');
  });
});
