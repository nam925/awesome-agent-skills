// Builds comparison sheets from critique screenshots.
// Usage:
//   node scripts/contact-sheet.mjs grid <dir> <prefix> <out.jpg>        all shots for one size in a grid
//   node scripts/contact-sheet.mjs pairs <beforeDir> <afterDir> <outDir> one before|after image per section
import sharp from 'sharp';
import { mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const [mode, a, b, c] = process.argv.slice(2);
const GAP = 16;
const BG = { r: 40, g: 34, b: 30 };

async function label(text, width) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="44"><rect width="100%" height="100%" fill="rgb(40,34,30)"/><text x="12" y="30" font-family="Arial" font-size="24" font-weight="700" fill="#E6DFD3">${text}</text></svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

async function tile(files, cols, scale, captions) {
  const metas = await Promise.all(files.map((f) => sharp(f).metadata()));
  const w = Math.round(metas[0].width * scale);
  const h = Math.round(metas[0].height * scale);
  const capH = captions ? 44 : 0;
  const rows = Math.ceil(files.length / cols);
  const comps = [];
  for (let i = 0; i < files.length; i++) {
    const x = (i % cols) * (w + GAP);
    const y = Math.floor(i / cols) * (h + capH + GAP);
    if (captions) comps.push({ input: await label(captions[i], w), left: x, top: y });
    comps.push({ input: await sharp(files[i]).resize(w, h).toBuffer(), left: x, top: y + capH });
  }
  return sharp({
    create: { width: cols * w + (cols - 1) * GAP, height: rows * (h + capH) + (rows - 1) * GAP, channels: 3, background: BG },
  }).composite(comps);
}

if (mode === 'grid') {
  const files = readdirSync(a).filter((f) => f.startsWith(b)).sort().map((f) => join(a, f));
  const cols = b.startsWith('phone') ? 5 : 2;
  await (await tile(files, cols, b.startsWith('phone') ? 0.6 : 0.5)).jpeg({ quality: 82 }).toFile(c);
  console.log('wrote', c);
} else if (mode === 'pairs') {
  mkdirSync(c, { recursive: true });
  const names = [...new Set(readdirSync(a).filter((f) => f.endsWith('.png')).map((f) => f.replace(/^(desktop|phone)-/, '').replace('.png', '')))].sort();
  for (const n of names) {
    // Row 1: desktop before | after. Row 2: phone before | after (narrower, so own sheet row).
    const desk = await (await tile([join(a, `desktop-${n}.png`), join(b, `desktop-${n}.png`)], 2, 0.5, ['Before (desktop)', 'After (desktop)'])).png().toBuffer();
    const phone = await (await tile([join(a, `phone-${n}.png`), join(b, `phone-${n}.png`)], 2, 0.5, ['Before (phone)', 'After (phone)'])).png().toBuffer();
    const dm = await sharp(desk).metadata();
    const pm = await sharp(phone).metadata();
    await sharp({ create: { width: dm.width + GAP + pm.width, height: Math.max(dm.height, pm.height), channels: 3, background: BG } })
      .composite([{ input: desk, left: 0, top: 0 }, { input: phone, left: dm.width + GAP, top: 0 }])
      .jpeg({ quality: 82 })
      .toFile(join(c, `${n}.jpg`));
    console.log('wrote', join(c, `${n}.jpg`));
  }
}
