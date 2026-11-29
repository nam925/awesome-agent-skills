import { test, expect } from '@playwright/test';
import { gotoReady, scrollToC, scrollToY, sectionTop } from './helpers';

const STEPS = ['action', 'relay', 'phone', 'bluetooth'];

async function currentStep(page: import('@playwright/test').Page) {
  return page.evaluate(() => document.querySelector('#path .step[aria-current="step"]')?.getAttribute('data-step') ?? null);
}

test.describe('2.4 How it works', () => {
  test.beforeEach(async ({ page }) => gotoReady(page));

  test('steps become current in order and reverse when scrolling back @journey', async ({ page }) => {
    // Packet runs from c = 2.7 to 3.6.
    const seen: (string | null)[] = [];
    for (const c of [2.85, 3.08, 3.32, 3.56]) {
      await scrollToC(page, c);
      seen.push(await currentStep(page));
    }
    expect(seen).toEqual(STEPS);
    const back: (string | null)[] = [];
    for (const c of [3.32, 3.08, 2.85, 2.6]) {
      await scrollToC(page, c);
      back.push(await currentStep(page));
    }
    expect(back).toEqual(['phone', 'relay', 'action', null]);
  });

  test('"Read the workflow file" opens the FAQ item', async ({ page }) => {
    await scrollToY(page, await sectionTop(page, 'path'));
    await page.getByRole('link', { name: 'Read the workflow file' }).click();
    await expect(page.locator('#faq-workflow')).toHaveAttribute('open', '');
    await expect(page.locator('#faq-workflow pre')).toBeInViewport({ timeout: 8000 });
  });
});
