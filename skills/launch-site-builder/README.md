# launch-site-builder

Local Claude Code skill: interview → brief → spec → offline scaffold → build → shot-by-shot review → polish → gates → deploy, for scroll-driven 3D launch sites. See `SKILL.md`. Install: copy this folder to `~/.claude/skills/launch-site-builder` (Claude Code) and run `sh scripts/build-npm-cache.sh` once.

Quick start in any Claude Code session: "use launch-site-builder to make a launch site for <product>".

Scripts: `scripts/new-site.sh <name>`, `scripts/gates.sh <dir> [--no-e2e]`, `scripts/scan-copy.sh <dir>`, `scripts/build-pages.sh <dir> </base/>`, `scripts/view.html`.
