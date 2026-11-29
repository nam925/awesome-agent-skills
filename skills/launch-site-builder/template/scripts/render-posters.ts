// Renders the poster stills from the real scene (SPEC 6.3 step 2): one per chapter,
// 1280x800, saved as AVIF (+ WebP fallback) in public/poster/.
// Usage: start the dev server (npm run dev), then `npm run posters`.
// Optional: BASE_URL=http://localhost:5173
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const BASE = process.env.BASE_URL ?? 'http://localhost:5173';
const IDS = ['wake', 'tilt', 'glow', 'path', 'sources', 'team', 'trust', 'specs', 'faq', 'waitlist'];
const out = new URL('../public/poster/', import.meta.url);
await mkdir(out, { recursive: true });

const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
await page.goto(`${BASE}/?quality=desktop`);
await page.waitForFunction(() => (window as any).__tkm?.wakeDone === true, null, { timeout: 30000 });

for (const id of IDS) {
  // Scroll so the camera sits on the chapter's key frame (tilt: the Kiro beat).
  await page.evaluate((chapterId) => {
    const el = document.getElementById(chapterId)!;
    const top = el.getBoundingClientRect().top + scrollY;
    const y = chapterId === 'tilt' ? top + innerHeight * 0.5 : chapterId === 'waitlist' ? document.documentElement.scrollHeight : top;
    window.scrollTo(0, y);
  }, id);
  await page.waitForTimeout(400);
  await page.waitForFunction(() => {
    const t = (window as any).__tkm;
    return t && Math.abs(t.smooth - t.progress) < 0.001;
  });
  await page.addStyleTag({ content: 'main,header,footer,.rail,.skip-link{visibility:hidden!important}' });
  await page.waitForTimeout(300);
  const png = await page.locator('.stage__canvas').screenshot({ type: 'png' });
  await page.addStyleTag({ content: 'main,header,footer,.rail{visibility:visible!important}' });

  // The hero poster is the LCP image: Chrome ignores images under 0.05 bits per
  // pixel as "low entropy", so it is encoded at a higher quality than the rest.
  const hero = id === 'wake';
  const avif = await sharp(png).avif({ quality: hero ? 80 : 48, effort: 6, chromaSubsampling: hero ? '4:4:4' : '4:2:0' }).toBuffer();
  const webp = await sharp(png).webp({ quality: hero ? 88 : 70 }).toBuffer();
  const bpp = (avif.length * 8) / (1280 * 800);
  if (hero && bpp < 0.05) console.warn(`poster wake: ${bpp.toFixed(3)} bpp is below Chrome's LCP entropy threshold`);
  await writeFile(new URL(`${id}.avif`, out), avif);
  await writeFile(new URL(`${id}.webp`, out), webp);
  console.log(`poster ${id}: avif ${(avif.length / 1024).toFixed(1)} KB, webp ${(webp.length / 1024).toFixed(1)} KB`);
}

await browser.close();
