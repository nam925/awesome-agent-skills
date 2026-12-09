# Awesome Agent Skills

Skills, agents and tools by [Namah Anand (@nam925)](https://github.com/nam925) for Claude Code and GitHub Copilot. Each one is built and tested end to end before it lands here.

**Website:** https://nam925.github.io/awesome-agent-skills/ (first version, before the redesign: https://nam925.github.io/awesome-agent-skills/v1/)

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
| [github-style-tech-writer](skills/github-style-tech-writer/) | Converts or writes how-to guides, admin guides, wiki pages, READMEs, troubleshooting, release notes and repository files (CONTRIBUTING, issue and pull request templates, AI agent instructions) in GitHub Docs style: a template for every GitHub content type, a fact-first workflow that never invents commands or labels, an anti-slop table tied to GitHub's rules, and a self-check. |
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

The site runs on the original repo's Astro website and catalogue scripts, so anything added in the original formats is published the same way. On top of that it has its own design system and home page:

- **Design system** (`website/src/styles/theme.css`): built from references, not defaults. Fingerprint's light-prose / dark-code rhythm and Devin's single accent (both from Refero Styles) are mixed: near-white paper, near-black terminals, one signal orange used on one word per headline and the primary button. Type is Cabinet Grotesk and Satoshi (Fontshare) with JetBrains Mono, all self-hosted. It overrides Primer Brand tokens, so every catalogue and detail page follows it in light and dark mode.
- **Home page** (`website/src/components/brand/HomePage.tsx`): a scroll story. A terminal stays pinned while the nine phases of `launch-site-builder` tick off one by one with their real results, and the last step is the install call to action. Below it, the collection list fills itself from the repo data.
- **Checks**: the Impeccable detector reports nothing on the catalogue and detail pages; on the home page it notes only the intentionally tall sticky story column. axe (WCAG 2.1 AA) is clean on 8 routes in both themes at 1440 and 390 px wide.

The base path is `/awesome-agent-skills/`. The original's Learning Hub articles and tools list are kept in `archive/`, and its GitHub analytics beacon is removed.

```sh
npm ci
npm ci --prefix website
npm run website:build   # indexes + data + Astro build into website/dist
```

## Contributors ✨

Thanks goes to these wonderful people ([emoji key](./CONTRIBUTING.md#contributor-recognition)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/nam925"><img src="https://avatars.githubusercontent.com/u/265483105?v=4" width="100px;" alt=""/><br /><sub><b>Namah Anand</b></sub></a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!

## Credits

This repository is a fork of [github/awesome-copilot](https://github.com/github/awesome-copilot), the community library for GitHub Copilot by GitHub and its many contributors. Its structure, catalogue scripts and website are theirs, used under the MIT licence; the original content is preserved unchanged in [`archive/`](archive/). Thank you to the awesome-copilot maintainers and contributors for building such a good home for agent customisations.

`launch-site-builder` vendors skills by [Meng To](https://github.com/MengTo) (MIT), [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache-2.0), and Anthropic's `frontend-design` and `webapp-testing` example skills; licences travel with each copy, and [its SOURCES.md](skills/launch-site-builder/SOURCES.md) lists every origin.

Site fonts: Cabinet Grotesk and Satoshi by Indian Type Foundry via [Fontshare](https://www.fontshare.com) (ITF Free Font License), JetBrains Mono (OFL-1.1). Design references: [Refero Styles](https://styles.refero.design) (Fingerprint, Devin) and [Lapa Ninja](https://www.lapa.ninja) (Greptile, VoidZero).
