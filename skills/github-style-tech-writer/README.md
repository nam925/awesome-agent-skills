# github-style-tech-writer

Claude Code skill that writes and rewrites technical documentation the way GitHub Docs does. It covers how-to guides, administrative guides, wiki pages, `README.md` files, troubleshooting, release notes, and every other content type in GitHub's content model. See `SKILL.md`.

Quick start in any Claude Code session: "use github-style-tech-writer to write a how-to for <task>" or "use github-style-tech-writer to rewrite this README".

What it adds on top of the style rules:

* A template for each GitHub content type, plus mappings for admin guides, wiki pages and READMEs.
* A fact-first workflow: it never invents commands, flags or UI labels, and marks gaps as `TODO`.
* An anti-slop table that ties each common AI-writing pattern to the GitHub rule it breaks.
* An optional brevity pass for rewrites, based on Nielsen Norman Group's guidance. It is labelled as not from GitHub.
* A self-check that runs before any doc is returned.

Sources and licences: see `SOURCES.md`.
