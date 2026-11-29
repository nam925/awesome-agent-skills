---
name: launch-site-builder
description: "Build an award-quality, scroll-driven 3D launch website for a product, end to end, from one request. Interviews the user, writes a brief and spec, scaffolds a tested Three.js + GSAP + Lenis + Vite starter, builds one persistent 3D world with authored chapters, polishes design and copy, runs quality gates (types, unit, Playwright, contrast, performance budgets, Impeccable, AI-slop scan) and deploys locally or to GitHub Pages. Offline-capable: every skill is vendored inside this folder, and one script caches the npm packages locally. Use when the user asks for a launch site, landing page, product page, 3D website, scrollytelling site, \"award-winning website\", or says \"launch-site-builder\"."
---

# Launch site builder

One skill for the whole process. It merges two pipelines that were run and measured on the same product (Tokenometer, 2026-11-28/29):

| From the video pipeline (CreateWithAI Hub + Meng To skills) | From the hand-built pipeline |
|---|---|
| Spec-first build, design system before code | A place, not a void: environment, props, crowd, depth |
| Playwright suite, a11y, rendered-contrast test, perf budgets and governor | Product extensibility and team chapters |
| C1 camera curve, chapter keys, posters for no-WebGL | De-slopped executive copy (no-slop-yet-exec) |
| Impeccable critique loop | Visual review in a real browser at desktop and phone size, shot by shot |

The merged result (v3) is the starter in `template/`. Every lesson from both runs is in `references/process.md`. Read it before building; it saves hours.

**Everything is local.** Do not call the CreateWithAI Hub MCP, Context7, or install skills from the internet. Use:

- `vendor/skills/` — 26 skills (Meng To 3D/motion set, Impeccable, frontend-design, gsap, landing-page, webapp-testing, no-slop-yet-exec, …) with their licences.
- `vendor/npm-cache/` — every npm package the template needs, pinned by `template/package-lock.json`. Not published in this repo (third-party binaries): run `sh scripts/build-npm-cache.sh` once with network, then every install is `--offline`.
- The CreateWithAI Hub answers this process used are summarised in `references/process.md` and `references/video-prompts.md`; the raw snapshot is kept privately, not redistributed.
- `references/apis.md` — the exact Three.js / GSAP / Lenis / Vite APIs and versions the template uses (in place of Context7).

`SKILL_DIR` below means the folder holding this file.

## Phase 0 — Listen first

Ask one open question and wait: "Tell me about the product and the site you want, in your own words: what it is, who it's for, what the page must make them do, and any sites you like." Do not open with a question batch. Pull every answer you can from what they say.

## Phase 1 — Interview (fill gaps only)

Use `references/interview.md`. Ask with AskUserQuestion, at most 4 questions per call, only for what Phase 0 did not answer. Offer a recommended option first where one exists. Expect 2–4 calls. Stop when the brief can be written without inventing facts.

Write `BRIEF.md` in the new project: product facts, audience, one job of the page, chapter list, hero object, look and feel, copy voice, data shown, extensibility and team story, specs (mark unknowns **[confirm]**), deploy target. Show the user the chapter list and the hero object in two lines and continue unless they object.

## Phase 2 — Scaffold (offline)

```sh
sh "$SKILL_DIR/scripts/new-site.sh" <project-name>
```

Creates `<parent>/<project-name>` (default parent `C:/workspace/claude-app`; pass a second argument to change it), copies the template, installs from the vendored npm cache with `--offline`, copies the vendored skills into `.claude/skills/`, and runs `git init`. It prints what it did and any missing piece (for example Playwright browsers).

## Phase 3 — Spec

Read, from `vendor/skills/`: `build-threejs-scroll-worlds/SKILL.md` and every reference it tells you to read (world bible, architecture, chapter ledger, quality budgets), look at its demo images, then `frontend-design/SKILL.md` and `impeccable/SKILL.md` (shape/clarify). Rewrite the template's `SPEC.md` for this product: concept, chapter ledger (one row per chapter: copy, camera, hero state, signal), design system, motion, performance budget, accessibility, acceptance checklist. Keep the template's budgets unless the brief needs otherwise.

## Phase 4 — Build

Follow `references/template-map.md`: it lists every product-specific file and what to change (content, chapters and camera keys, hero object, screen/state, environment, copy, tests that encode copy or chapter order). Keep the architecture: one persistent world, conductor (exact vs damped progress), Catmull-Rom/Hermite camera, chapters as data, posters for no-WebGL.

Copy: write in the user's voice from the brief, then run the de-slop pass (`vendor/skills/no-slop-yet-exec`, `scripts/scan-copy.sh`). Action titles, numbers over adjectives, no invented facts.

## Phase 5 — Look at it, shot by shot

Run `npm run dev`, open `scripts/view.html` through the dev server (copy it to the project root as `_view.html`, never commit it) and screenshot every chapter at 1440×900 and 390×844. Fix framing, occlusion, prop scale, contrast and dead space before polishing. Repeat after every scene change. See "Visual review" in `references/process.md`.

## Phase 6 — Polish

Impeccable critique as an award jury (design, usability, creativity, content): list weaknesses most to least important, fix all, re-shoot. Then run the detector against the live page:

```sh
sh "$SKILL_DIR/vendor/skills/impeccable/scripts/impeccable" detect --json http://127.0.0.1:5173/
```

Zero findings, or a written reason per finding.

## Phase 7 — Gates

```sh
sh "$SKILL_DIR/scripts/gates.sh" <project-dir>
```

Runs: typecheck, unit tests, bundle budgets (initial JS ≤ 60 KB gz, 3D chunk ≤ 190 KB gz), copy scan, then Playwright **with one worker** (perf tests are only valid alone). Before trusting a red test, read `references/process.md` "Test traps": several known failures are test bugs, not site bugs. After intentional scene changes, regenerate posters (`npm run posters` with the dev server up) and visual baselines (`npx playwright test --grep @visual --update-snapshots --workers 1`).

## Phase 8 — Deploy

Ask the user before any push or publish. Options:

- Local: `npm run build && npm run preview`.
- GitHub Pages sub-path: `sh "$SKILL_DIR/scripts/build-pages.sh" <project-dir> /<repo>/<path>/`, then commit the output into the Pages repo's `public/<path>/` (or its own repo with a Pages workflow). The waitlist API does not run on Pages; the template shows an honest "not open on this preview" message.
- Vercel: needs the user's own login; the template's `api/` function works there.

## Phase 9 — Report

Give the URL(s), what passed with numbers, what failed and whether it is pre-existing, and what was not tested (real phones, real Safari). Never say "followed the method" for steps that did not run.
