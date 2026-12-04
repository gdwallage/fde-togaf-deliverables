# FDE-PRE-07

*Architecture Decision Log*

*Preliminary Phase — Governance Log*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Decision Log |
| **Phase** | Preliminary Phase |
| **Version** | 0.1 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Records architecture decisions, their rationale and status so that later reviewers can trace why the design is as it is.

| ID | Decision | Rationale | Status | Revisit trigger |
| --- | --- | --- | --- | --- |
| DEC-001 | Use the Supplier's own agentic workflow studio as the base platform, with an offline appliance profile | Owned IP, no licence constraint, already provides workflow, human review, evaluation and promotion | Proposed | Spike results (G2) |
| DEC-002 | Add a governed agent harness layer (offload, deferred tools, compaction, isolated sub-agents, per-tool approval, instruction-only skills) informed by an open-source harness | Bounded AI behaviour is a core accreditation claim | Proposed | G2 |
| DEC-003 | Defer sandboxed code execution and code-mode tooling | Increases attack surface; not needed for first accreditation | Accepted | Client demand |
| DEC-004 | Spikes decide workflow checkpointing engine, observability stack and guardrail stack | Evidence over preference | Open | G2 |
| DEC-005 | Reference hardware class: single workstation-class GPU (72 to 96 GB, ECC) in a tower in a transit case | Meets 7B–70B local model needs at £4k–£15k class; portable; auditable | Proposed | Quote and benchmark |
| DEC-006 | No fixed external deadline; gate-based plan | Calendar driver lapsed; quality and assurance drive readiness | Accepted | New event driver |
| DEC-007 | Phases B–D technology-neutral; products only in Phase E/F and annex | Architecture/design separation principle | Accepted | None |
| DEC-008 | Assurance case structure with six sub-claims and evidence ladder | Gives accreditors a decision framework | Proposed | Accreditor feedback |
| DEC-009 | Cross-border transfer treated as conditional, not prohibited, under PDPL; appliance stays local-only by design | Simplest compliant posture | Accepted | Counsel review |
| DEC-010 | Documents are client- and supplier-generic; specifics held in customisation pack | Reuse across engagements | Accepted | None |
