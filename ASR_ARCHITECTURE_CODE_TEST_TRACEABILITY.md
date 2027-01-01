# ASR – Architecture – Code – Test traceability — agent-sdlc-assurance-demonstrator

Date: 2027-01-01 · **Working traceability baseline / candidate links, not verification certification**.

- Source snapshot: [f6a337dde6764a4cc4ff3ee7a70b41176c21792a](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/tree/f6a337dde6764a4cc4ff3ee7a70b41176c21792a) · [maturity assessment](ARCHITECTURE_MATURITY_ASSESSMENT_V3.md) · [candidate architecture](ARCHITECTURE_ALTERNATIVES_V2.md) · [quality comparison](ARCHITECTURE_ALTERNATIVES_QUALITY_EVALUATION_V2_1.md)
- [Requirements or research charter](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/REQUIREMENTS.md) · [quality model](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/QUALITY_MODEL.md) · [coverage policy / portfolio register](https://github.com/cigdemavci/lab-project-maturity-assessment/blob/main/13_ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY_REGISTER.md)
- Current scope: AML1 aday (mevcut kapsam); selected design **B (candidate)**, component chain Scenario input → risk/approval state reducer → illustrative evidence → screen. Keep previous baseline A and D where applicable separate from candidate B/C.
- Existing code candidates 1; existing test file candidates 0; new wave-1 scenarios 6; unique linked test-file paths 2.
- Source-role evidence is bounded and prior recovered-source observation; symbolic matches are tentative and file-only references explicitly unresolved.
- Source gap: HTML içinde eğitim senaryoları; gerçek CI/approval entegrasyonu yerine simülasyon sınırı belgelenmeli.

## 1. Coverage baseline and initial target

| Metric | Initial target (each project, no portfolio averaging) | Current reported state |
|---|---|---|
| Structural line coverage | ≥80% of owned executable production source, per applicable language | UNKNOWN — no instrumented baseline read or run in this round |
| Structural branch coverage | ≥80% per applicable instrumented language; justified reviewed N/A only if genuinely inapplicable | UNKNOWN — measure independently |
| ASR test-link planning coverage | ≥80% of applicable ASRs: at least 5/6 when all applicable (eventual complete trace) | 2/6 (33.3%) candidate or partial evidence links; NOT confirmed coverage |
| ASR verified response coverage | ≥80% initial progress goal; mandatory criteria must ALL be PASS for acceptance, including critical security/safety | UNKNOWN — no full accepted ASR measurement in current evidence |
| Critical mandatory ASR verification | 100%; no compensating average, no known FAIL or UNKNOWN for acceptance | UNKNOWN; review mandatory applicability and targets |

**No promotion:** 80% is an engineering progress threshold, not automatic release approval, AML4/5, or permission to omit mandatory requirements. Use ceil(0.8 × applicable ASRs); N/A only with rationale/reviewer. Current candidate count is not code coverage, tested coverage or independently confirmed test-to-ASR coverage. Status profile: PASS_SUBSCENARIO=2; GAP=4.

## 2. Complete ASR traceability matrix

| ASR / requirement | Target architecture (candidate role) | Observed code trace (candidate) | Test trace / execution evidence | Required verification / gap |
| --- | --- | --- | --- | --- |
| QA-01 — REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-01; Functional suitability / functional correctness; Standard | LifecycleEvaluator → EvidenceGate → AssuranceFinding · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/index.html) (file-only; exact responsible symbol UNKNOWN) | [`QA-01 protected path elevates risk and requires two reviews`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/tests/architecture_quality.test.cjs#L31) — BLOCKED (browser); [`QA-01 risk escalates for protected change`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/tests/architecture_core.test.cjs#L10) — PASS_SUBSCENARIO (VM/core) | AT-QA-01-01: Toggle a protected file change in demo; risk and required review change according to displayed policy. → Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.; current full ASR verification UNKNOWN. |
| QA-02 — REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-02; Functional suitability / completeness and appropriateness; Standard | LifecycleEvaluator → EvidenceGate → AssuranceFinding · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/index.html) (file-only; exact responsible symbol UNKNOWN) | [`QA-02 unrefuted defeater blocks merge and remediation restores simulated gate`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/tests/architecture_quality.test.cjs#L35) — BLOCKED (browser); [`QA-02 attack fixtures block rather than silently pass`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/tests/architecture_quality.test.cjs#L40) — BLOCKED (browser); [`QA-02 open defeater blocks and closes correctly`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/tests/architecture_core.test.cjs#L11) — PASS_SUBSCENARIO (VM/core); [`QA-02 binding CI lock dominates other apparent pass evidence`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/tests/architecture_core.test.cjs#L12) — PASS_SUBSCENARIO (VM/core) | AT-QA-02-01: Activate a defeater or stale evidence; simulated decision blocks. → Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.; current full ASR verification UNKNOWN. |
| QA-03 — REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-03; Interaction capability / operability; Critical-candidate | LifecycleEvent → LifecycleEvaluator → AssuranceFinding · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/index.html) (file-only; exact responsible symbol UNKNOWN) | No plausible named test matched in scanned scope; requires link/review or new test | AT-QA-03-01: Review each module and labels; no real approval or conformity assertion. → Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.; current full ASR verification UNKNOWN. |
| QA-04 — REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-04; Reliability / robustness; Standard | LifecycleEvent → EvidenceGate → AssuranceFinding · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/index.html) (file-only; exact responsible symbol UNKNOWN) | No plausible named test matched in scanned scope; requires link/review or new test | AT-QA-04-01: Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success. → Count unhandled failures and unsupported favorable outcomes: 0 in approved fixture corpus.; current full ASR verification UNKNOWN. |
| QA-05 — REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-05; Maintainability / analyzability and testability; Standard | LifecycleEvaluator → ReviewRecord · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/index.html) (file-only; exact responsible symbol UNKNOWN) | No plausible named test matched in scanned scope; requires link/review or new test | AT-QA-05-01: Re-run the documented scenario on a clean versioned environment; record input hash/version, command, output and verdict. → 100% of evaluated scenarios have revision and result trace; reproducibility observed or agreed stochastic tolerance.; current full ASR verification UNKNOWN. |
| QA-06 — Derived quality objective; owner sets target; Performance efficiency / time and resource behavior; Standard | LifecycleEvaluator → AssuranceFinding → ReviewRecord · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/f6a337dde6764a4cc4ff3ee7a70b41176c21792a/index.html) (file-only; exact responsible symbol UNKNOWN) | No plausible named test matched in scanned scope; requires link/review or new test | AT-QA-06-01: On a representative declared workload, record latency/runtime (including distribution when appropriate), memory and input size; compare baseline to candidate. → Baseline measured first; numerical budget/degradation tolerance owner-approved before gate; current limit TBD.; current full ASR verification UNKNOWN. |

Status vocabulary: CANDIDATE_EXISTING = test name/body matched the scenario (first 250 lines sampled), no executed verdict asserted; PASS/FAIL_SUBSCENARIO = previous wave-1 observed test verdict, does not certify entire ASR; BLOCKED/NOT_RUN = authored but not run; GAP = no plausible test link from bounded scan; DESIGN_ONLY = implementation not detected. Multiple links may have mixed statuses. FAIL_SUBSCENARIO takes precedence in row summary. Candidate matches require engineering review; a missing tentative match is not proof no test exists. All full ASRs are UNKNOWN until evidence and target are approved.

## 3. ASR test completion backlog — executable test definitions to review

### AT-QA-01-01 — Functional suitability / functional correctness

- Requirement/criterion: REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-01 / QA-01. Stimulus: Toggle a protected file change in demo; risk and required review change according to displayed policy.
- Oracle/response measure: Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Include nominal and relevant boundary/negative cases; for analysis-only or human criteria use appropriate reviewed evidence rather than an artificial unit assertion.
- Current evidence: PASS_SUBSCENARIO; file-only source pointer. Review linked tests against full oracle, extend where subscenario or static sample is insufficient.
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-02-01 — Functional suitability / completeness and appropriateness

- Requirement/criterion: REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-02 / QA-02. Stimulus: Activate a defeater or stale evidence; simulated decision blocks.
- Oracle/response measure: Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Include nominal and relevant boundary/negative cases; for analysis-only or human criteria use appropriate reviewed evidence rather than an artificial unit assertion.
- Current evidence: PASS_SUBSCENARIO; file-only source pointer. Review linked tests against full oracle, extend where subscenario or static sample is insufficient.
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-03-01 — Interaction capability / operability

- Requirement/criterion: REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-03 / QA-03. Stimulus: Review each module and labels; no real approval or conformity assertion.
- Oracle/response measure: Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Include nominal and relevant boundary/negative cases; for analysis-only or human criteria use appropriate reviewed evidence rather than an artificial unit assertion.
- Current evidence: GAP; file-only source pointer. Write and execute this scenario (after implementation/approved applicability where needed).
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-04-01 — Reliability / robustness

- Requirement/criterion: REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-04 / QA-04. Stimulus: Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success.
- Oracle/response measure: Count unhandled failures and unsupported favorable outcomes: 0 in approved fixture corpus.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Include malformed, missing and unsupported inputs with explicit reject/UNKNOWN.
- Current evidence: GAP; file-only source pointer. Write and execute this scenario (after implementation/approved applicability where needed).
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-05-01 — Maintainability / analyzability and testability

- Requirement/criterion: REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-05 / QA-05. Stimulus: Re-run the documented scenario on a clean versioned environment; record input hash/version, command, output and verdict.
- Oracle/response measure: 100% of evaluated scenarios have revision and result trace; reproducibility observed or agreed stochastic tolerance.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Repeat unchanged inputs in clean environment; compare artifacts and revision trace.
- Current evidence: GAP; file-only source pointer. Write and execute this scenario (after implementation/approved applicability where needed).
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-06-01 — Performance efficiency / time and resource behavior

- Requirement/criterion: Derived quality objective; owner sets target / QA-06. Stimulus: On a representative declared workload, record latency/runtime (including distribution when appropriate), memory and input size; compare baseline to candidate.
- Oracle/response measure: Baseline measured first; numerical budget/degradation tolerance owner-approved before gate; current limit TBD.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Measure representative workload at approved budget; no fabricated numeric threshold.
- Current evidence: GAP; file-only source pointer. Write and execute this scenario (after implementation/approved applicability where needed).
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

## 4. Measurement protocol

- **JavaScript/HTML:** Node: c8/Istanbul for executed application modules; Chromium E2E: instrument owned browser JS with Istanbul/source maps including inline script; Playwright V8 coverage can support line/range evidence but alone is not branch coverage. Exclude markup only, not inline application script. Capture separate unit and browser reports and merge only matching source revisions.

- Freeze source/architecture and requirements SHA; list in-scope production files/modules and explicit reviewed exclusions (test code, generated/vendor code, build output; never exclude untested owned critical code). Use instrumentation of actual production modules; static checks and extracted VM functions do not demonstrate whole-program structural coverage.
- Compute line and branch separately: covered / coverable × 100 from raw instrumentation. Multi-language projects must meet 80% in each applicable language, not average. Report totals and numerator; no tool output / zero denominator = UNKNOWN (or independently justified N/A), never 100%.
- ASR link coverage = reviewed applicable ASRs with an actual trace to an adequate test/analysis plan divided by applicable ASRs. Verified ASR coverage = fully satisfied approved applicable ASRs divided by applicable ASRs. Record PASS/FAIL/UNKNOWN/N/A and evidence paths; links alone are not verification.
- Store reproducible command, environment, fixture, revision, report, target/actual, independent reviewer and open deviations. Run negative and boundary fixtures in addition to line/branch coverage; no reduction of failing assertions to meet 80%.
- Target register and evidence gate in central project. This MD does not alter source, write missing tests, run tests or change CI; next iteration fills/executes test gaps and captures instrumented reports.
