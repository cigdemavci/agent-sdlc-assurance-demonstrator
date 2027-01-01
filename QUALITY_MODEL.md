# agent-sdlc-assurance-demonstrator — Project Quality Model

Version: 0.1 · Date: 2027-01-01 · Status: proposed quality targets, not assessed.

Repository scope: cigdemavci/agent-sdlc-assurance-demonstrator/ · Source revision: `b84be8574587a0513f75135bd0cb361363388e83`.

Bounded project scope at the inspected revision. Do not infer production readiness or real-world deployment from a demonstrator, sample or prototype.

## Quality model basis
Uses the product-quality perspective of [ISO/IEC 25010:2023](https://www.iso.org/standard/25010) as a taxonomy, not a conformance assertion. Quality characteristics are selected for the project purpose and architectural risks; reproducibility, traceability and human authority are domain/assurance constraints. Requirements baseline: [REQUIREMENTS.md](REQUIREMENTS.md). The scenarios below trace to its explicit IDs.

## Measurable architecture quality scenarios

All rows are mandatory proposed acceptance criteria unless the owner and independent reviewer approve justified N/A. The binary target “zero violations” applies to the defined test fixtures only, not an assurance of universal absence of defects. Measures require actual observations at a pinned revision and environment.

| ID | Quality characteristic | Requirement link | Stimulus → required response | Metric / proposed target | Evidence lead | Current result |
|---|---|---|---|---|---|---|
| QA-01 | Functional suitability / functional correctness | REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-01 | Toggle a protected file change in demo; risk and required review change according to displayed policy. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | No sampled test; create one | UNKNOWN |
| QA-02 | Functional suitability / completeness and appropriateness | REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-02 | Activate a defeater or stale evidence; simulated decision blocks. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | No sampled test; create one | UNKNOWN |
| QA-03 | Interaction capability / operability | REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-03 | Review each module and labels; no real approval or conformity assertion. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | No sampled test; create one | UNKNOWN |
| QA-04 | Reliability / robustness | REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-04 | Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success. | Count unhandled failures and unsupported favorable outcomes: 0 in approved fixture corpus. | Boundary/negative tests and execution log | UNKNOWN |
| QA-05 | Maintainability / analyzability and testability | REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-05 | Re-run the documented scenario on a clean versioned environment; record input hash/version, command, output and verdict. | 100% of evaluated scenarios have revision and result trace; reproducibility observed or agreed stochastic tolerance. | Recorded run manifest and test oracle | UNKNOWN |
| QA-06 | Performance efficiency / time and resource behavior | Derived quality objective; owner sets target | On a representative declared workload, record latency/runtime (including distribution when appropriate), memory and input size; compare baseline to candidate. | Baseline measured first; numerical budget/degradation tolerance owner-approved before gate; current limit TBD. | Benchmark logs, environment and workload definition | UNKNOWN |

## Architecture and verification policy
- Define actual component/adapter under test, interface, environment, stimulus, expected response and metric for each criterion. Review relevant product quality characteristics not covered here (including interoperability, interaction capability, security and safety) for applicability; add contextual criteria or documented N/A. Do not treat absence of a row as N/A.
- A PASS requires measured result and retained evidence meeting the approved target. FAIL means a measured violation; UNKNOWN means missing, stale, inaccessible or unexecuted evidence; N/A requires rationale and independent acceptance.
- Every critical requirement/quality scenario must pass before claiming architecture realization/verification; no weighted average compensates for blocking gaps. Record design-to-code mapping; test traces do not themselves prove coverage.
- Human reviewer verifies test relevance, ASR coverage, negative cases and target environment before a maturity promotion. No tests executed in this documentation commit, and no results are asserted.

## Source references
- [README.md](README.md)
- [index.html](index.html)

## Quality-driven architecture decision chain

The project-specific [quality-driven architecture decision matrix](QUALITY_DRIVEN_ARCHITECTURE.md) extends this quality model using the six-step chain from the supplied note: quality factor, criterion, proposed target, architectural mechanism, style and pattern. Its seven factor chains and QA-01–03 mappings are draft architectural decisions, not verified implementation. Existing quality acceptance criteria remain authoritative; benchmark workload and proposed thresholds require approval before a gate decision. Any conflicts must be resolved in review.
