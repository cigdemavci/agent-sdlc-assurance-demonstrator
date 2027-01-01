# Test strategy V1 — agent-sdlc-assurance-demonstrator

Date: 2027-01-01 · Initial engineering baseline; not release certification.

## 1. Scope and quality drivers

- [Requirements](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/REQUIREMENTS.md); [quality model](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/QUALITY_MODEL.md); [ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY.md](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/1ad7ec49e657a2c85a89e160b2a3472b9dd9120b/ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY.md); [coverage matrix](TEST_COVERAGE_MATRIX_V1.md).
- Source baseline: `1ad7ec49e657a2c85a89e160b2a3472b9dd9120b`; implementation: **observed**; technology: JavaScript/HTML; maturity: AML1 aday (mevcut kapsam).
- Architecture candidate B; target chain: Scenario input → risk/approval state reducer → illustrative evidence → screen. Gap: HTML içinde eğitim senaryoları; gerçek CI/approval entegrasyonu yerine simülasyon sınırı belgelenmeli.
- In scope: owned production implementation, public API and integration boundaries, quality-response scenarios, regression of existing contracts; no external live credentials, production data, real operational action or unsupported clinical/safety claims. Alternative architecture remains a proposal, not the deployed baseline.
- Priority: P0 safety/security/mandatory constraints (1 critical candidates); P1 correct behavior, fail-closed/robustness and interoperability; P2 reproducibility, performance and maintainability. Owner approves criticality and acceptance thresholds.

## 2. Levels, purposes and techniques

| Category | Selection and oracle | Existing candidate evidence (bounded source scan) | New V2 executable evidence |
|---|---|---:|---|
| Unit | Pure function/class from owned module; equivalence classes, boundaries, invalid input; independent expected value. | 0 candidate declaration links | 0 authored checks |
| Integration | Exercise real adjacent components and public interface; schema, error propagation, persistence or protocol contract; synthetic fixtures. | 0 candidate declaration links | 0 authored checks |
| System/E2E | Launch deployable product in isolated target-like environment; complete primary flow, failure/recovery and acceptance; no mocks replacing system under test. | 0 candidate declaration links | 0 authored checks — full system execution still open |
| Functional | Expected output/state in requirements and quality model, nominal and negative paths. | 0 candidate declaration links | 0 authored checks |
| Regression | Retain approved golden fixtures and every reproduced defect; compare behavior across revisions, not source hashes. | 0 candidate declaration links | 2 authored checks |
| Black-box | Only public input/output, UI/API/CLI; partitions, boundary value, decision table and state transitions. | 0 candidate declaration links | 0 authored checks |
| White-box | Branch/control/data flow, error paths and invariant checks; structural instrumentation of product code; static conformance is separate. | 0 candidate declaration links | 2 authored checks |

These are overlapping classifications, not additive counts. Candidate declarations (not validated test cases) use lexical signals from bounded test source; manual review required. A test may simultaneously be unit, functional, regression and black-box or white-box. Existing wave-1 evidence remains in the linked traceability document. No old tests silently reclassified as passed.

## 3. Execution plan

| Stage | Activity | Exit evidence |
|---|---|---|
| 1 | Static/white-box contract and unit checks on selected real modules | Runner output; independent expected values for behavior, compile/interface checks separated |
| 2 | Integration: real boundary with synthetic data, failure and rollback/replay | Actual API/protocol/adapter result; negative + positive fixture |
| 3 | System/E2E and acceptance: launch target, exercise primary workflow + abnormal paths | Full system run log, expected state, provenance; browser/Android/hardware only where relevant |
| 4 | Non-functional and security/safety: fault injection, invalid/unauthorized access, load baseline | Approved quality targets, measured artifacts, no mandatory failures |
| 5 | Regression and instrumentation per change | Repeat stages, record line/branch per language and ASR links; retain fail evidence |

New suite: [tests/test_architecture_contracts_v2.py](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/main/tests/test_architecture_contracts_v2.py). From project root run `python3 tests/test_architecture_contracts_v2.py`. Python 3 stdlib; Node for JS, optional NumPy and FastAPI/HTTPX where test requires; install pinned project dependencies first. Source snapshot was fetched at the revision above; selected source only, no full product/CI run. HTTP probes run on real imported FastAPI app and TestClient with malformed JSON and liveness when present (not full system or successful domain transaction). Isolated Python unit probes run unchanged function bodies, with registration decorators omitted; not full module integration. Java/C++ declaration checks are not builds. 

## 4. Coverage and release gates

- Initial per-project **line ≥80% and branch ≥80%, per applicable language**. No pooling; record covered/coverable counts. Instrument owned production code with coverage.py/pytest-cov, c8/Node V8 or Istanbul, gcov/llvm-cov, or JaCoCo as applicable, after checking the project's toolchain. Exclude only reviewed generated/vendor/test files. No measured report = UNKNOWN.
- Reviewed ASR trace links ≥80% initially; fully verified ASRs ≥80% progress; **100% mandatory safety/security/acceptance criteria** must pass for release. No unresolved mandatory FAIL/UNKNOWN; no score compensation. N/A only with owner/reviewer rationale.
- For each test capture requirement/ASR ID, code revision, fixture version/seed, exact command, environment, raw result, expected vs actual, reviewer. On any failure open defect/NCR, retain failing fixture and re-run after fix. Do not reduce assertions or exclude uncovered production to meet target.
- CI proposal (not configured here): run unit/contract on every PR; integration on PR with full dependencies; complete system and nonfunctional on release candidate; publish machine-readable coverage and evidence. Enforce gate only after measured and reviewed instrumentation baseline. See [portfolio register](https://github.com/cigdemavci/lab-project-maturity-assessment/blob/main/14_TEST_STRATEGY_AND_COVERAGE_REGISTER.md).
