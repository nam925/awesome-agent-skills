#!/usr/bin/env node
// no-slop-yet-exec locator. Extracts slide text from .pptx (no dependencies) or reads .md/.txt,
// then points at likely AI tells, each labelled with its humanizer section (vendor/humanizer/SKILL.md).
// It locates; it does not judge. Every hit is checked against references/slide-adapter.md.
// Usage: node scan.js <file.pptx|file.md|file.txt> [--json] [--notes] [--dump] [--slides 2,5,13]
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith('--') && !/^\d[\d,]*$/.test(a));
const asJson = args.includes('--json');
const withNotes = args.includes('--notes');
const dump = args.includes('--dump');
const si = args.indexOf('--slides');
const only = si >= 0 && args[si + 1] ? new Set(args[si + 1].split(',').map(Number)) : null;
if (!file) {
  console.error('Usage: node scan.js <file.pptx|file.md|file.txt> [--json] [--notes] [--dump] [--slides 2,5,13]');
  process.exit(2);
}

// ---------- minimal zip reader ----------
function readZip(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('Not a zip file');
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const entries = {};
  for (let n = 0; n < count; n++) {
    const method = buf.readUInt16LE(p + 10);
    const csize = buf.readUInt32LE(p + 20);
    const nlen = buf.readUInt16LE(p + 28), xlen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nlen);
    entries[name] = () => {
      const lnlen = buf.readUInt16LE(local + 26), lxlen = buf.readUInt16LE(local + 28);
      const start = local + 30 + lnlen + lxlen;
      const data = buf.subarray(start, start + csize);
      return (method === 8 ? zlib.inflateRawSync(data) : data).toString('utf8');
    };
    p += 46 + nlen + xlen + clen;
  }
  return entries;
}

const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

function shapesFromXml(xml) {
  const out = [];
  for (const sp of xml.matchAll(/<p:(?:sp|graphicFrame)\b[\s\S]*?<\/p:(?:sp|graphicFrame)>/g)) {
    const s = sp[0];
    const nm = (s.match(/<p:cNvPr [^>]*name="([^"]*)"/) || [])[1] || '';
    const ph = (s.match(/<p:ph [^>]*type="([^"]*)"/) || [])[1] || '';
    const off = s.match(/<a:off x="(-?\d+)" y="(-?\d+)"/);
    const sz = [...s.matchAll(/<a:rPr [^>]*sz="(\d+)"/g)].map(m => +m[1]);
    const paras = [...s.matchAll(/<a:p>([\s\S]*?)<\/a:p>/g)]
      .map(m => dec([...m[1].matchAll(/<a:t(?: [^>]*)?>([\s\S]*?)<\/a:t>/g)].map(t => t[1]).join('')))
      .filter(t => t.trim());
    if (paras.length) out.push({
      shape: nm, ph, table: s.startsWith('<p:graphicFrame'),
      y: off ? +off[2] : 1e12, x: off ? +off[1] : 0, size: sz.length ? Math.max(...sz) / 100 : 0,
      text: paras.join('\n'),
    });
  }
  return out;
}

const words = t => (t.match(/[A-Za-z0-9][\w'’%/.-]*/g) || []).length;

// Roles: placeholder titles win. Otherwise the deck uses free text boxes named "Text N":
// the top-most box is the slide label, and the next box above ~1.9in with 5+ words is the action title.
// Many decks (this one included) put a short label in the title placeholder and the action title
// in a sentence box just below it. That sentence is what the ghost-deck test reads.
function assignRoles(units) {
  const phTitle = units.find(u => /title/i.test(u.ph) || /^title/i.test(u.shape));
  const sorted = units.filter(u => !u.table).sort((a, b) => a.y - b.y);
  let title = null;
  const label = phTitle || sorted[0];
  if (label) {
    if (words(label.text) >= 8) title = label;
    else {
      label.role = 'label';
      title = sorted.find(u => u !== label && u.y >= label.y && u.y < Math.max(label.y + 900000, 1750000) && words(u.text) >= 5) || null;
    }
  }
  for (const u of units) {
    if (u === title) u.role = 'title';
    else if (!u.role) u.role = u.table ? 'table' : (u.size >= 16 && words(u.text) <= 4 ? 'label' : 'body');
  }
  return title ? title.text.replace(/\n/g, ' ') : '';
}

function loadPptx(fp) {
  const z = readZip(fs.readFileSync(fp));
  const slides = Object.keys(z).filter(k => /^ppt\/slides\/slide\d+\.xml$/.test(k))
    .sort((a, b) => +a.match(/\d+/)[0] - +b.match(/\d+/)[0]);
  return slides.map(k => {
    const n = +k.match(/slide(\d+)/)[1];
    const units = shapesFromXml(z[k]());
    const title = assignRoles(units);
    if (withNotes) {
      const rels = z[`ppt/slides/_rels/slide${n}.xml.rels`];
      const m = rels && rels().match(/notesSlides\/(notesSlide\d+\.xml)/);
      if (m && z['ppt/notesSlides/' + m[1]]) {
        shapesFromXml(z['ppt/notesSlides/' + m[1]]()).forEach(u => units.push({ ...u, shape: 'NOTES ' + u.shape, role: 'notes' }));
      }
    }
    return { slide: n, title, units };
  });
}

function loadText(fp) {
  const blocks = fs.readFileSync(fp, 'utf8').split(/\n\s*\n/);
  return [{ slide: 0, title: '', units: blocks.map((t, i) => ({ shape: 'block ' + (i + 1), role: 'body', text: t.trim() })).filter(u => u.text) }];
}

// ---------- tells: [humanizer section, id, regex, note, strength] ----------
// strength 'act' = humanizer §1-5, §8, §22: one sighting justifies a look. 'weigh' = needs company.
const W = s => new RegExp('\\b(?:' + s + ')\\b', 'gi');
const TELLS = [
  ['§1', 'not-x-but-y', /\bnot (?:just |only |merely |simply )?[^.;:\n]{1,40}?,? but\b|\b(?:is|are|was)n['’]t (?:just )?[^.\n]{1,40}\. (?:it|they)['’](?:s|re)\b|\bnot (?:the |a |an )?[^.;\n]{1,40}? (?:—|–|;|,) (?:it|they)['’](?:s|re)\b|\bnot by accident\b|\bthis (?:does not|doesn['’]t) mean\b/gi, 'Contrast that only adds weight', 'act'],
  ['§1', 'clipped-tail', /, (?:no|not) [a-z]+(?: [a-z]+)?\s*[.\n]/g, 'Clipped negative tail (", no guessing")', 'act'],
  ['§2', 'closer', /\b(?:that is the real win|that distinction matters|read that again|let that sink in|the message was clear|this shows the importance)\b/gi, 'One-line closer', 'act'],
  ['§3', 'saying', /\b(?:the real question|at its core|in reality|what really matters|fundamentally|the deeper issue|the heart of the matter)\b/gi, 'Saying that sounds deep', 'act'],
  ['§4', 'run-up', /\b(?:let['’]s (?:dive|explore|break)|here['’]s (?:what|the thing)|without further ado|the thing is|real talk)\b/gi, 'Staged run-up', 'act'],
  ['§5', 'no-one', /\b(?:to be clear|don['’]t get me wrong|this is not to say|one might be tempted|a tempting approach|i['’]m not saying)\b/gi, 'Arguing with no one', 'act'],
  ['§8', 'em-dash', /—|\s–\s|\s--\s/g, 'Dash as connector (ranges like 0–16 are not flagged)', 'act'],
  ['§9', 'qualifiers', /\b(?:could|may|might) (?:potentially|possibly|arguably)\b|\bto be fair\b|\bin some cases it may\b/gi, 'Stacked qualifiers', 'weigh'],
  ['§12', 'ai-word', W('additionally|align(?:s|ed)? with|bolster\\w*|crucial|deep dive|delv\\w+|enduring|enhanc\\w+|garner\\w*|highlight(?:s|ed)?|interplay|intricac\\w+|intricate|meticulous\\w*|pivotal|quietly|showcas\\w+|tapestry|testament|underscor\\w+|vibrant'), 'Overused AI word (humanizer list only)', 'weigh'],
  ['§13', 'inflation', /\b(?:stands as a testament|pivotal moment|crucial moment|plays? a key role|setting the stage|evolving landscape|indelible mark|the future looks bright|exciting times)\b/gi, 'Inflated significance', 'weigh'],
  ['§15', 'ing-tail', /, (?:highlighting|underscoring|emphasi[sz]ing|reflecting|symboli[sz]ing|fostering|cultivating|showcasing|encompassing)\b/gi, 'Shallow -ing tail', 'weigh'],
  ['§16', 'sales', W('groundbreaking|renowned|breathtaking|stunning|nestled|must-visit|seamless\\w*|cutting-edge|best-in-class|world-class|game-chang\\w+|unlock\\w*|supercharg\\w+'), 'Sales language', 'weigh'],
  ['§18', 'copula', /\b(?:serves as|stands as|functions as|boasts)\b/gi, 'Avoids is/are/has', 'weigh'],
  ['§22', 'residue', /\b(?:I hope this|certainly[,!]|great question|let me know|would you like|here is (?:a|an|the|your)|as requested|your (?:brief|four|three|five|management agent))\b/gi, 'Chat residue', 'act'],
  ['§25', 'about-doc', /\b(?:this slide|the (?:table|chart|figure) below|below we|in this (?:section|deck)|as (?:shown|outlined) (?:below|above)|the (?:four|three|five|original) (?:requested|brief)\w*|in the original brief)\b/gi, 'Writing about the deck, or a prompt leftover', 'weigh'],
  ['house', 'placeholder', /\b(?:Anon Co|Company X|ACME|\[client\]|lorem ipsum|TBD|XXX)\b/gi, 'Placeholder name', 'act'],
];

function scanUnit(u) {
  const hits = [];
  for (const [sec, id, re, why, strength] of TELLS) {
    re.lastIndex = 0;
    for (const m of u.text.matchAll(re)) {
      const s = Math.max(0, m.index - 40), e = Math.min(u.text.length, m.index + m[0].length + 40);
      hits.push({ sec, id, strength, why, role: u.role, shape: u.shape, match: m[0].trim(), context: u.text.slice(s, e).replace(/\n/g, ' / ') });
    }
  }
  // §2 row of fragments inside one box: three or more sentences of 1-4 words in a row
  const sentences = u.text.split(/(?<=[.!])\s+|\n/).map(t => t.trim()).filter(Boolean);
  let run = 0, maxRun = 0;
  for (const t of sentences) { run = words(t) <= 4 && /[.!]$/.test(t) ? run + 1 : 0; maxRun = Math.max(maxRun, run); }
  if (maxRun >= 3) hits.push({ sec: '§2', id: 'fragment-row', strength: 'weigh', why: 'Row of short fragments (exec device or staging? see adapter)', role: u.role, shape: u.shape, match: maxRun + ' in a row', context: u.text.slice(0, 90).replace(/\n/g, ' / ') });
  return hits;
}

function titleChecks(t) {
  if (!t) return [];
  const w = words(t), out = [];
  if (/\?\s*$/.test(t)) out.push('Title is a question (mbb: no questions, state the finding)');
  if (w < 8) out.push(`Title is ${w} words: likely a label, not an action title (mbb: 10-15)`);
  else if (w > 22) out.push(`Title is ${w} words: over two lines at deck size (mbb: 10-15)`);
  return out;
}

// ---------- run ----------
const ext = path.extname(file).toLowerCase();
let slides = ext === '.pptx' ? loadPptx(file) : loadText(file);
if (only) slides = slides.filter(s => only.has(s.slide));

if (dump) {
  for (const s of slides) {
    console.log(`\n=== Slide ${s.slide}`);
    for (const u of s.units) console.log(`[${u.role}${u.size ? ' ' + u.size + 'pt' : ''}] ${u.text.replace(/\n/g, ' | ')}`);
  }
  process.exit(0);
}

let curly = 0, straight = 0;
const report = slides.map(s => {
  s.units.forEach(u => { curly += (u.text.match(/[“”]/g) || []).length; straight += (u.text.match(/"/g) || []).length; });
  const hits = s.units.flatMap(scanUnit);
  const divider = s.units.filter(u => u.role !== "notes").length <= 6; // cover and divider slides carry labels, not action titles
  return { slide: s.slide, title: s.title, titleWords: words(s.title), titleWarnings: divider ? [] : titleChecks(s.title), hits };
});
const total = report.reduce((a, r) => a + r.hits.length, 0);
const quoteStyle = curly > straight ? 'curly' : straight > curly ? 'straight' : 'none';

if (asJson) {
  console.log(JSON.stringify({ file, total, quoteStyle, slides: report.map((r, i) => ({ ...r, units: slides[i].units.map(({ shape, role, size, text }) => ({ shape, role, size, text })) })) }, null, 2));
  process.exit(0);
}

const bySec = {};
report.forEach(r => r.hits.forEach(h => { bySec[h.sec] = (bySec[h.sec] || 0) + 1; }));
console.log(`no-slop-yet-exec scan: ${file}`);
console.log(`Hits: ${total}   ` + Object.entries(bySec).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}=${v}`).join('  '));
console.log(`House quote style: ${quoteStyle} (curly ${curly}, straight ${straight}). Keep it (adapter §21).`);
console.log('Sections refer to vendor/humanizer/SKILL.md. Judge every hit against references/slide-adapter.md.');
for (const r of report) {
  if (!r.hits.length && !r.titleWarnings.length) continue;
  console.log(`\n--- Slide ${r.slide || '-'}${r.title ? ': ' + r.title.slice(0, 90) : ''}`);
  r.titleWarnings.forEach(w => console.log('  ! ' + w));
  r.hits.forEach(h => console.log(`  ${h.sec.padEnd(5)} ${h.strength === 'act' ? '*' : ' '} [${h.role}] "${h.match}"  ...${h.context}...`));
}
console.log('\n* = strong tell (one sighting justifies a look). Others need company before acting.');
