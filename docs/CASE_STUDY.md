# Signal — Product management case study

**Status:** Working local MVP. Synthetic evidence only; customer validation and live deployment remain outstanding.

## 1. Opportunity

A PM preparing a roadmap review receives support tickets, survey responses and interview notes. Spreadsheet-based triage can obscure recurring friction, and a large volume of duplicate requests can make the loudest customer look like the largest opportunity.

**Product thesis:** Give the PM a reviewable layer between raw feedback and a roadmap decision. Automate the repetitive work but retain human control of the decision.

## 2. User and problem framing

Primary user: a PM in a small-to-mid-sized software team reviewing weekly feedback. Secondary users: support lead consolidating recurring issues and engineering lead estimating effort. These are hypothesized segments, not interview findings.

Job to be done: *When preparing for a prioritization meeting, help me find recurring pain points and compare the underlying evidence so I can defend a short list of opportunities.*

## 3. Solution and journey

```mermaid
flowchart LR
  A[Load feedback] --> B[Choose classifier]
  B --> C[Review themes]
  C --> D[Inspect source records]
  D --> E[Adjust RICE estimates]
  E --> F[Export shortlist]
```

The MVP accepts JSON rather than integrating many customer support products. Its offline model uses a fixed taxonomy, and optional AI classification uses server-side configuration. Both retain source text and allowed labels.

## 4. Decisions and tradeoffs

| Decision | Why | Cost / downside |
|---|---|---|
| Start with JSON import | Validate the product job before building connectors | Manual data prep |
| Fixed taxonomy | Consistent, understandable aggregation | Novel themes may map to Other |
| Offline default | Low setup friction and no external data transfer | Keyword matching is imperfect |
| Optional AI | Explore richer classification without mandatory cost | Requires key, privacy review and evaluation |
| Editable RICE inputs | Capture human judgment and engineering estimates | Inputs are assumptions, not facts |
| No persistence in v0.1 | Keep prototype simple and avoid storing user data | Work cannot be resumed after refresh |

## 5. Example decision from the actual demo

The offline classifier processed all 18 synthetic records into eight themes. Nine records were labeled negative. The three highest initial illustrative RICE estimates were Reporting (2.00), Performance (1.50), and Usability (1.00). Reporting had four records, two labeled negative. This suggests a **hypothesis** worth investigating: scheduled reports or export improvements could solve recurring friction. It does not establish customer demand.

Illustrative sensitivity: Reporting's default score is 4 × 2 × 0.5 / 2 = 2. If estimated effort doubles to 4, its score becomes 1, behind Performance's initial 1.5. This illustrates why a PM should review assumptions with engineering rather than blindly accept rankings.

## 6. Validation and outcome

- Six Python unit tests passed when rerun against the repository source, covering label assignment, validation, aggregation, invalid mode and RICE.
- Initial HTTP smoke checks passed for rendering the index, fetching sample data, normal analysis and rejection of an empty dataset.
- Real-user adoption, classification accuracy against human labels, usability impact, and live AI quality have **not** been measured.

## 7. Next decision

Run the [discovery plan](DISCOVERY.md), compare manual and assisted triage with the same data using the [measurement plan](METRICS.md), then choose whether to invest in persistence or a connector. See the [roadmap](ROADMAP.md) and [QA plan](QA.md).
