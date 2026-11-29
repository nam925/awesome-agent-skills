// Builds review sheets from reports/critique/<label>/ screenshots.
//   node scripts/contact-sheets.mjs pair <label>          -> desktop + phone side by side, per section
//   node scripts/contact-sheets.mjs compare before after  -> before | after, per section and viewport
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';

const root = new URL('../reports/critique/', import.meta.url);
const path = (u) => u.pathname.replace(/^\/([A-Z]:)/, '$1');
const [mode, a, b] = process.argv.slice(2);
const H = 620; // row height
const GAP = 16;
const BG = { r: 12, g: 10, b: 9, alpha: 1 };

async function scaled(file, height) {
  const img = sharp(file);
  const m = await img.metadata();
  const w = Math.round((m.width / m.height) * height);
  return { buf: await img.resize(w, height).png().toBuffer(), w };
}

async function label(text, width) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="40"><rect width="100%" height="100%" fill="#0c0a09"/><text x="8" y="27" font-family="Arial" font-size="22" fill="#e6dfd3">${text}</text></svg>`;
  return Buffer.from(svg);
}

async function row(items, outFile) {
  const parts = [];
  let x = 0;
  for (const it of items) {
    const s = await scaled(it.file, H);
    parts.push({ input: await label(it.title, s.w), left: x, top: 0 });
    parts.push({ input: s.buf, left: x, top: 40 });
    x += s.w + GAP;
  }
  await sharp({ create: { width: x - GAP, height: H + 40, channels: 4, background: BG } })
    .composite(parts)
    .jpeg({ quality: 82 })
    .toFile(outFile);
}

if (mode === 'pair') {
  const dir = new URL(`${a}/`, root);
  const out = new URL(`sheets-${a}/`, root);
  await mkdir(out, { recursive: true });
  const files = (await readdir(dir)).filter((f) => f.startsWith('desktop-'));
  for (const f of files) {
    const name = f.replace('desktop-', '').replace('.png', '');
    await row(
      [
        { file: path(new URL(f, dir)), title: `${a} · desktop · ${name}` },
        { file: path(new URL(`phone-${name}.png`, dir)), title: 'phone' },
      ],
      path(new URL(`${name}.jpg`, out)),
    );
  }
  console.log(`sheets in reports/critique/sheets-${a}/`);
} else if (mode === 'compare') {
  const out = new URL(`compare/`, root);
  await mkdir(out, { recursive: true });
  const files = (await readdir(new URL(`${a}/`, root))).filter((f) => f.endsWith('.png'));
  for (const f of files) {
    const name = f.replace('.png', '');
    await row(
      [
        { file: path(new URL(`${a}/${f}`, root)), title: `BEFORE · ${name}` },
        { file: path(new URL(`${b}/${f}`, root)), title: `AFTER · ${name}` },
      ],
      path(new URL(`${name}.jpg`, out)),
    );
  }
  console.log('compare sheets in reports/critique/compare/');
}
