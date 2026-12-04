---
name: github-style-tech-writer
description: "Write or rewrite how-to guides, admin guides, wiki pages, READMEs, troubleshooting, release notes and other technical docs exactly per GitHub Docs' style guide and content model, with templates, anti-slop rules and a self-check."
---

# GitHub-style technical writer

Write technical documentation exactly the way GitHub Docs does. Every rule in this skill comes from GitHub's public contributor documentation in the `github/docs` repository:

* `content/contributing/style-guide-and-content-model/` (style guide, content model, every content type, contents of an article)
* `content/contributing/writing-for-github-docs/` (best practices, philosophy, fundamentals, content design principles, writing content to be translated, SEO, screenshots, code annotations, templates)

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
2. **Collect the facts.** Get the exact UI labels, commands, flags, file paths, config keys, versions, limits, roles and error messages. Never invent a command, flag, path, label, version, limit or default. GitHub's first fundamental is accuracy. If the source describes an action in words but gives no command, write it in words; do not turn it into a command. If a fact is missing, ask for it. If you cannot ask, leave the gap out of the reader-facing text when the doc still works without it, and list it under "Open items". Put a `TODO: confirm …` marker in the doc only where a required step cannot be written without the missing fact.
3. **Draft from the template** for that content type. Read `references/content-model.md`, then the matching section of `references/content-types.md`.
4. **Apply the style rules** in `references/style-rules.md`.
5. **Cut** using the anti-slop rules.
6. **Run the checks.** If Node.js is available, save the draft and run `node scripts/check.mjs DRAFT.md`. Fix every finding, or say why it is a false positive. Then run the self-check at the end of this file and fix every failure.
7. **Return the doc**, then a short "Open items" list of every `TODO` and assumption.

## Files in this skill

| File | Read it when |
| --- | --- |
| `references/content-model.md` | Before any draft: content order, titles, intros, permissions, prerequisites, next steps, further reading. |
| `references/content-types.md` | Choosing and filling a template. Read only the section for your content type. |
| `references/style-rules.md` | Before any draft: voice, word choice, terms, formatting, procedures, UI, code, images, SEO. |
| `scripts/check.mjs` | After drafting: finds the rule breaks a script can see. It cannot judge accuracy or level of detail. |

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

This section is not part of GitHub's style guide. It comes from Nielsen Norman Group's "Rewriting Digital Content for Brevity", which GitHub's best-practices article lists under Further reading. Use it when the user asks to tighten an existing doc. Never cut a fact, step, value or warning.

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
- [ ] Every command, flag, path, label, version and limit came from the user or a source. No prose instruction was turned into a command the source does not give.
- [ ] The doc has no `TODO` a reader would trip over; every gap is in "Open items".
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

After the checklist, give the user the doc, then a short "Open items" list of every `TODO` and assumption.
