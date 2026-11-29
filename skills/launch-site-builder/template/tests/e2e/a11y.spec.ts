import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import sharp from 'sharp';
import { CHAPTERS, contrast, gotoReady, parseRgb, scrollToChapter, scrollToTilt } from './helpers';

async function goChapter(page: Page, id: string) {
  if (id === 'tilt') await scrollToTilt(page, 1 / 6);
  else await scrollToChapter(page, id);
  await page.waitForTimeout(400);
}

/**
 * Measures text contrast against the pixels actually rendered behind it:
 * hides all text, screenshots the viewport, then compares each visible text
 * element's colour with the brightest 5% of background pixels in its box.
 */
async function renderedContrast(page: Page) {
  const boxes = await page.evaluate(() => {
    const sel = 'main h1, main h2, main h3, main p, main li, main dt, main dd, main th, main td, main label, main summary, main a, main legend';
    const out: { text: string; x: number; y: number; w: number; h: number; color: string; size: number; weight: number }[] = [];
    // Resolve any CSS colour syntax (oklch(), color-mix()...) to sRGB by painting a pixel.
    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    const toRgb = (css: string) => {
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = css;
      probe.fillRect(0, 0, 1, 1);
      const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
      return `rgb(${r}, ${g}, ${b})`;
    };
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || Number(cs.opacity) < 0.5 || el.closest('[hidden], .hp, .visually-hidden')) continue;
      // Only direct text, not containers whose text belongs to a measured child.
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim().length > 1);
      if (!own) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
      out.push({
        text: el.textContent!.trim().slice(0, 40),
        x: Math.max(0, r.left),
        y: Math.max(0, r.top),
        w: Math.min(innerWidth, r.right) - Math.max(0, r.left),
        h: Math.min(innerHeight, r.bottom) - Math.max(0, r.top),
        color: toRgb(cs.color),
        size: parseFloat(cs.fontSize),
        weight: Number(cs.fontWeight),
      });
    }
    return out;
  });
  const style = await page.addStyleTag({ content: 'main *, main *::after { color: transparent !important; text-decoration-color: transparent !important; caret-color: transparent !important; }' });
  await page.waitForTimeout(120);
  const shot = await page.screenshot();
  await style.evaluate((n) => (n as Element).remove());
  const img = sharp(shot);
  const { width, height } = await img.metadata();
  const raw = await img.removeAlpha().raw().toBuffer();
  const dpr = width! / (await page.evaluate(() => innerWidth));
  const results: { text: string; ratio: number; need: number }[] = [];
  for (const b of boxes) {
    const lum: { l: number; rgb: number[] }[] = [];
    const x0 = Math.floor(b.x * dpr);
    const y0 = Math.floor(b.y * dpr);
    const x1 = Math.min(width!, Math.ceil((b.x + b.w) * dpr));
    const y1 = Math.min(height!, Math.ceil((b.y + b.h) * dpr));
    const step = Math.max(1, Math.floor(((x1 - x0) * (y1 - y0)) / 4000));
    for (let i = 0, y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++, i++) {
        if (i % step) continue;
        const o = (y * width! + x) * 3;
        const rgb = [raw[o], raw[o + 1], raw[o + 2]];
        lum.push({ l: rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722, rgb });
      }
    }
    if (!lum.length) continue;
    lum.sort((a, c) => a.l - c.l);
    const text = parseRgb(b.color);
    const textLight = text[0] * 0.2126 + text[1] * 0.7152 + text[2] * 0.0722 > 128;
    // Light text: worst case is the brightest background; dark text: the darkest.
    const bg = textLight ? lum[Math.floor(lum.length * 0.95)].rgb : lum[Math.floor(lum.length * 0.05)].rgb;
    const large = b.size >= 24 || (b.size >= 18.66 && b.weight >= 700);
    results.push({ text: b.text, ratio: contrast(text, bg), need: large ? 3 : 4.5 });
  }
  return results;
}

test.describe('Accessibility', () => {
  test('axe finds no serious or critical violations at any chapter @smoke', async ({ page }) => {
    await gotoReady(page);
    for (const id of CHAPTERS) {
      await goChapter(page, id);
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      const bad = res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${id}: ${v.id} (${v.nodes.length})`)).toEqual([]);
    }
  });

  test('text contrast against the rendered scene is AA at every chapter @chromium-only', async ({ page }) => {
    await gotoReady(page);
    const failures: string[] = [];
    for (const id of CHAPTERS) {
      await goChapter(page, id);
      for (const r of await renderedContrast(page)) {
        if (r.ratio < r.need) failures.push(`${id}: "${r.text}" ${r.ratio.toFixed(2)} < ${r.need}`);
      }
    }
    expect(failures).toEqual([]);
  });

  test('keyboard tab order and visible focus @desktop-only', async ({ page }) => {
    await gotoReady(page);
    const expected = [
      'Skip to waitlist',
      'Join the waitlist',
      'See how it works',
      'radio:kiro',
      'Read the workflow file',
      'How an adapter works',
      'Read the security notes',
      'Which AI services does it support?',
      'How do I add another AI service?',
      'Do I need to give Tokenometer my API keys?',
      'What does the GitHub workflow look like?',
      'Does it work without my phone nearby?',
      'How long does the battery last?',
      'When does it ship and how much will it cost?',
      'Can a team share one?',
      'What do you do with my email?',
      'email:email',
      'checkbox:kiro',
      'checkbox:bedrock',
      'checkbox:copilot',
      'checkbox:claude',
      'checkbox:openai',
      'checkbox:other',
      'Join the waitlist',
      'Privacy',
      'Contact',
    ];
    const got: string[] = [];
    for (let i = 0; i < expected.length; i++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        const name = el instanceof HTMLInputElement ? `${el.type}:${el.value || el.name}` : (el.textContent ?? '').trim();
        // Focus ring: the element itself, or (for visually hidden radios) the label text next to it.
        const target = el instanceof HTMLInputElement && el.type === 'radio' ? (el.nextElementSibling as HTMLElement) : el;
        const cs = getComputedStyle(target);
        return { name, focusVisible: el.matches(':focus-visible'), outline: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2 };
      });
      got.push(info.name);
      expect(info.focusVisible, info.name).toBe(true);
      expect(info.outline, `focus ring on ${info.name}`).toBe(true);
    }
    expect(got).toEqual(expected);
  });

  test('skip link jumps to the waitlist @desktop-only', async ({ page }) => {
    await gotoReady(page);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to waitlist' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#waitlist-title')).toBeFocused({ timeout: 8000 });
  });

  test('reflows at 320 px with no horizontal scroll @layout', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await gotoReady(page);
    for (const id of CHAPTERS) {
      await goChapter(page, id);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), id).toBeLessThanOrEqual(0);
    }
  });

  test('200% zoom (720 px CSS width) keeps all content reachable @desktop-only', async ({ page }) => {
    await page.setViewportSize({ width: 720, height: 450 });
    await gotoReady(page);
    for (const id of CHAPTERS) {
      await goChapter(page, id);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), id).toBeLessThanOrEqual(0);
    }
    await expect(page.locator('form[data-waitlist] button[type="submit"]')).toBeInViewport();
  });
});
