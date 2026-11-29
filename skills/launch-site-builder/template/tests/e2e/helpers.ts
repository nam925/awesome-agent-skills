import { expect, type Page, type APIRequestContext } from '@playwright/test';

export interface Tkm {
  ready: boolean;
  chapter: string;
  progress: number;
  smooth: number;
  glow: number;
  account: string | null;
  packet: number;
  quality: string | null;
  fps: number;
  calls: number;
  triangles: number;
  dpr: number;
  bloom: boolean;
  shadows: boolean;
  lenis: boolean;
  reduce: boolean;
  live: boolean;
  fallback: boolean;
  wakeDone: boolean;
}

export const CHAPTERS = ['wake', 'tilt', 'glow', 'path', 'sources', 'team', 'trust', 'specs', 'faq', 'waitlist'] as const;

export const tkm = (page: Page) => page.evaluate(() => (window as unknown as { __tkm: Tkm }).__tkm);

/** Load the page and wait until the scene (or fallback) is ready and the load moment has finished. */
export async function gotoReady(page: Page, path = '/') {
  await page.goto(path);
  await page.waitForFunction(() => {
    const t = (window as unknown as { __tkm?: Tkm }).__tkm;
    return !!t && t.ready && t.wakeDone;
  }, null, { timeout: 45_000 });
}

/** Scroll to an absolute y and wait until the damped camera state has settled. */
export async function scrollToY(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  // Let two frames run first: before the next frame reads the new scroll position,
  // `progress` still equals the old settled `smooth`, so the check below would pass
  // at once on stale values (a race that fails whenever frames are slower).
  await page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));
  await expect
    .poll(async () => {
      const t = await tkm(page);
      return Math.abs(t.smooth - t.progress) < 0.002 || t.reduce;
    }, { timeout: 10_000 })
    .toBe(true);
  // Let ScrollTrigger and the DOM mirrors catch up.
  await page.waitForTimeout(150);
}

/** Scroll to the position of fractional chapter value c (wake = 0, tilt = 1, ...). */
export async function scrollToC(page: Page, c: number) {
  const y = await page.evaluate((v) => (window as unknown as { __tkmYAt: (c: number) => number }).__tkmYAt(v), c);
  await scrollToY(page, y);
}

/** Absolute top (scroll position) of a section, including pin spacing. */
export function sectionTop(page: Page, id: string) {
  return page.evaluate((sid) => {
    const el = document.getElementById(sid)!;
    return Math.round(el.getBoundingClientRect().top + scrollY);
  }, id);
}

export async function scrollToChapter(page: Page, id: string) {
  const y = id === 'waitlist' ? await page.evaluate(() => document.documentElement.scrollHeight) : await sectionTop(page, id);
  await scrollToY(page, y);
}

/** Scroll so the tilt pin is at a fraction of its range. */
export async function scrollToTilt(page: Page, fraction: number) {
  const y = await page.evaluate((f) => {
    const spacer = document.querySelector('#tilt')!.parentElement!;
    const top = spacer.getBoundingClientRect().top + scrollY;
    const pinned = spacer.classList.contains('pin-spacer');
    const range = pinned ? spacer.offsetHeight - innerHeight : document.getElementById('tilt')!.offsetHeight - innerHeight;
    return top + range * f;
  }, fraction);
  await scrollToY(page, y);
}

export async function resetApi(request: APIRequestContext) {
  await request.post('/api/__test/reset');
}

/** Reads a glow custom property. The site sets these on the glow-consuming elements (e.g. the rail), not :root. */
export const cssVar = (page: Page, name: string, selector = '.rail') =>
  page.evaluate(([n, sel]) => getComputedStyle(document.querySelector(sel) ?? document.documentElement).getPropertyValue(n).trim(), [name, selector] as const);

/** Collects console errors and warnings for a page. */
export function watchConsole(page: Page) {
  const problems: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') problems.push(`${msg.type()}: ${msg.text()}`);
  });
  page.on('pageerror', (err) => problems.push(`pageerror: ${err.message}`));
  return problems;
}

/** WCAG relative luminance of an sRGB 0..255 triple. */
export function luminance([r, g, b]: number[]) {
  const f = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function contrast(a: number[], b: number[]) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function parseRgb(css: string): number[] {
  const m = css.match(/[\d.]+/g)!.map(Number);
  return m.slice(0, 3);
}
