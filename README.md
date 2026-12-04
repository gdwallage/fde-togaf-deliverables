# Frontier Deployment Engine — TOGAF® Deliverables (Generic Edition)

A complete, client- and supplier-generic Enterprise Architecture deliverable suite structured around **The TOGAF® Standard, 10th Edition**, covering Preliminary through Phase E/F plus illustrative Phase E reference code prototypes.

> **Generic Role Labels:** `"Supplier"` and `"Client"` are used throughout as generic role labels. See `01_Phase_A_Architecture_Vision/FDE-A-10_Customisation-Guide.docx` for instructions on tailoring the suite to a specific organisation or engagement.

## Repository Structure

| Folder | ADM Phase / Scope | Contents |
|---|---|---|
| [`00_Preliminary_and_Indexes/`](00_Preliminary_and_Indexes/) | Preliminary & Indexes | 9 deliverables: Architecture Principles (`PRE-01`), Organisational Model (`PRE-02`), Tailored Architecture Framework (`PRE-03`), Request for Architecture Work (`PRE-04`), Standards Catalog (`PRE-05`), Repository Definition (`PRE-06`), Decision Log (`PRE-07`), Document Index (`IDX-01`), and Document Hierarchy Map (`IDX-02`) |
| [`01_Phase_A_Architecture_Vision/`](01_Phase_A_Architecture_Vision/) | Phase A — Architecture Vision | 12 deliverables: Architecture Vision (`A-01`), Statement of Architecture Work (`A-02`), Capability Assessment (`A-03`), Communications Plan (`A-04`), Stakeholder Map (`A-05`), Architecture Risk Register (`A-06`), Motivation Catalog (`A-07`), Executive Summary & Investment Briefing (`A-08`), Assurance Passport (`A-09`), Customisation Guide (`A-10`), Requirements Catalog (`AB-01`), and Diagram Catalogue (`DIAG-00`) |
| [`02_Phase_B_Business_Architecture/`](02_Phase_B_Business_Architecture/) | Phase B — Business Architecture | 27 deliverables: Business Architecture baseline (`B-00`), catalogs (`CAT-01` to `CAT-07`), matrices (`MAT-01` to `MAT-02`), diagrams (`DIA-02`, `DIA-04` to `DIA-06`, `DIA-08`), Operating Model Canvas (`OMC-01`), Level-3 Process Decomposition (`PROC-01`), Lifecycle & Engagement runbooks (`LIFE-01` to `LIFE-03`), Operational Manuals (`MAN-01` to `MAN-06`), and Governance Pack (`SALES-01`) |
| [`03_Phase_C_Data_Architecture/`](03_Phase_C_Data_Architecture/) | Phase C — Data Architecture | 7 deliverables: Data Entity/Component Catalog (`CAT-01`), Data matrices (`MAT-01` to `MAT-02`), and Data diagrams (`DIA-01` to `DIA-04`) |
| [`04_Phase_C_Application_Architecture/`](04_Phase_C_Application_Architecture/) | Phase C — Application Architecture | 14 deliverables: Application Portfolio & Interface Catalogs (`CAT-01` to `CAT-02`), Application matrices (`MAT-01` to `MAT-04`), and Application diagrams (`DIA-01` to `DIA-08`) |
| [`05_Phase_D_Technology_Architecture/`](05_Phase_D_Technology_Architecture/) | Phase D — Technology Architecture | 9 deliverables: Technology Standards & Portfolio Catalogs (`CAT-01` to `CAT-02`), Technology matrices (`MAT-01` to `MAT-02`), and Technology diagrams (`DIA-01` to `DIA-05`) |
| [`06_Phase_E_F_Solutions_and_Planning/`](06_Phase_E_F_Solutions_and_Planning/) | Phases E & F — Solutions & Planning | 22 deliverables: Agent Harness Layer (`E-HAR-01`), Reference Implementation Annex (`E-REF-01`), Solution Building Blocks (`E-SBB-12` to `E-SBB-27` including FastAPI, Event Triggers, Local OCR, MCP Tool Calling, OpenTelemetry, G-Eval, React SPA, Temporal, LangGraph, Neo4j, UX/UI, Presidio, NeMo Guardrails, LiteLLM, Langfuse, Prometheus), and Master Delivery Plan (`PLAN-01`) |
| [`08_Reference_Code/`](08_Reference_Code/) | Phase E — Reference Code | 5 illustrative prototypes: `sample-workflow.bpmn`, `conditional_edge_prototype.py`, `ActivityQueueMonitor.tsx`, `PersonaBuilder.tsx`, and `demo_styles.css` |

## Release Notes (v0.2)

See [`README_and_Change_Log.md`](README_and_Change_Log.md) for the full release summary and caveats:

- Fully client- and supplier-generic across Phases A–D; Phase E Solution Building Blocks (`FDE-E-SBB-*`) and `FDE-E-REF-01` retain informative reference technology choices.
- Gate-based Master Delivery Plan (`G0` to `G4`).
- Hardware specified as a class (single workstation-tower GPU, 72–96 GB with ECC).
- Added Assurance Passport (`A-09`), Customisation Guide (`A-10`), Repository Definition (`PRE-06`), Decision Log (`PRE-07`), Agent Harness Layer (`E-HAR-01`), and Reference Implementation Annex (`E-REF-01`).

## Caveats

- Regulatory clause numbers are unverified and require legal sign-off before external use.
- Documents referenced in the master index but absent from the source set (e.g. `FDE-E-SBB-01` to `11`, `28` to `30`, and Phase F/G items) are not included.
- Phase E SBB text and diagrams-in-text should be reviewed against target harness and spike outcomes before implementation.

## Licence & Trademarks

Personal work by Gary Wallage, prepared under an Open Group licence for The TOGAF® Standard. See [`LICENSE`](LICENSE) for repository licensing terms.

TOGAF® is a registered trademark of The Open Group. Not endorsed by The Open Group.
