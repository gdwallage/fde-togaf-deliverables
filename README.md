# Frontier Deployment Engine — TOGAF® 10 Enterprise Architecture Deliverable Suite (Generic Edition)

> **Author & Owner:** Gary Wallage · **Licence:** Proprietary — All Rights Reserved ([`LICENSE`](LICENSE)). Viewing and evaluation only; licensed use by Gary Wallage only. Prepared under Gary Wallage's licence from The Open Group.

A comprehensive, client- and supplier-generic **Enterprise Architecture Repository** built to **The TOGAF® Standard, 10th Edition** for the **Frontier Deployment Engine (FDE)** — a **portable, accreditable agentic AI appliance for regulated financial institutions**.

The repository contains **100 structured Markdown (`.md`) architecture deliverables** spanning Preliminary through Phases E & F (converted from the original Word deliverable set for direct viewing and diffing on GitHub), plus **5 illustrative Phase E reference code prototypes** (BPMN workflow, LangGraph conditional routing, and React UI components).

> **Generic Role Labels:** `"Supplier"` and `"Client"` are used throughout as generic role labels. Start with [`01_Phase_A_Architecture_Vision/FDE-A-10_Customisation-Guide.md`](01_Phase_A_Architecture_Vision/FDE-A-10_Customisation-Guide.md) to tailor the suite to a specific client or engagement.

---

## Architecture Overview & ADM Coverage

```mermaid
flowchart TB
    PRE["00 Preliminary & Indexes\n9 Deliverables\nPrinciples · EA Org · Tailored Framework\nRFAW · Standards · Repository · Decision Log"]
    PA["01 Phase A — Architecture Vision\n12 Deliverables\nVision · SOW · Capabilities · Stakeholders\nRisk Register · Assurance Passport · Requirements"]
    PB["02 Phase B — Business Architecture\n27 Deliverables\nOperating Model · L3 Processes · Catalogs\nMatrices · Diagrams · Ops Manuals · Governance"]
    PCD["03 Phase C — Data Architecture\n7 Deliverables\nData Catalog · Matrices · Dissemination,\nSecurity, Migration & Lifecycle Diagrams"]
    PCA["04 Phase C — Application Architecture\n14 Deliverables\nApp Portfolio & Interface Catalogs\nMatrices · Communication & Migration Diagrams"]
    PD["05 Phase D — Technology Architecture\n9 Deliverables\nTech Standards & Portfolio · Workstation Tower\n(Single 72–96 GB ECC GPU Class)"]
    PEF["06 Phases E & F — Solutions & Planning\n22 Deliverables\nAgent Harness Layer · 16 SBBs (FastAPI, Temporal,\nLangGraph, Neo4j, MCP, LiteLLM, Presidio, NeMo)\nGate-Based Master Delivery Plan (G0–G4)"]
    CODE["08 Reference Code\n5 Illustrative Prototypes\nBPMN · Python (LangGraph) · React TSX · CSS"]

    PRE --> PA --> PB
    PB --> PCD & PCA
    PCD & PCA --> PD --> PEF --> CODE
```

### Target Appliance & Reference Stack Highlights
- **Hardware Class:** Single workstation-tower GPU (72–96 GB VRAM with ECC), designed for portable, on-premises / air-gappable deployment in regulated environments (prior dual-GPU design documented as discarded in the Decision Log).
- **Agent Harness & Orchestration:** Model-agnostic Agent Harness Layer (`FDE-E-HAR-01`), **Temporal** durable workflow execution (`E-SBB-19`), **LangGraph** stateful agent graphs (`E-SBB-20`), **FastAPI** backend (`E-SBB-12`), **MCP Tool Calling** (`E-SBB-15`), **Event Triggers** (`E-SBB-13`), and **LiteLLM Gateway** (`E-SBB-25`).
- **Data, Knowledge & Ingestion:** **Neo4j** knowledge graph (`E-SBB-21`) and **Local OCR Engine** (`E-SBB-14` & synthetic test results `E-SBB-14A`).
- **Safety, Compliance & Observability:** **Microsoft Presidio** PII redaction (`E-SBB-23`), **NVIDIA NeMo Guardrails** (`E-SBB-24`), **G-Eval** automated evaluation (`E-SBB-17`), **OpenTelemetry** (`E-SBB-16`), **Langfuse** LLM tracing (`E-SBB-26`), and **Prometheus** metrics (`E-SBB-27`).
- **User Experience:** **React SPA Frontend** (`E-SBB-18`), UX/UI Design Specification (`E-SBB-22`), **Persona Builder** (`E-SBB-22A`), and **Activity Queue Monitor** (`E-SBB-22B`).
- **Delivery Governance:** Gate-based **Master Delivery Plan** (`FDE-PLAN-01`, Gates **G0–G4**), **Assurance Passport** (`FDE-A-09`), and **NIST SP 800-88 Rev. 2** / **PDPL** conditional-transfer requirements.

---

## Repository Structure & Deliverable Catalogue

### [`00_Preliminary_and_Indexes/`](00_Preliminary_and_Indexes/) — 9 Deliverables
- `FDE-IDX-01_Document-Index.md` — Master Architecture Repository Document Index
- `FDE-IDX-02_Document-Hierarchy-Map.md` — Document Hierarchy & Dependency Map
- `FDE-PRE-01_Architecture-Principles.md` — Architecture Principles (including `AP-04` Agent Harness)
- `FDE-PRE-02_Organizational-Model-for-EA.md` — Organisational Model for Enterprise Architecture
- `FDE-PRE-03_Tailored-Architecture-Framework.md` — Tailored TOGAF 10 Architecture Framework
- `FDE-PRE-04_Request-for-Architecture-Work.md` — Request for Architecture Work (RFAW v2)
- `FDE-PRE-05_Architecture-Standards-Catalog.md` — Architecture Standards Catalog
- `FDE-PRE-06_Architecture-Repository-Definition.md` — Architecture Repository Definition
- `FDE-PRE-07_Decision-Log.md` — Architecture Decision Log (ADR register)

### [`01_Phase_A_Architecture_Vision/`](01_Phase_A_Architecture_Vision/) — 12 Deliverables
- `FDE-A-01_Architecture-Vision.md` · `FDE-A-02_Statement-of-Architecture-Work.md` · `FDE-A-03_Capability-Assessment.md`
- `FDE-A-04_Communications-Plan.md` · `FDE-A-05_Stakeholder-Map.md` · `FDE-A-06_Architecture-Risk-Register.md`
- `FDE-A-07_Motivation-Catalog.md` · `FDE-A-08_Executive-Summary-Investment-Briefing.md` · `FDE-A-09_Assurance-Passport.md`
- `FDE-A-10_Customisation-Guide.md` · `FDE-AB-01_Requirements-Catalog.md` · `FDE-DIAG-00_Diagram-Catalogue.md`

### [`02_Phase_B_Business_Architecture/`](02_Phase_B_Business_Architecture/) — 27 Deliverables
- **Core & Operating Model:** `FDE-B-00_Business-Architecture.md`, `FDE-B-OMC-01_Operating-Model-Canvas.md`, `FDE-B-PROC-01_Level3-Business-Process-Decomposition.md`, `FDE-B-SALES-01_Governance-Pack.md`
- **Catalogs (`CAT-01` to `CAT-07`):** Organization/Actor, Driver/Goal/Objective, Role, Business Service/Function, Location, Process/Event/Control/Product, Contract/Measure
- **Matrices (`MAT-01` to `MAT-02`):** Business Interaction, Actor/Role
- **Diagrams (`DIA-02`, `DIA-04` to `DIA-06`, `DIA-08`):** Business Service/Information, Product Lifecycle, Business Use-Case, Organization Decomposition, Event
- **Lifecycle & Operational Manuals (`LIFE-01` to `LIFE-03`, `MAN-01` to `MAN-06`):** Lifecycle Process Architecture, Engagement Build/Breakdown Runbook, Extended Engagement Operations, User Manual, Hardware Installation, First Software Install, Monitoring & Audit, Decommissioning, and Configuration Guides

### [`03_Phase_C_Data_Architecture/`](03_Phase_C_Data_Architecture/) — 7 Deliverables
- `FDE-C-DATA-CAT-01_Data-Entity-Data-Component-Catalog.md`
- Matrices: Data Entity/Business Function (`MAT-01`), Application/Data (`MAT-02`)
- Diagrams: Data Dissemination (`DIA-01`), Data Security (`DIA-02`), Data Migration (`DIA-03`), Data Lifecycle (`DIA-04`)

### [`04_Phase_C_Application_Architecture/`](04_Phase_C_Application_Architecture/) — 14 Deliverables
- Catalogs: Application Portfolio (`CAT-01`), Interface (`CAT-02`)
- Matrices: Application/Organization (`MAT-01`), Role/Application (`MAT-02`), Application/Function (`MAT-03`), Application Interaction (`MAT-04`)
- Diagrams: Application Communication (`DIA-01`), User Location (`DIA-02`), Use-Case (`DIA-03`), Enterprise Manageability (`DIA-04`), Process/Application Realization (`DIA-05`), Software Engineering (`DIA-06`), Application Migration (`DIA-07`), Software Distribution (`DIA-08`)

### [`05_Phase_D_Technology_Architecture/`](05_Phase_D_Technology_Architecture/) — 9 Deliverables
- Catalogs: Technology Standards (`CAT-01`), Technology Portfolio (`CAT-02`)
- Matrices: Technology/Business Function (`MAT-01`), Application/Technology (`MAT-02`)
- Diagrams: Environments & Locations (`DIA-01`), Platform Decomposition (`DIA-02`), Processing (`DIA-03`), Networked Computing/Hardware (`DIA-04`), Communications Engineering (`DIA-05`)

### [`06_Phase_E_F_Solutions_and_Planning/`](06_Phase_E_F_Solutions_and_Planning/) — 22 Deliverables
- **Architecture & Planning:** `FDE-E-HAR-01_Agent-Harness-Layer.md`, `FDE-E-REF-01_Reference-Implementation-Annex.md`, `FDE-PLAN-01_Master-Delivery-Plan.md`
- **Solution Building Blocks (`E-SBB-12` to `E-SBB-27`):** FastAPI Backend, Event Triggers, Local OCR Engine (+ Synthetic Test Results `14A`), MCP Tool Calling, OpenTelemetry, G-Eval, React SPA Frontend, Temporal, LangGraph, Neo4j, UX/UI Design Spec (+ Persona Builder `22A` & Activity Queue Monitor `22B`), Presidio, NeMo Guardrails, LiteLLM Gateway, Langfuse, Prometheus

### [`08_Reference_Code/`](08_Reference_Code/) — 5 Illustrative Phase E Prototypes
| File | Purpose |
|---|---|
| [`sample-workflow.bpmn`](08_Reference_Code/sample-workflow.bpmn) | Illustrative BPMN 2.0.2 agentic workflow definition |
| [`conditional_edge_prototype.py`](08_Reference_Code/conditional_edge_prototype.py) | Python prototype demonstrating conditional routing in an agent graph |
| [`ActivityQueueMonitor.tsx`](08_Reference_Code/ActivityQueueMonitor.tsx) | React/TypeScript prototype for monitoring queued agent activities (`E-SBB-22B`) |
| [`PersonaBuilder.tsx`](08_Reference_Code/PersonaBuilder.tsx) | React/TypeScript prototype for configuring agent personas (`E-SBB-22A`) |
| [`demo_styles.css`](08_Reference_Code/demo_styles.css) | Companion stylesheet for the UI prototypes |

---

## Release Notes & Caveats (v0.2)

See [`README_and_Change_Log.md`](README_and_Change_Log.md) for the complete change log:
- Regulatory clause numbers are unverified and require legal sign-off before external deployment.
- Documents referenced in `FDE-IDX-01` that are not part of this release (e.g. `FDE-E-SBB-01` to `11`, `28` to `30`, and Phase F/G items) are intentionally omitted.
- Phase E SBBs and diagrams-in-text should be validated against target harness and spike outcomes prior to build.

---

## Licence & Ownership

**Copyright © 2026 Gary Wallage. All Rights Reserved.**

This repository and all of its contents are **proprietary** and **not open-source or freeware**. Publication on GitHub is for viewing and evaluation only. Any operational, commercial, organisational, or derivative use requires an express written licence from **Gary Wallage**. See [`LICENSE`](LICENSE) for full terms.

TOGAF® is a registered trademark of The Open Group. Prepared under Gary Wallage's licence from The Open Group. Not endorsed by The Open Group.
