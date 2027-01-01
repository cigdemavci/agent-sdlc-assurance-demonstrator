# Architecture test evidence — wave 1 — agent-sdlc-assurance-demonstrator

Date 2027-01-01 · baseline source revision [1ed9c187e4045a0ecd4cc3eed8fcaea88a725550](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/tree/1ed9c187e4045a0ecd4cc3eed8fcaea88a725550) · [maturity assessment](ARCHITECTURE_MATURITY_ASSESSMENT_V3.md) · [quality model](QUALITY_MODEL.md).

**Result:** 3 PASS / 0 FAIL / 3 BLOCKED / 0 NOT RUN. No production code edited. Partial evidence, not AML gate promotion; test oracles provisional until owner approval. The source was staged from GitHub at the stated revision (bounded file dependency set); local execution Node v24.24.0 / Python 3.12.16 / g++ 14.2.0 when applicable. Browser never accessed external services; browser executable unavailable. Android static tests are not Android runtime results.

## Test files and scenario inventory

- [tests/architecture_quality.test.cjs](tests/architecture_quality.test.cjs): QA-01 protected path elevates risk and requires two reviews; QA-02 unrefuted defeater blocks merge and remediation restores simulated gate; QA-02 attack fixtures block rather than silently pass
- [tests/architecture_core.test.cjs](tests/architecture_core.test.cjs): QA-01 risk escalates for protected change; QA-02 open defeater blocks and closes correctly; QA-02 binding CI lock dominates other apparent pass evidence

## Traceability to quality model

| Criterion | Requirement / test stimulus | Scope |
|---|---|---|
| QA-01 — Functional suitability / functional correctness | Toggle a protected file change in demo; risk and required review change according to displayed policy. | Relevant subset tested or test authored; see named test and execution status. Full ASR gate UNKNOWN. |
| QA-02 — Functional suitability / completeness and appropriateness | Activate a defeater or stale evidence; simulated decision blocks. | Relevant subset tested or test authored; see named test and execution status. Full ASR gate UNKNOWN. |
| QA-03 — Interaction capability / operability | Review each module and labels; no real approval or conformity assertion. | Relevant subset tested or test authored; see named test and execution status. Full ASR gate UNKNOWN. |
| QA-04 — Reliability / robustness | Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success. | Relevant subset tested or test authored; see named test and execution status. Full ASR gate UNKNOWN. |

## Actual execution

| Command | Result | Scope |
|---|---|---|
| `node --test tests/architecture_quality.test.cjs` | BLOCKED (3 scenarios) | Chromium launcher present but actual executable missing; no browser test body executed. |
| `node --test tests/architecture_core.test.cjs` | 3 PASS / 0 FAIL | Node VM or source-level logic; not full browser |

Browser prerequisite: install Playwright (e.g. npm install --no-save playwright; npx playwright install chromium), or point CHROMIUM_PATH at a real installed browser. Run from repository root; local temporary HTTP server is loopback-only; external browser requests are blocked. Browser cases are unvalidated until executed.

Actual risk and simulated merge gate functions executed with DOM seam; protected path and unrefuted defeater blocks passed. Not real CI or product authorization.

No failures in executed subset. Unexecuted scopes remain UNKNOWN.

## Follow-up and maturity gate

- Review acceptance targets and proposed contracts with the project owner. Open/fix confirmed defects separately; re-run unchanged acceptance tests against a new SHA.
- Run remaining UI/device, negative, integration/conformance and performance scenarios required by the quality model. Do not count partial core or static evidence as full runtime compliance.
- Preserve fixture, actual outputs, source revision, environment, independent reviewer and decision record. No AML4/5 certification or approved quality gate inferred.

