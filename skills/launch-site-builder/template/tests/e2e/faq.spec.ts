import { test, expect } from '@playwright/test';
import { gotoReady, scrollToY, sectionTop } from './helpers';

test.describe('2.7 FAQ', () => {
  test('every item opens and closes with mouse, Enter and Space @smoke', async ({ page }) => {
    await gotoReady(page);
    await scrollToY(page, await sectionTop(page, 'faq'));
    const items = page.locator('.faq details');
    const n = await items.count();
    expect(n).toBeGreaterThanOrEqual(7);
    for (let i = 0; i < n; i++) {
      const d = items.nth(i);
      const s = d.locator('summary');
      await s.click();
      await expect(d).toHaveAttribute('open', '');
      await s.click();
      await expect(d).not.toHaveAttribute('open', '');
      await s.focus();
      await page.keyboard.press('Enter');
      await expect(d).toHaveAttribute('open', '');
      await page.waitForTimeout(400);
      await page.keyboard.press('Space');
      await expect(d).not.toHaveAttribute('open', '');
      await page.waitForTimeout(300);
    }
  });

  test('loading /#faq-workflow opens that item and scrolls it into view', async ({ page }) => {
    await page.goto('/#faq-workflow');
    await page.waitForFunction(() => (window as any).__tkm?.ready === true, null, { timeout: 45_000 });
    await expect(page.locator('#faq-workflow')).toHaveAttribute('open', '');
    await expect(page.locator('#faq-workflow summary')).toBeInViewport({ timeout: 8000 });
  });
});
