# Metrics, experimentation and model evaluation

## Primary outcome

**Median time to produce an evidence-linked, reviewable opportunity shortlist.** Baseline and target are not measured yet. Use quality and privacy guardrails to ensure speed does not encourage false confidence.

## Metric definitions and hypotheses

| Metric | Definition | Initial proposed target | Status |
|---|---|---|---|
| Time to shortlist | Median minutes from start of review to final 3-opportunity export | 25% faster than manual baseline | Unmeasured |
| Evidence coverage | Final opportunities with >=1 inspectable supporting record / all final opportunities | 100% | Unmeasured with users |
| Task success | Participants who complete import, review and export without assistance / participants | >=80% | Unmeasured |
| Theme accuracy | Agreement with adjudicated human label on held-out records | >=80% | Unmeasured |
| Confidence | Median participant rating of evidence sufficiency on 1–5 scale | >=4 | Unmeasured |
| AI reliability | Successful, validated outputs / AI requests | >=95% on approved evaluation set | Unmeasured |

Targets are starting hypotheses for a pilot, not achieved results or commitments.

## Instrumentation specification (planned)

No external telemetry is currently implemented. For an approved pilot, record anonymous workspace/session IDs and timestamps, never raw feedback or API keys.

| Event | Properties | Purpose |
|---|---|---|
| analysis_started | mode, record_count, dataset_type | Workload context |
| analysis_completed | mode, duration_ms, theme_count, success | Performance and reliability |
| evidence_filtered | theme, source_type | Evidence review engagement |
| assumption_changed | field, theme | Human judgment |
| shortlist_exported | opportunity_count, elapsed_ms | Activation and completion |
| analysis_failed | error_category, mode | Friction and reliability |

Activation funnel: analysis started -> analysis completed -> evidence inspected -> shortlist exported. Guardrails: data privacy, high-severity misclassification, missing evidence, latency and model cost; define limits with pilot stakeholders.

## Usability experiment

Recruit consenting participants who currently triage feedback. Use equivalent synthetic datasets to reduce learning effects. Randomly counterbalance manual vs Signal order; ask each participant to produce a top-three opportunity list. Time each workflow, collect completion/error observations, ask them to justify decisions, and score both lists using the same rubric (evidence specificity, accurate aggregation, defensible priorities).

Treat early results as directional; report sample size, median and variation, task-success counts, and limitations. Do not claim statistical significance without an appropriate sample and design. Review mismatches between qualitative feedback and quantitative results.

## AI evaluation

Create a separate, approved held-out dataset; exclude sensitive information. Two human reviewers assign theme and sentiment independently and adjudicate disagreements. Compare offline and AI modes using per-theme precision/recall, macro F1, confusion matrix, invalid-response rate, latency and estimated API cost. Include mixed sentiment, negation, ambiguous themes, uncommon vocabulary and adversarial text. Verify evidence links and never follow instructions embedded in feedback. No live API benchmark has been executed yet.
