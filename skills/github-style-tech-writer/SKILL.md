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
2. **Collect the facts.** Get the exact UI labels, commands, flags, file paths, config keys, versions, limits, roles and error messages. If a fact is missing, ask for it or insert a visible `TODO: confirm …` marker. Never invent a command, flag, path, label, version, limit or default. GitHub's first fundamental is accuracy.
3. **Draft from the template** for that content type.
4. **Apply the style rules** in this file.
5. **Cut** using the anti-slop rules.
6. **Run the self-check** at the end of this file and fix every failure.
7. **Return the doc**, then a short "Open items" list of every `TODO` and assumption.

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

## Content model

### Hierarchy

Organize a doc set as: top-level doc set > categories > map topics > articles. Keep hierarchy shallow.

* A category covers a feature or set of tasks. When it holds more than ten articles, split it into map topics or more categories.
* A map topic groups at least two articles around a specific workflow. When it holds more than eight articles, consider splitting it. Avoid map topics inside map topics.
* Category and map topic titles start with a gerund and have a one-sentence intro.

### Content order

Within a category, a map topic, or a long article, order content from broadest to most specific:

1. Conceptual content
2. Referential content
3. Procedural content for enabling a feature or setting
4. Procedural content on using a feature
5. Procedural content on managing a feature or setting
6. Procedural content on disabling a feature or setting
7. Procedural content on destructive actions (for example, deletion)
8. Troubleshooting information

### Combining content types in one article

Use a longer article to keep related content together and avoid duplication.

* Combine conceptual, procedural, referential, troubleshooting and known-issue sections. Do not combine quickstarts or tutorials with other types.
* Most combined articles hold at least one procedural section plus one conceptual, referential or procedural section.
* Order sections by the content order above. Follow each section type's title rules.
* If there is a procedure, the article title is task-based and starts with a gerund.
* Titles describe the setting, not the choice: "Setting repository visibility", not "Making a private repository public".
* Group related how-tos into one article. If undoing a task uses the same steps and has no special implications, do not write a separate how-to for it.

## Contents of an article

Every article has a title and an intro. Add the other elements when they apply, in this order:

1. Title
2. Intro
3. Permissions statement (if a role is needed)
4. Product callout (if only some plans or products have the feature)
5. Conceptual content
6. Referential content
7. Prerequisites
8. Procedural content
9. Troubleshooting content
10. Next steps
11. Further reading

### Titles

* Describe exactly what the page is about and what the reader will learn. Use: "Browsing actions in the workflow editor". Avoid: "Using the workflow editor sidebar", "Example".
* Sentence case. Use: "Changing a commit message". Avoid: "Changing A Commit Message".
* Article titles: 80 characters maximum, 60 if possible. Category titles: 67 maximum. Map topic titles: 63 maximum.
* Use the product's own terminology, consistently within a category.
* Make titles general enough to cover all the content and to survive product changes.
* Write the title and the intro at the same time.
* Title patterns by type: concept "About X"; reference starts with a noun; how-to starts with a gerund; troubleshooting "Troubleshooting X", "Error: ERROR NAME" or "Known issues for PRODUCT"; quickstart "Quickstart for X"; tutorial follows how-to rules and never contains "tutorial" or "guide".

### Short titles

If your platform has a sidebar or navigation label, write a short title:

* 2–3 words. Under 31 characters for an article, ideally 20–25.
* Base verb, not a gerund: "Configure notifications", not "Configuring notifications".
* Omit product or feature names that the parent section already makes clear.
* No new words that are not in the full title.

### Intro

* One sentence, ideally.
* Tells readers whether they are in the right place, in words they would search for.
* Includes the acronym if the term is usually used as one ("search engine optimization (SEO)").
* Does not include permissions.
* How-to example: "You can create a new repository on your personal account or any organization where you have sufficient permissions."

### Permissions statement

Every procedure has one. It states who can do the task, not why.

* One permission for the whole article: put it once, directly under the intro.
* Different permissions per procedure: put a statement under each relevant header, before the procedure.
* Refer only to the role at the same level as the action. You need admin access to a repository to configure protected branches; do not mention organization owners even though they also get that access.
* Patterns:
  * "People with ACCOUNT ROLE."
  * "ACCOUNT ROLE can ACTION."
  * "People with FEATURE ROLE access for a FEATURE can ACTION."
  * Avoid: "ACCOUNT ROLE and people with FEATURE ROLE access for a FEATURE can ACTION."
* Example: "Organization owners can remove members from an organization."
* Several roles: use an unordered list. Use as few words as possible.

### Product callout

Use when only some products or plans have the feature. Strict format:

* "FEATURE NAME is available in PRODUCTS."
* "FEATURE NAME is available in public repositories with FREE PRODUCTS, and in public and private repositories with PAID PRODUCTS."

### Prerequisites

* Put them immediately before the numbered steps.
* Use a list, a sentence or a paragraph.
* Use a separate `## Prerequisites` section when there is more than one prerequisite, or when one must not be missed.
* For data loss or destructive actions, repeat the prerequisite in a warning or caution alert.

### Next steps

Add when the article is one step in a larger process, or most readers will want to do something next. Link to the next articles.

### Further reading

* Only links that help with the task or topic and are not already linked in the body.
* Unordered list. Format:
  * `[Article title](URL)`
  * `[External resource title](URL) in External Resource Name`

## Content types

### Concept

Helps people understand a feature or topic: what it is, how it helps them, use cases or examples.

* Describe in plain language what the feature, product or topic is.
* Describe its purpose and why it is useful to the reader.
* Share use cases or examples.
* End with one clear next step, usually a link to the related procedure, where the reader is ready to act.
* A how-to can have 1–2 introductory sentences. If more explanation is needed, write a concept article or an "About X" section.
* Article title: "About SUBJECT". Section header: "About SUBJECT" with a noun. Use: "About code scanning". Avoid: "About scanning your code for vulnerabilities".

````markdown
# About SUBJECT

ONE-SENTENCE INTRO.

## About SUBJECT

One or two paragraphs that summarize the main idea: what SUBJECT is
and why it is useful to the reader.

## ANOTHER ASPECT OF SUBJECT

One or two paragraphs about another element of the topic,
such as how it works or a use case with a concrete example.

## Next steps

To start using SUBJECT, see [TASK ARTICLE TITLE](LINK).

## Further reading

* [ARTICLE TITLE](LINK)
````

### Reference

Consulted for specific pieces of information. Less emphasis on sentences and paragraphs.

* Introduce the reference content with a sentence or a whole conceptual section.
* One element to explain per subject: use a list.
* Several elements per subject: use a table.
* Long reference (such as full syntax): H2 for each distinct section, H3 for subsections such as examples.
* Smaller reference, such as supported languages or hardware requirements: a reference section inside a procedural or conceptual article.
* Titles start with nouns, fully describe the contents, are clear to novices, and avoid stacked nouns. Short titles: one word or a short noun phrase.

````markdown
# NOUNS DESCRIBING THE SUBJECT

ONE-SENTENCE INTRO.

## NOUN PHRASE FOR SECTION

One sentence that introduces the reference content.

| Option | Description | Default |
| --- | --- | --- |
| `OPTION-NAME` | WHAT IT CONTROLS. | `VALUE` or None |

## NOUN PHRASE FOR ANOTHER SECTION

One sentence that introduces the list.

* `ITEM`: Description that starts with a capital letter.

### Example

```LANGUAGE
EXAMPLE SHOWN IN CONTEXT
```

## Further reading

* [ARTICLE TITLE](LINK)
````

### How-to

Numbered steps for completing a task.

* Focus on the minimum essential steps.
* 1–2 brief introductory sentences before the steps. More explanation goes in a concept article.
* Always include the intended outcome (usually the title).
* Include troubleshooting tips at known pain points. Short troubleshooting sections are allowed.
* Link to concept or reference as prerequisites, or to tutorials as next steps, only when explicitly useful.
* Title: gerund, with an active and specific verb. Use: "Applying for a student developer pack". Short title: base verb, "Manage your plan".

````markdown
# VERB-ING THE TASK

ONE-SENTENCE INTRO.

PERMISSIONS STATEMENT, if a role is needed.

## VERB-ING THE TASK

OPTIONAL: 1–2 sentences of context.

PREREQUISITES, if any.

1. In LOCATION, click **LABEL**.
1. In the **FIELD** field, type VALUE.
1. Optionally, to REASON, select **OPTION**.
1. To confirm, click **BUTTON**.

ONE SENTENCE that states the result.

## VERB-ING A RELATED TASK

Optional second procedure, in content order.

## Troubleshooting

Optional. Only known pain points.

## Further reading

* [ARTICLE TITLE](LINK)
````

### Administrative guide (how-to or combined article)

Built from GitHub's how-to and combined-type rules, modelled on "Removing a member from your organization".

````markdown
# VERB-ING THE ADMIN TASK

ONE-SENTENCE INTRO.

ROLE can ACTION.

FEATURE is available in PRODUCTS. (only if availability varies)

## 1. Understand the effects of VERB-ING

When you VERB THE OBJECT:

* CONCRETE EFFECT, with numbers, such as how long data is kept.
* WHO LOSES OR KEEPS ACCESS.
* WHAT IS NOT CHANGED AUTOMATICALLY, and how to handle it.

## 2. PREPARE STEP, IF ANY

What to check or do first, as steps or a short paragraph.

## 3. VERB THE OBJECT

1. STEP.
1. STEP.
1. To confirm, click **BUTTON**.

> [!CAUTION]
> Only if irreversible: what is lost. One or two sentences.

## Troubleshooting

### Error: `EXACT ERROR TEXT`

CAUSE. FIX.

## Further reading

* [ARTICLE TITLE](LINK)
````

For a single-stage admin task, drop the numbers from the H2 headers and use the how-to template with a permissions statement.

### Troubleshooting and known issues

* Keep troubleshooting close to the procedure, inside how-tos or guides, whenever possible.
* Write a separate troubleshooting article only when there is a lot of troubleshooting content on one topic.
* Troubleshooting covers errors people might hit. Known issues cover problems people will hit: product behavior that contradicts expectations, behavior that blocks a common purpose, or rare or severe bugs not yet fixed.
* Known issues do not need to be comprehensive and may have no workaround. Documenting them saves people time looking for a solution that does not exist.
* Titles: "Troubleshooting FEATURE", "Error: ERROR NAME", "Known issues for PRODUCT".

````markdown
# Troubleshooting FEATURE

ONE-SENTENCE INTRO.

## Error: `EXACT ERROR TEXT`

This error occurs when CAUSE.

1. STEP TO FIX.
1. STEP TO FIX.

## SYMPTOM AS THE READER SEES IT

CAUSE. FIX.

## Known issues

* AUDIENCE ISSUE DETAILS. WORKAROUND, or a statement that none exists.
````

### Quickstart

Lets people complete a discrete, focused task in about five minutes or 600 words. For people who already understand the feature and want to try it.

* Intro highlights that it is quick: "Quickly add FEATURE to your project", "The essentials for getting started with PRODUCT".
* Clarify the audience, prerequisites and prior knowledge, and what the reader will build.
* Lead with task completion. Get the reader to a first working result as early as possible.
* If the first step is a command, put it near the top in a code block that runs as written. Identify every value to replace.
* Steps can be less explicit than in a how-to if the audience allows.
* Link out instead of repeating other content.
* Use code blocks and screenshots heavily as visual cues.
* Optional troubleshooting: link to existing content.
* Next steps: a quick recap, then 2–3 actionable next steps. Always link to conceptual content.
* Title: "Quickstart for TOOL" for a new tool. Otherwise a how-to title without "Quickstart".

````markdown
# Quickstart for PRODUCT

ONE-SENTENCE INTRO that says this is quick.

## Introduction

AUDIENCE. WHAT THEY WILL BUILD OR DO. PRIOR KNOWLEDGE NEEDED.

## Prerequisites

* PREREQUISITE.

## Step 1: ACTION THE READER WILL TAKE

One sentence that says what the reader does in this step.

```shell
FIRST COMMAND
```

### TASK CHUNK

Steps for one part of the step, with code in context.

## Step 2: NEXT ACTION

1. STEP.

## Next steps

One-sentence recap of what the reader did.

* NEXT STEP with link.
* NEXT STEP with link.
* [About PRODUCT](LINK)
````

### Tutorial

Guides people through a whole workflow to solve a real problem. More conversational: "a developer-to-developer conversation while remaining accessible to readers with varied technical knowledge."

* Introduction: audience, prerequisites and prior knowledge, what the reader will build, and an example of a successful project. Do not state how long it takes.
* Steps can be less explicit than in a how-to if the audience allows. Use: "From your profile, click **Settings**, and then click **Developer settings**."
* Link out instead of repeating other content. Only include conceptual information unique to this use case.
* Give visual cues: code blocks and screenshots.
* Provide real examples. Do not write "Enter a commit message"; give the actual commit message that fits the previous steps.
* Break a step into task chunks so readers can find their place after switching windows.
* Show code in context: the whole job, not one key.
* Troubleshooting: list a few common problems and their solutions.
* Conclusion: review what was built and refer back to the example project.
* Next steps: 2–3 actionable next steps with links.
* Title: how-to rules. Never "tutorial" or "guide".

````markdown
# VERB-ING THE GOAL

ONE-SENTENCE INTRO.

## Introduction

AUDIENCE, PREREQUISITES, WHAT THE READER WILL BUILD AND THE PROBLEM IT
SOLVES, and a link to an example of the finished project.

## Step 1: ACTION THE READER WILL TAKE

One sentence that says what the reader does in this step.

### TASK CHUNK

1. STEP with real values.

```LANGUAGE
CODE SHOWN IN CONTEXT
```

### ANOTHER TASK CHUNK

## Step 2: NEXT ACTION

## Troubleshooting

* PROBLEM: SOLUTION.

## Conclusion

What the reader built, compared with the example project.

## Next steps

* NEXT STEP with link.
* NEXT STEP with link.
````

### Get started

An entry point to a product: only the minimum essential information before readers move on to concepts and how-tos.

* Fewer than 5 articles, ideally two: a quickstart and "About PRODUCT" (or "What is PRODUCT").
* Plan and billing information is allowed only if it is required to use the product.
* Not in get started: how-tos, setup or sign-up steps (those are how-tos), feature-specific content (concept), and best practices (new readers lack the context).

### README

A README is often the first thing a visitor sees. GitHub says it typically includes what the project does, why it is useful, how users can get started, where they can get help, and who maintains and contributes to it. It should only contain information needed to start using and contributing to the project. Longer documentation goes in a wiki.

````markdown
# PROJECT-NAME

ONE SENTENCE: what the project does and who it is for.

## About PROJECT-NAME

Why the project is useful, as facts. One or two short paragraphs.

## Prerequisites

* RUNTIME AND MINIMUM VERSION.

## Getting started

1. Install PROJECT-NAME.

   ```shell
   INSTALL COMMAND
   ```

1. Run the shortest working example.

   ```shell
   RUN COMMAND
   # EXPECTED OUTPUT
   ```

For more information, see [WIKI OR DOCS PAGE TITLE](LINK).

## Getting help

WHERE TO ASK: issues, discussions or channel.

## Contributing

One sentence and a link to `CONTRIBUTING.md`.

## Maintainers

WHO MAINTAINS THE PROJECT.

## License

LICENSE NAME. See [`LICENSE`](LICENSE).
````

### Wiki page

Pick one content type per page and use its template. GitHub's guidance: a README quickly tells people what the project can do; a wiki holds long-form content such as how to use the project, how it was designed, or its core principles.

````markdown
# PAGE TITLE (follows the title rule for its content type)

ONE-SENTENCE INTRO.

SECTIONS FROM THE CONTENT TYPE TEMPLATE.

## Further reading

* [PAGE TITLE](LINK)
````

Wiki home page (a map topic):

````markdown
# PROJECT-NAME wiki

ONE-SENTENCE INTRO.

## GERUND TASK GROUP

One sentence that introduces this group.

* [ARTICLE TITLE](LINK)
* [ARTICLE TITLE](LINK)
````

### Release notes

A release note is a few sentences that answer the reader's questions about one change, in order. Group notes under these headings: Features, Security fixes, Bug fixes, Changes, Known issues, Closing down, Retired, Errata. In every note, avoid passive voice and leave out "now".

| Note type | Answers, in order | Formula | Tense |
| --- | --- | --- | --- |
| Feature | Does it apply to me? What need does it meet? What is it? Where can I read more? | AUDIENCE can DESCRIPTION OF NEED by DESCRIPTION OF FEATURE'S USE. For more information, see ARTICLE. | Present |
| Security fix | Severity? What could an attacker do? What type of vulnerability? CVE? Reported via bug bounty? | SEVERITY: An attacker could IMPACT by EXPLOIT. CVE ID. | Past |
| Bug fix | Did it affect me? What did I experience before the fix? | AUDIENCE DESCRIPTION OF BEHAVIOR. | Past. Do not write "Fixed a bug". |
| Change | Did it affect me? What problem does it solve? New behavior? Old behavior? | AUDIENCE / PROBLEM, NEW BEHAVIOR, OLD BEHAVIOR. | Present |
| Known issue | Does it affect me? Which error or UI element appears? Do I need to act? | AUDIENCE ISSUE DETAILS NEXT STEPS. | Present |
| Closing down | Does it apply to me? What is closing down? What replaces it? Where can I read more? | AUDIENCE FUNCTIONALITY REPLACEMENT. For more information, see ARTICLE. | Present, or future with the release |
| Retired | Does it apply to me? What is retired? What replaces it? Where can I read more? | AUDIENCE FUNCTIONALITY REPLACEMENT. For more information, see ARTICLE. | Present |
| Errata | Which content was wrong? Did it apply to me? What was wrong? When was it corrected? | CONTENT incorrectly indicated that AUDIENCE can SUMMARY. [Updated: YYYY-MM-DD] | Past |

To mark an added or changed note, append "[Updated: YYYY-MM-DD]". To remove a note, add an Errata entry that says which note was removed. Consolidate package updates into one note: "Packages have been updated to the latest security versions."

## Writing rules

### Structure content for readability

* Provide initial context: define the topic and state its relevance to the reader.
* Order information by importance and in the order readers need it.
* One idea per paragraph, one idea per sentence. Introduce concepts one by one.
* Begin each sentence and paragraph with the most important words.
* Start with the conclusion, then explain (inverted pyramid).
* Present basic information first and disclose details later.
* Give each section a unique, accurate subheading.
* For long content, add in-page links so readers can skip to what they need.

### Voice and tone

* Clear, simple language that is approachable for a wide range of readers. Be authentic, empathetic and confident.
* Write for your audience. Some jargon is necessary, but do not assume every reader has the same expertise. Terms well known to developers are fine.
* Active voice whenever possible. Passive only to emphasize the object of an action.
* Address the reader as "you". Steps use the imperative.
* No idioms, slang, jokes or region-specific phrases. Write for a global community.
* Be concise: simple, brief sentences; no complex sentences with several concepts; pare down unnecessary details.
* Tutorials are more conversational than other types.

### Write for translation

* Use generic examples most people understand. Avoid controversial or culture-specific examples, toll-free numbers and country-specific addresses. If information applies to specific countries, say which.
* Write simple, short sentences in active voice and indicative mood.
* Avoid too many pronouns, negative sentences and gender-specific words.
* Use industry-standard acronyms; explain custom ones.
* Remove redundant and wordy expressions.
* Avoid vague prepositional phrases. Use: "after trying three times". Avoid: "after trying many times", "according to the repository log".

### Word choice

**Ambiguous modal verbs.** When a task is required or one option is preferred, do not use "may", "might", "ought", "should", "could", "would" or "can". Use them only for real options, and make the option clear.

* Use: "Use the `git clone` command to clone a repository."
* Use: "You can decide which keyboard shortcuts to use." (a real option)
* Avoid: "You can use the `git clone` command to clone a repository."
* Avoid: "You could delete the branch."

**Nominalizations.**

* Use: "After the workflow concludes, the package will be visible."
* Avoid: "After the workflow has reached its conclusion, the package will be visible."

**Strings of nouns.** Break them up with a preposition.

* Use: "Default source settings for public repositories"
* Avoid: "Public repository default source settings"

**Invisible plurals.**

* Use: "After the file is retrieved, select where to save it."
* Avoid: "After file retrieval, select where to save it."

**Vague nouns and pronouns.** If a pronoun could refer to more than one thing, use the noun.

* Use: "After you make your final commit to your branch and merge your pull request, you can delete your branch."
* Avoid: "… you can delete it."

**Prepositions.** Avoid ending a sentence with a preposition unless the rewrite sounds awkward or too formal.

**Abbreviations.** Spell words out unless the product itself shortens them. Use: "repository", "administrator". Avoid: "repo", "admins".

**Acronyms.** Spell out an acronym the first time it is used in an article, except in titles and headers.

**Terms.**

| Use | Avoid |
| --- | --- |
| person, people | user, customer |
| terminal | shell |
| username | login |
| sign in | log in, login |
| sign up | signup |
| recommended limit | soft limit |
| email | e-mail |
| frontmatter | front matter, front-matter |
| press (a key) | hit, tap |
| type (in the user interface) | enter (in the user interface) |
| enter (in the command line) | type (in the command line) |
| allowlist | whitelist |
| denylist | blacklist |
| default branch, main branch | master branch |

**Inclusive language.** Be empathetic and accurate when referring to people and communities. For more, GitHub points to the Microsoft Style Guide's bias-free communication and writing-for-all-abilities guidance.

**Access, role and permission.**

* A permission is the ability to do one action. A role is a set of permissions. Access is everything a person can do in a context.
* Use "permission" or "role" only when the distinction matters. Otherwise use "access".
* Use: "People with write access can…". Avoid: "People with the write role can…", "People with write permissions can…", "People with write privileges can…".

**Accounts.** Do not use a product name as an adjective for an account. Use: "Your organization on PRODUCT". Avoid: "Your PRODUCT account".

**Product names.** Use the full product name. Do not abbreviate it unless the product itself does. Product names are never possessive and always singular. Use: "GitHub Actions helps you automate…". Avoid: "GitHub Actions help…". Product features are lowercase.

**Currency.** Always name the currency. First reference: "10 US dollars (USD)". Later: "$0.25 USD".

**Release references.** Use "or later". Use: "release 0.41.0 or later". Avoid: "or above", "or greater".

**Expiring content.** Do not document content that will expire. If you must, track its expiry date.

## Formatting rules

### Headers

* Describe the content under them. Follow title rules or write them as questions. Sentence case.
* Start at H2. Use H3 and H4 to group, never skip a level.
* Put text between a header and its first subheader.
* Every header at the same level on a page is unique. Use: "## Prompts for writing code" then "### Example". Avoid: "## Example prompts" with two "### Example" headers.
* Put every piece of content under a header so it can be linked.

### Sectional table of contents

If a section uses H3 or H4 and only some subsections apply to each reader, add a list of links to the subsections. Introduce it with a sentence that explains how the content is organized. Never place it directly under a header. Do not add one when all subsections apply to everyone.

### Paragraphs and line breaks

Short paragraphs: 1–3 sentences. Separate paragraphs with a blank line. Avoid extra line breaks, especially in lists.

### Lists

* Capitalize the first letter of each item. End with a period only if the item is a complete sentence.
* Term and description: `term`: Description that starts with a capital letter.
* Unordered items: alphabetical if order does not matter; otherwise by importance to the reader, broadest audience first.
* Use `*` for unordered items.
* Introduce a list with a descriptive sentence, not "the following" or "these" alone.
  * Use: "SMS authentication is supported in these countries:"
  * Avoid: "SMS authentication is supported in 50 countries. These include:"

### Tables

* Only for tabular data: comparisons or values with several attributes. Never for simple lists.
* Every cell has a value. Use "None" or "Not applicable", never "NA" or "N/A".
* With row headers, the top-left cell describes the row headers, unless that adds nothing.
* Symbol tables: fill every cell, use check and cross icons rather than emoji, and give each icon a text label that states its meaning ("Supported"), not its look.
* Left-align text columns. Center-align columns that contain only icons, or icons and text.
* Use footnotes sparingly.
* Do not describe the table's data in text. Avoid: "The table below shows…", "The first row shows…". If the table is unclear without a description, add row headers or restructure it.

### Emphasis

* Bold for UI elements people interact with, and for emphasis of no more than five contiguous words.
* Highlight (bold and links) no more than 10% of an article's text.
* Do not bold text that already has other formatting, such as all-caps placeholders.
* Never use bold as the only way to convey meaning.
* Use: "Managed user accounts **cannot create public content** or collaborate outside your enterprise."

### Alerts

Alerts break the flow, so use them only for information that justifies it.

* At most one alert per section. Never two in a row.
* A couple of sentences at most. Longer content, or content needing a list, goes under its own header.

| Alert | Use for |
| --- | --- |
| `> [!NOTE]` | Context some readers need to consider. The task works without it. Caveats that affect the outcome, or features whose availability may change. |
| `> [!TIP]` | Recommendations, best practices or product hints the reader may follow. Useful for new users. |
| `> [!IMPORTANT]` | Key information the reader needs to reach the goal. |
| `> [!WARNING]` | Risks to know before starting or continuing a task, especially outside the UI (command line, API). |
| `> [!CAUTION]` | Dangerous or destructive actions, security risks, or data loss. |

### Footnotes

Avoid footnotes. Use an alert or another presentation instead. If you must, use Markdown footnotes (`[^1]`).

### Links

Be frugal with links. Before adding one, decide if the reader must visit it to understand the content or succeed.

* Not necessary: remove it.
* Related but not needed for the task: move it to Further reading.
* The next step in a process: put it in Next steps.
* Critical to completing a task or troubleshooting a step: keep it in the body.

Formatting:

* Introduce with "See" when the context is clear; otherwise "For more information, see LINK." or "To learn more about X, see LINK."
* Use the article or page title as the link text. No styling and no quotation marks on links.
* Do not hyperlink words inside a sentence without words that say a link is there.
  * Avoid: "Read [more about OAuth2](LINK)."
* No punctuation inside the link.
* Do not repeat the same link in one article.
* Same-page section: "For more information, see [HEADER TITLE](#header-title), later in this article."
* Section in another page: "For more information, see [ARTICLE TITLE](PATH#header-title)."
* External page: "See [PAGE TITLE](URL) in the SITE NAME documentation." Do not link an external product's website just because you mention the product.
* Link to repositories when readers must go to them, and style repository names as code: [`github/docs`](https://github.com/github/docs).

### Call to action

A CTA tells the reader to take an immediate action, such as "Create your own repository". Use one only if there is a logical next step for the reader and a real need to send them there.

* Procedural article: place it at the step where it saves effort, such as a direct link to the settings page the step describes.
* Conceptual article: one clear next step, usually at the end.
* Only use URLs that work for everyone. No URLs containing an organization or repository name.

## Procedures and the user interface

### Procedural steps

* Always use a numbered list.
* Give all prerequisites and conceptual information before the procedure, never inside a step.
* Every step includes an action.
* Present information inside each step in this order:
  1. If the step is optional, say so first.
  2. When needed for clarity, or for a destructive or confusing action, give the reason or result.
  3. The location of the action.
  4. The action.
* Pattern: "Optionally, to REASON, in LOCATION, take ACTION."
* Examples from GitHub:
  * "Click **Payment information**."
  * "Under your organization name, click **Settings**."
  * "To confirm your change, click **Remove credit card**."
  * "Optionally, to see your plan's details, click **Show details**."

### User interface elements

| Element | Format | Verb | Example |
| --- | --- | --- | --- |
| Button | Bold, omit "button" | click | Click **Pull request**. |
| Checkbox | Bold, omit "checkbox" | select, deselect | Select **Enable for all new repositories**. |
| Radio button | Bold, omit "radio button" | select | Select **Private**. |
| Dropdown menu or expanding element | Bold | select (the menu) | Select the **Backup email addresses** dropdown menu and click **Only allow primary email**. |
| List item | Bold | click | Click **Only allow primary email**. |
| Field | Bold label | type | Next to **Title**, add a descriptive label for your new key. |
| Text you cannot interact with | Exact text in quotation marks, commas outside | | Under "IP allow list", click **Edit**. |
| Text that changes, or that the reader supplies | ALL CAPS | | Click **Add USERNAME to REPONAME**. |
| Branch names | Code | | `main` |
| Repository names | Code | | `github/docs` |
| File and directory names | Code, with the file type's usual capitalization | | In your `README.md` file… In your `.github/workflows/` directory… |

* Use "click", not push or press, for buttons.
* Do not use symbols the UI does not show. Use: "Click **File**, then click **Edit**." Avoid: "Click **File > Edit**."
* Describe elements by name, not only by appearance or location (WCAG). Location words: above, below, upper-left, upper-right, lower-left, lower-right, next to, top or bottom of the page, left or right side of the page.
* Avoid referring to panels. Describe what to do instead. If you must, name the panel as UI text: "In the "Security coverage" panel, select **Enable**."
* Document responsive states only when they cause confusion, and describe the interaction: "Click **Security**. If Security is not visible, click **⋮** to expand the repository menu."
* Reproduce UI text exactly.

### Keyboard shortcuts

* One `<kbd>` tag per key: `<kbd>Command</kbd>+<kbd>B</kbd>`. Avoid `Command+B` and `<kbd>Command + B</kbd>`.
* `+` between keys of a combination, no spaces. Keys in a sequence are separated by a space: `<kbd>G</kbd> <kbd>I</kbd>`.
* Capitalize letter keys.
* Mac: Command, Option, Control in full words, never symbols or Cmd/Opt. Windows and Linux: Ctrl, Alt.
* Special characters as symbols: `.`, `,`, `→`.
* For several operating systems, Mac first: "<kbd>Command</kbd>+<kbd>B</kbd> (Mac) or <kbd>Ctrl</kbd>+<kbd>B</kbd> (Windows/Linux)".

## Code

### Code blocks

* Specify the language after the opening fence.
* Keep lines to about 60 characters.
* Put explanation before the code block, not in comments inside it.
* No HTML styling inside code blocks.
* Placeholders in ALL CAPS, words joined with dashes. Use: `git checkout -b BRANCH-NAME`. Avoid: `git checkout -b <branch-name>`.
* Explain every placeholder: "In the following example, replace YOUR-REPOSITORY with the name of your repository."
* No command prompts such as `$`. When showing output, comment it out so the command runs as pasted:

  ```shell
  git lfs install
  # Git LFS initialized.
  ```

* When code belongs to a larger file, show the relevant section in context, including the parent key.

  ```yaml
  on:
    schedule:
      - cron: "40 19 * * *"
  ```

* YAML: indent nested lists and block sequences with two spaces.
* Scheduled examples: never on the hour, no more often than needed, and a different time in each example.

### Commands

* Inline code for short command names: "To check the status of a running cluster, use the `ghe-cluster-status` command."
* A code block for longer or complex commands.
* No links inside command names.
* Never use a screenshot of a terminal to show commands or output. Write the commands.

### Code annotations

For long, complete code examples (not snippets), explain what lines do and why.

* Introduce the overall purpose before the code block.
* Keep annotations as short as clarity allows. Do not assume readers know why the code is written that way.
* Show expected outcomes where useful.
* Use as few annotated examples per article as possible; combine them if you can.
* When the code changes, check every annotation.

### Error messages

* UI or app errors: treat as UI text.
* Command-line, log or API errors: reproduce the text exactly, in code formatting.

## Images

### When to use a screenshot

Only when at least one is true:

* The element is small or visually subtle.
* The element is not immediately visible, for example inside a dropdown menu.
* The interface has several competing choices that can cause confusion.

Do not screenshot elements that are easy to find, or text the reader needs to read. Every screenshot comes with complete instructions in the step; no information is only visual.

### Screenshot specs

* PNG, static (no GIFs), 144 dpi, 750–1000 px wide for full-column images, 250 KB or less.
* Full contrast, nothing obscured. Light theme where possible. No cursor.
* Just enough surrounding context to locate the element. Reduce empty space.
* Replace personal usernames and avatars with a generic example account.
* Descriptive kebab-case file names that mirror product language: `data-pack-purchase-button.png`, not `purchase_button.png`.

### Alt text

Every image has alt text.

* Express the core idea, not a literal description. 40–150 characters. End with a punctuation mark.
* Start with the type of graphic: "Screenshot of…" or "Diagram that shows…". Never "Image of…" or "Graphic of…".
* Describe UI elements in the same words as the article. Put multi-word UI names in double quotation marks.
* Describe any highlighting.
* Screenshot format: "Screenshot of the PRODUCT UI-ELEMENT. The UI-ELEMENT STATE is outlined in COLOR."
* Diagrams and graphs: explain the information in the page text, and use alt text for the core idea without duplicating the page.

## SEO and findability

* Write for one target audience and answer the search intent: the task, question or problem that makes people search.
* Use the words your audience uses. Make the title and intro complementary and keyword-rich.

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
- [ ] Every command, flag, path, label, version and limit came from the user or a source, or is marked `TODO`.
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
