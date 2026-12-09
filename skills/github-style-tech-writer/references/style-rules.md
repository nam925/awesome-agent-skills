# Style rules

Apply all of it to every draft.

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

## Source

From GitHub Docs, `content/contributing/style-guide-and-content-model/style-guide.md` and `content/contributing/writing-for-github-docs/` (best practices, writing for translation, SEO, screenshots, code annotations).
