import { test, expect } from '@playwright/test';
import { gotoReady, scrollToTilt, tkm } from './helpers';

const CAPTIONS = {
  kiro: 'Tip left for Kiro. See credits left this month.',
  bedrock: 'Tip forward for Bedrock. See budget left across your models.',
  copilot: 'Tip right for Copilot. See premium requests left.',
};

test.describe('2.2 Tilt to switch', () => {
  test.beforeEach(async ({ page }) => gotoReady(page));

  test('the section pins while scrolling through it', async ({ page }) => {
    await scrollToTilt(page, 0.2);
    const a = await page.locator('#tilt').boundingBox();
    await scrollToTilt(page, 0.7);
    const b = await page.locator('#tilt').boundingBox();
    expect(Math.abs(a!.y)).toBeLessThan(2);
    expect(Math.abs(b!.y)).toBeLessThan(2);
  });

  for (const [fraction, account] of [
    [1 / 6, 'kiro'],
    [1 / 2, 'bedrock'],
    [5 / 6, 'copilot'],
  ] as const) {
    test(`at ${fraction.toFixed(2)} of the pin the cube shows ${account} @journey`, async ({ page }) => {
      await scrollToTilt(page, fraction);
      await expect(page.locator('#tilt')).toHaveAttribute('data-account', account);
      expect((await tkm(page)).account).toBe(account);
      await expect(page.locator(`.tilt__beat[data-beat="${account}"] .tilt__caption`)).toHaveText(CAPTIONS[account]);
      await expect(page.locator(`.tilt__beat[data-beat="${account}"]`)).toBeVisible();
      await expect(page.locator(`#tilt input[value="${account}"]`)).toBeChecked();
    });
  }

  test('choosing a radio option scrolls to that beat', async ({ page }) => {
    await scrollToTilt(page, 1 / 6);
    await page.locator('#tilt label').filter({ hasText: 'GitHub Copilot' }).click();
    await expect.poll(async () => (await tkm(page)).account, { timeout: 8000 }).toBe('copilot');
    await expect(page.locator('#tilt')).toHaveAttribute('data-account', 'copilot');
  });

  test('arrow keys change the account', async ({ page }) => {
    await scrollToTilt(page, 1 / 6);
    await page.locator('#tilt input[value="kiro"]').focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await tkm(page)).account, { timeout: 8000 }).toBe('bedrock');
  });

  test('screenshots of the three beats @visual', async ({ page }) => {
    for (const [f, name] of [
      [1 / 6, 'kiro'],
      [1 / 2, 'bedrock'],
      [5 / 6, 'copilot'],
    ] as const) {
      await scrollToTilt(page, f);
      await expect(page).toHaveScreenshot(`tilt-${name}-dom.png`, { mask: [page.locator('.stage')] });
    }
  });
});
