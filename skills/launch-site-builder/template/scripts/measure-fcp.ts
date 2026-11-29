// Measures FCP/LCP on the production preview under phone conditions
// (Slow 4G-like network, 4x CPU), with and without JavaScript.
// Usage: npm run preview (port 4173), then node scripts/measure-fcp.ts
import { chromium, devices } from '@playwright/test';

const URL = process.env.BASE_URL ?? 'http://localhost:4173/';

async function run(js: boolean) {
  const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  // Lighthouse throttling profiles: mobile = 150 ms RTT, 1.6 Mbps, 4x CPU;
  // desktop (DESKTOP=1) = 40 ms RTT, 10 Mbps, no CPU slowdown.
  const desktop = process.env.DESKTOP === '1';
  const ctx = await browser.newContext({
    ...(desktop ? { viewport: { width: 1350, height: 940 } } : devices['Pixel 7']),
    javaScriptEnabled: js,
  });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: desktop ? 40 : 150,
    downloadThroughput: ((desktop ? 10 : 1.6) * 1024 * 1024) / 8,
    uploadThroughput: (750 * 1024) / 8,
  });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: desktop ? 1 : 4 });
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForTimeout(4000);
  if (!js) {
    const fcp = await page.evaluate(() => Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? -1));
    await browser.close();
    return { fcp };
  }
  const marks = await page.evaluate(() => performance.getEntriesByType('mark').map((m) => `${m.name}@${Math.round(m.startTime)}`).join(' '));
  const longTasks = await page.evaluate(
    () =>
      new Promise<string>((resolve) => {
        const out: string[] = [];
        new PerformanceObserver((l) => l.getEntries().forEach((e) => out.push(`${Math.round(e.startTime)}+${Math.round(e.duration)}`))).observe({ type: 'longtask', buffered: true });
        setTimeout(() => resolve(out.join(' ')), 100);
      }),
  );
  console.log('marks', marks);
  console.log('long tasks', longTasks);
  const m = await page.evaluate(
    () =>
      new Promise<{ fcp: number; lcp: number; lcpEl: string }>((resolve) => {
        const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? -1;
        new PerformanceObserver((l) => {
          const e = l.getEntries().at(-1) as PerformanceEntry & { element?: Element };
          resolve({ fcp: Math.round(fcp), lcp: Math.round(e.startTime), lcpEl: `${e.element?.tagName}.${e.element?.className}` });
        }).observe({ type: 'largest-contentful-paint', buffered: true });
      }),
  );
  await browser.close();
  return m;
}

console.log('with JS   ', JSON.stringify(await run(true)));
console.log('without JS', JSON.stringify(await run(false)));
