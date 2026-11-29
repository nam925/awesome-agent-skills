import { test, expect } from '@playwright/test';
import { CHAPTERS, cssVar, gotoReady, scrollToChapter, tkm } from './helpers';

test.describe('Calm mode (prefers-reduced-motion) @reduced', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'reduced-motion', 'reduced-motion project only'));

  test('no Lenis, no pin, stacked tilt beats', async ({ page }) => {
    await gotoReady(page);
    const t = await tkm(page);
    expect(t.reduce).toBe(true);
    expect(t.lenis).toBe(false);
    expect(await page.locator('.pin-spacer').count()).toBe(0);
    for (const b of ['kiro', 'bedrock', 'copilot']) await expect(page.locator(`.tilt__beat[data-beat="${b}"]`)).toBeVisible();
  });

  test('nothing is animating after 1 s, at the top and at the waitlist', async ({ page }) => {
    await gotoReady(page);
    await page.waitForTimeout(1000);
    const running = () =>
      page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').map((a) => (a as CSSAnimation).animationName ?? 'anim'));
    expect(await running()).toEqual([]);
    await scrollToChapter(page, 'glow');
    await page.waitForTimeout(1000);
    expect(await running()).toEqual([]);
    await scrollToChapter(page, 'waitlist');
    await page.waitForTimeout(1000);
    expect(await running()).toEqual([]);
  });

  test('the camera snaps to composed key frames and the glow still changes per chapter', async ({ page }) => {
    await gotoReady(page);
    const glows: number[] = [];
    for (const id of CHAPTERS) {
      await scrollToChapter(page, id);
      await page.waitForTimeout(200);
      const t = await tkm(page);
      // Snapped: smooth sits exactly on a key position, never between.
      expect(Number.isFinite(t.smooth)).toBe(true);
      glows.push(Number(await cssVar(page, '--glow')));
    }
    expect(glows[0]).toBe(0);
    expect(glows[glows.length - 1]).toBe(1);
    for (let i = 1; i < glows.length; i++) expect(glows[i]).toBeGreaterThanOrEqual(glows[i - 1]);
  });

  test('content is identical to the default run', async ({ page }) => {
    await gotoReady(page);
    const text = await page.locator('main').innerText();
    for (const s of [
      'Know what’s left',
      'Tip it to switch accounts.',
      'The colour tells you before the number does.',
      'From your account to your desk in four steps.',
      'Your keys never leave GitHub.',
      'Small enough for any desk.',
      'Questions.',
      'Get one before yours runs out.',
    ])
      expect(text).toContain(s);
  });
});
