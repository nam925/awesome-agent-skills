#!/usr/bin/env node
// Compares the hard facts in a converted doc with its source doc.
//   invented: in the draft, not in the source
//   dropped:  in the source, not in the draft
// Hard facts are: URLs, inline code, lines inside code blocks, command-line
// flags, file paths, and numbers (versions, limits, sizes, counts).
// It cannot see a reworded claim or a new step written in plain prose, so a
// person or the self-check must still read for those.
//
// Usage: node scripts/facts.mjs SOURCE.md [MORE-SOURCES ...] DRAFT.md
// Exit code: 0 when nothing is invented or dropped, 1 otherwise, 2 on usage error.

import { readFileSync } from "node:fs";

// Placeholders differ by style (<program>, {name}, $NAME, PROGRAM-NAME), so
// they all become one token before comparing.
const placeholders = (s) =>
  s
    .replace(/<[^<>\n]{1,40}>/g, "§")
    .replace(/\{\{?[^{}\n]{1,40}\}?\}/g, "§")
    .replace(/\b[A-Z][A-Z0-9]*(?:[-_][A-Z0-9]+)+\b|\b(?!(?:API|URL|CLI|SSO|MIT|JSON|YAML|HTTP|HTTPS|HTML|CSS|UTC|SAML|AWS|VPN|NPM|ACS|IDP|ID|UI|OS|DB)\b)[A-Z]{3,}\b/g, "§");

const norm = (s) =>
  placeholders(s)
    .toLowerCase()
    .replace(/[`*_]/g, "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/(^|[\s<>=~^])v(\d)/g, "$1$2")
    .replace(/(^|\n)\s*\$\s+/g, "$1")
    .replace(/(\d)\s?(?:mins?|minutes?)\b/g, "$1 minutes")
    .replace(/(\d)\s?(?:secs?|seconds?)\b/g, "$1 seconds")
    .replace(/(\d)\s?(?:hrs?|hours?)\b/g, "$1 hours")
    .replace(/~\s?(\d)/g, "about $1")
    .replace(/\s+/g, " ")
    .trim();

function extract(md) {
  const facts = new Map(); // normalized -> {kind, raw}
  const add = (kind, raw) => {
    const n = norm(raw).replace(/[.,;:)]+$/, "");
    if (n.length < 2 || /^§+$/.test(n)) return;
    if (!facts.has(n)) facts.set(n, { kind, raw: raw.trim() });
  };
  let inFence = false;
  const prose = [];
  for (const line of md.split("\n")) {
    if (/^\s*(`{3,}|~{3,})/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) {
      const t = line.trim();
      if (t && !/^(#|\/\/)/.test(t)) add("code line", t.replace(/^\$\s+/, "").replace(/\s+(#|\/\/)\s.*$/, ""));
      continue;
    }
    prose.push(line);
  }
  const text = prose.join("\n");
  for (const m of text.matchAll(/https?:\/\/[^\s)>\]"'`]+/g)) add("url", m[0].replace(/\/$/, ""));
  for (const m of text.matchAll(/`([^`\n]+)`/g)) add("inline code", m[1].replace(/^\$\s+/, "").replace(/^[<>=~^]+(?=v?\d)/, ""));
  const bare = text.replace(/`[^`\n]*`/g, " ").replace(/https?:\/\/\S+/g, " ");
  for (const m of bare.matchAll(/(?:^|\s)(--?[a-zA-Z][\w-]*)/g)) add("flag", m[1]);
  for (const m of bare.matchAll(/(?:^|[\s(])((?:~|\.{1,2})?\/?[\w.-]+\/[\w./-]*[\w-])/g))
    if (!/^\d+\/\d+$/.test(m[1])) add("path", m[1]);
  // Numbers, but not list markers, heading step numbers or ordinal words.
  const numText = bare
    .split("\n")
    .map((l) => l.replace(/^\s*\d+[.)]\s/, "").replace(/^#+\s*step\s+\d+/i, ""))
    .join("\n");
  for (const m of numText.matchAll(/(?<![\w.§-])v?\d+(?:\.\d+)*(?:\s?(?:%|ms|s|sec|seconds?|minutes?|hours?|days?|mb|gb|kb|px|x))?(?![\w.]*\w)/gi))
    add("number", m[0]);
  return { facts, all: norm(md) };
}

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error("Usage: node scripts/facts.mjs SOURCE.md [MORE-SOURCES ...] DRAFT.md");
  process.exit(2);
}
const draftPath = args.pop();
const src = extract(args.map((p) => readFileSync(p, "utf8")).join("\n\n"));
const draft = extract(readFileSync(draftPath, "utf8"));

const contains = (hay, n, kind) =>
  kind === "number" ? new RegExp(`(?<![\\w.])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w])`).test(hay) : hay.includes(n);

const invented = [...draft.facts].filter(([n, f]) => !contains(src.all, n, f.kind));
const dropped = [...src.facts].filter(([n, f]) => !contains(draft.all, n, f.kind));

for (const [, f] of invented) console.log(`INVENTED [${f.kind}] ${f.raw}`);
for (const [, f] of dropped) console.log(`DROPPED  [${f.kind}] ${f.raw}`);
console.log(`${draftPath}: ${invented.length} invented, ${dropped.length} dropped (of ${src.facts.size} source facts)`);
process.exit(invented.length || dropped.length ? 1 : 0);
