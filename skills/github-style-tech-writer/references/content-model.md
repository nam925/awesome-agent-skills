# Content model and contents of an article

Read this before drafting any doc: it sets the order of sections and the rules for titles, intros, permissions statements, prerequisites, next steps and further reading.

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

## Source

From GitHub Docs, `content/contributing/style-guide-and-content-model/content-model.md` and `contents-of-a-github-docs-article.md`.
