#!/usr/bin/env node
// Finds GitHub Docs style breaks that a script can see in a Markdown file.
// It cannot judge accuracy, content type or level of detail: run the
// self-check in SKILL.md for those.
//
// Usage: node scripts/check.mjs FILE.md [FILE.md ...]
// Exit code: 0 when no findings, 1 when there are findings, 2 on usage error.

import { readFileSync } from "node:fs";

// [rule id, regex (case-insensitive unless noted), message]
const PHRASES = [
  ["modal", /\byou (?:may|might|could|should|would) (?:want to |wish to |need to )?/i, "Ambiguous modal verb. State the action, or make the option explicit."],
  ["modal", /\b(?:you may want|consider using|it is recommended)\b/i, "Ambiguous recommendation. State the action."],
  ["slop", /\b(?:leverag\w*|utili[sz](?:e|es|ed|ing|ation)|facilitat\w*|empower\w*|unlock\w*|streamlin\w*|delv\w*|seamless\w*|robust|cutting-edge|game-chang\w*|supercharg\w*|effortless\w*)\b/i, "Slop word. Use a plain verb or state the fact."],
  ["slop", /\b(?:simply|just|easily|obviously|of course|straightforward)\b/i, "Assumes expertise. Delete."],
  ["slop", /\b(?:it(?:'s| is) (?:worth noting|important to note)|keep in mind|note that|in today's|let's dive|dive in(?:to)?|in conclusion|to sum up|whether you're)\b/i, "Filler phrase. Delete it, or make it an alert if it matters."],
  ["vague", /\b(?:various|several|numerous|a (?:number|variety) of)\b/i, "Vague quantity. Give the number or the list."],
  ["latin", /\b(?:e\.g\.|i\.e\.|etc\.|via)(?=\s|$|,)/i, "Latin abbreviation. Use \"for example\", \"that is\", \"and so on\" or \"through\"."],
  ["please", /\bplease\b/i, "GitHub Docs does not use \"please\" in instructions."],
  ["term", /\b(?:log ?in to|login to|whitelist\w*|blacklist\w*|master branch|e-mail|soft limit|or (?:above|greater|higher)\b)/i, "Term from GitHub's avoid list. See the terms table in references/style-rules.md."],
  ["term", /\b(?:repo|repos|admins?)\b/, "Abbreviation. Spell it out: repository, administrator."],
  ["link", /\[(?:here|click here|this link|link|this)\]\(/i, "Link text must say where it goes."],
  ["dash", /—/, "Em dash. Use a comma, parentheses or a new sentence."],
  ["placeholder", /<(?:your|insert|enter|replace)[-_ ][^>]*>|your-[a-z-]+-here/i, "Placeholder style. Use ALL-CAPS-PLACEHOLDER and explain it."],
  ["click", /\bclick (?:on )?the\b[^.]*\b(?:dropdown|drop-down|menu)\b/i, "Use \"select\" for menus and dropdowns."],
];

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2705}]/u;
const SECTION_SLOP = /^(?:overview|introduction to|benefits|key (?:features|benefits|takeaways)|summary|conclusion|why .+\?)$/i;

function check(file) {
  const text = readFileSync(file, "utf8");
  const lines = text.split("\n");
  const out = [];
  const add = (n, rule, msg, snippet) =>
    out.push(`${file}:${n}: [${rule}] ${msg}${snippet ? `  >> ${snippet.trim().slice(0, 80)}` : ""}`);

  let inFence = false;
  let fenceLen = 0;
  let frontMatterOpen = lines[0] === "---";
  let lastLevel = 0;
  let h1Count = 0;
  const headings = new Map();
  let bulletRun = 0;

  lines.forEach((raw, i) => {
    const n = i + 1;
    if (frontMatterOpen) {
      if (i > 0 && raw === "---") frontMatterOpen = false;
      return;
    }
    const fence = raw.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (!inFence) {
        inFence = true;
        fenceLen = fence[1].length;
        if (!fence[2].trim()) add(n, "code", "Code block has no language.");
      } else if (fence[1].length >= fenceLen && !fence[2].trim()) {
        inFence = false;
      }
      return;
    }
    if (inFence) {
      if (/^\s*\$\s/.test(raw)) add(n, "code", "Remove the shell prompt from commands.", raw);
      return;
    }

    // Ignore inline code when checking prose.
    const prose = raw.replace(/`[^`]*`/g, "``");

    const h = raw.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const title = h[2].trim();
      if (level === 1) h1Count++;
      if (lastLevel && level > lastLevel + 1) add(n, "heading", `Heading skips a level (H${lastLevel} to H${level}).`, raw);
      lastLevel = level;
      if (/[.:]$/.test(title)) add(n, "heading", "Heading ends with punctuation.", raw);
      if (EMOJI.test(title)) add(n, "heading", "Emoji in heading.", raw);
      if (SECTION_SLOP.test(title)) add(n, "heading", "Generic section. Delete it or name the task (only tutorials have a Conclusion).", raw);
      const words = title.replace(/`[^`]*`/g, "").split(/\s+/).filter(Boolean);
      const caps = words.slice(1).filter((w) => /^[A-Z][a-z]{3,}$/.test(w));
      if (words.length > 2 && caps.length >= 2 && caps.length >= (words.length - 1) / 2)
        add(n, "heading", "Looks like title case. Use sentence case (keep proper nouns).", raw);
      const key = `${level}:${title.toLowerCase()}`;
      if (headings.has(key)) add(n, "heading", `Duplicate heading (also line ${headings.get(key)}).`, raw);
      else headings.set(key, n);
    }

    // Bold overuse: more than five bold words on one line outside UI steps.
    const bold = [...prose.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1]);
    const boldWords = bold.join(" ").split(/\s+/).filter(Boolean).length;
    if (bold.length >= 3 && !/^\s*\d+\.\s/.test(raw) && !/^\s*[*-]\s+\*\*[^*]+\*\*[.:]/.test(raw))
      add(n, "bold", `${bold.length} bold runs on one line. Bold only UI elements and up to five words of emphasis.`, raw);
    else if (boldWords > 5 && !/^\s*\d+\.\s/.test(raw)) add(n, "bold", "More than five bold words.", raw);

    // Long sentences.
    if (!h && !/^\s*\|/.test(raw)) {
      for (const s of prose.split(/(?<=[.!?])\s+/)) {
        const wc = s.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
        if (wc > 30) add(n, "length", `Sentence has ${wc} words. Split it (one idea per sentence).`, s);
      }
    }

    for (const [rule, re, msg] of PHRASES) {
      const m = prose.match(re);
      if (m) add(n, rule, msg, m[0]);
    }

    // Bulleted lists of imperative steps.
    if (/^\s*[*-]\s+(?:Run|Click|Open|Select|Go to|Navigate|Type|Enter|Install|Create)\b/.test(raw)) bulletRun++;
    else if (!/^\s*[*-]\s/.test(raw)) {
      if (bulletRun >= 3) add(n - 1, "steps", "Bullets look like sequential steps. Use a numbered list.");
      bulletRun = 0;
    }

    if (/^\s*>\s*\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/.test(raw)) {
      const prev = lines.slice(Math.max(0, i - 6), i).join("\n");
      if (/\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/.test(prev)) add(n, "alert", "Alert follows another alert. Keep one.");
    }
  });

  if (h1Count > 1) add(1, "heading", `${h1Count} H1 headings. Use one title; sections start at H2.`);
  const todos = (text.match(/TODO/g) || []).length;
  return { out, todos };
}

const files = process.argv.slice(2);
if (!files.length) {
  console.error("Usage: node scripts/check.mjs FILE.md [FILE.md ...]");
  process.exit(2);
}
let total = 0;
for (const f of files) {
  const { out, todos } = check(f);
  out.forEach((l) => console.log(l));
  console.log(`${f}: ${out.length} finding(s), ${todos} TODO marker(s)`);
  total += out.length;
}
process.exit(total ? 1 : 0);
