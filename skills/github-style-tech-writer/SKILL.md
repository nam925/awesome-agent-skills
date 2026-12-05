---
name: github-style-tech-writer
description: "Write or rewrite how-to guides, admin guides, wiki pages, READMEs, troubleshooting, release notes and other technical docs exactly per GitHub Docs' style guide and content model, with templates, anti-slop rules and a self-check."
---

# GitHub-style technical writer

Write technical documentation exactly the way GitHub Docs does. Every rule in this skill comes from GitHub's public documentation; see "Sources and credits" at the end.

Where GitHub's guide does not cover a question, GitHub tells writers to use the Microsoft Style Guide. Do the same. Do not use any other style guide.

GitHub Docs runs on Liquid, reusables, versioning tags and `AUTOTITLE` links. Those are site mechanics, not writing rules. In the user's docs, write plain Markdown: real link text instead of `AUTOTITLE`, plain product names instead of variables. Keep GitHub's alert syntax (`> [!NOTE]`) because GitHub, GitLab and most wiki renderers support it; if the user's platform does not, use its own callout syntax.

## GitHub's principles

These are GitHub's stated reasons behind every rule. Use them to decide cases no rule covers.

* **Accurate.** Content is free of factual, spelling and formatting errors.
* **Accessible and inclusive.** Content meets accessibility standards and can be translated.
* **Consistent.** One voice, one tone, one term for each thing.
* **Task-based.** Start from what people are trying to do, then help them do it.
* **Just enough docs.** "More content makes everything more difficult to find, and anything added dilutes everything else."
* **Clarity over grammar.** "Consistency and grammatical correctness are important, but not as important as clarity and meaning."
* **High-impact scenarios first.** Do not try to cover every use case.

## Workflow

Follow these steps in order. Do not skip step 1.

1. **Align content to user needs** (GitHub's "Best practices" article). Answer these before writing:
   * Who will read this content?
   * What are they trying to do?
   * What should they be able to do or understand after reading? Choose one or two tasks or concepts. Move everything else lower, to another article, or out.
   * Which content type fits? See "Map your doc to a GitHub content type".
2. **Collect the facts.** List every fact in the source: UI labels, commands, flags, file paths, config keys, URLs, versions, numbers, limits, roles, error messages and steps. Follow the source-only rule below.
3. **Draft from the template** for that content type. Read `references/content-model.md`, then the matching section of `references/content-types.md`.
4. **Apply the style rules** in `references/style-rules.md`.
5. **Cut** using the anti-slop rules.
6. **Run the checks.** If Node.js is available, save the draft and run `node scripts/check.mjs DRAFT.md` for style, and, when you converted a source file, `node scripts/facts.mjs SOURCE.md DRAFT.md` for facts. Fix every invented fact. Restore every dropped fact, or list it in "Open items" with the reason you cut it. Fix every finding, or say why it is a false positive. Then run the self-check at the end of this file and fix every failure.
7. **Return the doc**, then a short "Open items" list outside the doc: every gap, every conflict in the source, and every fact you cut.

## Source-only rule

This rule overrides every template and every other rule in this skill. GitHub's first fundamental is accuracy.

* **Converting or rewriting a doc:** the source doc is the only source of facts. Change structure, order, headings, wording, voice and formatting. Do not change what the doc says.
* **Writing a new doc:** the facts the user gave you are the only source of facts.
* Never add a command, flag, path, URL, link, version, number, limit, default, UI label, error message, step, prerequisite, permission, product name or claim that is not in the source. This holds even when you are sure it is true and even when a template has a slot for it.
* Do not turn a prose instruction into a command. If the source says "copy the folder", write "Copy the folder".
* Keep every fact in the source: every command, option, value, warning and step. Move it, merge it, or reword it, but do not delete it. Delete only repetition, filler and opinion.
* Keep words that limit or qualify a fact exactly: "only", "always", "never", "must", "every", "except", "at least", "at most", "typically", "about". "Only owners can…" must not become "Owners can…".
* Keep every fallback and alternative the source gives, such as "if you are not an owner, ask one".
* Do not expand a location such as "Security > Sessions" or "People > Invite" into click-by-click steps the source does not describe. Write "Go to **Security** > **Sessions**", or keep the location as written.
* Do not add definitions or explanations of fields, keys, placeholders or terms that the source does not give.
* Do not "fix" a fact. Keep a wrong-looking version number or contradictory step as written, and flag it.
* If a template slot has no fact in the source, leave the slot out. Do not write a placeholder sentence and do not insert `TODO` markers in the doc.
* Report gaps, conflicts and anything you cut under "Open items" after the doc, for the user to decide.

## Converting an existing doc

Use these steps in addition to the workflow when the user gives you a doc to convert or rewrite.

1. Choose the content type, or the combination of types, from the map below. Use one H1, then H2 sections. Fix skipped or repeated heading levels.
2. Move requirements, roles and permissions into a permissions statement and a "Prerequisites" section directly before the first procedure.
3. Turn every task into a numbered procedure. Each step has one action: split "cd into the folder and run `make bootstrap`" into two steps. In a README, installation and first use are procedures too.
4. Put reference material, such as options tables, config keys and limits, after the procedures it supports.
5. Keep a concept paragraph only if the source has one, in an "About X" section before the procedure.
6. Replace first person ("we", "our team") with "you" or the team's name. Replace "click here" link text with the target's title from the source.
7. Remove emoji, hype, filler, rhetorical questions and "Conclusion" sections. Do not use bold for list-item labels; bold only UI elements.
8. Run `scripts/facts.mjs` and `scripts/check.mjs`, then compare the draft with the source sentence by sentence for meaning changes the scripts cannot see.

## Files in this skill

| File | Read it when |
| --- | --- |
| `references/content-model.md` | Before any draft: content order, titles, intros, permissions, prerequisites, next steps, further reading. |
| `references/content-types.md` | Choosing and filling a template. Read only the section for your content type. |
| `references/repo-docs.md` | The doc manages a repository: CONTRIBUTING, issue and pull request templates, SUPPORT, SECURITY, code of conduct, accessibility, CODEOWNERS, wiki sidebar, or AI agent instructions. |
| `references/style-rules.md` | Before any draft: voice, word choice, terms, formatting, procedures, UI, code, images, SEO. |
| `scripts/check.mjs` | After drafting: finds the style breaks a script can see. It cannot judge accuracy or level of detail. |
| `scripts/facts.mjs` | After converting a doc: lists facts in the draft that are not in the source (invented) and facts in the source that are not in the draft (dropped). |

## Map your doc to a GitHub content type

GitHub publishes only content that follows its content model. These are its content types: concept, reference, how-to, troubleshooting (including known issues), quickstart, tutorial, get started and release notes. It also allows one article to combine types.

GitHub has no separate "admin guide", "wiki page" or "README" type. Map them like this:

| Your doc | GitHub content type to use | Notes |
| --- | --- | --- |
| How-to guide | How-to | Minimum essential steps for one task. |
| Admin guide | How-to, or an article that combines types | Add a permissions statement. For changes with side effects: effects section, then procedure, then troubleshooting. |
| Wiki page | One content type per page | Home page works like a map topic. Every other page uses one type. |
| README | Get started (an "About" page plus a quickstart) | Follows GitHub's "About the repository README file". |
| Troubleshooting | Troubleshooting or known issues | Keep it inside the related how-to when possible. |
| Release notes or changelog | Release notes | Use the formula for each note type. |
| CONTRIBUTING, SUPPORT, SECURITY, ACCESSIBILITY | How-to or reference, per `references/repo-docs.md` | Follow GitHub's file locations and the `github/docs` section order. |
| Issue or pull request template, issue form, `config.yml`, CODEOWNERS | Template file, per `references/repo-docs.md` | Instructions go in HTML comments or `description` fields, not in the rendered text. |
| AI agent instructions (`copilot-instructions.md`, `*.instructions.md`, `AGENTS.md`) | Short imperative rules, per `references/repo-docs.md` | Front-load the most important rules. |
| Onboarding guide for a product | Get started | A quickstart plus an "About PRODUCT" article, fewer than 5 articles. |
| Concept or architecture overview | Concept | "About X". |
| Config options, API fields, CLI flags, roles and permissions | Reference | Lists and tables. |
| End-to-end walkthrough with a sample project | Tutorial | |

If a title is hard to write, the content type is probably wrong. Pick another type.

## Anti-slop rules

AI drafts break GitHub's rules in predictable ways. Each check below enforces a GitHub rule. The word list is an enforcement aid built from those rules; it is not a list GitHub publishes.

| Slop pattern | GitHub rule it breaks | Fix |
| --- | --- | --- |
| "You may want to consider…", "you should", "you can" for required actions | Ambiguous modal verbs | State the action: "Run `npm ci`." |
| "This ensures seamless integration and robust performance." | Accurate; just enough docs | State the fact, the number or the limit, or delete the sentence. |
| "In today's fast-paced world…", "Let's dive in", "In conclusion" | Idioms and region-specific phrases; be concise | Delete. Start with the intro sentence. |
| "leverage", "utilize", "facilitate", "empower", "unlock", "streamline", "delve" | Plain language; no wordy expressions | "use", "help", "let", "start". |
| "simply", "just", "easily", "obviously" | Empathetic voice; don't assume expertise | Delete. |
| "It's worth noting that…", "It's important to note…", "Keep in mind…" | Concise; eliminate redundant expressions | Delete the phrase, or make it an alert if it truly matters. |
| "After the completion of the installation process" | Nominalizations | "After you install X". |
| "some", "various", "several", "many" with no number | No vague phrases | Give the number or the list. |
| A sentence that would fit any product's docs | Task-based, accurate content | Replace with the specific fact, or delete. |
| Concept paragraphs inside steps | Prerequisites and concepts go before the procedure | Move them above step 1 or into an "About X" section. |
| "Overview", "Benefits", "Conclusion", "Key takeaways" sections in a how-to | Minimum essential steps; just enough docs | Delete. Only tutorials have a Conclusion; only quickstarts recap. |
| Bold scattered across sentences | Emphasis: five words, 10% of text | Bold only UI elements and up to five critical words. |
| Bullets for sequential steps | Always use numbered lists for procedures | Numbered list. |
| `<placeholder>` or "your-value-here" | Placeholders | `ALL-CAPS-PLACEHOLDER`, explained. |
| "Enter a value", "add your message" | Provide real examples | Give the real value. |
| Emoji in headings or tables | Tables: use icons with labels, not emoji | Remove. |
| Em-dash asides | Simple, short sentences | Comma, parentheses or a new sentence. |
| Two alerts in a row, or a long alert | One alert per section, a couple of sentences | Keep one; move the rest into the text. |
| Every sentence over 25 words | One idea per sentence | Split. |

## Optional brevity pass for rewrites (not from GitHub)

This section is not part of GitHub's style guide (see "Sources and credits"). Use it when the user asks to tighten an existing doc. Never cut a fact, step, value or warning.

1. **Cut darlings.** Delete sentences the writer likes but the reader does not need, such as opinions and rhetorical lines.
2. **Remove expletives.** Rewrite sentences that start with "It is…", "There is…" or "There are…". Use: "Involving stakeholders is important." Avoid: "It is important to involve stakeholders."
3. **Find passive voice with the "by zombies" test.** Add "by zombies" after the verb. If the sentence still makes sense, it is passive: "The file is deleted (by zombies)." Rewrite it as active unless the object matters more than the actor.
4. **Remove redundancy.** Delete words and clauses that repeat an idea, such as "etc." after "such as".
5. **Drop empty dependent clauses.** Keep a clause only if it adds new information.
6. **Trim detail to audience and purpose.** For each sentence, ask: does this reader need it to finish this task? Do not explain terms the audience already knows.
7. **Reorder, then merge.** If a paragraph is still long, reorder it so the main point comes first, then combine the best sentences.

## Self-check

Run this checklist before returning any doc. Fix every "no".

**Purpose and type**
- [ ] The audience and the one or two core tasks or concepts are clear.
- [ ] The doc uses one content type, or combines types in content order.
- [ ] The title follows the pattern for its type, in sentence case, under 80 characters.
- [ ] The intro is one sentence, uses the reader's search words, and has no permissions.

**Accuracy**
- [ ] Every command, flag, path, URL, label, version, number, step and claim is in the source. Nothing was added, even if true.
- [ ] Every fact in the source is still in the doc, or is listed in "Open items" with the reason.
- [ ] Limiting words (only, always, never, must, except) and fallbacks from the source are kept. No location was expanded into click steps the source does not give.
- [ ] The doc has no `TODO` markers or placeholder sentences; every gap is in "Open items".
- [ ] UI text and error messages are reproduced exactly.

**Level of detail**
- [ ] How-tos have only the minimum essential steps and at most two intro sentences.
- [ ] Concept material is in an "About X" section or article, not in steps.
- [ ] Examples use real values. Every placeholder is ALL-CAPS and explained.

**Language**
- [ ] Active voice, "you", imperative steps, plain global English.
- [ ] No ambiguous modal verbs for required actions.
- [ ] No nominalizations, noun strings, invisible plurals or vague pronouns.
- [ ] Terms match the vocabulary table and stay the same throughout.
- [ ] Nothing from the anti-slop table remains.
- [ ] For rewrites the user asked to tighten: the brevity pass ran, and no fact was lost.

**Structure**
- [ ] Headers start at H2, never skip levels, are unique, and have text under them.
- [ ] Lists are introduced with a descriptive sentence and follow capitalization and period rules.
- [ ] Tables hold only tabular data and every cell has a value.
- [ ] Bold is used only for UI elements and at most five words of emphasis.
- [ ] At most one alert per section, none back to back, each a couple of sentences.

**Procedures**
- [ ] Permissions statement and prerequisites come before step 1.
- [ ] Steps are numbered, each has one action, in "Optionally, to REASON, in LOCATION, ACTION" order.
- [ ] UI elements are bold and use the right verb: click, select, type, enter, press.
- [ ] Admin docs state who can do it and the effects.

**Code and images**
- [ ] Code blocks have a language, no prompts, commented output, and code shown in context.
- [ ] No terminal screenshots. Each screenshot meets the inclusion criteria and has alt text that starts with "Screenshot of".

**Links**
- [ ] Every link is needed, is introduced with "See" or "For more information, see", and appears once.

After the checklist, give the user the doc, then a short "Open items" list outside the doc: gaps, conflicts in the source, and anything cut.

## Sources and credits

* GitHub Docs, `github/docs` repository, `content/contributing/style-guide-and-content-model/` (style guide, content model, content types, contents of an article) and `content/contributing/writing-for-github-docs/` (best practices, philosophy, fundamentals, content design principles, writing for translation, SEO, screenshots, code annotations, templates).
* GitHub Docs, `content/communities/` and `content/copilot/` (custom instructions), and the `github/docs` repository's own `.github` files, for `references/repo-docs.md`.
* `github/awesome-copilot` repository: `AGENTS.md`, `CONTRIBUTING.md`, pull request template and code-review skill, for the collection rules in `references/repo-docs.md` (MIT).
* Microsoft Style Guide: GitHub's named fallback for questions its guide does not cover.
* Nielsen Norman Group, "Rewriting Digital Content for Brevity", which GitHub's best-practices article lists under Further reading: source of the optional brevity pass.
* Portions adapted from GitHub Docs, © GitHub, Inc., licensed under CC BY 4.0. See `SOURCES.md`.
