# Sources and provenance (snapshot 2026-11-29)

Everything here is a local copy so the skill keeps working if a service, MCP or upstream skill changes or disappears. Licences travel with each copy.

| Path | What | Origin | Licence |
|---|---|---|---|
| `template/` | Tokenometer v3 source (merged build, tests, posters, visual baselines); live at https://nam925.github.io/tokenometer/v3/ | own work by @nam925 | MIT |
| `vendor/skills/` Meng To set (3d-*, build-threejs-scroll-worlds, cinematic-*, control-camera-lenses, gsap*, light-a-threejs-workspace, scroll-*, threejs, webgl-3d-object, beam-glow-states, background-grid-webgl, landing-page, painted-product-showcase, product-proof-saas, animation-on-scroll) | 3D, motion and page skills used by both pipelines | installed via CreateWithAI Hub `get_setup mengto-skills` | MIT (`vendor/skills/MENGTO-SKILLS-LICENSE`, per-skill LICENSE files) |
| `vendor/skills/impeccable` | Design critique/polish skill and detector CLI | pbakaus/impeccable | Apache-2.0 (its LICENSE) |
| `vendor/skills/frontend-design` | Design-system skill | Anthropic example skills | its LICENSE.txt |
| `vendor/skills/webapp-testing` | Playwright testing skill | Anthropic example skills (plugin cache e4bb5d960d87) | its LICENSE |
| `vendor/skills/no-slop-yet-exec` | Copy de-slop skill and scanner | user's own skill (`~/.claude/skills`) | see its SOURCES.md |
| `vendor/npm-cache/` | npm tarballs for `template/package-lock.json` | built locally by `scripts/build-npm-cache.sh`; not published | each package's own licence |

To refresh a piece, replace it here and note the new date and origin in this table.
