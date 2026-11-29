import { test, expect } from '@playwright/test';
import { CHAPTERS, cssVar, gotoReady, scrollToChapter, scrollToY, tkm } from './helpers';

test.describe('Full journey', () => {
  test('top to bottom and back visits all 10 chapters in order @journey @smoke', async ({ page }) => {
    await gotoReady(page);
    const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const seen: string[] = [];
    for (let i = 0; i <= 60; i++) {
      await page.evaluate((y) => window.scrollTo(0, y), (max * i) / 60);
      await page.waitForTimeout(40);
      const ch = await page.evaluate(() => document.documentElement.dataset.chapter!);
      if (seen[seen.length - 1] !== ch) seen.push(ch);
    }
    expect(seen).toEqual([...CHAPTERS]);
    const back: string[] = [];
    for (let i = 60; i >= 0; i--) {
      await page.evaluate((y) => window.scrollTo(0, y), (max * i) / 60);
      await page.waitForTimeout(40);
      const ch = await page.evaluate(() => document.documentElement.dataset.chapter!);
      if (back[back.length - 1] !== ch) back.push(ch);
    }
    expect(back).toEqual([...CHAPTERS].reverse());
  });

  test('glow goes from plenty at the top to running out at the bottom @smoke', async ({ page }) => {
    await gotoReady(page);
    expect(Number(await cssVar(page, '--glow'))).toBe(0);
    await scrollToChapter(page, 'waitlist');
    expect(Number(await cssVar(page, '--glow'))).toBe(1);
  });

  test('fast jump to the bottom, then reload, restores the chapter and glow', async ({ page }) => {
    await gotoReady(page);
    await scrollToChapter(page, 'specs');
    const before = await tkm(page);
    await page.reload();
    await page.waitForFunction(() => (window as any).__tkm?.ready && (window as any).__tkm?.wakeDone, null, { timeout: 45_000 });
    await expect.poll(async () => (await tkm(page)).chapter).toBe('specs');
    // The camera eases from the restored position; compare once it has settled.
    await expect.poll(async () => { const t = await tkm(page); return Math.abs(t.smooth - t.progress) < 0.002; }).toBe(true);
    const after = await tkm(page);
    expect(Math.abs(after.progress - before.progress)).toBeLessThan(0.05);
    expect(Math.abs(after.glow - before.glow)).toBeLessThan(0.02);
  });

  test('resize mid-chapter keeps the chapter @layout', async ({ page }) => {
    await gotoReady(page);
    await scrollToChapter(page, 'trust');
    const vp = page.viewportSize()!;
    await page.setViewportSize({ width: Math.round(vp.width * 0.8), height: vp.height });
    await page.waitForTimeout(800);
    await expect.poll(async () => (await tkm(page)).chapter).toBe('trust');
    await page.setViewportSize(vp);
  });

  test('the same scroll position gives the same camera state forward and backward', async ({ page }) => {
    await gotoReady(page);
    const y = await page.evaluate(() => (document.getElementById('path')!.getBoundingClientRect().top + scrollY) | 0);
    await scrollToY(page, y);
    const a = await tkm(page);
    await scrollToChapter(page, 'faq');
    await scrollToY(page, y);
    const b = await tkm(page);
    expect(b.progress).toBeCloseTo(a.progress, 4);
    expect(b.glow).toBeCloseTo(a.glow, 4);
  });

  test('no horizontal scroll at this viewport @layout', async ({ page }) => {
    await gotoReady(page);
    for (const id of CHAPTERS) {
      await scrollToChapter(page, id);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(over, id).toBeLessThanOrEqual(0);
    }
  });
});
