# Q80 / SPAMR tool qualification assessment V1 — agent-sdlc-assurance-demonstrator

2027-01-01 · **Evidence baseline** `85f7deb0bca7d2e1023e4a5f839f912105db3d2a` (main). [Q80 SPAMR plan](https://github.com/cigdemavci/lab-project-maturity-assessment/blob/main/16_Q80_SPAMR_PRE_COMPLETION_ASSURANCE_PLAN.md) · [portfolio register](https://github.com/cigdemavci/lab-project-maturity-assessment/blob/main/18_Q80_TOOL_QUALIFICATION_PORTFOLIO_REGISTER.md) · [upstream defects](https://github.com/cigdemavci/lab-project-maturity-assessment/blob/main/17_Q80_SPAMR_TOOL_DEFECT_INTELLIGENCE_REGISTER.md).

**Scope:** Implementation observed. Sources: fresh Git tree and 184 fetched manifest/config/README documents portfolio-wide; previous selected code SHA compared with current Git tree (all 109 unchanged). Direct declarations do not prove resolved installation; local environment separate from deployment; no full GitHub CI log capture or transitive SBOM. Workflow tags, README claims and ranges not exact versions. Test fixture results are narrow shared local evidence, not per-project full pipeline qualification or permission to release.

## 1. Tool and version inventory

| Tool / dependency | Version / selector | Evidence class | Revision-pinned evidence |
|---|---|---|---|
| python | 3.12.16 (local V2/qualification execution) | local observed; V2 suite runner; not target CI pin | [tests/test_architecture_contracts_v2.py](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/85f7deb0bca7d2e1023e4a5f839f912105db3d2a/tests/test_architecture_contracts_v2.py) |
| unittest | CPython 3.12.16 (local V2/qualification execution) | local observed; actual V2 runner | [tests/test_architecture_contracts_v2.py](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/85f7deb0bca7d2e1023e4a5f839f912105db3d2a/tests/test_architecture_contracts_v2.py) |
| node | 24.24.0 (local V2/qualification execution) | local observed; Node syntax or public core fixture; no native coverage performed | [tests/test_architecture_contracts_v2.py](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/85f7deb0bca7d2e1023e4a5f839f912105db3d2a/tests/test_architecture_contracts_v2.py) |
| playwright | UNKNOWN (browser execution tool candidate) | qualification required; browser workflows if applicable; local launch blocked | [ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY.md](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/85f7deb0bca7d2e1023e4a5f839f912105db3d2a/ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY.md) |
| java | 21.0.13.1 (local qualification only) | local alternative; source launcher not original Android Gradle build | [tests/test_architecture_contracts_v2.py](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/85f7deb0bca7d2e1023e4a5f839f912105db3d2a/tests/test_architecture_contracts_v2.py) |
| git | 2.56.1 (local qualification only) | development tool; GitHub tree inventory exact commit; no production Git pin | [ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY.md](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/85f7deb0bca7d2e1023e4a5f839f912105db3d2a/ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY.md) |

**No direct explicit manifest/CI version record found in scanned configuration/README.** Runtime and analyzer versions remain UNKNOWN unless locally observed above. Do not silently adopt the local versions as production pins.

## 2. Known defect and limitation applicability

| Tool | Published record | Local / declared version relation, feature and qualification disposition |
|---|---|---|
| python | [TBUG-018](https://github.com/python/cpython/issues/136442) | unittest setup exception classification; exact local 3.12.16 confirmed, other runtime selectors unresolved; review exact resolved version, execution mode and feature before applicability decision |
| unittest | [TBUG-018](https://github.com/python/cpython/issues/136442) | TQ-UT-02 FAIL on local 3.12.16; setup error not false PASS but no-tests exit 5 must not be whitelisted; local V2 runner exposure to exit-code classification; project issue not established |
| node | [TBUG-001](https://github.com/nodejs/node/issues/66860) | native multiprocess coverage failure on local 24.24.0; CI node 22 or other patch not established; syntax and assertions still separate; native coverage use not established; do not adopt affected merge |
| playwright | [TBUG-031](https://github.com/microsoft/playwright/issues/42506) | 1.62.0 Edge 152 persistent profile report; bundled Chromium differs; local browser missing; review exact resolved version, execution mode and feature before applicability decision |
| git | [TBUG-023](https://github.com/git/git/blob/master/Documentation/RelNotes/2.37.0.adoc) | historical pathspec bug fixed in 2.37; local 2.56.1 not known affected by this record; review exact resolved version, execution mode and feature before applicability decision |

Other tools/dependencies not covered by the screened public records remain UNKNOWN, not free of defects or vulnerabilities. Exact CVE/advisory version and transitive reachability scan still required where applicable. Public report does not establish a local SPR/NCR.

## 3. Qualification execution evidence

| Tool / observed local version | Control ID | Local verdict | Evidence scope and portability |
|---|---|---|---|
| python / 3.12.16 | TQ-PY-01 | PASS | syntax compiler only; same local V2 environment evidence, not target CI |
| unittest / CPython 3.12.16 | TQ-UT-01 | PASS | assertion pass/fail; same local V2 environment evidence, not target CI |
| unittest / CPython 3.12.16 | TQ-UT-02 | FAIL | CPython #136442; classification flaw, not false PASS by itself; same local V2 environment evidence, not target CI |
| unittest / CPython 3.12.16 | TQ-UT-03 | PASS | zero collection; same local V2 environment evidence, not target CI |
| node / 24.24.0 | TQ-NODE-01 | PASS | JS syntax checker; same local V2 environment evidence, not target CI |
| node / 24.24.0 | TQ-NODE-02 | PASS | assertion pass/fail; same local V2 environment evidence, not target CI |
| playwright / 1.62.0; Chromium executable missing | TQ-BROWSER-01 | BLOCKED | offline in-memory page; missing browser is BLOCKED; local candidate only, target version/config not qualified |
| java / 21.0.13.1 | TQ-JAVA-01 | PASS | source launcher/JDK capability; not Android Gradle; local candidate only, target version/config not qualified |
| git / 2.56.1 | TQ-GIT-01 | PASS | local diff/tree path oracle, no remote operations; local candidate only, target version/config not qualified |
| Node.js native coverage / 24.24.0 | TQ-NODE-03 | FAIL | Proposed gate risk; native merge not proven used by this project; keep blocked before adoption |

## 4. Completion recommendation

**HOLD / NOT FULLY QUALIFIED**. Mandatory gating tooling requires exact resolved versions, tool/config qualification and independent review; local PASS is narrow control evidence only. Local shared probes: 7 PASS, 1 FAIL, 1 BLOCKED. No configured coverage gate changed, no product test or issue closed. For blocked/unknown tool versions resolve per-project lock, CI run provenance, OS/browser/JDK build; reproduce relevant defect patterns and positive/negative/error controls, capture raw report and independent review. For local confirmed limitations, apply compensating control or pin independently validated fixed release; record impact and rerun affected measurements. See [execution log and harness](https://github.com/cigdemavci/lab-project-maturity-assessment/blob/main/tool_qualification/qualification_results.json).
