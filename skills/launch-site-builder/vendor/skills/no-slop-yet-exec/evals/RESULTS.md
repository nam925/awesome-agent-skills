# Results

Run on 2026-11-15. Case `deck-8-slides` in `cases.json`.

## Method

1. A fresh subagent invoked the skill and edited 8 slides from the original deck (`fixtures/original/`). Output is in `fixtures/new/`.
2. The baseline is the v2 edit of the same deck (`fixtures/v2/`), made with a flat stop-slop plus humanizer checklist.
3. A second fresh subagent scored all three versions blind. `packet.md` is what it saw. `mapping.json` holds the label key, which the scorer never saw.

## Scores

Exec strength 1 to 5, tells remaining, facts lost.

| Slide | Original | v2 | New | Winner, new vs v2 | Scorer note |
|---|---|---|---|---|---|
| 2 | 4 / 3 / 0 | 3 / 0 / 2 | 5 / 0 / 0 | New | New keeps "humans decide, agents advise" without dashes; v2 flattens it |
| 3 | 4 / 2 / 0 | 4 / 0 / 1 | 4 / 0 / 0 | Tie | v2 drops the early front-loading |
| 5 | 4 / 2 / 0 | 3 / 0 / 2 | 5 / 0 / 0 | New | v2 loses "by us" and "defensible record" |
| 7 | 3 / 2 / 0 | 4 / 0 / 0 | 5 / 0 / 0 | New | New title is the clearest claim |
| 13 | 4 / 2 / 0 | 5 / 0 / 0 | 4 / 0 / 0 | v2 | v2 legend wording is tighter |
| 15 | 4 / 4 / 0 | 3 / 0 / 1 | 5 / 0 / 0 | New | v2 flattens the title |
| 17 | 4 / 2 / 0 | 3 / 0 / 1 | 5 / 0 / 0 | New | New keeps "earns autonomy" and "closes the loop" |
| 23 | 4 / 1 / 0 | 3 / 0 / 1 | 5 / 0 / 0 | New | v2 drops "mostly" |
| Total | 31 / 18 / 0 | 28 / 0 / 8 | 38 / 0 / 0 | 6 won, 1 tie, 1 lost | |

## Verdict

Pass. The new version beats v2 on exec strength on 6 of 8 slides, ties v2 on tells (0 each), and loses no facts (v2 lost 8). The v2 edit scored below the original on exec strength. The new version scored above both.

## Limits

- One run, one scorer, one deck. Treat it as a strong signal, not proof.
- Both subagents ran on the same model family as the author of the skill.
- The scorer saw only lines that differ between versions, plus titles.
- Loss on slide 13: the legend "Red = in your brief" needs a referent the audience understands. Neither edit could supply one from the source. The deck owner must name it.
