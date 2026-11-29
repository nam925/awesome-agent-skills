import { test, expect, type Page } from '@playwright/test';
import { gzipSync } from 'node:zlib';
import { gotoReady, tkm } from './helpers';

/** Scrolls the whole page over `ms` while sampling frame times with rAF. */
async function scrollAndSample(page: Page, ms: number) {
  return page.evaluate(async (duration) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const deltas: number[] = [];
    const longTasks: number[] = [];
    const obs = new PerformanceObserver((list) => list.getEntries().forEach((e) => longTasks.push(e.duration)));
    try {
      obs.observe({ type: 'longtask', buffered: false });
    } catch {
      /* not supported */
    }
    await new Promise<void>((resolve) => {
      const start = performance.now();
      let last = start;
      const tick = (now: number) => {
        deltas.push(now - last);
        last = now;
        const t = Math.min(1, (now - start) / duration);
        window.scrollTo(0, max * t);
        if (t < 1) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
    obs.disconnect();
    deltas.shift();
    const sorted = [...deltas].sort((a, b) => a - b);
    return {
      frames: deltas.length,
      p50: sorted[Math.floor(sorted.length * 0.5)],
      p95: sorted[Math.floor(sorted.length * 0.95)],
      worst: sorted[sorted.length - 1],
      longTasks,
    };
  }, ms);
}

test.describe('Performance @chromium-only', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'Chromium only');

  test('desktop: p95 frame time while scrolling the whole page @desktop-only', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop-chromium', 'desktop project');
    await gotoReady(page);
    await page.waitForTimeout(3500); // past the governor's warm-up window
    const r = await scrollAndSample(page, 12_000);
    const t = await tkm(page);
    info.annotations.push({ type: 'perf', description: JSON.stringify({ ...r, longTasks: r.longTasks.length, quality: t.quality, bloom: t.bloom, dpr: t.dpr, calls: t.calls }) });
    console.log('desktop perf', JSON.stringify({ p50: r.p50, p95: r.p95, worst: r.worst, frames: r.frames, bloom: t.bloom, dpr: t.dpr }));
    expect(r.p95).toBeLessThanOrEqual(16.7 + 1.5); // rAF jitter allowance on a 60 Hz display
    expect(t.calls).toBeLessThanOrEqual(60);
    expect(t.triangles).toBeLessThanOrEqual(120_000);
  });

  test('mobile: 4x CPU throttle, lightweight scene holds the fallback floor', async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile-chromium', 'mobile project');
    const cdp = await page.context().newCDPSession(page);
    await gotoReady(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.waitForTimeout(3500);
    const r = await scrollAndSample(page, 12_000);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    const t = await tkm(page);
    console.log('mobile perf (4x CPU)', JSON.stringify({ p50: r.p50, p95: r.p95, worst: r.worst, frames: r.frames, quality: t.quality, dpr: t.dpr }));
    expect(t.quality).toBe('mobile');
    expect(t.bloom).toBe(false);
    expect(t.shadows).toBe(false);
    expect(t.calls).toBeLessThanOrEqual(30);
    expect(t.triangles).toBeLessThanOrEqual(40_000);
    expect(r.p95).toBeLessThanOrEqual(22);
  });

  test('transfer budget: initial JS, 3D chunk, fonts, poster, total @desktop-only', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop-chromium', 'desktop project');
    const bodies: { url: string; type: string; bytes: number; gz: number }[] = [];
    page.on('response', async (res) => {
      try {
        const buf = await res.body();
        const url = res.url();
        const type = url.endsWith('.js') ? 'js' : url.endsWith('.css') ? 'css' : url.endsWith('.woff2') ? 'font' : /\.(avif|webp|png)$/.test(url) ? 'img' : url.endsWith('/') || url.endsWith('.html') ? 'html' : 'other';
        const compressible = type === 'js' || type === 'css' || type === 'html';
        bodies.push({ url, type, bytes: buf.length, gz: compressible ? gzipSync(buf).length : buf.length });
      } catch {
        /* redirects have no body */
      }
    });
    await gotoReady(page);
    await page.waitForTimeout(1000);
    const kb = (n: number) => n / 1024;
    const js = bodies.filter((b) => b.type === 'js' && !/testHooks/.test(b.url));
    const scene = js.filter((b) => /\/scene-/.test(b.url));
    const initial = js.filter((b) => !/\/scene-/.test(b.url));
    const fonts = bodies.filter((b) => b.type === 'font');
    const poster = bodies.filter((b) => /\/poster\/wake\./.test(b.url));
    const total = bodies.filter((b) => !/testHooks/.test(b.url)).reduce((s, b) => s + b.gz, 0);
    const report = {
      initialJsGz: kb(initial.reduce((s, b) => s + b.gz, 0)),
      sceneGz: kb(scene.reduce((s, b) => s + b.gz, 0)),
      fonts: kb(fonts.reduce((s, b) => s + b.bytes, 0)),
      poster: kb(poster.reduce((s, b) => s + b.bytes, 0)),
      totalGz: kb(total),
    };
    console.log('transfer', JSON.stringify(report));
    info.annotations.push({ type: 'transfer', description: JSON.stringify(report) });
    expect(report.initialJsGz).toBeLessThanOrEqual(60);
    expect(report.sceneGz).toBeLessThanOrEqual(190);
    expect(report.fonts).toBeLessThanOrEqual(90);
    expect(report.poster).toBeLessThanOrEqual(45);
    expect(report.totalGz).toBeLessThanOrEqual(450);
  });

  test('no long task over 200 ms after load @desktop-only', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop-chromium', 'desktop project');
    await gotoReady(page);
    await page.waitForTimeout(1500);
    const r = await scrollAndSample(page, 6000);
    expect(r.longTasks.filter((d) => d > 200)).toEqual([]);
  });
});
