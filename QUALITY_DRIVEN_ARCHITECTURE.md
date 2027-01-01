# agent-sdlc-assurance-demonstrator — Quality-Driven Architecture Decision Matrix

Version: 0.1 · Date: 2027-01-01 · Status: candidate design decisions; independent owner approval pending.
Source baseline: cigdemavci/agent-sdlc-assurance-demonstrator @ `9d948bd862860c44e8f40aad24708ec6393792cc`; scope: repository root.

## Method and input

Based on the supplied four-page teaching/research note, *Quality-Driven Software Architecture and Design Pattern Selection*, pp. 1–4. It establishes **Quality Factor → Quality Criteria → Target Values → Architectural Mechanisms → Architecture Style → Design Patterns**. This matrix completes that decision chain for the project, without treating the note's illustrative service throughput, autoscaling, uptime or utilization examples as universal requirements.

Inputs: [REQUIREMENTS.md](REQUIREMENTS.md) · [QUALITY_MODEL.md](QUALITY_MODEL.md) · current evidence leads: [README.md](README.md) · [index.html](index.html).

The prior static screening found source candidates; the mechanism/style below is a proposed fit for the stated scope, not a verified as-built classification.

## 1. Candidate architectural style and trade-off

- **Candidate:** Offline/browser modular application; shared pure domain core where needed.
- **Alternative:** Client-server service only if multi-user/shared persistence is required; adds deployment, auth and network failure.
- **Decision principle:** choose the least complex style that meets the approved ASRs. Prefer modularity and explicit boundaries before introducing distributed components, a message broker, gateway, autoscaling or Kubernetes. Patterns describe responsibilities and obligations, not evidence of implementation; the selected technology is not a requirement unless justified.
- **Baseline workload:** use the project-specific scenarios QA-01–03 in the quality model, with a named and versioned fixture, machine/runtime version, data size, seeded inputs where applicable and test oracle. For a concept project, first establish the prototype and fixture. Any response-time target applies only to the specified type of local workload, not a remote provider or physical system. 1× means the documented reference fixture; define the actual cardinality before testing and stop at declared bounds. For baseline-relative performance targets, independently approve the measured baseline before applying the ratio. All numerical targets are proposals, not measurements.
- **Architectural decision gate:** consider relevant quality attributes and constraints before adopting the candidate; record trade-offs, alternatives, risks, owner and independent reviewer in ADR. For each selected mechanism, identify implementation component/interface and executable check on the actual revision.

## 2. Seven quality-factor decision chains

| ID | Quality factor | Criterion / measure | Proposed target and test context | Architectural mechanism | Candidate style | Pattern / tactic | Verified status |
|---|---|---|---|---|---|---|---|
| QF-01 | Performance | Interaction p95 and load time | 30 repetitions of a representative local scenario; p95 ≤300 ms for non-compute UI actions; separately record long compute and initial load; proposed device baseline required | Separate rendering from domain calculation; batch updates, lazy assets | Offline/browser modular application; shared pure domain core where needed | Presentation Model / Cache-Aside (only cache immutable assets) | UNKNOWN |
| QF-02 | Scalability | Dataset and UI capacity | For 1× and 10× bounded fixture records, preserve correct counts and avoid unhandled errors; no concurrent-user SaaS claim | Paginate/filter/stream large data; no service replication | Offline/browser modular application; shared pure domain core where needed | Iterator / lazy loading | UNKNOWN |
| QF-03 | Availability / resilience | Offline startup and recoverable UI errors | 100% of approved offline startup cases; 0 silent data corruption after malformed input or reload | Local asset bundle and explicit recoverable error state | Offline/browser modular application; shared pure domain core where needed | Fallback / State | UNKNOWN |
| QF-04 | Maintainability / modifiability | Domain/UI separation and regression | 0 forbidden dependencies from domain core into view code; 100% of modified critical scenarios rechecked | Shared domain functions and stable input adapters | Offline/browser modular application; shared pure domain core where needed | Module / Adapter | UNKNOWN |
| QF-05 | Security | Data egress and input validation | 0 unintended outbound requests or unauthorized write in approved offline/privacy scenarios | Local data boundary; input encoding/validation; explicit external links | Offline/browser modular application; shared pure domain core where needed | Protection Proxy / Specification | UNKNOWN |
| QF-06 | Observability | Scenario trace and failures | 100% of selected scenario IDs, settings and verdicts included in export/test evidence; no private inputs logged | Structured local diagnostics; optional export | Offline/browser modular application; shared pure domain core where needed | Correlation Identifier / Structured Logging | UNKNOWN |
| QF-07 | Cost efficiency | Required paid service calls | 0 required paid remote calls for offline scope; measure runtime and bundle size | Local computation and reusable assets | Offline/browser modular application; shared pure domain core where needed | Cache-Aside (immutable assets) / Module | UNKNOWN |

## 3. Project-specific architecturally significant decision chains

These rows extend QA-01–03 in the existing project quality model; that model defines the requirement references. Complete requirement and architecture coverage still requires review. Where a domain-specific quality row conflicts with the generalized factor table, use the approved project-specific constraint and record an ADR; do not average conflicting obligations.

| Existing quality ID | Quality factor | Project-specific criterion | Target / acceptance scenario | Candidate architectural mechanism | Candidate architecture style | Design pattern / tactic | Verified status |
|---|---|---|---|---|---|---|---|
| QA-01 | functional correctness | Provide interactive risk/approval and CI-bypass scenarios | Toggle a protected file change in demo; risk and required review change according to displayed policy.. Target: all approved expected observations met; 0 violations in fixture set; 100% requirement links preserved where applicable. | risk matrix state and decision reducer | Offline/browser modular application; shared pure domain core where needed | State / Strategy | UNKNOWN |
| QA-02 | functional suitability | Demonstrate GSN defeater and evidence invalidation in synthetic cases | Activate a defeater or stale evidence; simulated decision blocks.. Target: all approved expected observations met; 0 violations in fixture set; 100% requirement links preserved where applicable. | evidence dependency and defeater evaluator | Offline/browser modular application; shared pure domain core where needed | Specification | UNKNOWN |
| QA-03 | interaction capability | Clearly distinguish simulation from deployed CI and standards conformity | Review each module and labels; no real approval or conformity assertion.. Target: all approved expected observations met; 0 violations in fixture set; 100% requirement links preserved where applicable. | educational boundary with synthetic labels | Offline/browser modular application; shared pure domain core where needed | Presentation Model | UNKNOWN |

## 4. Verification and selection rationale

| Decision check | Method | Evidence needed | Gate |
|---|---|---|---|
| QF-01 performance | Benchmark named local workload and report distribution/host; separately measure long work and dependencies | Command, fixture ID, environment, timing and resource logs; approved absolute/relative target | No claim from file count or green CI alone |
| QF-02 scalability | Execute approved fixture growth/burst and verify invariants; record capacity/resource curve | Growth settings, runtime, memory and errors; justify applicability of horizontal scaling | No production-scale claim without matching environment |
| QF-03 resilience | Inject bounded failure and repeat/recover | Scenario, observed state transitions, errors, cleanup and any side effects | No silent success or corruption |
| QF-04 maintainability | Review actual dependency graph and changed critical scenarios | Design→source mapping, dependency rules and test report | Confirm architectural boundaries, not merely code style |
| QF-05 security | Negative authorization, input and scope scenarios | Approved threat/permission model, observed denied/allowed outcomes, redacted traces | 0 unauthorized actions in tested cases |
| QF-06 observability | Verify required trace fields and redaction | Run IDs, evidence links, sample logs and privacy checks | All required records traceable |
| QF-07 cost | Measure calls/time/resources and compare approved scope/budget | Resource or cost ledger; owner-approved cap where expenditure is possible | No unapproved spend/remote side effects |
| QA-01–03 | Execute project-specific scenario and quality-test oracle | Requirement ID, input, output, actual metric, threshold and independent reviewer | Required criteria pass, else FAIL/UNKNOWN |

For distributed designs only: review the need for request gateway, service replication, idempotent messaging, partitioning, distributed trace and transport/security policy based on actual network boundaries and failure model. For local designs: production uptime/auto-scaling, cross-service trace coverage and cloud cost are **not applicable unless deployment scope changes**; record justified N/A with reviewer. No 99.9% uptime, 50k req/s or 1M concurrent-user commitment is made solely from the source note.

## 5. Implementation mapping and maturity decision

- Mechanisms and patterns are candidates. Inspect the actual repository and map each selected mechanism to code paths and interfaces; an architectural diagram or pattern name is not proof.
- Record design alternatives and approval decision, including trade-offs when performance, resilience, security or cost goals conflict. Preserve human authorization and fail-closed conditions.
- Extend tests to verify quality attributes against the fixed target. UNKNOWN is the initial result, since no test was executed and no independent decision has been made in this change.
- Revisit or discard patterns unsupported by a measurable ASR. No maturity advancement until required architecture review, implementation-conformance and executed verification evidence exist.
