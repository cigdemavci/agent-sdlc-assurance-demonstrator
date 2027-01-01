# Architecture views — agent-sdlc-assurance-demonstrator

**Status:** candidate logical architecture / review baseline. Not an as-built or verified conformance claim.
**Source baseline:** [`250c1dec4bfc`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/tree/250c1dec4bfc364731730164536eceeacff285d5) · portfolio class **E**.
**Scope:** agent-sdlc-assurance-demonstrator; style: `static-ui`. The diagrams specify a coherent candidate design for this assessment unit, not new implementation.
**Related:** [Requirements](REQUIREMENTS.md) · [Quality model](QUALITY_MODEL.md) · [Quality-driven architecture](QUALITY_DRIVEN_ARCHITECTURE.md).
**Existing explicit architecture evidence:** none identified by portfolio screening; validate before baselining.

## 1. Architectural scope and responsibilities

| Logical element | Responsibility |
|---|---|
| BrowserView | Accept LifecycleEvent; return outcome without bypassing the admission contract. |
| EvidenceGate | Demonstrate GSN defeater and evidence invalidation in synthetic cases; reject or mark unknown if evidence is insufficient. |
| LifecycleEvaluator | Provide interactive risk/approval and CI-bypass scenarios. |
| AssuranceFinding | Explicit result plus rationale or blocked/unknown outcome. |
| ReviewRecord | Clearly distinguish simulation from deployed CI and standards conformity; logical evidence record, not a claim of deployed persistence. |

## 2. Source observations (as-is)

Only declarations found in bounded source samples are listed here. Proposed diagram names are **not** asserted to exist as code classes; no implementation relationships are inferred from filenames. Samples are not a complete static or dynamic analysis.

| Source at baseline | Observed classes | Observed named functions / callable declarations |
|---|---|---|
| [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/250c1dec4bfc364731730164536eceeacff285d5/index.html) | None in sample | None in sample |

### Observed source structure (bounded sample)

Nodes denote actual sampled files; arrows only denote import statements that match a sampled module name, not proved runtime calls. Isolated nodes are intentional.

```mermaid
flowchart LR
    M0["index.html"]
```

## 3. Logical views (to-be, review required)

PlantUML sources are editable; embedded Mermaid equivalents are intended for GitHub preview. DFD is a distinct data-flow notation rather than UML. All interfaces below are conceptual, not externally published API contracts.

### Class view

[Editable source](architecture_views/uml/01_class.puml)

```mermaid
classDiagram
    class LifecycleEvent {
      +String scope
      +String revision
    }
    class AssuranceRule {
      +String identity
    }
    class BrowserView {
      +submit(input)
    }
    class EvidenceGate {
      +validate(input)
    }
    class LifecycleEvaluator {
      +evaluateLifecycle(input)
    }
    class AssuranceFinding {
      +String status
      +String rationale
    }
    class ReviewRecord {
      +String sourceRef
      +String runRef
    }
    BrowserView ..> LifecycleEvent : accepts
    BrowserView --> EvidenceGate : checks
    BrowserView --> LifecycleEvaluator : invokes after admission
    LifecycleEvaluator ..> AssuranceRule : operates on
    LifecycleEvaluator ..> AssuranceFinding : produces
    AssuranceFinding --> ReviewRecord : references
    EvidenceGate ..> ReviewRecord : rejection evidence
```

### Component view

[Editable source](architecture_views/uml/02_component.puml)

```mermaid
flowchart LR
    U["AssuranceEngineer"] --> A
    subgraph B["Local browser process"]
      A["BrowserView"] --> G["EvidenceGate"]
      G -->|admitted| E["LifecycleEvaluator"]
      E --> M["risk matrix state and decision reducer"]
      E --> X["evidence dependency and defeater evaluator"]
      M --> O["AssuranceFinding"]
      X --> O
      G -->|reject or unknown| O
      O --> T["educational boundary with synthetic labels"]
      T --> R["ReviewRecord"]
    end
    O --> U
```

### Activity view

[Editable source](architecture_views/uml/03_activity.puml)

```mermaid
flowchart TD
    S([Start]) --> I["Receive LifecycleEvent"]
    I --> V["EvidenceGate: Demonstrate GSN defeater and evidence invalidation in synthetic cases"]
    V --> Q{Admissible and sufficient?}
    Q -->|No or unknown| F["Reject or request missing evidence"]
    Q -->|Yes| C["evaluateLifecycle: Provide interactive risk/approval and CI-bypass scenarios"]
    C --> H{"AssuranceFinding satisfies constraints?"}
    H -->|No or unknown| F
    H -->|Yes| R["Clearly distinguish simulation from deployed CI and standards conformity"]
    R --> O["Return AssuranceFinding"]
    F --> T["Record reason in ReviewRecord"]
    O --> T
    T --> Z([End])
```

### Data flow view (DFD, not UML)

[Editable source](architecture_views/uml/04_data_flow.puml)

```mermaid
flowchart LR
    U["External: AssuranceEngineer"] -->|LifecycleEvent| P1(("1. Validate and normalize"))
    subgraph B["Local browser process"]
      P1 -->|Admitted LifecycleEvent| P2(("2. evaluateLifecycle"))
      P2 -->|AssuranceRule state| P3(("3. Compose result"))
      P1 -->|Invalid or missing evidence| P3
      P2 -->|Decision inputs and version| D[("ReviewRecord (logical)")]
      P3 -->|Outcome and rationale| D
    end
    P3 -->|AssuranceFinding or explicit error| U
```

### Sequence view

[Editable source](architecture_views/uml/05_sequence.puml)

```mermaid
sequenceDiagram
    actor U as AssuranceEngineer
    participant A as BrowserView
    participant G as EvidenceGate
    participant E as LifecycleEvaluator
    participant R as ReviewRecord
    U->>A: submit LifecycleEvent
    A->>G: validate scope and constraints
    alt invalid or unknown
        G-->>A: reject with reason
        A->>R: record rejected outcome
        A-->>U: explicit error or review required
    else admitted
        G-->>A: admissible input
        A->>E: evaluateLifecycle(input)
        E->>E: risk matrix state and decision reducer
        E->>E: evidence dependency and defeater evaluator
        E-->>A: AssuranceFinding and rationale
        A->>R: record outcome and source refs
        A-->>U: return result or blocked status
    end
```

## 4. Quality-to-view traceability and verification

| Quality chain (quality-driven architecture) | Mechanism / pattern | Relevant view | Acceptance evidence to obtain |
|---|---|---|---|
| QA-01: functional correctness | risk matrix state and decision reducer / State / Strategy | Class / component / sequence | Toggle a protected file change in demo risk and required review change according to displayed policy. |
| QA-02: functional suitability | evidence dependency and defeater evaluator / Specification | Activity / DFD / sequence | Activate a defeater or stale evidence simulated decision blocks. |
| QA-03: interaction capability | educational boundary with synthetic labels / Presentation Model | Component / DFD / sequence | Review each module and labels no real approval or conformity assertion. |

## 5. Conformance and open decisions

- Verify each candidate responsibility against real code and existing architecture records; record class/module and interface trace links with reviewed evidence.
- Check nominal, invalid, unknown and unavailable dependency scenarios. Do not infer an external service, persistent database, or deployment from a logical view.
- Confirm interface schemas, state ownership, failure behavior, quality targets and actual measured outcomes before approval.
- Source-based implementation conformance, diagram rendering and runtime/test execution are not established by this document. No maturity-level promotion is implied.
