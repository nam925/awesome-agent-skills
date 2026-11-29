import { test, expect } from '@playwright/test';
import { gotoReady, watchConsole } from './helpers';

test('no console errors or warnings during the full journey @smoke @journey', async ({ page }) => {
  const problems = watchConsole(page);
  await gotoReady(page);
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let i = 0; i <= 30; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), (max * i) / 30);
    await page.waitForTimeout(60);
  }
  for (let i = 30; i >= 0; i -= 3) {
    await page.evaluate((y) => window.scrollTo(0, y), (max * i) / 30);
    await page.waitForTimeout(40);
  }
  // Not ours: GPU driver chatter from screenshots/readbacks, Firefox's own WebGL
  // performance diagnostics about three.js internal render targets (and its notice
  // that it stopped reporting them), and Firefox's generic advisory shown on any
  // page with scroll-linked effects (the scroll story is scroll-linked by design).
  const ours = problems.filter(
    (p) =>
      !/GPU stall due to ReadPixels|GL Driver Message|swiftshader|WebGL warning: .*lazy initialization|no further warnings will be reported for this WebGL context|scroll-linked positioning effect/i.test(
        p,
      ),
  );
  expect(ours).toEqual([]);
});
