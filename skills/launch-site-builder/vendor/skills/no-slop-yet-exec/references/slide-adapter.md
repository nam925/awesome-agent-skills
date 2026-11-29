# Slide adapter for humanizer

Humanizer (`vendor/humanizer/SKILL.md`) is written for prose. Slides are not prose. A slide has a title that must carry the argument, tiles and table cells that are fragments by design, and callouts that work like slogans. Applying humanizer flat to a slide removes the tells and the punch together. That is what made the v2 deck edit ordinary.

This file says, for each humanizer section, how to treat it on each slide element. It is the only rule set this skill adds. Where it is silent, humanizer applies as written.

## Slide elements

| Code | Element | What it is | Example from the source deck |
|---|---|---|---|
| T | Action title | The sentence under the slide label that states the slide's claim | "Every agent has a named owner, a precision tolerance set before launch, and a per-tier blocking policy" |
| B | Body text | Sentences in tiles, phase boxes, risk cards | "Unmanaged settings can be edited or bypassed by the user." |
| C | Callout or rule line | Boxed recommendation, rule, slogan, so-what line | "Agents can read, analyse, propose and report. Only humans approve, override or act in production." |
| X | Label, table cell, chip | Fragments: headings in tiles, cell text, gate names, lane labels | "Recommends, never approves", "Pilot squad live on harness" |
| N | Speaker notes | What the presenter says | Prose. Humanizer applies in full |

Actions: **Apply** (humanizer as written), **Relax** (act only when the test in the reason column fails), **Suspend** (do not act on this element).

## The table

| § | Pattern | T | B | C | X | Reason and test |
|---|---|---|---|---|---|---|
| 1 | Not X but Y | Apply | Apply | Relax | Relax | Keep a contrast when both halves carry information the audience needs: "Most tractable, not most important" tells the reader how to pick the pilot. "Humans can raise, not lower" is a rule. Cut it when the negative half is a straw man: "explicitly, not by accident". |
| 2 | Closers and fragment rows | Apply | Apply | Relax | Suspend | A row of short lines in a callout is an exec device when each line adds a new fact or actor: "Client settings guide behaviour. Identity, gateway and pipeline enforce it. Evidence records it." Each line names a different control. Cut it when the lines restate one point. |
| 3 | Sayings that sound deep | Apply | Apply | Apply | Apply | No exception. Replace with the specific claim. |
| 4 | Staged run-up | Apply | Apply | Apply | Apply | No exception. |
| 5 | Arguing with no one | Apply | Apply | Relax | Apply | "Not in scope" boxes and "Build vs adopt" rows answer a real question executives ask. Keep them. |
| 6 | Forced triads | Relax | Relax | Relax | Suspend | Decks group in threes and fours by design (three pillars, four tiers). Keep a triad when each item is a distinct, real thing the deck later uses. Cut padded triads of abstractions ("speed, scale and success"). Use minto "do not force three" to test. |
| 7 | Repeated openings | Apply | Relax | Relax | Suspend | Parallel bullets that start the same way are an exec convention ("Blocks Tier 1...", "Blocks High..."). Act only inside one sentence-level box. |
| 8 | Dashes | Apply | Apply | Apply | Apply | Replace em dashes and spaced en dashes. Unspaced en dashes in ranges ("weeks 0–16", "Tier 2–3") are correct typography and stay. Pick the punctuation that states the relation: colon for a so-what, semicolon for two claims, full stop for a punchline. |
| 9 | Stacked qualifiers | Apply | Apply | Apply | Apply | Keep one honest qualifier on estimates ("indicative", "~16 weeks"). Executives read hedge stacks as lack of control. |
| 10 | Hyphenated pairs | Relax | Relax | Suspend | Suspend | Follow the deck's existing usage. Do not churn hyphens in a slop pass. |
| 11 | Passive, missing subject | Relax | Apply | Relax | Suspend | Fragments without a subject are normal in tiles and cells. In body sentences, name the actor when ownership matters ("the user can bypass settings", "the CTO decides"). |
| 12 | Overused AI words | Apply | Apply | Apply | Apply | Technical senses stay: "gate", "robust" in an SLO, "key" as a credential. |
| 13 | Inflated significance | Apply | Apply | Apply | Apply | Replace with the number or the consequence. |
| 14 | Vague connection | Apply | Apply | Apply | Relax | Name the relation: owns, feeds, blocks, reports to. |
| 15 | Shallow -ing tails | Apply | Apply | Apply | Suspend | Gerund chips ("Collects & reconciles") are labels, not tails. |
| 16 | Sales language | Apply | Apply | Apply | Apply | No exception. Includes "unlock", "seamless", "world-class". |
| 17 | Borrowed authority | Apply | Apply | Apply | Apply | Name the source the deck already cites, or cut. |
| 18 | Avoiding is/are/has | Apply | Apply | Apply | Relax | |
| 19 | Bold as decoration | Suspend | Suspend | Suspend | Suspend | Deck styling is fixed by the project rule. Do not change formatting during a text pass. |
| 20 | Decorative headings | Suspend | Suspend | Suspend | Suspend | Slide labels follow the deck's case convention (this deck uses Title Case labels). Do not change case or symbols during a text pass. Arrows in process chips ("Shadow → advisory → gating") are content, not decoration. |
| 21 | Curly quotes | Suspend | Suspend | Suspend | Suspend | Keep the deck's house style. The scanner reports which style dominates. |
| 22 | Chat residue | Apply | Apply | Apply | Apply | Includes prompt leftovers: "your brief", "your four", "your management agent", "Red = in your brief". These address the person who wrote the prompt, not the audience. |
| 23 | Knowledge-limit disclaimers | Apply | Apply | Apply | Apply | Source dates on a references slide are content, not disclaimers. |
| 24 | Heading repeated | Apply | Relax | Suspend | Suspend | The action title must add to the slide label, never restate it. "Roadmap on a Page" over "The roadmap on one page" fails. |
| 25 | About the document | Apply | Apply | Apply | Relax | Legends and "Illustrative" tags are needed on slides. Keep them. Cut narration of how the deck was made. |
| 26 | Re-explaining | Apply | Apply | Apply | Apply | On slides this is the buried lede: the claim sits in the last tile. Move it to the title. |

## Exec layer: what to build toward

Removing tells is half the job. Every rewrite must move the text toward these targets. Sources: `vendor/mbb/SKILL.md` (action titles, ghost deck) and `vendor/minto/SKILL.md` (pyramid, MECE, invent nothing).

1. **Action title.** One sentence that states the claim, ideally 10 to 15 words, never more than two lines at deck size (about 22 words for this deck). A label is not a title. Subject, verb, claim.
2. **Ghost-deck test.** Read only the action titles of the section in order. They must form one argument. If a rewrite breaks the chain, fix the title, not the body.
3. **So-what first.** Put the consequence before the mechanism. "Seven decisions to start; month one secures agreements, baselines and quick wins" beats a title that ends on the decision.
4. **Numbers over adjectives.** Keep every number. Where the text is vague and the deck holds a number elsewhere, use it. Never invent one (minto rule 3).
5. **Owner, date, decision.** Any action names who and when.
6. **Keep the claim strength.** A firm claim stays firm. A hedge stays a hedge. Do not upgrade "pretty dated" to "a decade behind".
7. **Keep the memorable line.** If a line is the one an executive would repeat in the corridor ("No key, no model", "shadow AI wins"), it stays unless it is false or a tell under §3 or §16.
8. **One term per concept.** Do not swap synonyms for variety.

## Guards

- **Length budget.** Each text box stays within plus or minus 10 percent of its original character count. Shorter is fine only if no claim, number, actor or memorable line is lost. Titles may grow toward 10 to 15 words if they were labels.
- **House-style lock.** Keep the deck's font, case convention, quote style, spelling (AU/UK here: "summarise", "behaviour", "programme"), label format ("EXIT", "GATE"), separators ("·") and arrows.
- **Rewrite, never delete-only.** If a phrase is a tell, write the plain claim it was reaching for. A cut that drops a claim, number, actor or contrast that carried information is a regression.
- **Compare with the voice sample.** Read `references/voice.md` before rewriting. The rewrite should sound like those lines: short, concrete, confident, with an occasional sharp rule.

## Ranking when rules conflict

1. Facts, numbers, names and claim strength survive (humanizer step 3, minto rule 3).
2. Strong tells go (§1 to §5 where the table says Apply, §8, §22).
3. Exec strength is kept or raised (the exec layer above).
4. Weak tells go only when they cluster.
5. Length budget and house style hold.
