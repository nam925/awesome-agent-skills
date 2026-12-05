# Sources and provenance (snapshot 2026-12-02)

| Source | What the skill uses | Licence |
|---|---|---|
| [`github/docs`](https://github.com/github/docs), `content/contributing/style-guide-and-content-model/` | Style guide, content model, content types, contents of an article. Rules are condensed; short Use/Avoid examples are quoted. | CC BY 4.0 (content in that repository) |
| [`github/docs`](https://github.com/github/docs), `content/contributing/writing-for-github-docs/` | Best practices, philosophy, fundamentals, content design principles, writing for translation, SEO, screenshots, code annotations, templates | CC BY 4.0 |
| [`github/docs`](https://github.com/github/docs), `content/communities/`, `content/copilot/` (custom instructions), and the repository's own `.github/` files (`CONTRIBUTING.md`, `PULL_REQUEST_TEMPLATE.md`, `ISSUE_TEMPLATE/`, `CODEOWNERS`, `instructions/instruction-architecture.instructions.md`) | File locations, required keys, section order and rules in `references/repo-docs.md`. Condensed; templates follow the shape of GitHub's files. | CC BY 4.0 (content); repository files under the repository's licences |
| [`github/awesome-copilot`](https://github.com/github/awesome-copilot): `AGENTS.md`, `CONTRIBUTING.md`, `.github/pull_request_template.md`, `.github/skills/code-review/SKILL.md` | `AGENTS.md` section order, file-type rules, pull request checklist and the knowledge-uplift test in `references/repo-docs.md`. Condensed. | MIT, © GitHub, Inc. |
| [Rewriting Digital Content for Brevity](https://www.nngroup.com/articles/rewriting-content-brevity/), Nielsen Norman Group | Ideas for the optional brevity pass, paraphrased. Linked from GitHub's best-practices article. | Paraphrased, no text copied |
| Microsoft Style Guide | Referenced only, as GitHub's fallback for questions its guide does not cover | Not copied |

`scripts/check.mjs`, `scripts/facts.mjs` and `evals/` are own work by @nam925. Eval inputs are four dummy docs written for the test, plus the `on-finished` README (MIT, © Jonathan Ong and Douglas Christopher Wilson).

The anti-slop table, the workflow, the doc-type mapping and the templates for admin guides, wiki pages and READMEs are own work by @nam925, built on the GitHub rules above.

Attribution: portions of this skill are adapted from GitHub Docs, © GitHub, Inc., licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: condensed, reorganized into a skill, and extended with templates and checks.
