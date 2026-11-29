import { test, expect } from '@playwright/test';
import { gotoReady, tkm } from './helpers';

test.describe('2.1 Hero (wake)', () => {
  test('H1 and copy are in the HTML before JavaScript runs @smoke', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Know what’s left\s*before it\s*runs out\./);
    await expect(page.getByText('Tokenometer is a small cube for your desk')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Join the waitlist' })).toBeVisible();
    await ctx.close();
  });

  test('poster shows first, canvas fades in, load moment finishes within 2 s of the first frame', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.stage__poster img')).toBeVisible();
    const start = Date.now();
    await page.waitForFunction(() => (window as any).__tkm?.live === true || (window as any).__tkm?.fallback === true, null, { timeout: 30_000 });
    const live = Date.now();
    await page.waitForFunction(() => (window as any).__tkm?.wakeDone === true, null, { timeout: 10_000 });
    expect(Date.now() - live).toBeLessThan(2200);
    const t = await tkm(page);
    if (!t.fallback) await expect(page.locator('.stage')).toHaveClass(/is-live/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('opacity', '1');
    expect(Date.now() - start).toBeLessThan(30_000);
  });

  test('"Join the waitlist" scrolls to the waitlist and focuses its heading @smoke', async ({ page }) => {
    await gotoReady(page);
    await page.locator('#wake').getByRole('link', { name: 'Join the waitlist' }).click();
    await expect(page.locator('#waitlist-title')).toBeFocused({ timeout: 8000 });
    await expect(page.locator('#waitlist-title')).toBeInViewport();
  });

  test('screenshot at the end of the load moment @visual', async ({ page }) => {
    await gotoReady(page);
    await expect(page).toHaveScreenshot('wake-dom.png', { mask: [page.locator('.stage')] });
  });
});
