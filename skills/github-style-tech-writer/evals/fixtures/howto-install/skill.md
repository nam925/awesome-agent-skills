# Installing a skill from the awesome-agent-skills repository

You can install a skill from the [`nam925/awesome-agent-skills`](https://github.com/nam925/awesome-agent-skills) repository with Claude Code or the GitHub CLI.

## About the skills in the repository

Each skill is a self-contained folder in the `skills/` directory. The folder holds a `SKILL.md` file and the skill's bundled scripts, references and templates.

The repository has two skills:

* `github-style-tech-writer`: Writes and rewrites how-to guides, administrator guides, wiki pages, READMEs, troubleshooting and release notes in GitHub Docs style.
* `launch-site-builder`: Builds a scroll-driven 3D product launch website end to end, from the brief to deployment.

## Installing a skill with Claude Code

1. In the `skills/` directory of the repository, find the folder for the skill you want, such as `launch-site-builder`.
1. Copy the skill folder to `~/.claude/skills/SKILL-NAME`, where SKILL-NAME is the name of the skill folder.

   For example, copy the `launch-site-builder` folder to `~/.claude/skills/launch-site-builder`.

If you installed `launch-site-builder`, prepare it to work offline. See [Preparing launch-site-builder to work offline](#preparing-launch-site-builder-to-work-offline), later in this article.

## Installing a skill with the GitHub CLI

To install a skill with the GitHub CLI, you need GitHub CLI version 2.90.0 or later.

1. In a terminal, run `gh skills install` with the repository name and the skill name. In this example, replace SKILL-NAME with the name of the skill, such as `launch-site-builder`.

   ```shell
   gh skills install nam925/awesome-agent-skills SKILL-NAME
   ```

   For example, to install `launch-site-builder`, enter:

   ```shell
   gh skills install nam925/awesome-agent-skills launch-site-builder
   ```

If you installed `launch-site-builder`, prepare it to work offline. See [Preparing launch-site-builder to work offline](#preparing-launch-site-builder-to-work-offline), later in this article.

## Preparing launch-site-builder to work offline

`launch-site-builder` needs one extra step to work offline. You only need to do this step once.

1. In a terminal, go to the `launch-site-builder` skill folder you installed.
1. Run the build script for the npm cache.

   ```shell
   sh scripts/build-npm-cache.sh
   ```

## Further reading

* [Awesome Agent Skills website](https://nam925.github.io/awesome-agent-skills/)
