// Playwright MCP capture script (browser_run_code_unsafe, filename=...).
// Takes one screenshot per section beat at desktop (1440x900) and phone (390x844).
// Output folder comes from window.name set below; edit OUT before running.
async (page) => {
  const OUT = 'C:/workspace/claude-app/Tokenometer-video-test/reports/critique/after-mid';

  // c positions (fractional chapter) for each shot. Tilt beats use the pinned range.
  const SHOTS = [
    ['1-wake', { c: 0 }],
    ['2a-tilt-kiro', { tilt: 0 }],
    ['2b-tilt-bedrock', { tilt: 1 }],
    ['2c-tilt-copilot', { tilt: 2 }],
    ['3-glow', { c: 2.6 }],
    ['4-path', { c: 3.45 }],
    ['5-trust', { c: 4.35 }],
    ['6-specs', { c: 5.35 }],
    ['7-faq', { c: 6.35 }],
    ['8-waitlist', { end: true }],
  ];
  const SIZES = [
    ['desktop', { width: 1440, height: 900 }],
    ['phone', { width: 390, height: 844 }],
  ];

  const yFor = (spec) =>
    page.evaluate((spec) => {
      const ids = ['wake', 'tilt', 'glow', 'path', 'trust', 'specs', 'faq', 'waitlist'];
      const max = document.documentElement.scrollHeight - innerHeight;
      if (spec.end) return max;
      const tilt = document.getElementById('tilt');
      const spacer = tilt.parentElement.classList.contains('pin-spacer') ? tilt.parentElement : tilt;
      const top = (el) => el.getBoundingClientRect().top + scrollY;
      const anchors = ids.map((id, i) => (i === 1 ? top(spacer) : top(document.getElementById(id))));
      anchors[0] = 0;
      anchors[7] = Math.min(anchors[7], max);
      if (spec.tilt !== undefined) {
        const pinLen = spacer.offsetHeight - innerHeight;
        return anchors[1] + ((spec.tilt + 0.5) / 3) * pinLen;
      }
      return { lo: 0, hi: max, c: spec.c };
    }, spec);

  // Find the scroll position whose chapter value is c (the conductor's own mapping,
  // linear or curved), by bisection on the live test hook.
  const frame = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  const yForC = async (spec) => {
    const r = await yFor(spec);
    if (typeof r === 'number') return r;
    let { lo, hi } = r;
    for (let k = 0; k < 22; k++) {
      const mid = (lo + hi) / 2;
      await page.evaluate((y) => window.scrollTo(0, y), mid);
      await frame();
      const c = await page.evaluate(() => window.__tkm.progress);
      if (c < r.c) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  };

  const settle = async () => {
    await page.waitForFunction(
      () => window.__tkm && window.__tkm.ready && Math.abs(window.__tkm.smooth - window.__tkm.progress) < 0.002,
      null,
      { timeout: 15000 },
    );
    await page.waitForTimeout(450);
  };

  const results = [];
  for (const [sizeName, vp] of SIZES) {
    await page.setViewportSize(vp);
    await page.goto('http://localhost:5173/?shots=' + Date.now(), { waitUntil: 'load' });
    await page.waitForFunction(() => window.__tkm && window.__tkm.ready && window.__tkm.wakeDone, null, { timeout: 20000 });
    await page.waitForTimeout(600);
    for (const [name, spec] of SHOTS) {
      const y = await yForC(spec);
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await page.waitForTimeout(150);
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await settle();
      const file = `${OUT}/${sizeName}-${name}.png`;
      await page.screenshot({ path: file });
      const s = await page.evaluate(() => window.__tkm);
      results.push(`${file} c=${s.progress.toFixed(2)} glow=${s.glow.toFixed(2)} ch=${s.chapter}`);
    }
  }
  return results.join('\n');
}
