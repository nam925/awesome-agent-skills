# Contributing to Awesome Agent Skills

Thank you for your interest in contributing. This collection holds skills, agents, instructions, hooks, workflows and plugins for Claude Code and GitHub Copilot. The formats match [github/awesome-copilot](https://github.com/github/awesome-copilot), so its tooling and website work unchanged. The original, fuller guide is in [archive/CONTRIBUTING.md](archive/CONTRIBUTING.md).

## Table of Contents

- [What we accept](#what-we-accept)
- [What we don't accept](#what-we-dont-accept)
- [Quality guidelines](#quality-guidelines)
- [How to contribute](#how-to-contribute)
  - [Adding skills](#adding-skills)
  - [Adding agents, instructions, hooks, workflows and plugins](#adding-agents-instructions-hooks-workflows-and-plugins)
- [Submitting your contribution](#submitting-your-contribution)
  - [After you open a pull request](#after-you-open-a-pull-request)
- [Contributor recognition](#contributor-recognition)
  - [Contribution types](#contribution-types)
- [Code of Conduct](#code-of-conduct)
- [License](#license)

## What we accept

Contributions that help developers work more effectively with AI coding agents, for any technology, framework or practice. For example:

- Programming languages and frameworks
- Development methods and best practices
- Architecture patterns and design principles
- Testing strategies and quality assurance
- DevOps and deployment practices
- Accessibility and inclusive design
- Technical writing and documentation

## What we don't accept

To keep the collection safe and high-signal, we will **not accept** contributions that:

- **Compromise security**: content designed to bypass security policies, exploit vulnerabilities or weaken system security.
- **Enable malicious activities**: content intended to harm other systems, users or organizations.
- **Promote harmful content**: guidance that could lead to harmful, discriminatory or inappropriate output.
- **Circumvent platform policies**: attempts to work around the terms of service of GitHub, Anthropic or any other platform.
- **Duplicate model strengths without meaningful uplift**: submissions that mainly ask an agent to do work frontier models already handle well, without addressing a clear gap, specialized workflow or domain constraint.
- **Change `archive/`**: that folder is an unchanged copy of the upstream repository. Report problems with it to [github/awesome-copilot](https://github.com/github/awesome-copilot).

## Quality guidelines

- **Be specific**: actionable guidance beats generic advice.
- **Test your content**: make sure it works with Claude Code or GitHub Copilot, and say how you tested it in the pull request.
- **Follow conventions**: use consistent formatting and naming.
- **Keep it focused**: each file addresses one technology, framework or use case.
- **Write clearly**: use simple, direct language.
- **Promote best practices**: encourage secure, maintainable and ethical development.

## How to contribute

### Adding skills

Skills are self-contained folders in `skills/` with a `SKILL.md` file (with front matter) and optional bundled assets.

1. Create the folder: `npm run skill:create -- --name <skill-name> --description "<skill description>"`.
2. Edit `SKILL.md`. The `name` must match the folder name (lowercase, hyphens). The `description` must be clear, non-empty and up to 1024 characters; quote it if it contains a colon.
3. Add optional scripts, references or templates. Keep each bundled file under 5 MB and reference it from `SKILL.md`.
4. Run `npm run skill:validate`, then `npm run build` to update the generated indexes.

### Adding agents, instructions, hooks, workflows and plugins

| Type | Location | Worked example |
| --- | --- | --- |
| Agent | `agents/<name>.agent.md` | `archive/agents/` |
| Instructions | `instructions/<name>.instructions.md` | `archive/instructions/` |
| Hook | `hooks/<name>/` | `archive/hooks/` |
| Agentic workflow | `workflows/<name>.md` | `archive/workflows/` |
| Plugin | `plugins/<name>/` (`npm run plugin:create` scaffolds one) | `archive/plugins/` |

For plugins, run `npm run plugin:validate` before you push. The full format rules for each type are in [archive/CONTRIBUTING.md](archive/CONTRIBUTING.md#how-to-contribute).

## Submitting your contribution

1. Fork this repository.
2. Create a branch from `main`.
3. Add your content following the guidelines above.
4. Run `npm ci` once, then `npm start` to regenerate the indexes. A check fails the pull request if this step was skipped.
5. Open a pull request targeting `main`, with:
   - a clear title
   - a short description of what your contribution does
   - how you tested it

> [!IMPORTANT]
> Merging to `main` deploys the website, so every change goes through a pull request.

### After you open a pull request

These checks run on your pull request:

| Check | What it verifies |
| --- | --- |
| Check Line Endings | Markdown files use LF line endings. |
| Check Spelling | `codespell` finds no typos. |
| Validate README | `npm start` produces no changes. |
| Validate Skills | Skill front matter and structure are valid. |
| Validate Plugins and Extensions | Plugin manifests are valid. |
| Check Plugin Structure | Plugins contain no materialized copies of shared files. |
| Vally Lint | Changed skills and agents pass a static lint; results are posted as a comment. |

Fix any failure and push again. The maintainer reviews once the checks pass.

## Contributor recognition

We use [all-contributors](https://github.com/all-contributors/all-contributors) to recognize **all types of contributions**.

To add yourself, comment on a relevant issue or pull request with your GitHub username and the contribution types:

```markdown
@all-contributors add @username for contributionType1, contributionType2
```

The contributors list is refreshed every Sunday at **3:00 AM UTC**. After the next run, your name appears in the [README Contributors](./README.md#contributors-) section.

### Contribution types

| Category | Description | Emoji |
| --- | --- | :---: |
| **Instructions** | Custom instruction sets that guide agent behavior | 🧭 |
| **Agents** | Defined agent roles or personalities | 🎭 |
| **Skills** | Specialized knowledge of a task for an agent | 🧰 |
| **Workflows** | Agentic workflows for AI-powered repository automation | ⚡ |
| **Plugins** | Installable packages of related agents or skills | 🎁 |

All standard [All Contributors](https://allcontributors.org/emoji-key/) types are recognized too.

## Code of Conduct

This project follows a [Contributor Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to its terms.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
