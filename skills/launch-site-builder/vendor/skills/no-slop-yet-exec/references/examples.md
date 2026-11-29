# Calibration examples

Taken from the AIDLC roadmap deck edit. Each row names the humanizer section (§) and the adapter element (T title, B body, C callout, X label or cell). "Over-flattened" rows show the v2 failure: the tell went, and the punch went with it.

## Good

| § | El | Before | After | Why |
|---|---|---|---|---|
| 8 | T | One harness, two clients, an independent agent panel — humans decide, agents advise | One harness for Claude Code and Kiro, with independent assurance agents advising human decision-makers | Dash removed, product names added |
| 8 | T | 52 weeks, four lanes, five gates — the partner front-loads the harness, then steps back as internal teams take ownership | 52 weeks, four lanes, five gates. The partner leads the harness build, then hands over to internal teams | Dash and jargon removed; numbers kept |
| 8 | T | The architecture is sound — but today the guardrails live mostly in tool defaults and individual laptops | The architecture is sound, but most guardrails today sit in tool defaults and on individual laptops | Same length, same claim |
| 1 | B | Close the Kiro–Bifrost split explicitly, not by accident | Decide how Kiro traffic is governed outside Bifrost | Straw-man contrast removed; now an action |
| 22 | T | Your management agent: turns seven agents' findings into one decision-ready view | The management agent: combines findings from seven agents into one report for the person making the decision | Prompt leftover "your" removed |

## Over-flattened (avoid)

| § | El | Before | Over-flattened (v2) | Better | Why |
|---|---|---|---|---|---|
| 2 | C | Client controls shape behaviour. Identity, gateway and pipeline controls enforce it. Evidence proves it. | Client settings guide behaviour. Identity, gateway and pipeline controls enforce policy, and the evidence lake records each change. | Client settings guide behaviour. Identity, gateway and pipeline enforce it. Evidence records it. | Each line names a different control, so the row is an exec device. Only "proves" overclaimed |
| 1 | C | no key, no model · no registry entry, no tool | model access needs a key · tools need a registry entry | No key, no model. No registry entry, no tool. | A rule the exec wants repeated. Both halves carry information |
| none | C | is the last line | is the final check | is the last line of defence | The change fixed nothing. Leave crisp phrases alone |
| none | B | If the governed path is slower than a personal account, shadow AI wins. | If the governed path is slower than a personal account, engineers will use personal accounts. | Keep the original | "Shadow AI wins" names the risk the audience fears. The rewrite repeats "personal account" and loses it |
| 8 | T | Nine issues that commonly surface late in regulated AI engineering rollouts — cheaper to decide now | Nine issues that often surface late in regulated AI engineering rollouts | Nine issues that surface late in regulated AI rollouts; each is cheaper to decide now | Fixing the dash dropped the so-what. Rewrite toward the claim, never delete-only |

## Title from label (exec layer)

| Before | After |
|---|---|
| Roadmap on a Page (label only) | Action title below it carries the claim: "52 weeks, four lanes, five gates. The partner leads the harness build, then hands over to internal teams" |
| Unlocking Value Through Seamless Agentic Transformation | Agents will run on 100% of Tier 2–3 changes by week 28, with humans approving every release |
