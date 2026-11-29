// Summarises main-thread time by event type in a Chrome trace (renderer main thread).
// Usage: node scripts/trace-breakdown.mjs reports/trace.json
import { readFileSync } from 'node:fs';

const raw = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const events = Array.isArray(raw) ? raw : raw.traceEvents;
const main = events.find((e) => e.name === 'thread_name' && e.args?.name === 'CrRendererMain');
const pid = main.pid;
const tid = main.tid;
const totals = new Map();
const fnTotals = new Map();
for (const e of events) {
  if (e.pid !== pid || e.tid !== tid || e.ph !== 'X' || !e.dur) continue;
  totals.set(e.name, (totals.get(e.name) ?? 0) + e.dur / 1000);
  if (e.name === 'FunctionCall' || e.name === 'TimerFire' || e.name === 'FireAnimationFrame') {
    const k = `${e.name} ${e.args?.data?.functionName ?? ''} ${(e.args?.data?.url ?? '').split('/').pop()}:${e.args?.data?.lineNumber ?? ''}:${e.args?.data?.columnNumber ?? ''}`;
    fnTotals.set(k, (fnTotals.get(k) ?? 0) + e.dur / 1000);
  }
}
const top = (m, n) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${v.toFixed(0).padStart(6)} ms  ${k}`);
console.log('By event type:\n' + top(totals, 18).join('\n'));
console.log('\nTop callbacks:\n' + top(fnTotals, 10).join('\n'));
