# Architecture alternatives quality evaluation — v2.1 decision support — agent-sdlc-assurance-demonstrator

Date: 2027-01-01 · Status: **provisional design evaluation / not an approved ADR**. Current quality model at [44750359acc4](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/44750359acc4701976501f5c5be74b6a5fa4b9da/QUALITY_MODEL.md). [Candidate design v2](ARCHITECTURE_ALTERNATIVES_V2.md) · [Quality model](QUALITY_MODEL.md) · [Code-gap evidence](ARCHITECTURE_CODE_GAP.md) · [Pattern analysis](PATTERN_USAGE_AND_OPPORTUNITIES.md).

## 1. Decision and comparison

**Recommended candidate: B — Interactive state-based educational demo.**

Rationale (decisive ASRs): QA-01 (Functional suitability / functional correctness): Scenario state reducer fits interactive risk/approval; QA-03 (Interaction capability / operability): Static demonstrator clearly separates simulation from production

B offers the smallest scope consistent with the existing project requirements, retaining direct mechanisms instead of unnecessary architectural commitments. For any C-favored criterion, borrow the relevant mechanism/role or revise B before approval; criteria cannot be waived by lower cost.

| Alternative | Design suitability for current project | Main strengths | Main weaknesses / blocking uncertainties | Decision |
|---|---|---|---|---|
| A — prior baseline | Observed source structure / partial evidence; design–code gap open | 1 source candidate files, 0 test candidate files; HTML içinde eğitim senaryoları; gerçek CI/approval entegrasyonu yerine simülasyon sınırı belgelenmeli. | Missing current matched test/quality evidence; no automatic carryover of old results | Preserve / reference |
| B — Interactive state-based educational demo | Preferred for current scope | QA-01, QA-03, QA-04, QA-06; Scenario input > risk/approval state reducer > illustrative evidence > screen | QA-02; no measured quality result | Propose B |
| C — Sandboxed CI simulation harness | Conditional alternative | QA-02; Synthetic repo event > policy verifier > emulated CI runner > approved outcome report | QA-01, QA-03, QA-04, QA-06; extra boundaries/compatibility and operational cost if deployed | Retain conditionally |


**When to reopen choice:** Use if teaching needs real executable fixture, not live repository changes. If C uniquely satisfies a mandatory criterion on matched evidence, choose C instead of B.

## 2. Complete project quality-model comparison

Method: **B stronger / C stronger / Comparable** denotes expected design suitability for the particular criterion, not PASS or FAIL. Quality model targets below are transcribed from this project. A is the actual/pre-existing baseline, not assumed compliant; D is the distinct prior target where present. No equal weights, numeric utility score or compensating average assigned. Missing evidence = UNKNOWN. If any mandatory criterion fails, the candidate is not eligible; if unknown, decision remains provisional. 

| Criterion / quality characteristic | Scenario / evidence required | Proposed target / method | A (prior baseline) | B vs C expected fit and explanation | Verification status |
|---|---|---|---|---|---|
| QA-01 — Functional suitability / functional correctness | Toggle a protected file change in demo; risk and required review change according to displayed policy. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | Sampled code / unverified | **B stronger** — Scenario state reducer fits interactive risk/approval | A/B/C: UNKNOWN (not executed) |
| QA-02 — Functional suitability / completeness and appropriateness | Activate a defeater or stale evidence; simulated decision blocks. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | Sampled code / unverified | **C stronger** — Sandbox CI fixture can execute bypass/defeater cases rather than display only | A/B/C: UNKNOWN (not executed) |
| QA-03 — Interaction capability / operability | Review each module and labels; no real approval or conformity assertion. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | Sampled code / unverified | **B stronger** — Static demonstrator clearly separates simulation from production | A/B/C: UNKNOWN (not executed) |
| QA-04 — Reliability / robustness | Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success. | Count unhandled failures and unsupported favorable outcomes: 0 in approved fixture corpus. | Sampled code / unverified | **B stronger** — Fewer failure boundaries and easier explicit reject/UNKNOWN in risk/approval state reducer; C adds independent isolation but new handoff/timeout cases. | A/B/C: UNKNOWN (not executed) |
| QA-05 — Maintainability / analyzability and testability | Re-run the documented scenario on a clean versioned environment; record input hash/version, command, output and verdict. | 100% of evaluated scenarios have revision and result trace; reproducibility observed or agreed stochastic tolerance. | Sampled code / unverified | **Comparable / no clear advantage** — Both can retain revision/run manifest; B has fewer artifacts, C separates evidence per emulated CI runner → approved outcome report and needs parity. | A/B/C: UNKNOWN (not executed) |
| QA-06 — Performance efficiency / time and resource behavior | On a representative declared workload, record latency/runtime (including distribution when appropriate), memory and input size; compare baseline to candidate. | Baseline measured first; numerical budget/degradation tolerance owner-approved before gate; current limit TBD. | Sampled code / unverified | **B stronger** — Lower integration overhead expected for Interactive state-based educational demo; C may improve workload-specific capacity if Use if teaching needs real executable fixture, not live repository changes. | A/B/C: UNKNOWN (not executed) |

Source evidence for A: [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/6d24273e1c6628e8efbdecee724941ae105b02b0/index.html). 

## 3. Additional architecture trade-off lens (non-compensatory)

The prior quality-driven architecture extends the project model with seven factor chains; targets remain provisional and do not replace the model above.

| Factor | B tendency | C tendency | Design preference / evidence needed |
|---|---|---|---|
| Performance | Lower local handoff overhead expected; bottleneck unknown | Extra contracts, possible independent scheduling or verification; benefit unmeasured | B unless matched evidence shows C improvement. 30 repetitions of a representative local scenario; p95 ≤300 ms for non-compute UI actions; separately record long compute and initial load; proposed device baseline required |
| Scalability | Bounded local workload | More independent boundaries only if required; no assumed capacity | C if selection trigger and resource limits measured. For 1× and 10× bounded fixture records, preserve correct counts and avoid unhandled errors; no concurrent-user SaaS claim |
| Reliability/recovery | Fewer interacting failure modes; local replay/restore | More isolation possible, more failure and recovery paths | Compare failure, integrity, replay and recovery; no measured RTO/RPO. 100% of approved offline startup cases; 0 silent data corruption after malformed input or reload |
| Maintainability | Small migration and actual module fit | Independent evolution if ownership different; extra contract versioning | B for small scope; C with ownership/evidence need. 0 forbidden dependencies from domain core into view code; 100% of modified critical scenarios rechecked |
| Security/safety | Smaller attack/data surface | Clearer role/trust separation if enforced; more interfaces | Mandatory authorization/no side effects and data minimization before trade-off. 0 unintended outbound requests or unauthorized write in approved offline/privacy scenarios |
| Observability | Local scoped manifest/evidence | Correlated per-stage evidence with more storage/review | C where explicit independence/value; both need revision trace. 100% of selected scenario IDs, settings and verdicts included in export/test evidence; no private inputs logged |
| Cost/resource | Lower integration burden | Added adapter, review or deployment effort | B unless measurable quality gain warrants cost; 0 required paid remote calls for offline scope; measure runtime and bundle size |

## 4. Selection gate and acceptance plan

1. Record owner-approved scenario and target thresholds at source revision; explicit applicability/N/A and required boundaries. For each quality row execute both feasible alternative slices with matched fixture and environment, preserve failure and evidence.
2. Test all mandatory scenarios first (including malformed, unknown, stale, denied and unavailable cases). Any failure or missing mandatory proof blocks final ADR and maturity promotion. Do not average security/safety against performance.
3. Compare latency/resource, complexity, traceability and recovery using the same scope and stage. Check rollback/replay integrity after failure; stateful operational scope requires approved recovery objectives and isolated restore evaluation. No live destructive operation.
4. If C is selected, verify its distinct boundary before remote deployment. If B cannot satisfy a C-favored mandatory criterion, incorporate the mechanism or choose C. Retain baseline A, alternative D where applicable, and change control.
5. Record accepted/rejected rationale and independent review, measured evidence references, owner approval and unresolved risks in a new ADR; until then **candidate only**.

**Limits:** Comparative judgments use current source samples and architectural descriptions, not new execution, measured results or verified conformance. Baseline quality scenarios remain unchanged; design preference is not architecture maturity.
