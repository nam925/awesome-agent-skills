# Results

Run on 2026-12-04. The skill's job here is conversion: take an existing doc that is not in GitHub style and convert it, keeping every fact and adding none.

## Test docs

| Case | Type | Source |
|---|---|---|
| `howto-sso` | How-to | Dummy doc written for this test: rambling, bullets for steps, modal verbs, hype, emoji, concept text inside steps |
| `admin-backup` | Admin guide | Dummy doc: passive voice, vague steps, commands buried in prose |
| `wiki-onboarding` | Wiki page | Dummy doc: broken heading levels, several H1s, casual tone, "click here" links |
| `readme-tidyup` | README | Dummy doc: AI-slop README with hype, emoji headings, a "Why X?" section |
| `readme-on-finished` | README | Real README by other authors: the `on-finished` npm package (MIT) |

## Method

1. `run.sh` converts each `fixtures/CASE/input/source.md` in two fresh, headless Claude Code sessions with the same prompt: "Convert source.md into GitHub Docs style. It is a TYPE. Keep every fact in it and add none."
   * **skill**: the skill is installed and named in the prompt.
   * **base**: no skills.
2. `scripts/facts.mjs` compares each output with the source and lists hard facts (URLs, code, flags, paths, numbers) that were invented or dropped.
3. `scripts/check.mjs` counts style breaks a script can see.
4. `score.sh` gives a fresh session the original and the two outputs as "version A" and "version B" in random order. It scores all three for GitHub style (1 to 5), lists every invented and dropped fact, and picks a winner. `scores/ROUND/mapping.json` is the key it never saw.
5. Round 1 showed three faults in the skill. They were fixed, the skill arm was run again, and round 2 was scored against the same base outputs.

Files: `fixtures/CASE/input/source.md` (before), `skill.md` (after, round 2), `skill-r1.md` (round 1), `base.md` (no skill).

## Scores

GitHub style 1 to 5. Facts: invented / dropped, as judged by the scorer.

| Round | Case | Original | Skill | Base | Skill facts | Base facts | Winner |
|---|---|---|---|---|---|---|---|
| 1 | howto-sso | 1 | 3 | 4 | 4 / 3 | 0 / 2 | Base |
| 1 | admin-backup | 2 | 4 | 4 | 1 / 0 | 1 / 0 | Skill |
| 1 | wiki-onboarding | 1 | 3 | 4 | 0 / 0 | 1 / 0 | Base |
| 1 | readme-tidyup | 1 | 4 | 4 | 0 / 0 | 0 / 0 | Skill |
| 1 | readme-on-finished | 2 | 4 | 4 | 1 / 0 | 0 / 0 | Base |
| 2 | howto-sso | 1 | 4 | 4 | 0 / 2 | 0 / 4 | Skill |
| 2 | admin-backup | 1 | 3 | 4 | 1 / 0 | 1 / 0 | Base |
| 2 | wiki-onboarding | 1 | 3 | 4 | 0 / 0 | 0 / 0 | Base |
| 2 | readme-tidyup | 1 | 4 | 4 | 2 / 1 | 1 / 0 | Base |
| 2 | readme-on-finished | 2 | 4 | 4 | 2 / 0 | 0 / 0 | Base |

`facts.mjs` found 0 invented and 0 dropped hard facts in every round 2 skill output. Most facts the scorer lists are soft: a one-word label such as "command-line tool", a summary sentence, or a dropped opinion such as "highly configurable".

`check.mjs` findings, original then skill: how-to 15 to 1, admin 2 to 0, wiki 8 to 0, README 24 to 0, real README 1 to 0. The base outputs scored about the same: 1, 2, 0, 0, 0.

## Faults fixed after round 1

| Fault | Fix in `SKILL.md` |
|---|---|
| "Only owners can" became "Owners can"; a fallback ("ask an owner") was dropped | Keep limiting words and fallbacks exactly |
| "Security > Sessions" was expanded into click steps the source never gave | Do not expand a location into steps |
| Two actions in one step; reference sections before prerequisites | New "Converting an existing doc" steps |

## Sonnet with a quick prompt (3 runs)

The test above used the strongest model and a careful prompt. Real use is often a quick prompt, so the same five docs were run three more times on Sonnet with this prompt: "Rewrite source.md in GitHub docs style. Save it as out.md." Run with `MODEL=sonnet PROMPT="..." evals/run.sh ROUND`. Outputs are in `fixtures/CASE/sonnet-quick/`, scores in `scores/sonnet-quick-runN/`.

| | With skill | Without skill |
|---|---|---|
| Blind winner | 13 of 15 | 2 of 15 |
| Facts invented (reviewer) | 8 | 58 |
| Facts dropped or changed (reviewer) | 11 | 26 |
| Hard facts invented or dropped (`facts.mjs`) | 0 | 10 |
| Average GitHub style score (original: 1.2) | 3.9 | 3.5 |

Per run, the skill won 4 of 5, 5 of 5 and 4 of 5.

## Verdict

* **Quick prompt, Sonnet:** the skill clearly helps. It won 13 of 15, and it cut invented facts by about seven times and dropped facts by more than half. `facts.mjs` found no invented or dropped hard facts in any skill output.
* **Careful prompt, strongest model:** no measurable gain. Plain Claude converts as well when it is told exactly what to do.
* **Against the original:** both setups lift every doc from about 1 to about 4 for GitHub style.

## Limits

* One run for each case and arm per round, one scorer, and the same model family throughout.
* Five docs. The Sonnet setup was run 3 times; the careful-prompt setup once per round.
* Soft facts in the reviewer counts include small additions such as a one-word label; read the notes in `scores/` for each.
