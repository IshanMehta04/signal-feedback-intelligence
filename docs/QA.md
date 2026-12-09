# QA and release readiness

## Current verification

Core unit tests were run against the published source and all six passed:
- Known theme and sentiment assignment.
- Unknown text mapping.
- Invalid payload validation.
- RICE formula and invalid effort.
- Theme aggregation and negative counts.
- Rejection of unknown mode.

Initial local HTTP smoke tests passed for GET /, GET /sample.json, POST /api/analyze with sample data, and rejection of an empty feedback list. JavaScript syntax passed a Node check during MVP development. These are not comprehensive UI or security tests.

## Acceptance test matrix

| Scenario | Expected result | Status |
|---|---|---|
| Start server and open localhost | UI loads; sample analysis displayed | HTTP verified; full browser flow pending |
| Analyze 18 synthetic records | 18 records, 8 themes, 9 negative labels | Verified via offline classifier |
| Invalid or empty data | HTTP 400 with validation error | Verified |
| Select theme/source | Matching records only; no result message if empty | Manual browser QA pending |
| Modify RICE assumptions | Score and leading opportunity update | Formula verified; UI QA pending |
| Export report | CSV includes all score fields | Manual browser QA pending |
| Imported text contains markup | Render as text, not HTML | Implementation uses textContent; manual security QA pending |
| AI not configured or provider errors | Explain failure, do not expose API key | Live integration QA pending |
| Small screen and keyboard navigation | No page-width overflow; controls accessible | Accessibility/browser QA pending |

## Release checklist

- [x] Source, sample data and local setup instructions.
- [x] Core offline unit tests and initial HTTP checks.
- [x] Clear synthetic-data label, opt-in external AI mode, and stated limitations.
- [ ] Full browser regression and accessibility audit.
- [ ] Human-labeled evaluation, privacy/threat review, and live AI testing.
- [ ] Usability pilot and evidence-backed decision about next release.
- [ ] Public hosting with authentication or a read-only synthetic demo, after appropriate security review.

## Risk register

| Risk | Severity | Current mitigation / next step |
|---|---|---|
| Misclassified feedback influences roadmap | High | Evidence visible; require human confirmation and evaluate models |
| Counting messages as customers | High | Reach explicitly labeled proxy; add deduplication |
| External data transfer | High | Offline default; optional AI consent; use approved data |
| Lost workspace after refresh | Medium | Document local-only behavior; prioritize persistence if required |
| Variable AI cost and latency | Medium | 30-record AI limit, request timeout, planned cost monitoring |
| Lack of live demo | Medium | Local run instructions; evaluate safe hosting before publishing |

This prototype is not certified for handling sensitive or production customer data.
