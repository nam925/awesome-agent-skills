# Results

Run on 2026-12-04. Four cases in `cases.json`, each built on a real document.

| Case | Doc type | Input |
|---|---|---|
| `howto-install` | How-to, written from facts | This repository's `README.md` |
| `admin-deploy` | Admin guide, written from facts | `CONTRIBUTING.md` and `.github/workflows/deploy-website.yml` |
| `troubleshoot-validate` | Troubleshooting, written from code | `validate-skills.mjs` and the limits in `constants.mjs` |
| `readme-rewrite` | README rewrite | The `cross-spawn` npm package README (MIT) |

## Method

1. `run.sh` starts a fresh, headless Claude Code session for each case and arm, in an empty folder that holds only the inputs. Hooks are off in both arms.
   * **skill**: the skill is installed in the folder's `.claude/skills/`, and the prompt starts with "Use the github-style-tech-writer skill."
   * **base**: the same prompt, with all skills turned off.
2. `score.sh` gives each case to another fresh session. It sees the task, the inputs and the two outputs as "version A" and "version B", in random order. `scores/ROUND/mapping.json` holds the key, which the scorer never saw.
3. The scorer rates each version on GitHub style (1 to 5) and on fit of detail and abstraction (1 to 5). It also counts AI-writing tells, facts that are not in the inputs, and needed facts that are missing. Then it picks a winner.
4. Round 1 found two faults in the skill. They were fixed, and only the skill arm was run again for round 2, against the same base outputs.

Outputs: `fixtures/CASE/base.md`, `fixtures/CASE/skill-r1.md` (round 1) and `fixtures/CASE/skill.md` (round 2, the version in this pull request).

## Scores

Each cell: GitHub style / detail fit / tells / invented facts / facts lost. Higher is better for the first two, lower for the rest.

| Round | Case | Skill | Base | Winner |
|---|---|---|---|---|
| 1 | howto-install | 3 / 3 / 1 / 1 / 0 | 4 / 4 / 1 / 0 / 0 | Base |
| 1 | admin-deploy | 3 / 3 / 3 / 2 / 1 | 4 / 4 / 1 / 2 / 0 | Base |
| 1 | troubleshoot-validate | 4 / 4 / 1 / 1 / 1 | 4 / 3 / 2 / 1 / 1 | Skill |
| 1 | readme-rewrite | 4 / 4 / 0 / 1 / 0 | 3 / 4 / 2 / 0 / 0 | Skill |
| 2 | howto-install | 4 / 3 / 2 / 1 / 0 | 4 / 4 / 1 / 0 / 0 | Base |
| 2 | admin-deploy | 4 / 4 / 1 / 1 / 1 | 3 / 3 / 2 / 3 / 0 | Skill |
| 2 | troubleshoot-validate | 4 / 4 / 1 / 1 / 1 | 4 / 3 / 2 / 2 / 2 | Skill |
| 2 | readme-rewrite | 5 / 4 / 0 / 1 / 1 | 3 / 5 / 2 / 0 / 0 | Skill |

`scripts/check.mjs` found 0 issues in each of the four round 2 skill outputs, and 1 to 3 issues in each base output (`e.g.`, em dashes, code blocks with no language, `<program>`-style placeholders).

## Fixes made after round 1

| Fault the scorer found | Cause in the skill | Fix |
|---|---|---|
| Admin guide used numbered H2 headers and an "Understand…" section | The admin template numbered its H2 headers | The template now uses unnumbered gerund headers and "About the effects of…". It also says to describe what a system does in the effects section, not as reader steps. |
| How-to left two `TODO` notes in the reader's text and turned "copy the folder" into a `cp -r` command | The workflow told the writer to insert `TODO` markers for any gap | Gaps now go in "Open items". A `TODO` stays in the doc only where a required step cannot be written. A prose instruction must not become a command the source does not give. |

## Verdict

Pass, with limits. In round 2 the skill won 3 of 4 cases. It scored higher on GitHub style in 2 cases and tied in 2. It had fewer or equal AI-writing tells in 3 of 4 cases. It still loses the short how-to: the base output was tighter, and the skill added a repository URL that was not in the input.

## Limits

* One run for each case and round, and one scorer. Treat this as a signal, not proof.
* All sessions ran on the same model family as the skill's author.
* Both arms invent or lose about one fact a case. The skill does not stop this, so check commands and paths before you publish.
* Short docs gain least: for a three-step how-to, the plain model is already close to GitHub style.
