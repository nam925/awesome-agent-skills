// Captures every section at desktop and phone sizes, for design reviews.
// Needs the test build served (npm run build:test && npm run preview:test).
// Usage: node scripts/capture-sections.ts <label>   ->  reports/critique/<label>/<viewport>-<section>.png
import { chromium, devices } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const label = process.argv[2] ?? 'shots';
const BASE = process.env.BASE_URL ?? 'http://localhost:4174';
const outDir = new URL(`../reports/critique/${label}/`, import.meta.url);
await mkdir(outDir, { recursive: true });

// tilt is captured at each of its three beats.
const SHOTS: { name: string; id: string; tilt?: number }[] = [
  { name: '1-wake', id: 'wake' },
  { name: '2a-tilt-kiro', id: 'tilt', tilt: 1 / 6 },
  { name: '2b-tilt-bedrock', id: 'tilt', tilt: 1 / 2 },
  { name: '2c-tilt-copilot', id: 'tilt', tilt: 5 / 6 },
  { name: '3-glow', id: 'glow' },
  { name: '4-path', id: 'path' },
  { name: '5-trust', id: 'trust' },
  { name: '6-specs', id: 'specs' },
  { name: '7-faq', id: 'faq' },
  { name: '8-waitlist', id: 'waitlist' },
];

const VIEWPORTS = [
  { name: 'desktop', ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { name: 'phone', ctx: { ...devices['iPhone 14'], defaultBrowserType: undefined } },
];

const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext(vp.ctx as never);
  const page = await ctx.newPage();
  await page.goto(BASE + '/');
  await page.waitForFunction(() => (window as any).__tkm?.ready && (window as any).__tkm?.wakeDone, null, { timeout: 45000 });
  for (const s of SHOTS) {
    await page.evaluate(({ id, tilt }) => {
      const el = document.getElementById(id)!;
      if (tilt !== undefined) {
        const spacer = el.parentElement!;
        const top = spacer.getBoundingClientRect().top + scrollY;
        const range = spacer.classList.contains('pin-spacer') ? spacer.offsetHeight - innerHeight : el.offsetHeight - innerHeight;
        window.scrollTo(0, top + range * tilt);
      } else if (id === 'waitlist') {
        window.scrollTo(0, document.documentElement.scrollHeight);
      } else {
        window.scrollTo(0, el.getBoundingClientRect().top + scrollY);
      }
    }, s);
    await page.waitForTimeout(300);
    await page.waitForFunction(() => {
      const t = (window as any).__tkm;
      return t && Math.abs(t.smooth - t.progress) < 0.002;
    }, null, { timeout: 15000 });
    await page.waitForTimeout(450);
    await page.screenshot({ path: new URL(`${vp.name}-${s.name}.png`, outDir).pathname.replace(/^\/([A-Z]:)/, '$1') });
  }
  await ctx.close();
}
await browser.close();
console.log(`saved to reports/critique/${label}/`);
