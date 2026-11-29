import { test, expect } from '@playwright/test';

test.describe('2.5 Security and privacy', () => {
  test('three claims with the exact copy @smoke', async ({ page }) => {
    await page.goto('/');
    const dl = page.locator('#trust dl');
    await expect(dl.locator('dt')).toHaveText(['Opaque IDs', 'No keys on the device', 'You own the pipeline']);
    await expect(dl.locator('dd').nth(0)).toHaveText(
      'The relay knows a random device ID and a few numbers. It never sees your name, email or account IDs.',
    );
    await expect(dl.locator('dd').nth(1)).toHaveText('The cube stores numbers to show, nothing else. Losing it exposes nothing.');
    await expect(dl.locator('dd').nth(2)).toHaveText('The workflow runs in your repository. Delete it and the data stops.');
  });

  test('opaque ID matches the tkm_ pattern and no email or key-like strings appear in the section', async ({ page }) => {
    await page.goto('/');
    const text = await page.locator('#trust').innerText();
    expect(text).toMatch(/tkm_[0-9a-f]{4}…[0-9a-f]{4}/);
    expect(text).not.toMatch(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i); // emails
    expect(text).not.toMatch(/\b(sk|ghp|gho|ghs|AKIA|xox[bp])[-_A-Za-z0-9]{12,}/); // common key prefixes
    expect(text).not.toMatch(/[A-Za-z0-9+/]{32,}/); // long secret-looking blobs
  });
});
