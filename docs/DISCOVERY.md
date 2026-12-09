# Discovery and research plan

**Evidence status:** hypotheses and a proposed research plan. No customer interviews, market-size claims, or competitor feature verification have been performed for this prototype.

## Personas to validate

| Persona | Context | Pain hypothesis | Desired outcome |
|---|---|---|---|
| PM, primary | Weekly roadmap review | Duplicate feedback and weak evidence behind requests | Defensible ranked opportunity list |
| Support lead | Repeated friction across channels | Hard to summarize patterns consistently | Share recurring themes with PM |
| Engineering lead | Effort discussions | Unclear evidence and overly confident scores | Compare value with feasible delivery scope |

## Assumptions and risk

| Assumption | Risk if false | How to test |
|---|---|---|
| Aggregation is time-consuming | Product solves a minor issue | Observe real workflow and time baseline |
| PMs need source traceability | Evidence UI adds complexity | Compare summary-only vs evidence-linked tasks |
| Fixed taxonomy is intelligible | Recurring needs are hidden | Human label comparison and Other rate |
| Users will edit assumptions | Scores are mistaken for recommendations | Observe ranking decisions and ask why |
| Teams can provide approved data | Privacy blocks adoption | Ask about permission, retention and redaction constraints |

## Interview guide

Recruit 5–8 PMs and 2–3 support or engineering stakeholders; this is a proposed target, not a sample already recruited. Ask about the last real prioritization cycle:

1. Where did feedback arrive and how was it consolidated?
2. What was difficult, how long did it take, and what got missed?
3. Walk through one recent decision and the evidence that supported it.
4. How do you distinguish number of requests from number of affected customers?
5. How are engineering effort and confidence estimated?
6. What data can be safely exported? What must never leave its source system?
7. What would make an assisted shortlist more trustworthy than the current method?

Avoid asking leading questions about AI. Record anonymous observations only with permission; do not upload confidential customer text.

## Alternative approaches to investigate

- Spreadsheet and manual tagging: flexible, easy to inspect, repetitive effort.
- Feedback portals: potentially collect and consolidate feature requests; investigate migration cost.
- Product analytics: strong behavioral evidence, but may not explain user intent.
- AI summarization: fast synthesis; evaluate whether source traceability and error controls are sufficient.

These describe broad alternative categories, not verified claims about specific products. Compare actual tools after interviews clarify the job.

## Research synthesis template

For each observation store participant role (anonymous), observed workflow, quoted evidence if consented, pain frequency, severity, workaround, confidence, and follow-up question. Separate direct observations from inferences. Map recurring observations to opportunities, using anonymized identifiers and aggregate counts.
