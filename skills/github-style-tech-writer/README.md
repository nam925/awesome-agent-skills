# github-style-tech-writer

Claude Code skill that writes and rewrites technical documentation the way GitHub Docs does. It converts existing docs or writes new ones. It covers how-to guides, administrative guides, wiki pages, `README.md` files, troubleshooting and release notes. It also covers repository files such as `CONTRIBUTING.md`, issue and pull request templates, and AI agent instructions. See `SKILL.md`.

Quick start in any Claude Code session: "use github-style-tech-writer to write a how-to for <task>" or "use github-style-tech-writer to rewrite this README".

What it adds on top of the style rules:

* A template for each GitHub content type, plus mappings for administrative guides, wiki pages and READMEs.
* A source-only rule: it never adds or drops a command, URL, number or step. Gaps are listed for you, not filled in.
* An anti-slop table that ties each common AI-writing pattern to the GitHub rule it breaks.
* Where each repository management file goes and the shape GitHub's own `github/docs` repository uses for it.
* An optional brevity pass for rewrites, labelled as not from GitHub.
* A self-check that runs before any doc is returned.

Files:

| Path | What |
|---|---|
| `SKILL.md` | Workflow, doc-type map, anti-slop table, brevity pass, self-check. |
| `references/content-model.md` | Content order and the rules for titles, intros, permissions, prerequisites and links. |
| `references/content-types.md` | A template for each content type. |
| `references/repo-docs.md` | CONTRIBUTING, issue and pull request templates, SUPPORT, SECURITY, code of conduct, CODEOWNERS, wiki sidebar, AI agent instructions. |
| `references/style-rules.md` | Voice, word choice, terms, formatting, procedures, code, images, SEO. |
| `scripts/check.mjs` | Lints a Markdown draft for the rule breaks a script can see: `node scripts/check.mjs DRAFT.md`. |
| `scripts/facts.mjs` | Lists hard facts a converted doc invented or dropped: `node scripts/facts.mjs SOURCE.md DRAFT.md`. |
| `evals/` | Five non-GitHub-style docs converted with and without the skill, blind scores and fact checks. See `evals/RESULTS.md`. |

## Credits

Built on GitHub Docs (CC BY 4.0). The optional brevity pass is based on Nielsen Norman Group's guidance. Full sources and licences: `SOURCES.md`.
