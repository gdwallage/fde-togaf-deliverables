# FDE-A-08

*Executive Summary & Investment Decision Briefing*

*Phase A — Architecture Vision — Executive Briefing (Phase A)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Executive Briefing (Phase A) |
| **Phase** | Phase A — Architecture Vision |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Purpose and Provenance

Bridges the deep technical Low-Level Designs and Solution Building Blocks with the strategic business case, for an audience that needs the verdict and the risk picture, not the full 109-document repository. Synthesises an executive-level review conducted against the repository as of 23 July 2026, cross-checked here against the underlying documents rather than accepted at face value — consistent with the verification discipline applied throughout this project.

## 2. Standards and Compliance — Confirmed

- TOGAF Standard, 10th Edition governs the overall ADM structure, with Phases B/C/D kept strictly design-agnostic and named solutions confined to Phase E/F (Architecture Standards Catalog, FDE-PRE-05)
- ISO/IEC/IEEE 42010 (architecture description), ISO/IEC 27001 (information security), and ISO/IEC 42001 (AI Management System — bias, hallucination, societal impact, beyond 27001's CIA scope) all confirmed as the current, correct standard set — an earlier incorrect reference to “ISO 40001” was identified and corrected during the project, not carried forward
- Data entities grounded in BIAN (8 of 10 use cases), ACORD (insurance claims triage), and ISO 20022 (financial messaging), per the Data Entity/Data Component Catalog (FDE-C-DATA-CAT-01)

## 3. Business Vision and Commercial Positioning — Confirmed

Strategic goal: a repeatable, air-gapped AI appliance capable of passing a rigorous vendor security assessment (informally, a ~900-question benchmark tracing to the Shared Assessments SIG Core/Detail scope) inside a client's own meeting room, reframing the hardware from an unmanaged vendor asset into something closer to a physically vetted, custody-controlled agent — directly targeting the primary sales barrier for agentic AI in GCC banking (Architecture Vision, FDE-A-01).

- Commercial positioning: complementary to, not competing with, an adjacent supplier AI offering, with an explicit capability boundary maintained

## 4. Technical Efficacy — Confirmed

| **Area** | **Status** |
| --- | --- |
| Hardware | standard desktop tower freestanding tower + single workstation-class GPU (72 to 96 GB, ECC) (96GB ECC), ~£14,200 — corrected from an earlier discarded dual-GPU rack-chassis design that violated the freestanding principle (FDE-E-SBB-01 v0.2) |
| Data sanitisation | Read-only container root filesystems + tmpfs-only session state, giving a structural (not policy-based) wipe guarantee, layered with disk-level cryptographic erase/physical surrender |
| Boundary control | The Data Integration Layer (FDE-F-LLD-01) — a bespoke inline component enforcing allow-list, audit logging, and PII/guardrail governance on all traffic in both connectivity modes, independently confirmed to have no bypass path (TDA review, FDE-F-LLD-02 §1) |
| Model serving | Self-hosted vLLM, sole target of LiteLLM routing, no cloud fallback path configured by design |
| Orchestration | Core Application (FDE-F-LLD-02) now designed — the persona/workflow layer that ties all 30 infrastructure SBBs into an actual working tool, not yet prototyped or estimated |

## 5. Executive Decision Points

| **Decision** | **Status** |
| --- | --- |
| Hardware purchase order (~£14,200) | AUTHORISED to proceed this week, against the corrected single-GPU tower spec (FDE-E-SBB-01 v0.2) — a written supplier quote remains the prerequisite step before the PO is placed |
| Model licensing legal review (Llama/Mistral/Qwen candidate families) | MANDATED to expedite — remains the single largest gate before any Golden Image can ship with a real model checkpoint |
| UI/UX technical spike (xyflow RTL rendering) | AUTHORISED — independently verified as a real, currently unresolved upstream issue (GitHub xyflow/xyflow #3116, #4093), not a hypothetical risk |
| Resource-budget validation | MANDATED, elevated to High priority — cumulative footprint of 30 SBBs (including Langfuse's 3 net-new dependencies: ClickHouse, Redis, MinIO) against the single-tower hardware has not yet been validated |

## 6. Overall Assessment

The architectural foundation is sound and internally consistent across 109 documents, with a demonstrated pattern of catching and correcting real errors (hardware form factor, acoustic requirement overreach, a stale build-script regression, terminology corrections) rather than letting them propagate. The project has moved from architecture description to actual designed-but-unbuilt engineering (the Core Application, the Data Integration Layer) — this is the appropriate next phase of risk, not a red flag: on paper, well-reasoned; on hardware, unproven. Recommend proceeding with the authorised hardware order and legal review in parallel with prototyping the two flagged high-risk engineering items (conditional-edge translation, xyflow RTL) before committing to a final build timeline.

**OPEN ITEM:** *This briefing synthesises, and is subordinate to, the underlying documents it references (Architecture Vision, Architecture Risk Register, Master Delivery Plan, the two LLDs). Where any future update conflicts with this summary, the underlying document is authoritative, not this briefing.*
