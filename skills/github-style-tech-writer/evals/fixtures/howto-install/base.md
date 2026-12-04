# Installing a skill from awesome-agent-skills

You can install a skill from the `nam925/awesome-agent-skills` repository with Claude Code or the GitHub CLI.

## Available skills

The repository's `skills/` folder has one folder per skill. Each skill folder holds a `SKILL.md` file and the skill's bundled scripts, references and templates.

| Skill | What it does |
|---|---|
| `github-style-tech-writer` | Writes and rewrites how-to guides, admin guides, wiki pages, READMEs, troubleshooting and release notes in GitHub Docs style. |
| `launch-site-builder` | Builds a scroll-driven 3D product launch website end to end, from the brief through to deployment. |

## Installing a skill for Claude Code

1. In the `nam925/awesome-agent-skills` repository, find the skill's folder in `skills/`. For example, `skills/github-style-tech-writer/`.
1. Copy the whole skill folder to `~/.claude/skills/SKILL-NAME`, replacing SKILL-NAME with the name of the skill.

   For example, copy `skills/github-style-tech-writer/` to `~/.claude/skills/github-style-tech-writer`.
1. If you installed `launch-site-builder`, complete the extra setup step in [Setting up launch-site-builder to work offline](#setting-up-launch-site-builder-to-work-offline).

## Installing a skill with the GitHub CLI

You need GitHub CLI version 2.90.0 or later.

1. Run `gh skills install`, followed by the repository and the name of the skill. For example, to install `launch-site-builder`:

   ```sh
   gh skills install nam925/awesome-agent-skills launch-site-builder
   ```

1. If you installed `launch-site-builder`, complete the extra setup step in [Setting up launch-site-builder to work offline](#setting-up-launch-site-builder-to-work-offline).

## Setting up launch-site-builder to work offline

`launch-site-builder` needs one extra step before it can work offline. You only need to do this once.

1. Go to the installed `launch-site-builder` skill folder. If you installed the skill for Claude Code, this is `~/.claude/skills/launch-site-builder`.
1. Run the following command:

   ```sh
   sh scripts/build-npm-cache.sh
   ```

## Further reading

- Project website: https://nam925.github.io/awesome-agent-skills/
- Skill sources and licences for `launch-site-builder`: `skills/launch-site-builder/SOURCES.md` in the repository
