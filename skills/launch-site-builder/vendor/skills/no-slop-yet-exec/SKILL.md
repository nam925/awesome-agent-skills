---
name: no-slop-yet-exec
description: Remove AI slop from slide and executive text while keeping a traditional executive style (action titles, numbers, parallel bullets, punchy lines that carry meaning). Use whenever slide text is written, edited or added in a PowerPoint deck (.pptx), a new slide is drafted, speaker notes are written, or the user asks to de-slop, humanise, tighten or "make exec" any deck, board paper or leadership summary. Trigger also on "NoSlopYetExec", "no slop", "remove AI slop", "exec style".
---

# NoSlopYetExec

Remove the tells of AI-written text from slides and keep, or raise, executive strength. This skill reuses three open-source skills and adds one adapter for slides:

| File | Role |
|---|---|
| `vendor/humanizer/SKILL.md` | The tell catalogue (§1 to §26) and the editing method. Verbatim upstream |
| `vendor/mbb/SKILL.md` | Action-title rules and the ghost-deck test. Verbatim upstream. Ignore its .pptx generator and visual system |
| `vendor/minto/SKILL.md` | Pyramid order, MECE, "do not force three", invent nothing. Verbatim upstream |
| `references/slide-adapter.md` | How each humanizer § applies to titles, body, callouts, cells and notes, plus the exec target and guards. Read in full every time |
| `references/voice.md` | Voice sample. Humanizer treats a sample as overriding its defaults |
| `references/examples.md` | Calibration, including the over-flattened v2 failures |
| `scripts/scan.js` | Locator. Points at likely tells with their § and checks action-title length |

Sources and pinned commits are in `SOURCES.md`.

## Why this exists

A flat humanizer pass on a deck removes the tells and the punch together. It deletes exec devices (triads, fragment rows, slogans) and only subtracts words, so the result is clean and ordinary. Avoid that by judging each tell per slide element and always rewriting toward an exec target.

## Workflow

1. **Load.** Read `references/slide-adapter.md`, `references/voice.md` and `references/examples.md`. Read humanizer §1 to §26 the first time in a session.
2. **Locate.** Run `node <skill dir>/scripts/scan.js <file.pptx|.md|.txt>`. Use `--dump --slides 2,5` to see text by element (label, title, body, table), `--notes` to include speaker notes, `--json` for machine output. The scanner points; it does not judge. It also misses tells regex cannot see (§6 triads, §13 tone, §26 buried lede), so read every slide in scope as well.
3. **Ghost deck.** List the action titles of the slides in scope in order. Check they form one argument (mbb). Note any title that is a label, a question, over two lines, or out of order.
4. **Judge.** For each tell, look up its § and element in the adapter table. Apply, Relax or Suspend as it says. When in doubt, keep the original: an unchanged strong line beats a clean weak one.
5. **Rewrite toward the target.** Follow humanizer "How to work" steps 2 to 4 with the adapter exec layer as the target. Keep every number, name, owner and claim strength. Stay within plus or minus 10 percent of each box's length. Keep house style.
6. **Check.** For each changed box: no fact lost (humanizer step 3), no exec device lost (adapter rule 7), budget held, voice matches `voice.md`. Rerun the scanner. Strong tells left (marked `*`) must each have a stated reason.
7. **Log.** Record slide number, element, old text, new text and the § it fixes. Follow any project rule for an edits log or speaker notes.

## New slides

Write the action title first (10 to 15 words, a claim). Add it to the ghost deck and check the chain. Then write the body: grouped points that prove the title, numbers over adjectives, a named owner for any action. Write in the voice of `voice.md`. Scan the draft before placing it.

## Do not

- Do not delete a phrase without writing the claim it was reaching for.
- Do not soften a firm claim or harden a hedge.
- Do not change domain terms, product names, acronyms or figures.
- Do not add content, numbers or "lessons" the source does not hold (minto rule 3).
- Do not change layout, fonts, case, quote style or bold during a text pass.
- Do not edit files under `vendor/`. Update them from upstream and repin in `SOURCES.md`.
