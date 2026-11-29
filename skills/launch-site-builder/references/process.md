# Process: what worked, what broke, and the fixes

Distilled from three builds of the same product on 2026-11-28/29: a hand-built site, the YouTube video's pipeline run verbatim in a fresh Claude Code session (CreateWithAI Hub MCP → Meng To skills → spec → build → Impeccable polish), and the merged v3. Read this before Phase 3.

## Measured facts

- The video pipeline took about 4 h 20 min of agent time (toolkit 2 min, spec 6 min, build 3 h 31 min, polish 33 min + a retry after a usage limit), not minutes.
- Its output had the stronger design system, motion and tests; its scene was a single object in a dark void.
- The hand-built output had the richer world and story (office, props, crowd, extensibility, teams) but weaker type, layout and tests.
- v3 = the video build's code and tests + the hand-built world and chapters. It is `template/`.

## Pipeline order that works

1. Listen, then interview (no canned batch up front).
2. Brief with **[confirm]** on every unknown fact.
3. Spec from the vendored skills: read `build-threejs-scroll-worlds` fully (world bible, architecture, chapter ledger, quality budgets) and look at its demos to set the bar. Design system via `frontend-design`, then Impeccable shape/clarify.
4. Build from the template, chapters as data.
5. Visual review in a real browser, every chapter, desktop and phone, after every scene change.
6. Impeccable critique and detector; de-slop copy.
7. Gates with one Playwright worker.
8. Deploy with the user's go-ahead.

## World-building rules

- **A place beats an object in a void.** Window with a city plate, floor, a crowd of the product at different states, real-size props. Hold the scale: 1 unit = 6 cm in the authoring group; a keyboard is 46 cm, a mug 9 cm. The first pass had props at twice real size; check sizes against real objects.
- **Keep the close shots clean.** For each prop, check every camera key's sight line to the hero object. Moved in v3: keyboard and mouse to the front left, notebook to the front right, lamp arm turned away so it does not cross the hero in the side view.
- **Contrast over a richer world needs a scrim.** A soft gradient on the copy side (`.stage::before/::after` keyed by `data-chapter`), and on phones a bottom gradient. Inactive pill text must be full-strength; mark the active pill with an outline outside its box (the contrast test samples the box, borders included).
- **Signal colour:** use the full ramp (green → amber → orange → red) and drive page accents from the same damped value as the 3D light. Users notice a green-only glow.

## Performance budgets and how v3 met them

Budgets (from the video spec): desktop ≤ 60 draw calls and ≤ 120k triangles; phones ≤ 30 calls and ≤ 40k triangles; p95 frame ≤ 18.2 ms desktop; initial JS ≤ 60 KB gz; 3D chunk ≤ 190 KB gz; no long task > 200 ms after load.

- Measure calls per chapter with the test hook (`__tkm.calls`, `__tkm.triangles`) at both tiers before polishing.
- Merge static meshes by material with vertex colours (`mergeGeometries`), instance repeated furniture, flatten sky + skyline layers into one canvas plate, draw bokeh as one `Points` cloud (sprites are one call each), plain boxes for distant objects.
- Lambert for everything except metals; no extra lights — a spot light adds cost to every lit pixel; fake the pool with an additive decal.
- Warm-up must (a) `renderer.initTexture` every texture, (b) render once with frustum culling off so all geometry uploads, (c) compile both the bloom render-target variants and the direct-to-screen variants. Without (c) the governor's "bloom off" step recompiles every material mid-scroll (measured: a 1.27 s freeze).
- Keep scene-only data out of modules the first paint imports: a module shared by the initial and 3D chunks lands in the initial chunk whole. v3 split `world-state.ts` and `content/sources.ts` out to get initial JS from 61.1 to 59.9 KB.

## Test traps (several red tests are test bugs)

- **Stale servers.** Playwright `reuseExistingServer: true` silently tests whatever already listens on port 4174. Before a run: `netstat -ano | grep :4174` and stop leftovers.
- **Settle race.** A helper that scrolls then polls `|smooth − progress| < ε` passes before the first frame reads the new scroll. Wait two `requestAnimationFrame`s first (fixed in the template's `helpers.ts`).
- **Section top ≠ chapter value on desktop.** The conductor puts each chapter's key halfway through the section's extra height. Target chapter values with `scrollToC`, not `sectionTop`.
- **Parallel workers share the GPU.** Perf tests only hold their budget with `--workers 1` (the video build's own report said the same).
- **WebKit on Windows renders in software.** Its load-moment and frame tests are slower than a real iPhone; report, do not "fix" by weakening budgets.
- The original video build fails the race and section-top tests too; its "228 passed" did not reproduce a day later.

## Visual review

- Viewer page (`scripts/view.html`): iframe at 1440×900 scaled 0.6 and 390×844 scaled 0.62, plus `go(id, fraction)` and `tkm()` helpers. The real browser window is too short for layout review.
- Shoot every chapter after each change; check: hero framing, props in the sight line, background brightness behind copy, horizon lines, prop scale, mobile copy overlapping the hero.

## Copy

- Write action titles (a claim, not a label); numbers over adjectives; every number from the brief or **[confirm]**.
- Run `scripts/scan-copy.sh` (no-slop-yet-exec scanner) and Impeccable's clarify guidance. Zero hits, or a stated reason.

## Deployment traps

- Sub-path hosting (GitHub Pages): use `%BASE_URL%` in `index.html` for any URL Vite does not rewrite (inline scripts, `<noscript>` CSS), `import.meta.env.BASE_URL` in code, and relative form actions.
- Git Bash rewrites `--base /x/` into a Windows path; prefix with `MSYS_NO_PATHCONV=1`.
- Static hosts return 404/405 for the waitlist API; the template says "Sign-ups aren't open on this preview yet. Nothing was sent." instead of blaming the visitor's connection.

## Running a nested Claude session (only if you replay the video pipeline)

Headless `claude -p` ignores a project's `.claude/settings.json` until the workspace trust prompt has been accepted once interactively; `mcp__*` is not a valid allow rule (use `mcp__<server>__*`). Ask the user to accept trust; do not edit their trust store.
