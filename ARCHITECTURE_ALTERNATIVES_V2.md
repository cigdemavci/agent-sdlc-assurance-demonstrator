# Architecture alternatives — v2.0 (candidate) — agent-sdlc-assurance-demonstrator

**Version:** 2.0-candidate · **Date:** 2027-01-01 · **Status:** proposed / not implemented or approved. Supersession: none. Existing [architecture views](ARCHITECTURE_VIEWS.md), [code gap](ARCHITECTURE_CODE_GAP.md), [patterns](PATTERN_USAGE_AND_OPPORTUNITIES.md), [quality model](QUALITY_MODEL.md) and [quality-driven design](QUALITY_DRIVEN_ARCHITECTURE.md) retained. 
**Baseline:** [source revision `6d24273e1c66`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/tree/6d24273e1c6628e8efbdecee724941ae105b02b0) · **Gap orientation:** Kod önde — as-built eksik.

## 1. Architecture decision drivers

- Scope and current evidence: 1 kaynak adayı; `index.html`.
- Observed mechanisms (not verified pattern conformance): DT23: senaryo HTML içinde mantıksal ayrım, gerçek CI değil
- Current gap: HTML içinde eğitim senaryoları; gerçek CI/approval entegrasyonu yerine simülasyon sınırı belgelenmeli.
- Pattern-driven opportunity: Risk/approval demo ile gerçek CI gate ayrımı; insan onaylı sandbox.
- Actor: AssuranceEngineer; core responsibility: evaluateLifecycle; no unapproved scope/deployment or side effect.

## 2. Alternative B — Interactive state-based educational demo

**Strategy:** retain and refine the smallest executable scope (or build its first vertical slice), with candidate logical decomposition.

```mermaid
flowchart LR
    N0["Scenario input"]
    N1["risk/approval state reducer"]
    N2["illustrative evidence"]
    N3["screen"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N1 -. invalid or unknown .-> X["Explicit blocked or unavailable"]
    X --> R["Scoped evidence / review record"]
    N3 --> R
```

| Responsibility / component | Boundary and migration note |
|---|---|
| Scenario input | Accept only scoped LifecycleEvent; explicit input/schema validation. |
| risk/approval state reducer | Pass versioned data to illustrative evidence; isolate errors and do not bypass validation. |
| illustrative evidence | Pass versioned data to screen; isolate errors and do not bypass validation. |
| screen | Return AssuranceFinding with status, rationale and ReviewRecord reference; no unapproved external action. |

- Pattern candidates or existing mechanisms to strengthen: [DT23 Modular Boundaries / Değişimi kapsülleme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.5dg4mhrrdb8d); [AP-15 Human-Governed Engineering Workflow](https://github.com/cigdemavci/agentic-pattern-library/blob/main/patterns/architecture/AP-15-human-governed-engineering-workflow/README.md); [DP-23 Evidence-Based Acceptance](https://github.com/cigdemavci/agentic-pattern-library/blob/main/patterns/design/DP-23-evidence-based-acceptance/README.md); [DT38 Human Review Trigger / İnsan incelemesine yönlendirme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.n9p8x9y7bq88).
- Change from existing code: Mevcut modüller ve gözlemlenen işlevleri koru; UI risk/approval state ve bypass simülasyonu sequence; gerçek CI gate ancak ek kapsam.
- Expected benefit: lower change and operational cost; explicit local contracts / evidence, simpler testing. Limit: shared failure/resource boundary and possibly limited concurrency; no new SLA inferred.

## 3. Alternative C — Sandboxed CI simulation harness

**Strategy:** separate the specific responsibility or execution/verification boundary that B cannot independently satisfy, without automatically introducing microservices or real-world control.

```mermaid
flowchart LR
    N0["Synthetic repo event"]
    N1["policy verifier"]
    N2["emulated CI runner"]
    N3["approved outcome report"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N1 -. invalid or unknown .-> X["Explicit blocked or unavailable"]
    X --> R["Scoped evidence / review record"]
    N3 --> R
```

| Responsibility / component | Interface / separation |
|---|---|
| Synthetic repo event | Own scoped input handoff and versioned identity, reject missing authority. |
| policy verifier | Handoff to emulated CI runner using typed/versioned contract; record failure or unknown with correlation. |
| emulated CI runner | Handoff to approved outcome report using typed/versioned contract; record failure or unknown with correlation. |
| approved outcome report | Expose only scoped output and evidence; no implied external execution. |

- Pattern candidates: [AP-15 Human-Governed Engineering Workflow](https://github.com/cigdemavci/agentic-pattern-library/blob/main/patterns/architecture/AP-15-human-governed-engineering-workflow/README.md); [DP-23 Evidence-Based Acceptance](https://github.com/cigdemavci/agentic-pattern-library/blob/main/patterns/design/DP-23-evidence-based-acceptance/README.md); [DT38 Human Review Trigger / İnsan incelemesine yönlendirme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.n9p8x9y7bq88); [AVCI-AP06 Replayable Evidence-Producing Experiment Pipeline](https://docs.google.com/document/d/1tMMkd9S4tIwTNS_m5NLMtMMM133CAq7rkpjd7xJPgM0/edit#heading=h.3ucbjgaka973); [DT30 Immutable Run Configuration / Koşum ayarını sabitleme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.cqq9199uebw7); [DT29 Append-Only Provenance / Karar kökenini koruma](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.vh5d6b3detbt).
- Change: create the C boundary alongside existing B-equivalent behavior; compare outputs and failure behavior on matched cases. As a local alternative, use separately testable modules/artifacts rather than inventing a network.
- Selection trigger: Use if teaching needs real executable fixture, not live repository changes.
- Main trade-off: extra adapter, build/verification or duplicated artifact-management cost; measure parity and maintenance overhead.

## 4. Interface and data contracts (candidate)

LifecycleEvent (schemaVersion, inputId, scope, sourceRevision and domain-specific payload) → AssuranceFinding (status, reason, sourceRevision, inputId, domain result or explicit UNKNOWN) → ReviewRecord (runId, revision, decision/evidence references; no raw sensitive values). Existing actual DTOs take precedence; names are candidate roles.

Boundary rules:
- Validate `LifecycleEvent` before invoking `LifecycleEvaluator` or its replacement; invalid/unknown is explicit.
- Keep domain rules and `EvidenceGate` review/constraint decisions distinguishable; no bypass in B or C.
- Existing source symbols and actual field names are authoritative until a reviewed contract migration. C messages are idempotent **if** replay or retries are in scope; do not infer remote delivery from local state.
- No new external network, control plane, paid provider or sensitive source is assumed.
- Mevcut yerel çalışma kapsamını koru. Sürüm/asset/dosya ve gerekliyse local state export/restore; corrupt veya eski veri reddi ve kontrollü geri dönüş senaryosu. Ayrı backup platformu zorunlu değil.

## 5. Quality attribute scenario comparison

| Existing ASR chain | Requirement | Acceptance scenario (same project) | Verification |
|---|---|---|---|
| QA-01 functional correctness | Provide interactive risk/approval and CI-bypass scenarios | Toggle a protected file change in demo; risk and required review change according to displayed policy. | B ve C aynı fixture ile; domain çıktı eşdeğerliği; sonuçlar henüz yok. |
| QA-02 functional suitability | Demonstrate GSN defeater and evidence invalidation in synthetic cases | Activate a defeater or stale evidence; simulated decision blocks. | B ve C aynı fixture ile; hata/unknown ve sınır davranışı; sonuçlar henüz yok. |
| QA-03 interaction capability | Clearly distinguish simulation from deployed CI and standards conformity | Review each module and labels; no real approval or conformity assertion. | B ve C aynı fixture ile; evidence/revision ve yan etki kontrolü; sonuçlar henüz yok. |

| Quality factor | B expected design tendency | C expected design tendency | Evidence required (no measurements yet) |
|---|---|---|---|
| Performance | Lower boundary overhead; local bottleneck may remain | Extra adapter/verification overhead; isolate hot paths if useful. | 30 repetitions of a representative local scenario; p95 ≤300 ms for non-compute UI actions; separately record long compute and initial load; proposed device baseline required |
| Scalability | Limited to local approved fixture/resource bounds | May improve package/content or data maintenance, not necessarily runtime scaling. | For 1× and 10× bounded fixture records, preserve correct counts and avoid unhandled errors; no concurrent-user SaaS claim |
| Reliability | Fewer failure modes; explicit blocked/unknown | Isolation and replay possible with new failure modes; verify safe degradation and restore | 100% of approved offline startup cases; 0 silent data corruption after malformed input or reload |
| Maintainability | Minimal migration, explicit module seams | More contracts and versioning; better independent evolution if real ownership | 0 forbidden dependencies from domain core into view code; 100% of modified critical scenarios rechecked |
| Security | Smallest trust surface | Additional boundaries must not enlarge unapproved authority. | 0 unintended outbound requests or unauthorized write in approved offline/privacy scenarios |
| Observability | Local run evidence | Correlated per-stage trace increases coverage and storage burden | 100% of selected scenario IDs, settings and verdicts included in export/test evidence; no private inputs logged |
| Cost | Lower operational overhead | Extra design/test/build cost; no required hosted service. | 0 required paid remote calls for offline scope; measure runtime and bundle size |

## 6. Decision and migration

| Option | Decision |
|---|---|
| A — prior baseline | Preserve for regression reference; do not treat candidate UML as as-built implementation. |
| B — Interactive state-based educational demo | **Recommended for first implementation/validation**, not yet selected by owner. |
| C — Sandboxed CI simulation harness | Keep as an explicit alternative with trigger; compare against B on the same fixtures and approved quality targets. |


1. Freeze source revision and approved requirements; capture input/output fixture and current test baseline if executable.
2. Build B extension/first slice in a separate change set; independently confirm component/contract links and run the 3 ASRs above plus negative cases.
3. Prototype C's unique boundary, compare B/C on same workload and authority limits; measure resource cost and recovery, reject if no material benefit.
4. Record selected architecture ADR with qualitative trade-offs and measured quality results; update UML/ICD and tests only after review.
5. Retain rollback path to prior source and confirmed artifacts; no destructive migration or automatic deployment.

**Not claimed:** this is alternative architecture derivation, not code, deployment, diagram render check, conformance certification or maturity promotion. Candidate component names are not existing class assertions. Proposed budgets referenced from quality model are provisional until baseline owner approval.
