# Product roadmap and prioritized backlog

## Vision

Make feedback-to-roadmap decisions easier to explain, review and revise.

## Now / Next / Later

| Horizon | Outcome | Scope | Exit criteria |
|---|---|---|---|
| Now — v0.1 | Review a small dataset end to end | JSON import, taxonomy, source evidence, RICE inputs, export | Local workflow available; core tests pass |
| Next — validation | Understand whether it saves triage time and preserves quality | Research, usability study, human-labeled evaluation, accessibility fixes | Meet agreed validation targets in METRICS.md; review failure modes |
| Next — repeat use | Reuse a trustworthy opportunity record across reviews | Save workspace, customer-level deduplication, editable categories | Persistence and repeat-use demand validated |
| Later — scale | Ingest approved feedback without manual export | One validated connector, auth, audit trail, model cost limits | Security review and connector demand validated |

No launch dates are promised; move to the next horizon based on evidence, not a calendar.

## Backlog with user stories and acceptance criteria

| ID / priority | User story | Acceptance criteria | State |
|---|---|---|---|
| S01 / P0 | As a PM, I can load a demo or import feedback | Valid list of 1–200 records; invalid input gets actionable error | Implemented |
| S02 / P0 | As a PM, I can see categorized records | One allowed theme and sentiment label per valid record | Implemented |
| S03 / P0 | As a PM, I can inspect evidence behind a theme | Theme and source filters show matching records and empty state | Implemented; full UI QA pending |
| S04 / P0 | As a PM, I can adjust assumptions | Impact, confidence and effort inputs update scores; invalid values rejected | Implemented; full UI QA pending |
| S05 / P0 | As a PM, I can export a shortlist | CSV contains theme, reach, impact, confidence, effort and score | Implemented; full UI QA pending |
| S06 / P1 | As a PM, I can opt into AI classification | Explicit confirmation, server-only credentials, validated allowed labels, errors shown | Implemented; live-provider QA pending |
| S07 / P1 | As a PM, I can change taxonomy | Create or edit label, reclassify, preserve evidence | Planned |
| S08 / P1 | As a PM, I can distinguish customers from messages | Deduplicate using consented customer identifiers, no double-counting | Planned |
| S09 / P2 | As a PM, I can revisit a saved review | Save/reopen securely; clear deletion and retention policy | Planned |
| S10 / P2 | As a PM, I can ingest an approved source | Select connector based on research; permission and error handling | Planned |

## Prioritization example (synthetic)

| Opportunity | Reach proxy | Impact | Confidence | Effort | RICE |
|---|---:|---:|---:|---:|---:|
| Reporting | 4 | 2 | 0.5 | 2 | 2.00 |
| Performance | 3 | 2 | 0.5 | 2 | 1.50 |
| Usability | 2 | 2 | 0.5 | 2 | 1.00 |
| Onboarding | 3 | 1 | 0.5 | 2 | 0.75 |
| Integrations | 3 | 1 | 0.5 | 2 | 0.75 |

These are actual default calculations for synthetic input, not business estimates. Reach is record count, impact uses a negative-label heuristic, confidence defaults to 50%, effort defaults to two relative units. Replace with validated estimates in a real team. Break ties using evidence quality, strategic fit and dependencies.
