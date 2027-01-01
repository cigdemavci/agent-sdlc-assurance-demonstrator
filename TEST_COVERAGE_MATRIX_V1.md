# Test coverage matrix V1 — agent-sdlc-assurance-demonstrator

Date: 2027-01-01 · Source baseline `1ad7ec49e657a2c85a89e160b2a3472b9dd9120b` · [strategy](TEST_STRATEGY_V1.md) · [ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY.md](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY.md).

## 1. Measurement baseline

| Metric | Target | Actual / status |
|---|---|---|
| Production line coverage | ≥80% per applicable language | UNKNOWN — no instrumented report |
| Production branch coverage | ≥80% per applicable language | UNKNOWN — no instrumented report |
| Candidate ASR linkage | Reviewed ≥80% | 2/6 prior candidate/partial link(s); not measured reviewed coverage |
| Fully verified ASRs | ≥80% progress; complete mandatory acceptance | UNKNOWN; no full ASR verified by this wave |
| Mandatory criteria | 100% | UNKNOWN, 1 critical-candidate ASRs await approved evidence |
| V2 tests | Execution evidence, no code-coverage equivalence | 2 checks: 2 PASS, 0 FAIL, 0 BLOCKED |

## 2. ASR coverage and missing test specification

| ASR / requirement | Quality factor / priority | Test boundary / level / technique | Existing evidence | New acceptance scenario and response oracle | Status |
|---|---|---|---|---|---|
| QA-01 / REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-01 | Functional suitability / functional correctness / Standard | LifecycleEvaluator → EvidenceGate → AssuranceFinding; Unit + integration + system / functional / black-box decision table or state transition | [tests/architecture_quality.test.cjs#L31](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/tests/architecture_quality.test.cjs#L31) (BLOCKED); [tests/architecture_core.test.cjs#L10](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/tests/architecture_core.test.cjs#L10) (PASS_SUBSCENARIO) | AT-QA-01-01: Given an approved nominal fixture and a contrasting edge/negative fixture; **When** Toggle a protected file change in demo; risk and required review change according to displayed policy. **Then** Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | PASS_SUBSCENARIO; full response UNKNOWN |
| QA-02 / REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-02 | Functional suitability / completeness and appropriateness / Standard | LifecycleEvaluator → EvidenceGate → AssuranceFinding; Unit + integration + system / functional / black-box decision table or state transition | [tests/architecture_quality.test.cjs#L35](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/tests/architecture_quality.test.cjs#L35) (BLOCKED); [tests/architecture_quality.test.cjs#L40](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/tests/architecture_quality.test.cjs#L40) (BLOCKED); [tests/architecture_core.test.cjs#L11](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/tests/architecture_core.test.cjs#L11) (PASS_SUBSCENARIO); [tests/architecture_core.test.cjs#L12](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/tests/architecture_core.test.cjs#L12) (PASS_SUBSCENARIO) | AT-QA-02-01: Given an approved nominal fixture and a contrasting edge/negative fixture; **When** Activate a defeater or stale evidence; simulated decision blocks. **Then** Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | PASS_SUBSCENARIO; full response UNKNOWN |
| QA-03 / REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-03 | Interaction capability / operability / Critical-candidate | LifecycleEvent → LifecycleEvaluator → AssuranceFinding; Unit + integration + system / functional / black-box decision table or state transition | No candidate link | AT-QA-03-01: Given an approved nominal fixture and a contrasting edge/negative fixture; **When** Review each module and labels; no real approval or conformity assertion. **Then** Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | GAP; full response UNKNOWN |
| QA-04 / REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-04 | Reliability / robustness / Standard | LifecycleEvent → EvidenceGate → AssuranceFinding; Unit + integration / functional negative / black-box boundary + white-box error path | No candidate link | AT-QA-04-01: Given nominal control, malformed/missing/unsupported or fault fixture; **When** Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success. **Then** Count unhandled failures and unsupported favorable outcomes: 0 in approved fixture corpus. | GAP; full response UNKNOWN |
| QA-05 / REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-05 | Maintainability / analyzability and testability / Standard | LifecycleEvaluator → ReviewRecord; Integration / regression / white-box evidence trace | No candidate link | AT-QA-05-01: Given versioned fixture, clean environment and prior evidence; **When** Re-run the documented scenario on a clean versioned environment; record input hash/version, command, output and verdict. **Then** 100% of evaluated scenarios have revision and result trace; reproducibility observed or agreed stochastic tolerance. | GAP; full response UNKNOWN |
| QA-06 / Derived quality objective; owner sets target | Performance efficiency / time and resource behavior / Standard | LifecycleEvaluator → AssuranceFinding → ReviewRecord; System / nonfunctional / black-box benchmark | No candidate link | AT-QA-06-01: Given approved representative synthetic workload and recorded baseline; **When** On a representative declared workload, record latency/runtime (including distribution when appropriate), memory and input size; compare baseline to candidate. **Then** Baseline measured first; numerical budget/degradation tolerance owner-approved before gate; current limit TBD. | GAP; full response UNKNOWN |

Acceptance scenarios are test definitions, not executed tests. Each shall become concrete fixture(s) with actual system entry point and approved independent oracle. Where numerical targets are TBD, establish measured baseline and owner-approved limit; never claim PASS from a vague goal. Critical adverse cases cannot be replaced with syntax checks.

## 3. Test-category coverage

| Category | Existing test declaration candidates | V2 checks | Remaining gap |
|---|---:|---:|---|
| Unit | 0 | 0 | Review adequacy against ASRs; add missing boundary and adverse cases |
| Integration | 0 | 0 | Complete domain success/failure, dependency and recovery scenarios |
| System/E2E | 0 | 0 | Full deployable flow + recovery and acceptance still to execute |
| Functional | 0 | 0 | Review adequacy against ASRs; add missing boundary and adverse cases |
| Regression | 0 | 2 | Retain prior failures, verify every affected requirement across builds |
| Black-box | 0 | 0 | Review adequacy against ASRs; add missing boundary and adverse cases |
| White-box | 0 | 2 | Instrument actual branches and paths; structural coverage unknown |

## 4. New execution evidence (not ASR certification)

Source checks: [index.html](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/index.html). Suite: [tests/test_architecture_contracts_v2.py](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/main/tests/test_architecture_contracts_v2.py).

| Test identifier | Classification | Local verdict | Scope |
|---|---|---|---|
| `test_html_unique_ids_0` | white-box DOM structure regression | PASS | Selected source snapshot |
| `test_inline_javascript_0` | white-box inline JS syntax regression | PASS | Selected source snapshot |

**Coverage limitation:** Source contract/syntax checks ensure named interfaces and parser-level consistency only. Extracted function tests and Node core calls exercise narrow functionality; HTTP tests check liveness/malformed JSON, not domain correctness. V2 evidence is supplemental and not automatically mapped as full ASR PASS. Prior trace links remain unchanged. Full-system/browser/hardware executions and instrumentation still outstanding as applicable. Criticality and oracle review required before promotion.
