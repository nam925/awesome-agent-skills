import { test, expect } from '@playwright/test';
import { gotoReady, scrollToChapter, tkm, watchConsole } from './helpers';

test.describe('Without WebGL @nowebgl', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'no-webgl', 'no-webgl project only'));

  test('falls back to posters and chapter stills, everything still works', async ({ page }) => {
    const problems = watchConsole(page);
    await gotoReady(page);
    const t = await tkm(page);
    expect(t.fallback).toBe(true);
    await expect(page.locator('.stage')).toHaveClass(/is-fallback/);
    await expect(page.locator('.stage__poster img')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('opacity', '1');

    await scrollToChapter(page, 'path');
    await expect(page.locator('.stage__poster img')).toHaveAttribute('src', '/poster/path.webp');
    await expect(page.locator('.stage__poster source')).toHaveAttribute('srcset', '/poster/path.avif');

    await scrollToChapter(page, 'waitlist');
    await page.locator('#email').fill(`fallback.${Date.now()}@example.com`);
    await page.locator('form[data-waitlist] button[type="submit"]').click();
    await expect(page.locator('[data-form-status]')).toContainText('You’re on the list.');
    expect(problems).toEqual([]);
  });
});
