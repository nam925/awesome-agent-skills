# Template map: what to change for a new product

`template/` is Tokenometer v3 (live example: https://nam925.github.io/tokenometer/v3/). Its architecture is product-neutral; its content, hero object and some tests are not. Change these, in this order.

## 1. Content (data first)

| File | What it holds | Change |
|---|---|---|
| `src/content/chapters.ts` | `ChapterId` union, `CHAPTERS` (id, scroll weight, copy side), `CAMERA_KEYS` (one or more per chapter, metres, desktop + optional mobile pose), `GLOW_KEYS` (signal value per chapter), `GLOW_STOPS` (signal colours), `ACCOUNTS`, `COPILOT`, `PATH_STEPS` | New chapter list and ids; camera key per chapter; signal ramp (or a constant if the product has no status signal); station list for any "how it works" path |
| `src/content/sources.ts` | Screen text table (`SCREEN`) and the extensibility list (`SOURCES`) | The hero object's on-screen states, or delete with the screen if it has none |
| `index.html` | All copy, one `<section id>` per chapter id (order must match `CHAPTERS`), meta description, FAQ, waitlist fields | Rewrite from the brief; keep section ids in sync with `CHAPTERS`; keep `%BASE_URL%` font paths and relative `api/waitlist` |
| `src/styles/tokens.css` | Palette, type scale, spacing, radii | Design system from the spec |

Rules: chapter index c is the position in `CHAPTERS` (0, 1, 2…). Every hard-coded c threshold lives in `src/scene/world-state.ts` (screen modes, cube pose windows, reset pulse) and `src/motion/timelines/*.ts`; when you insert or remove a chapter, shift every threshold after it.

## 2. Hero object and world

| File | Holds | Change |
|---|---|---|
| `src/scene/world/cube.ts` | Hero object: rounded body, glow core shader, screen, halo, ring, hit proxy | Replace with the product's own code-built geometry; keep the interface the scene uses (rig, uniforms, screen, halo, ring, proxy, shadowCasters, dispose) or update `scene/index.ts` |
| `src/scene/world-state.ts` | `worldAt(c)`: object pose (tilt/yaw/roll/lift), screen state, glow, packet, stations | Re-author the object's choreography per chapter |
| `src/scene/textures/screenCanvas.ts`, `plates.ts` | Canvas-drawn screen and engraved plates | Product UI on the object's screen, or remove |
| `src/scene/world/office.ts` | Environment: city plate, bokeh point cloud, window frame, floor, 15 instanced colleague desks with level cubes, hero-desk props, dust | Re-theme or replace with the brief's environment; keep the budget techniques (merge by material, instancing, one plate, points not sprites, Lambert, decals not lights) |
| `src/scene/world/desk.ts`, `path.ts`, `lights.ts`, `room.ts` | Walnut desk top, data-path stations, key/fill/glow lights, studio env map | Adapt or drop |
| `src/scene/quality.ts` | Desktop/mobile tiers, governor | Keep |

Scale: metres in the scene; `office.ts` authors in 6 cm units and scales by `U = 0.06`. Put real-size props near the hero object (a 46 cm keyboard, a 9 cm mug) and keep them out of the close shots' sight lines.

## 3. Behaviour

| File | Change |
|---|---|
| `src/main.ts` | `glowScopes` selector list (elements tinted by the signal), sources list sync, test hooks (`__tkm`, `__tkmYAt`) — keep the hooks |
| `src/motion/timelines/tilt.ts`, `glow.ts`, `path.ts`, `specs.ts`, `wake.ts`, `waitlist.ts` | Per-chapter DOM motion; rename or replace with the new chapters' needs |
| `src/ui/accountSwitcher.ts`, `faq.ts`, `waitlist/*` | Keep the patterns; `validate.ts` `TOOLS` must match the form's checkboxes |

## 4. Tests that encode content

These fail by design after a content change; update them to the new product, do not delete them:

- `tests/e2e/helpers.ts` `CHAPTERS` list.
- `tests/e2e/a11y.spec.ts` keyboard tab-order list (every link, summary and field in order).
- `tests/e2e/trust.spec.ts` exact claim copy; `specs.spec.ts` row count; `tilt.spec.ts`, `wake.spec.ts`, `waitlist.spec.ts` product names and copy.
- `tests/unit/state.test.ts` screen modes per chapter value; `glow.test.ts` key values.
- `scripts/render-posters.ts` `IDS` list.

Use `scrollToC(page, c)` (chapter coordinates) in new tests, not section tops: on desktop each chapter's key sits mid-section.

## 5. Files you can leave alone

`motion/conductor.ts`, `motion/spline.ts`, `motion/lenis.ts`, `motion/reduced.ts`, `scene/camera.ts`, `scene/post.ts`, `scene/state.ts`, `api/`, `vite.config.ts`, `playwright.config.ts`, the perf, console, no-webgl, reduced-motion and API specs.
