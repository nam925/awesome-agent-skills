import { test, expect } from '@playwright/test';
import { gotoReady, scrollToY, sectionTop } from './helpers';

test.describe('2.6 Specs and battery', () => {
  test('spec table has 9 rows with header cells @smoke', async ({ page }) => {
    await page.goto('/');
    const rows = page.locator('#specs table tbody tr');
    await expect(rows).toHaveCount(9);
    await expect(page.locator('#specs table tbody th[scope="row"]')).toHaveText([
      'Size',
      'Weight',
      'Screen',
      'Glow',
      'Battery',
      'Charging',
      'Connection',
      'Works with',
      'Phone app',
    ]);
  });

  test('battery meter reaches 100 by the end of the section', async ({ page }) => {
    await gotoReady(page);
    const meter = page.getByRole('meter');
    await expect(meter).toHaveAttribute('aria-valuenow', '0');
    await scrollToY(page, await sectionTop(page, 'faq'));
    await expect(meter).toHaveAttribute('aria-valuenow', '100', { timeout: 8000 });
    await expect(page.locator('.battery__value')).toHaveText('100%');
  });
});
