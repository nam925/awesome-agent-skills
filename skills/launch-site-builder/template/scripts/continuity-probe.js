// Playwright MCP probe (browser_run_code_unsafe, filename=...).
// Walks the page in fixed scroll steps and measures d(chapter)/d(scroll) and
// d(glow)/d(scroll). A hard jump in camera or glow speed shows up as a large
// ratio between neighbouring steps. Also reports each section's px per chapter,
// which is what a per-section linear mapping would turn into speed jumps.
async (page) => {
  const out = {};
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    await page.setViewportSize(vp);
    await page.goto('http://localhost:5173/?probe=' + Date.now(), { waitUntil: 'load' });
    await page.waitForFunction(() => window.__tkm && window.__tkm.ready && window.__tkm.wakeDone, null, { timeout: 20000 });
    const r = await page.evaluate(async () => {
      const frame = () => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      const max = document.documentElement.scrollHeight - innerHeight;
      const step = 24;
      const ys = [];
      const cs = [];
      const gs = [];
      for (let y = 0; y <= max; y += step) {
        window.scrollTo(0, y);
        await frame();
        ys.push(y);
        cs.push(window.__tkm.progress);
        gs.push(window.__tkm.glowTarget);
      }
      // Central differences over a 4-step window to keep the numbers stable.
      const d = (arr) => arr.map((_, i) => (i < 2 || i > arr.length - 3 ? null : (arr[i + 2] - arr[i - 2]) / (4 * step)));
      const dc = d(cs);
      const dg = d(gs);
      const lastKeyY = ys[cs.findIndex((c) => c >= 6.999)] ?? max;
      let worstG = 1;
      let worstGAt = 0;
      for (let i = 3; i < dg.length - 3; i++) {
        const a = dg[i - 1];
        const b = dg[i];
        if (a > 2e-6 && b > 2e-6 && ys[i] < lastKeyY) {
          const ratio = Math.max(a / b, b / a);
          if (ratio > worstG) {
            worstG = ratio;
            worstGAt = ys[i];
          }
        }
      }
      let worstC = 1;
      let worstAt = 0;
      for (let i = 3; i < dc.length - 3; i++) {
        const a = dc[i - 1];
        const b = dc[i];
        if (a > 1e-6 && b > 1e-6 && ys[i] < lastKeyY) {
          const ratio = Math.max(a / b, b / a);
          if (ratio > worstC) {
            worstC = ratio;
            worstAt = ys[i];
          }
        }
      }
      const ids = ['wake', 'tilt', 'glow', 'path', 'trust', 'specs', 'faq', 'waitlist'];
      const tilt = document.getElementById('tilt');
      const spacer = tilt.parentElement.classList.contains('pin-spacer') ? tilt.parentElement : tilt;
      const tops = ids.map((id, i) => (i === 1 ? spacer : document.getElementById(id)).getBoundingClientRect().top + scrollY);
      const pxPerChapter = tops.slice(0, -1).map((t, i) => Math.round(tops[i + 1] - t));
      const glowMonotone = gs.every((g, i) => i === 0 || g >= gs[i - 1] - 1e-9);
      // Largest step-to-step change in speed, as a share of the peak speed. A
      // per-section linear mapping shows a big value at every section boundary.
      const jump = (dv) => {
        const vals = dv.filter((v, i) => v !== null && ys[i] < lastKeyY);
        const peak = Math.max(...vals);
        let worst = 0;
        for (let i = 1; i < vals.length; i++) worst = Math.max(worst, Math.abs(vals[i] - vals[i - 1]) / peak);
        return +worst.toFixed(3);
      };
      return { cameraJump: jump(dc), glowJump: jump(dg), lastKeyY, worstGlowSpeedRatio: +worstG.toFixed(3), worstGlowAtY: worstGAt, steps: ys.length, worstStepToStepSpeedRatio: +worstC.toFixed(3), worstAtY: worstAt, pxPerChapter, glowMonotone, glowEnd: gs[gs.length - 1] };
    });
    out[name] = r;
  }
  return JSON.stringify(out, null, 1);
}
