// Copies the two self-hosted variable fonts into public/fonts, subset to the
// characters this site actually uses (keeps both files under the 90 KB budget).
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import subsetFont from 'subset-font';

const out = new URL('../public/fonts/', import.meta.url);
await mkdir(out, { recursive: true });

// Printable ASCII + the typographic characters used in the copy.
const ascii = Array.from({ length: 0x7e - 0x20 + 1 }, (_, i) => String.fromCharCode(0x20 + i)).join('');
const extra = '’‘“”…–—×·©≥≤±°€£→✓✕';
const text = ascii + extra;

const fonts = [
  {
    src: '../node_modules/@fontsource-variable/big-shoulders/files/big-shoulders-latin-opsz-normal.woff2',
    dest: 'big-shoulders.woff2',
  },
  {
    src: '../node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2',
    dest: 'atkinson-hyperlegible-next.woff2',
  },
];

let total = 0;
for (const f of fonts) {
  const destUrl = new URL(f.dest, out);
  const srcUrl = new URL(f.src, import.meta.url);
  if (existsSync(destUrl) && (await stat(destUrl)).mtimeMs > (await stat(srcUrl)).mtimeMs) {
    total += (await stat(destUrl)).size;
    continue;
  }
  const buf = await readFile(srcUrl);
  // Keep variation axes (wght, opsz) intact.
  const subset = await subsetFont(buf, text, { targetFormat: 'woff2' });
  await writeFile(destUrl, subset);
  total += subset.length;
  console.log(`fonts: ${f.dest} ${(buf.length / 1024).toFixed(1)} KB -> ${(subset.length / 1024).toFixed(1)} KB`);
}
console.log(`fonts: total ${(total / 1024).toFixed(1)} KB`);
