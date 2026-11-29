
## Slide 02

### Version A
1. [title] One harness, two clients, an independent agent panel: humans decide, agents advise
2. [body] THE RECOMMENDATION   Make the governed path the fastest path for every engineer on Claude Code and Kiro. Then put an independent panel of assurance agents between every AI-authored change and production, reporting to a Change Readiness agent that gives humans a plain-English go / no-go view.
5. [body] Eight control layers across identity, models, policy, context, tools, execution, pipeline and evidence | Configure what Claude Code and Kiro already offer; build only the thin shared layer | Decide how Kiro traffic is governed outside Bifrost

### Version B
1. [title] One harness for Claude Code and Kiro, with independent assurance agents advising human decision-makers
2. [body] THE RECOMMENDATION   Route all Claude Code and Kiro use through one governed path that is easy to adopt. Place independent assurance agents between AI-authored changes and production; a Change Readiness agent summarises their findings as a go / no-go report for the approver.
5. [body] Eight control layers across identity, models, policy, context, tools, execution, pipeline and evidence | Configure native Claude Code and Kiro controls; build only a thin shared layer | Decide how Kiro traffic is governed outside Bifrost

### Version C
1. [title] One harness, two clients, an independent agent panel — humans decide, agents advise
2. [body] THE RECOMMENDATION   Make the governed path the fastest path for every engineer on Claude Code and Kiro, then put an independent panel of assurance agents between every AI-authored change and production — reporting into a Change Readiness agent that gives humans a plain-English go / no-go view.
5. [body] Eight control layers across identity, models, policy, context, tools, execution, pipeline and evidence | Configure what Claude Code and Kiro already offer; build only the thin shared layer | Close the Kiro–Bifrost split explicitly, not by accident

## Slide 03

### Version A
2. [title] 52 weeks, four lanes, five gates. The partner leads the harness build early, then hands over to internal teams
10. [body] Continuous hardening (AI Platform Team owns)

### Version B
2. [title] 52 weeks, four lanes, five gates. The partner leads the harness build, then hands ownership to internal teams
10. [body] Continuous hardening  ·  AI Platform Team owns

### Version C
2. [title] 52 weeks, four lanes, five gates — the partner front-loads the harness, then steps back as internal teams take ownership
10. [body] Continuous hardening — AI Platform Team owns

## Slide 05

### Version A
2. [title] The architecture is sound — but today the guardrails live mostly in tool defaults and individual laptops
12. [body] WHAT “HARNESS” MEANS HERE | The identity, policy, context, tool, execution, pipeline and evidence controls that wrap every AI session and every agent — so what an AI can see, do and ship is defined by us, not by the tool default.
17. [body] Unmanaged settings can be edited or bypassed by the user.
24. [body] Nothing assembles a defensible record for audit or second line.

### Version B
2. [title] The architecture is sound, but most guardrails today sit in tool defaults and on individual laptops
12. [body] WHAT “HARNESS” MEANS HERE | The identity, policy, context, tool, execution, pipeline and evidence controls that wrap every AI session and every agent. They let us, not the tool default, decide what an AI can see, do and ship.
17. [body] Any user can edit or bypass the unmanaged settings.
24. [body] Nothing assembles a defensible record for audit or second line.

### Version C
2. [title] The architecture is sound, but most guardrails today sit in tool defaults and on individual laptops
12. [body] WHAT “HARNESS” MEANS HERE | The identity, policy, context, tool, execution, pipeline and evidence controls around every AI session and agent. They define what an AI can see, do and ship, instead of tool defaults.
17. [body] Unmanaged settings can be edited or bypassed by the user.
24. [body] No single record exists for audit or second line.

## Slide 07

### Version A
2. [title] Most layers configure native features in each tool; we build only the shared column

### Version B
2. [title] Mostly configuration of native features — the shared column is where we actually build

### Version C
2. [title] Mostly configuration of native features; the shared column is what we build

## Slide 13

### Version A
2. [title] Every agent has a named owner, a precision tolerance set before launch, and a per-tier blocking policy
4. [table] AGENT | CORE FUNCTIONS | KEY INPUTS | BLOCKING POLICY | Quality | Traces acceptance criteria to tests; coverage on changed lines; flags weak or tautological assertions; flaky-test and regression risk | Spec, diff, test results, coverage | Blocks Tier 1–2 if a critical path is untested | Security | Triages SAST/DAST; secrets; authn/authz changes; threat-model delta; PCI DSS secure coding; triggers AWS Security Agent pen tests on Tier 1 | Diff, scanner output, threat model | Blocks High/Critical on all tiers | Compliance | Maps change to obligations (PCI DSS, CPS 230/234, Privacy Act, SPF, IMDA); detects PAN/PII flows; checks logging and retention; collects control evidence | Diff, data classification, control catalogue | Blocks Tier 0–1 on an unmet control | Supply Chain | SBOM diff; vets new dependencies; licence; pinning to hashes; known CVEs; typosquats; build provenance | Lockfiles, SBOM, registries | Blocks critical CVEs and unpinned dependencies | Architecture & Data Boundary | ADR and pattern conformance; service-boundary and coupling changes; data crossing a classification boundary | Diff, ADRs, architecture rules | Blocks on a boundary breach; otherwise advises | Change Risk & Blast Radius | Proposes risk tier from paths, dependencies and traffic; scores blast radius; recommends rollout strategy; detects tier gaming | Diff, service graph, incident history | Sets the minimum tier — humans can raise, not lower | Operability & Release | Logs, metrics, traces and alerts present; feature flag and rollback path; runbook updated; SLO impact | Diff, observability config, runbooks | Blocks Tier 1 without a rollback path
5. [body] Every agent emits a structured finding (schema-versioned) into the Assurance Pack. Red = in your brief.

### Version B
2. [title] Every agent has a named owner, a precision tolerance set before launch, and a per-tier blocking policy
4. [table] AGENT | CORE FUNCTIONS | KEY INPUTS | BLOCKING POLICY | Quality | Traces acceptance criteria to tests; coverage on changed lines; flags weak or tautological assertions; flaky-test and regression risk | Spec, diff, test results, coverage | Blocks Tier 1–2 if a critical path is untested | Security | Triages SAST/DAST; secrets; authn/authz changes; threat-model delta; PCI DSS secure coding; triggers AWS Security Agent pen tests on Tier 1 | Diff, scanner output, threat model | Blocks High/Critical on all tiers | Compliance | Maps change to obligations (PCI DSS, CPS 230/234, Privacy Act, SPF, IMDA); detects PAN/PII flows; checks logging and retention; collects control evidence | Diff, data classification, control catalogue | Blocks Tier 0–1 on an unmet control | Supply Chain | SBOM diff; vets new dependencies; licence; pinning to hashes; known CVEs; typosquats; build provenance | Lockfiles, SBOM, registries | Blocks critical CVEs and unpinned dependencies | Architecture & Data Boundary | ADR and pattern conformance; service-boundary and coupling changes; data crossing a classification boundary | Diff, ADRs, architecture rules | Blocks on a boundary breach; otherwise advises | Change Risk & Blast Radius | Proposes risk tier from paths, dependencies and traffic; scores blast radius; recommends rollout strategy; detects tier gaming | Diff, service graph, incident history | Sets the minimum tier; humans can raise it but not lower it | Operability & Release | Logs, metrics, traces and alerts present; feature flag and rollback path; runbook updated; SLO impact | Diff, observability config, runbooks | Blocks Tier 1 without a rollback path
5. [body] Each agent writes a schema-versioned finding to the Assurance Pack. Red = agents in the original brief.

### Version C
2. [title] Every agent has a named owner, a precision tolerance set before launch, and a per-tier blocking policy
4. [table] AGENT | CORE FUNCTIONS | KEY INPUTS | BLOCKING POLICY | Quality | Traces acceptance criteria to tests; coverage on changed lines; flags weak or tautological assertions; flaky-test and regression risk | Spec, diff, test results, coverage | Blocks Tier 1–2 if a critical path is untested | Security | Triages SAST/DAST; secrets; authn/authz changes; threat-model delta; PCI DSS secure coding; triggers AWS Security Agent pen tests on Tier 1 | Diff, scanner output, threat model | Blocks High/Critical on all tiers | Compliance | Maps change to obligations (PCI DSS, CPS 230/234, Privacy Act, SPF, IMDA); detects PAN/PII flows; checks logging and retention; collects control evidence | Diff, data classification, control catalogue | Blocks Tier 0–1 on an unmet control | Supply Chain | SBOM diff; vets new dependencies; licence; pinning to hashes; known CVEs; typosquats; build provenance | Lockfiles, SBOM, registries | Blocks critical CVEs and unpinned dependencies | Architecture & Data Boundary | ADR and pattern conformance; service-boundary and coupling changes; data crossing a classification boundary | Diff, ADRs, architecture rules | Blocks on a boundary breach; otherwise advises | Change Risk & Blast Radius | Proposes risk tier from paths, dependencies and traffic; scores blast radius; recommends rollout strategy; detects tier gaming | Diff, service graph, incident history | Sets the minimum tier; humans can raise it, not lower it | Operability & Release | Logs, metrics, traces and alerts present; feature flag and rollback path; runbook updated; SLO impact | Diff, observability config, runbooks | Blocks Tier 1 without a rollback path
5. [body] Every agent emits a structured finding (schema-versioned) into the Assurance Pack. Red = in the original brief.

## Slide 15

### Version A
2. [title] One agent turns seven agents' findings into a single decision-ready view, written for the human who has to decide
8. [body] Ready · Ready with conditions · Not ready, with reasons
17. [body] 1 low finding (verbose error message); fix suggested
23. [body] RECOMMENDATION  Ready with 1 condition: attach retention evidence before canary.  Decision: Payments domain owner (H4) · SLA 4h

### Version B
2. [title] The management agent: combines findings from seven agents into one report for the person making the decision
8. [body] Ready · Ready with conditions · Not ready, with reasons
17. [body] 1 low finding (verbose error message); fix suggested
23. [body] RECOMMENDATION  Ready with 1 condition: attach retention evidence before canary.  Decision: Payments domain owner (H4) · SLA 4h

### Version C
2. [title] Your management agent: turns seven agents' findings into one decision-ready view, written for the human who has to decide
8. [body] Ready · Ready with conditions · Not ready — with reasons
17. [body] 1 low finding (verbose error message) — fix suggested
23. [body] RECOMMENDATION  Ready with 1 condition — attach retention evidence before canary.  Decision: Payments domain owner (H4) · SLA 4h

## Slide 17

### Version A
2. [title] Agents gain autonomy based on measured precision, starting where false positives cost least and data is richest
6. [body] Existing signals (tests, SAST, SBOM) make these quickest to calibrate
14. [body] Connects to Inception and Operations

### Version B
2. [title] Each agent earns autonomy on measured precision — start where false positives are cheap and evidence is richest
6. [body] Richest existing signals (tests, SAST, SBOM) — fastest to calibrate
14. [body] Closes the loop into Inception and Operations

### Version C
2. [title] Each agent earns autonomy on measured precision. Start where false positives are cheap and evidence is richest
6. [body] Richest existing signals (tests, SAST, SBOM), so fastest to calibrate
14. [body] Closes the loop into Inception and Operations

## Slide 23

### Version A
2. [title] Seven decisions start the programme; the first month is mostly agreement, baseline and quick wins

### Version B
2. [title] Seven decisions needed to start; the first month covers agreements, baselines and quick wins

### Version C
2. [title] Seven decisions unlock the programme; the first month is mostly agreement, baseline and quick wins
