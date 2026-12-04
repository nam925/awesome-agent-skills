# Content types and templates

From GitHub Docs: one article per content type under `content/contributing/style-guide-and-content-model/`, plus the templates in `content/contributing/writing-for-github-docs/templates.md`. Templates for admin guides, wiki pages and READMEs map those doc types onto GitHub content types. Read only the section for the type you are writing.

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

## About the effects of VERB-ING

When you VERB THE OBJECT:

* CONCRETE EFFECT, with numbers, such as how long data is kept.
* WHO LOSES OR KEEPS ACCESS.
* WHAT IS NOT CHANGED AUTOMATICALLY, and how to handle it.

## PREPARING TO VERB, IF NEEDED (gerund title)

What to check or do first, as steps or a short paragraph.

## VERB-ING THE OBJECT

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

Do not number H2 headers: GitHub uses "Step 1:" headers only in quickstarts and tutorials. For a single-stage admin task, use the how-to template with a permissions statement. Describe what a system does (such as a CI workflow) in the effects section or in a reference section after the procedure, not as numbered steps the reader does not perform.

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
