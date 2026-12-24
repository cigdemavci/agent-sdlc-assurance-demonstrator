# Process implementation and evidence plan

**2026-12-24 | Change proposal | Approval pending**

[Process tailoring](../../PROCESS_TAILORING.md) · [Executable control manifest](../../lab_checks/control.json) · [Workflow](../../.github/workflows/lab-process-conformance.yml)

Scope: Public interactive teaching demonstrator for risk gates and assurance.

Phase gate: Check every displayed scenario and UI interaction; demo results are illustrative, not executed assurance gates.

| Control / deliverable | Concrete implementation or residual gap |
|---|---|
| Governance & configuration | Issue → scope/risk review → PR → independent approval, then baseline revision. No approval inferred. |
| Requirements/design | Review selected evidence files in the manifest against scope; missing artifacts are not claimed complete. |
| Verification | Browser smoke checks exercise existing UI controls and fail on page errors; no scientific experiment or production claim. |
| Evidence & trace | CI exact commit and run, test results, reviewer decision, issue or SPR reference. File presence is not substantive validation. |
| Release/operations | No production or deployment change; staging, rollback and release acceptance when selected by phase. |
| Human approval / merge gate | Default branch reported unprotected. Set required check contexts shown below only after successful runs; independent review and no bypass. |

## Check contexts to verify before enforcing

- Lab process - evidence
- Lab process - browser

## Unclosed obligations

- Review missing selected-process evidence and open a scoped issue/SPR for each material gap; prioritize risks and dependencies.
- Add regression tests for each confirmed defect, with failing reproduction and passing fix; no historical defect is asserted by a new invariant.
- Verify actual merge enforcement in repository settings, independent human approval, and check contexts.
- For research: preserve original scope, experiment protocol, reproducible evidence and claim limits.
