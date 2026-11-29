import { test, expect } from '@playwright/test';
import { CHAPTERS, gotoReady, scrollToChapter, scrollToTilt } from './helpers';

// DOM-only baselines (canvas masked) at every chapter endpoint, plus one
// unmasked baseline per chapter with a tolerance for GPU noise.
test.describe('Visual baselines @visual', () => {
  test.beforeEach(async ({ page }) => gotoReady(page));

  for (const id of CHAPTERS) {
    test(`chapter ${id}`, async ({ page }) => {
      if (id === 'tilt') await scrollToTilt(page, 1 / 6);
      else await scrollToChapter(page, id);
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot(`${id}-dom.png`, { mask: [page.locator('.stage')] });
      // The 3D glow breathes and pulses in real time, so full-scene shots get more tolerance.
      await expect(page).toHaveScreenshot(`${id}-full.png`, { maxDiffPixelRatio: 0.06 });
    });
  }
});
