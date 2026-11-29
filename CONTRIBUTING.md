# Adding content

This is a personal collection by [@nam925](https://github.com/nam925). The formats match the original [github/awesome-copilot](https://github.com/github/awesome-copilot) repo, so its tooling and website work unchanged. The original, fuller guide is in [archive/CONTRIBUTING.md](archive/CONTRIBUTING.md).

## Adding skills

- One folder per skill: `skills/<skill-name>/SKILL.md`, plus any scripts, references or templates.
- Front matter needs `name` (lowercase, hyphens, matches the folder) and `description` (up to 1024 characters; quote it if it contains a colon).
- No single bundled file over 5 MB.
- Check: `npm run skill:validate`.

## Adding agents, instructions, hooks, workflows, plugins

- Agents: `agents/<name>.agent.md`. Instructions: `instructions/<name>.instructions.md`. Hooks: `hooks/<name>/`. Workflows: `workflows/<name>.md`. Plugins: `plugins/<name>/` (`npm run plugin:create` scaffolds one).
- See the matching file in `archive/` for a worked example of each format.

## Before pushing

```sh
npm run build          # regenerates docs/README.*.md
npm run website:build  # optional: full site build into website/dist
```

Pushing to `main` deploys the website.
