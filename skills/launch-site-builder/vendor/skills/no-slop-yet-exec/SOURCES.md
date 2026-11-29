# Sources

Vendored files are copied verbatim. Do not edit them. To update, pull upstream, copy again, and change the commit below.

| Folder | Upstream | Commit | Licence | What this skill uses |
|---|---|---|---|---|
| `vendor/humanizer/` | https://github.com/blader/humanizer | b48c832f0f809c1b5658edbb838c2521b72f2413 (tag v4.0.0) | MIT, see `vendor/humanizer/LICENSE` | Tell catalogue §1 to §26, editing method, voice-sample rule, "when not to act" |
| `vendor/minto/` | https://github.com/millwright-labs/minto-pyramid-skill | 49d1f584f5661f4dd47c834f5a7f9f0c4c4279d0 | MIT, see `vendor/minto/LICENSE` | Pyramid order, MECE, do not force three, invent nothing. Eval layout copied for `evals/` |
| `vendor/mbb/` | https://github.com/floflo11/mbb-decks | bfad75f60e8627e36a54b2a8d7f36b22126f4285 | MIT, see `vendor/mbb/LICENSE` | Action-title rules (10 to 15 words, claim, no labels or questions) and the ghost-deck test. Not its .pptx generator or visual system |

Considered and not used: https://github.com/hardikpandya/stop-slop at 8da1f03. Its absolute rules (no triads, no fragments, no punchy lines, no adverbs, human subject in every sentence) remove the devices executive slides rely on. Humanizer covers the same tells with exceptions built in.

Original to this skill: `references/slide-adapter.md`, `references/voice.md`, `references/examples.md`, `scripts/scan.js`, `evals/`.
