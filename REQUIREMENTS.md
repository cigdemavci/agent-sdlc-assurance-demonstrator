# agent-sdlc-assurance-demonstrator — Software Requirements Baseline

Version: 0.1 · Date: 2027-01-01 · Status: proposed, pending owner and independent reviewer approval.

Repository: cigdemavci/agent-sdlc-assurance-demonstrator · Scope: repository root · Inspected baseline: `b84be8574587a0513f75135bd0cb361363388e83`.

## Scope and boundaries
Bounded project scope at the inspected revision. Do not infer production readiness or real-world deployment from a demonstrator, sample or prototype.

This is a first project-specific requirement set based on the previously inspected project scope and candidate source/test files. Existing design, implementation and test documents remain authoritative until requirements are baselined. No acceptance test was executed. Thresholds and intended use must be reviewed before assignment as binding requirements.

## Functional and architecturally significant requirements

| ID | Requirement (shall) | Priority | Acceptance scenario / expected observation | Status |
|---|---|---|---|---|
| REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-01 | Provide interactive risk/approval and CI-bypass scenarios | Must | Toggle a protected file change in demo; risk and required review change according to displayed policy. | UNKNOWN — run required |
| REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-02 | Demonstrate GSN defeater and evidence invalidation in synthetic cases | Must | Activate a defeater or stale evidence; simulated decision blocks. | UNKNOWN — run required |
| REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-03 | Clearly distinguish simulation from deployed CI and standards conformity | Must | Review each module and labels; no real approval or conformity assertion. | UNKNOWN — run required |
| REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-04 | The system shall reject or explicitly report inputs outside its documented schema, ranges or supported scope; no silent favorable default. | Must | Use empty, malformed and out-of-domain fixtures at the entry boundary; derive an explicit invalid/unknown outcome and preserve valid controls. | UNKNOWN |
| REQ-AGENT-SDLC-ASSURANCE-DEMONSTRATOR-05 | The system shall preserve sufficient provenance for repeatable assessment: input/version/configuration, applicable rules and outcome linked to the tested revision. | Must | Run one documented scenario at a recorded revision twice; compare outputs or declare the stochastic tolerance, and report missing evidence. | UNKNOWN |

## Quality requirements and verification

The complementary [QUALITY_MODEL.md](QUALITY_MODEL.md) defines project-relevant quality scenarios, metric/target, architecture concern and evidence obligations. Mandatory quality gates may not be offset by unrelated strengths. Candidate test files are evidence leads only, not passed tests. For quantitative performance targets, establish workload and baseline before approving a numerical threshold; record UNKNOWN until approved.

## Evidence sources and traceability
- [README.md](README.md)
- [index.html](index.html)

## Review gate
Owner confirms intended use, scope, stakeholders, interfaces and exclusions; independently review consistency, traceability and testability. Review all changes against any existing technical specification; reconcile conflicts before promotion. Assign an implementation/test owner and retain exact test commands, observed values and the outcome for each ID. A missing result remains UNKNOWN.
