# Product requirements: Signal v0.1

## Objective and hypothesis

Help a PM go from a collection of customer feedback to a traceable, comparable shortlist of opportunities. Hypothesis: a transparent theme summary with editable prioritization assumptions reduces time spent manually triaging feedback without losing source context.

## Users and jobs to be done

- Product manager: identify repeated needs and propose roadmap priorities.
- Support lead: see recurring friction by source and theme.
- Engineering partner: discuss tradeoffs using explicit effort assumptions.

## Scope and acceptance criteria

| Priority | Requirement | Acceptance criteria |
|---|---|---|
| P0 | Feedback ingestion | Valid list of records is accepted; invalid inputs return a clear error. |
| P0 | Theme classification | Every valid record receives one allowed theme and sentiment label. Offline mode requires no key. |
| P0 | Evidence view | Selecting a theme displays its original feedback and source. |
| P0 | RICE scoring | Score = reach × impact × confidence / effort; changes recalculate immediately. |
| P0 | Export | CSV includes theme, assumptions and score. |
| P1 | Optional AI classification | Explicit opt-in, server-only credentials and graceful error on unavailable provider. |
| P2 | Persistence and integrations | Defer until repeated use is validated. |

## Measurement plan (proposed)

- Median time to produce a reviewable opportunity shortlist.
- Theme classification agreement versus human labels.
- Evidence coverage: share of proposed priorities linked to feedback.
- User-rated confidence in prioritization decisions.

No results have been measured. A usability study should compare manual triage to Signal with the same sample, counterbalanced order and consistent evaluation rubric. Evaluate AI and offline modes against a held-out, human-labeled set before production use.

## Roadmap and tradeoffs

1. MVP: import, taxonomy, review, editable RICE scoring.
2. Validation: human-labeled benchmark and usability testing.
3. Retention: saved workspaces, deduplication, customer-level reach.
4. Scale: authenticated integrations, privacy controls, model evaluation and cost limits.
