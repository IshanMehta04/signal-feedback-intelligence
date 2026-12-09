# Signal — Feedback Intelligence

A product discovery workspace that turns unstructured feedback into inspectable themes and evidence-based roadmap decisions. Built as a product-management portfolio prototype, not a production analytics service.

## Product problem

Product teams receive feedback from support tickets, surveys, and account conversations, but duplicate requests and competing priorities make it hard to identify what to build next. Signal helps PMs connect prioritization decisions to the evidence behind them.

## What works

- Explore a clearly labeled synthetic feedback dataset or import a JSON array of feedback records.
- Classify feedback into a defined theme taxonomy and estimate polarity with an explainable, offline keyword model.
- Optionally classify new feedback with an OpenAI model via a server-side API key. The offline implementation is the default.
- Inspect source feedback for every theme, adjust estimated impact, confidence and effort, and compare RICE scores.
- Filter by theme or source and export the prioritization results as CSV.

## Quick start

Requires Python 3.10 or newer; no third-party dependencies.

```sh
python server.py
```

Open http://127.0.0.1:8000. The default experience works offline. Run tests with:

```sh
python -m unittest discover -s tests -v
```

To enable optional AI classification, set `OPENAI_API_KEY` and `OPENAI_MODEL` in your server environment before starting. The browser never receives the key. Use synthetic or approved, non-sensitive feedback only; choosing AI mode sends the feedback text to the configured model provider. The AI integration is optional and is not covered by live API tests.

## Architecture

```mermaid
flowchart LR
    A[Feedback JSON] --> B[Python API]
    B --> C[Offline taxonomy classifier]
    B --> D[Optional AI classifier]
    C --> E[Theme aggregation]
    D --> E
    E --> F[Dashboard and RICE workspace]
    F --> G[CSV export]
```

## Product decisions

- A small, fixed theme taxonomy makes decisions auditable instead of relying on opaque topic labels.
- Feedback volume is a **proxy for reach**, not unique impacted customers. Impact, confidence and effort are explicit planning assumptions.
- Source feedback always remains visible; the system recommends priorities but does not make roadmap commitments automatically.
- No personal data is required for the demo. Reports contain synthetic records and proposed priorities, not real business outcomes.

## Product management case study and artifacts

| Artifact | Purpose |
| --- | --- |
| [Case study](docs/CASE_STUDY.md) | Product narrative, evidence, tradeoffs and actual synthetic-data example |
| [Product requirements](docs/PRD.md) | Objectives, user needs, scope and acceptance criteria |
| [Discovery plan](docs/DISCOVERY.md) | Persona hypotheses, interview guide, alternatives and research risks |
| [Roadmap and backlog](docs/ROADMAP.md) | Outcome-based sequencing, user stories and RICE example |
| [Metrics and evaluation](docs/METRICS.md) | KPI definitions, proposed instrumentation, experiments and model evaluation |
| [QA and release readiness](docs/QA.md) | Verified checks, pending tests, release gates and risk register |

These artifacts distinguish implemented features, observed synthetic demo behavior, and proposed future validation. They do not claim real user interviews, production adoption or business impact.

## Limitations

This is a local, single-user MVP. No authentication, durable storage, enterprise connectors, or production model evaluation have been implemented. The keyword classifier is deliberately simple and may misclassify ambiguous text; AI outputs also require human review. The example dataset and scores are illustrative.
