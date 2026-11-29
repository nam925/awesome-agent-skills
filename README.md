# Awesome Agent Skills

Skills, agents and tools by [Namah Anand (@nam925)](https://github.com/nam925) for Claude Code and GitHub Copilot. Each one is built and tested end to end before it lands here.

**Website:** https://nam925.github.io/awesome-agent-skills/

## What's in this repo

| Folder | What goes here | Index |
|---|---|---|
| [`skills/`](skills/) | Self-contained skill folders, each with a `SKILL.md` and its bundled scripts, references and templates | [docs/README.skills.md](docs/README.skills.md) |
| [`agents/`](agents/) | Custom agents (`*.agent.md`) | [docs/README.agents.md](docs/README.agents.md) |
| [`instructions/`](instructions/) | Custom instructions (`*.instructions.md`) | [docs/README.instructions.md](docs/README.instructions.md) |
| [`plugins/`](plugins/) | Plugin bundles | [docs/README.plugins.md](docs/README.plugins.md) |
| [`hooks/`](hooks/) | Hooks | [docs/README.hooks.md](docs/README.hooks.md) |
| [`workflows/`](workflows/) | Agentic workflows | [docs/README.workflows.md](docs/README.workflows.md) |
| [`cookbook/`](cookbook/), [`extensions/`](extensions/) | Recipes and extensions | — |
| [`website/`](website/) | The Astro site that publishes everything above to GitHub Pages | — |
| [`archive/`](archive/) | The complete original repository this was forked from, kept as it was and not published | [archive/ARCHIVE.md](archive/ARCHIVE.md) |

Folders without content yet hold a `.gitkeep`. Add files in the same format as the original repo and the website picks them up on the next push.

## Skills

| Skill | What it does |
|---|---|
| [launch-site-builder](skills/launch-site-builder/) | Builds a scroll-driven 3D product launch website end to end: interviews you, writes the brief and spec, scaffolds a tested Three.js + GSAP + Lenis + Vite starter offline, builds one persistent 3D world, polishes design and copy, runs quality gates and deploys. Example output: [Tokenometer v3](https://nam925.github.io/tokenometer/v3/). |

## Install a skill

Claude Code: copy the skill folder to `~/.claude/skills/<skill-name>`.

GitHub CLI (v2.90.0+):

```sh
gh skills install nam925/awesome-agent-skills launch-site-builder
```

`launch-site-builder` needs one extra step to work offline: run `sh scripts/build-npm-cache.sh` inside the skill folder once.

## Add your own

1. Put the file or folder in the matching top-level folder, following the format in [CONTRIBUTING.md](CONTRIBUTING.md).
2. `npm ci && npm run build` regenerates the `docs/README.*.md` indexes.
3. `npm run website:dev` previews the site locally at `http://localhost:4321/awesome-agent-skills/`.
4. Push to `main`. The **Deploy Website to GitHub Pages** workflow publishes the site.

## Website build

The site is the original repo's Astro website, unchanged apart from branding, base path (`/awesome-agent-skills/`) and the removal of the original's Learning Hub articles and tools list (both kept in `archive/`).

```sh
npm ci
npm ci --prefix website
npm run website:build   # indexes + data + Astro build into website/dist
```

## Credits

This repository is a fork of [github/awesome-copilot](https://github.com/github/awesome-copilot), the community library for GitHub Copilot by GitHub and its many contributors. Its structure, catalogue scripts and website are theirs, used under the MIT licence; the original content is preserved unchanged in [`archive/`](archive/). Thank you to the awesome-copilot maintainers and contributors for building such a good home for agent customisations.

`launch-site-builder` vendors skills by [Meng To](https://github.com/MengTo) (MIT), [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache-2.0), and Anthropic's `frontend-design` and `webapp-testing` example skills; licences travel with each copy, and [its SOURCES.md](skills/launch-site-builder/SOURCES.md) lists every origin.
