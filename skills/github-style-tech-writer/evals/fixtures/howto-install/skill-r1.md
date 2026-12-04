# Installing a skill from awesome-agent-skills

You can install a skill from the [`nam925/awesome-agent-skills`](https://github.com/nam925/awesome-agent-skills) repository with Claude Code or the GitHub CLI.

## Choosing a skill

The repository has two skills in its `skills/` directory. Use the folder name as SKILL-NAME in the procedures in this article.

| Skill folder | What it does |
| --- | --- |
| `github-style-tech-writer` | Writes and rewrites how-to guides, administrator guides, wiki pages, READMEs, troubleshooting and release notes in GitHub Docs style. |
| `launch-site-builder` | Builds a scroll-driven 3D product launch website end to end, from a brief and spec to deployment. |

## Installing a skill for Claude Code

Each skill is a self-contained folder with a `SKILL.md` file and its bundled scripts, references and templates. To install a skill, copy the whole folder.

TODO: confirm how readers get a local copy of the repository, such as by cloning it. The repository README does not say.

1. In a local copy of the repository, find the skill folder in the `skills/` directory.
1. Copy the skill folder to `~/.claude/skills/SKILL-NAME`, where SKILL-NAME is the skill's folder name.

   ```sh
   # Run from the root of your local copy of the repository
   cp -r skills/SKILL-NAME ~/.claude/skills/SKILL-NAME
   ```

The skill is installed in `~/.claude/skills/SKILL-NAME`. If you installed `launch-site-builder`, finish the steps in [Preparing launch-site-builder to work offline](#preparing-launch-site-builder-to-work-offline), later in this article.

## Installing a skill with the GitHub CLI

To install a skill with the GitHub CLI, you need GitHub CLI version 2.90.0 or later.

1. In a terminal, run `gh skills install` with the repository name and the skill's folder name. Replace SKILL-NAME with the folder name.

   ```sh
   gh skills install nam925/awesome-agent-skills SKILL-NAME
   ```

   For example, this command installs `launch-site-builder`:

   ```sh
   gh skills install nam925/awesome-agent-skills launch-site-builder
   ```

The GitHub CLI installs the skill. If you installed `launch-site-builder`, finish the steps in the next section.

TODO: confirm where `gh skills install` places the skill folder. The repository README does not say.

## Preparing launch-site-builder to work offline

`launch-site-builder` needs one extra step to work offline. Do this step once, after you install the skill with either method.

1. In a terminal, change to the `launch-site-builder` skill folder.
1. Build the npm cache.

   ```sh
   sh scripts/build-npm-cache.sh
   ```

## Further reading

* [Awesome Agent Skills website](https://nam925.github.io/awesome-agent-skills/)
