# Repository management docs

Read this when the doc is a file that manages a repository. That covers contributing guidelines, issue and pull request templates, support, security, code of conduct, accessibility, code owners, and the wiki sidebar and footer. It also covers `AGENTS.md` and other AI agent instructions, and the files in a collection of agents, instructions and skills. These files follow the same style rules as any other doc. This file adds where each one goes, what GitHub does with it, and the shape GitHub's own `github/docs` repository uses.

The source-only rule still applies. Do not add a command, label, team, URL, email address, response time or policy that the user did not give you. A template slot with no fact stays out.

## Where each file goes

GitHub looks for most of these files in three places and uses the first it finds: the `.github` folder, then the repository root, then the `docs` folder. If a repository has none, GitHub uses the file from the account's public `.github` repository (default community health files).

| File | What it does | Where it goes |
| --- | --- | --- |
| `CONTRIBUTING.md` | Tells people how to contribute. GitHub links to it when someone opens an issue or pull request, and shows a **Contributing** tab and sidebar link. | `.github`, root or `docs` |
| `CODE_OF_CONDUCT.md` | Defines standards for how to engage in the community and how problems are handled. | `.github`, root or `docs` |
| `SECURITY.md` | Tells people how to report a security vulnerability. | `.github`, root or `docs` |
| `SUPPORT.md` | Tells people how to get help. GitHub links to it when someone creates an issue. | `.github`, root or `docs` |
| `ACCESSIBILITY.md` | Describes accessibility goals, supported environments, known barriers, contributor expectations, reporting process, ownership and maintenance. GitHub shows an **Accessibility** tab. | `.github`, root or `docs` |
| Issue templates (`.md`) and issue forms (`.yml`) | Give contributors a structure for new issues. | `.github/ISSUE_TEMPLATE` on the default branch |
| `config.yml` | Configures the issue template chooser. | `.github/ISSUE_TEMPLATE` |
| Pull request template | Fills the pull request body. Name: `pull_request_template.md`. For more than one template, use a `PULL_REQUEST_TEMPLATE/` folder. | `.github`, root or `docs`, on the default branch |
| `FUNDING.yml`, `VULNERABILITY_REPORT.yml` | Sponsor button; private vulnerability report form. | `.github` |
| `LICENSE` | Cannot be a default file. Add it to each repository. | Root |
| `_Sidebar.md`, `_Footer.md` | Wiki sidebar and footer. | Wiki repository |

## CONTRIBUTING.md

GitHub suggests including steps for creating good issues or pull requests, links to external documentation, mailing lists or a code of conduct, and community and behavioral expectations. `github/docs` uses this order:

````markdown
# Contributing to PROJECT-NAME

ONE-SENTENCE WELCOME AND WHERE CONTRIBUTIONS APPEAR.

Read our [Code of Conduct](CODE_OF_CONDUCT.md).

## New contributor guide

WHERE TO START. RULE FOR PICKING UP AN EXISTING ISSUE, SUCH AS A LABEL.

## Contribution types we accept

We accept:

* TYPE.

We do not currently accept:

* TYPE.

## Getting started

### Issues

1. Search existing issues before you open a new one.
1. Use an issue template.

### Make changes

SHORT PROCEDURE PER WAY OF WORKING (IN THE UI, LOCALLY).

### Commit your update

COMMIT RULES OR SELF-REVIEW CHECKLIST.

### Pull request

* Fill in the pull request template.
* Link the pull request to an issue.
* REVIEW PROCESS, AND WHO REVIEWS.

### Your pull request is merged

WHERE THE CHANGE APPEARS.
````

Leave out any section the source has no facts for.

## Pull request template

GitHub suggests asking for a reference to a related issue, a description of the proposed changes, and @mentions of the person or team responsible for review. `github/docs` uses an HTML comment for instructions, then three headings:

````markdown
<!--
INSTRUCTIONS FOR THE CONTRIBUTOR: WHAT TO FILL IN AND WHY.
-->

### Why:

Closes: 

<!-- Link the issue. If there is no issue, open one first. -->

### What's being changed:

<!-- Describe the change. -->

### Check off the following:

- [ ] CHECK THE PROJECT REQUIRES.
- [ ] All CI checks are passing.
````

Put instructions in HTML comments so they do not appear in the rendered pull request.

## Issue forms and issue templates

An issue form is a `.yml` file. It must start with `name`, `description` and `body`. Optional top-level keys: `title`, `labels`, `assignees`, `type`, `projects`. `body` input types: `markdown`, `textarea`, `input`, `dropdown`, `checkboxes`, `upload`. A label in `labels` must already exist in the repository.

```yaml
name: TEMPLATE NAME
description: WHAT THIS TEMPLATE IS FOR.
labels:
  - LABEL
body:
  - type: markdown
    attributes:
      value: |
        * WHAT TO DO BEFORE FILING.
  - type: textarea
    attributes:
      label: QUESTION, AS THE READER WOULD ASK IT
      description: WHAT DETAIL TO GIVE.
    validations:
      required: true
```

A Markdown issue template needs `name:` and `about:` in its frontmatter. An issue form needs `name:` and `description:`. Without them, the community profile does not count the template.

`config.yml` controls the template chooser. `blank_issues_enabled: false` hides the blank issue option from people with read or triage access. `contact_links` sends people to other places, each with `name`, `url` and `about`.

```yaml
blank_issues_enabled: false
contact_links:
  - name: LINK NAME
    url: URL FROM THE USER
    about: WHEN TO USE THIS LINK.
```

## SUPPORT.md, SECURITY.md, CODE_OF_CONDUCT.md, ACCESSIBILITY.md

* **SUPPORT.md:** how people get help. Link to it from the README.
* **SECURITY.md:** how to report a vulnerability, and through which channel. Write only the channel and process the user gives you.
* **CODE_OF_CONDUCT.md:** GitHub suggests researching codes of conduct designed for open source projects, choosing one that reflects the community's standards, and considering whether you can enforce it. If you use one written by someone else, follow its attribution guidelines. Do not write a new code of conduct unless the user asks for one.
* **ACCESSIBILITY.md:** use the topics in the table above as headings, and include only those the user gives facts for.

## CODEOWNERS

`github/docs` starts its file with two comments, then one pattern and owner per line:

```text
# Last matching pattern wins.
# Patterns use gitignore syntax, not glob syntax.

PATH/ @ORG/TEAM
```

## Instructions for AI agents

GitHub Copilot reads these files from a repository:

| File | Applies to |
| --- | --- |
| `.github/copilot-instructions.md` | Every request in the repository. |
| `.github/instructions/NAME.instructions.md` | Files that match the `applyTo` glob in its frontmatter. Optional `excludeAgent: "code-review"` or `"cloud-agent"`. |
| `AGENTS.md` | AI agents. Can be anywhere in the repository; the nearest one in the directory tree takes precedence. A single `CLAUDE.md` or `GEMINI.md` in the root also works. |
| `.github/agents/NAME.md` | A custom agent definition, not an instruction file. `github/docs` uses frontmatter with `name`, `description` and `tools`. |

```markdown
---
applyTo: "**/*.ts,**/*.tsx"
---

RULE AS A SHORT IMPERATIVE.
```

Write instruction files this way:

* Write short, self-contained statements. Use imperatives, not multi-paragraph explanations.
* Put the most important rules first. Rules earlier in a file are followed more reliably.
* Add a rule only if the model gets it wrong without it, it applies to every interaction in its scope, and missing it causes expensive rework.
* Keep always-on rules few. `github/docs` keeps its always-on content set under about 150 rules.
* Do not repeat a rule that is already in another instruction file.
* For repository-wide instructions, cover what the repository does and its languages and frameworks. Add how to build, test and lint, using only commands the user gives you or that are in the repository. Add the project layout and the checks that run before merge.
* Keep repository-wide instructions to about two pages, and not specific to one task.
* Put narrow or detailed guidance in an agent file instead. `github/docs` allows up to 30,000 characters for each agent.

## AGENTS.md

`github/awesome-copilot` orders its `AGENTS.md` like this. Use the sections the repository has facts for:

````markdown
# AGENTS.md

## Project overview

WHAT THE REPOSITORY IS, AND THE KINDS OF CONTENT IT HOLDS.

## Repository structure

```text
FOLDER/   # WHAT IS IN IT
```

## Setup commands

```bash
# WHAT THE COMMAND DOES
COMMAND FROM THE REPOSITORY
```

## Development workflow

RULES FOR EACH FILE TYPE: REQUIRED FRONTMATTER FIELDS, NAMING, WHERE IT GOES.

## Testing instructions

VALIDATION AND BUILD COMMANDS TO RUN BEFORE COMMITTING.

## Code style guidelines

## Pull request guidelines

TARGET BRANCH, REQUIRED CHECKS, PRE-COMMIT CHECKLIST.
````

## Collections of agents, instructions and skills

`github/awesome-copilot`, and collections that copy its format, have rules for each file type. When you write or convert a doc in such a repository, keep these rules exactly.

| File | Required | Naming |
| --- | --- | --- |
| `agents/NAME.agent.md` | `description`. `tools` recommended, `model` strongly recommended, `name` is a human-readable name. | Lowercase with hyphens |
| `instructions/NAME.instructions.md` | `description` (not empty) and `applyTo`, such as `'**.js, **.ts'`. | Lowercase with hyphens |
| `skills/NAME/SKILL.md` | `name` (matches the folder, lowercase with hyphens, at most 64 characters) and `description` (10 to 1024 characters). Follows the Agent Skills specification. Reference every bundled asset from `SKILL.md`; keep each under 5 MB. | Folder lowercase with hyphens |
| `hooks/NAME/README.md` | `name` and `description`, plus a `hooks.json` file. | Folder lowercase with hyphens |
| `workflows/NAME.md` | `name`, `description`, and agentic workflow fields (`on`, `permissions`, `safe-outputs`). Only `.md` files. | Lowercase with hyphens |
| `plugins/NAME/plugin.json` | `$schema`, `name` (matches the folder), `description`, `version`. | Folder lowercase with hyphens |

Its pull request template has a checklist, then "Description", "Type of Contribution" and "Additional Notes" sections, separated by horizontal rules. The checklist asks that the contributor:

* Read the contributing guidelines.
* Put the file in the correct directory, with the required naming convention.
* Followed the example format.
* Tested the contribution with GitHub Copilot.
* Ran the build and checked that `README.md` is up to date.
* Targeted the `main` branch.

Its reviewers also ask for knowledge uplift: content that changes what the model does. Examples are facts a model is unlikely to know, constraints that override defaults, and bundled scripts, templates or data. Generic best practices, persona framing and long prose that a one-line request would replace do not count. A skill's pull request should say how it was tested.

## Source

From GitHub Docs, `content/communities/` (healthy contributions, issue and pull request templates, wikis) and `content/copilot/` (custom instructions), and from the `github/docs` repository's own `.github/CONTRIBUTING.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/`, `.github/CODEOWNERS` and `.github/instructions/instruction-architecture.instructions.md`. From the `github/awesome-copilot` repository: `AGENTS.md`, `CONTRIBUTING.md`, `.github/pull_request_template.md` and `.github/skills/code-review/SKILL.md` (MIT).
