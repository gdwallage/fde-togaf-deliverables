# DOCUMENT INDEX

*Frontier Deployment Engine*

*Architecture Repository — Master Index, TOGAF Standard 10th Edition*

| Field | Value |
| --- | --- |
| **Project Name** | Frontier Deployment Engine |
| **Document Purpose** | Single entry point listing every document in the architecture repository, produced and planned |
| **Prepared By** | Lead Enterprise Architect |
| **Document Version** | 1.9 (Draft) |
| **Document Date** | 26 November 2026 |
| **Companion Document** | Document Hierarchy & Traceability Map v0.1 (status/rationale detail per artefact) |

## 1. How to Use This Index

This index lists every document in the Frontier Deployment Engine architecture repository in one place, in TOGAF phase order. “Produced” means the document exists and has been delivered; “Planned” means it is scoped (per the Document Hierarchy & Traceability Map) but not yet drafted. Document IDs are stable references — use them in cross-references rather than document titles, which may be revised between versions.

Phases B, C, and D are strictly design-agnostic architecture (categories, standards, structural relationships). Phases E and F contain the specific, named solution and its implementation sequencing. This separation is deliberate — see the Document Hierarchy & Traceability Map §1 for the governing rationale.

## 2. Preliminary Phase & Governing Documents

### 2.1 Preliminary Phase

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-PRE-01 | Architecture Principles | Principles Catalog | v0.2 | Produced |
| FDE-PRE-02 | Organizational Model for Enterprise Architecture | Governance Model | v0.1 | Produced |
| FDE-PRE-03 | Tailored Architecture Framework | Framework Definition | v0.1 | Produced |
| FDE-PRE-04 | Request for Architecture Work | Charter | v0.1 | Produced (reconstructed retrospectively) |
| FDE-PRE-05 | Architecture Standards Catalog | Catalog | v0.1 | Produced |

### 2.2 Phase A — Architecture Vision

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-A-01 | Architecture Vision | Vision Document | v0.3 | Produced |
| FDE-A-02 | Statement of Architecture Work | Governance Deliverable | v0.1 | Produced |
| FDE-A-03 | Capability Assessment | Assessment | v0.1 | Produced (first-pass; workshop scoring still recommended) |
| FDE-A-04 | Communications Plan | Plan | v0.1 | Produced |
| FDE-A-05 | Stakeholder Map | Analysis | v0.1 | Produced |
| FDE-A-06 | Architecture Risk Register | Risk Register | v0.1 | Produced — review at each major revision |
| FDE-A-07 | Motivation Catalog | Catalog (ArchiMate Motivation) | v0.1 | Produced |
| FDE-A-08 | Executive Summary & Investment Decision Briefing | Executive Briefing | v0.1 | Produced — bridges LLDs/SBBs to the business case; subordinate to underlying documents |

### 2.3 Requirements & Repository Governance

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-AB-01 | Requirements Catalog | Requirements Catalog | v0.4 | Produced |
| FDE-IDX-01 | Document Index (this document) | Repository Index | v0.3 | Produced |
| FDE-IDX-02 | Document Hierarchy & Traceability Map | Repository Index | v0.1 | Produced |
| FDE-PLAN-01 | Master Delivery Plan | Programme Plan | v0.1 | Produced |
| FDE-DIAG-00 | Diagram Catalogue (9 diagrams: D-01–D-09) | Diagram Set | v0.1 | Produced |

## 3. Phase B — Business Architecture

### 3.0 Operating Model

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-B-OMC-01 | Operating Model Canvas (POLISM) | Operating Model | v0.1 | Produced |
| FDE-B-PROC-01 | Level 3 Business Process Decomposition | Process Catalog | v0.1 | Produced |
| FDE-B-MAN-01 | Guide 3 — Access & Use (User Manual) | User Manual | v0.1 | Produced — text-only, screenshots pending the actual built UI (FDE-E-SBB-22) |
| FDE-B-MAN-02 | Guide 1 — Hardware Installation | User Guide | v0.1 | Produced |
| FDE-B-MAN-03 | Guide 2 — First Software Install (Golden Image Load & Container Startup) | User Guide | v0.1 | Produced — 16-step container start order across all 30 SBBs |
| FDE-B-MAN-04 | Guide 4 — Monitoring & Audit | User Guide | v0.1 | Produced |
| FDE-B-MAN-05 | Guide 5 — Decommissioning & Proving Safe Removal | User Guide | v0.1 | Produced |
| FDE-B-MAN-06 | Guide 6 — Configuration: Building Personas, Agents, Tasks, Data & Models | User Guide | v0.1 | Produced — closes the from-scratch configuration gap (Guide 3 covers demo narration of pre-built items only) |

### 3.1 Narrative Document

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-B-00 | Business Architecture (narrative) | ADD Chapter | v0.2 | Produced — supersedes into catalogs below over time |
| FDE-B-LIFE-01 | Lifecycle Process Architecture | Process Extension | v0.1 | Produced — solution-specific content to be re-split into Phase E/F |

### 3.2 Catalogs

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-B-CAT-01 | Organization/Actor Catalog | Catalog | — | Produced — content exists in FDE-B-00 §6 |
| FDE-B-CAT-02 | Driver/Goal/Objective Catalog | Catalog | — | Produced — content exists in FDE-B-00 §3 |
| FDE-B-CAT-03 | Role Catalog | Catalog | — | Produced |
| FDE-B-CAT-04 | Business Service/Function Catalog | Catalog | — | Produced — content exists in FDE-B-00 §7 |
| FDE-B-CAT-05 | Location Catalog | Catalog | — | Produced |
| FDE-B-CAT-06 | Process/Event/Control/Product Catalog | Catalog | — | Produced — partial in FDE-B-LIFE-01 |
| FDE-B-CAT-07 | Contract/Measure Catalog | Catalog | — | Produced |

### 3.3 Matrices

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-B-MAT-01 | Business Interaction Matrix | Matrix | — | Produced |
| FDE-B-MAT-02 | Actor/Role Matrix | Matrix | — | Produced |

### 3.4 Diagrams

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-B-DIA-01 | Business Footprint Diagram | Diagram | D-03 | Produced |
| FDE-B-DIA-02 | Business Service/Information Diagram | Diagram | — | Produced |
| FDE-B-DIA-03 | Functional Decomposition Diagram | Diagram | D-04 | Produced |
| FDE-B-DIA-04 | Product Lifecycle Diagram | Diagram | — | Produced — applicability TBC |
| FDE-B-DIA-05 | Business Use-Case Diagram | Diagram | — | Produced |
| FDE-B-DIA-06 | Organization Decomposition Diagram | Diagram | — | Produced |
| FDE-B-DIA-07 | Process Flow Diagram | Diagram | D-02 | Produced |
| FDE-B-DIA-08 | Event Diagram | Diagram | — | Produced |

## 4. Phase C — Data Architecture

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-C-DATA-CAT-01 | Data Entity/Data Component Catalog | Catalog | — | Produced — research complete (DATA-010) |
| FDE-C-DATA-MAT-01 | Data Entity/Business Function Matrix | Matrix | — | Produced |
| FDE-C-DATA-MAT-02 | Application/Data Matrix | Matrix | — | Produced |
| FDE-C-DATA-DIA-01 | Data Dissemination Diagram | Diagram | — | Produced |
| FDE-C-DATA-DIA-02 | Data Security Diagram | Diagram | — | Produced — overlaps Principles SP-01–05 |
| FDE-C-DATA-DIA-03 | Data Migration Diagram | Diagram | — | Produced — applicability TBC pre-launch |
| FDE-C-DATA-DIA-04 | Data Lifecycle Diagram | Diagram | — | Produced — content exists in FDE-B-LIFE-01 §6 |

## 5. Phase C — Application Architecture

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-C-APP-CAT-01 | Application Portfolio Catalog | Catalog | — | Produced — content exists (D-07) |
| FDE-C-APP-CAT-02 | Interface Catalog | Catalog | — | Produced |
| FDE-C-APP-MAT-01 | Application/Organization Matrix | Matrix | — | Produced |
| FDE-C-APP-MAT-02 | Role/Application Matrix | Matrix | — | Produced |
| FDE-C-APP-MAT-03 | Application/Function Matrix | Matrix | — | Produced |
| FDE-C-APP-MAT-04 | Application Interaction Matrix | Matrix | — | Produced |
| FDE-C-APP-DIA-01 | Application Communication Diagram | Diagram | — | Produced — partial in D-07/D-08 |
| FDE-C-APP-DIA-02 | Application and User Location Diagram | Diagram | — | Produced |
| FDE-C-APP-DIA-03 | Application Use-Case Diagram | Diagram | — | Produced — derivable from CTX-002 use cases |
| FDE-C-APP-DIA-04 | Enterprise Manageability Diagram | Diagram | — | Produced — re-split from Technology Architecture v0.1 |
| FDE-C-APP-DIA-05 | Process/Application Realization Diagram | Diagram | — | Produced |
| FDE-C-APP-DIA-06 | Software Engineering Diagram | Diagram | — | Produced |
| FDE-C-APP-DIA-07 | Application Migration Diagram | Diagram | — | Produced — applicability TBC pre-launch |
| FDE-C-APP-DIA-08 | Software Distribution Diagram | Diagram | — | Produced — re-split from Technology Architecture v0.1 |

## 6. Phase D — Technology Architecture (Design-Agnostic)

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-D-CAT-01 | Technology Standards Catalog | Catalog | v0.2 | Produced — sole authoritative Phase D architecture record (updated with two-mode network standard) |
| FDE-D-CAT-02 | Technology Portfolio Catalog | Catalog | v0.1 | Produced |
| FDE-D-MAT-01 | Technology/Business Function Matrix | Matrix | v0.1 | Produced |
| FDE-D-MAT-02 | Application/Technology Matrix | Matrix | v0.1 | Produced |
| FDE-D-DIA-01 | Environments and Locations Diagram | Diagram | v0.1 | Produced (specification) |
| FDE-D-DIA-02 | Platform Decomposition Diagram | Diagram | v0.1 | Produced (specification) — abstract companion to D-06 |
| FDE-D-DIA-03 | Processing Diagram | Diagram | v0.1 | Produced (specification) |
| FDE-D-DIA-04 | Networked Computing/Hardware Diagram | Diagram | v0.2 | Produced (specification) — updated for two connectivity modes |
| FDE-D-DIA-05 | Communications Engineering Diagram | Diagram | v0.1 | Produced |

**CORRECTION:** *FDE-D-00 (the original Technology Architecture v0.1/v0.2 narrative) has been RECLASSIFIED OUT of Phase D and renamed FDE-EF-REF-01 (see §7) — it names specific products (workstation-class GPU (72 to 96 GB, ECC), Ubuntu 24.04, vLLM) and per the core Architecture/Design rule (‘one design answers one architecture; one architecture can have many designs’), a document naming a specific design cannot itself be the architecture record. FDE-D-CAT-01 is now the sole authoritative Phase D artefact for technology standards.*

## 7. Phase E — Opportunities & Solutions

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-EF-REF-01 | Reference Solution Narrative (formerly “Technology Architecture”) | Solution Design (reclassified) | v0.2 | Produced — reclassified from Phase D |
| FDE-E-SBB-01 | Compute & Hardware | Solution Design | v0.2 | Produced — standard tower chassis and one workstation-class GPU (corrected from a discarded rack-chassis error) |
| FDE-E-SBB-02 | Software Stack (overview) | Solution Design | v0.1 | Produced |
| FDE-E-SBB-03 | PostgreSQL (application) | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-04 | Ubuntu Server 24.04.4 | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-05 | NVIDIA Driver + CUDA | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-06 | NVIDIA Container Toolkit | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-07 | Podman (Container Runtime) | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-08 | NGINX (Ingress) | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-09 | Keycloak (Identity Provider) | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-10 | OpenBao (Secrets Vault) | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-11 | pgvector | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-12 | FastAPI (Backend) | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-13 | Event Triggers | Solution Design (Resolution) | v0.1 | Produced — realised by Temporal, no new component |
| FDE-E-SBB-14 | Local OCR Engine | Solution Design (Low-Level) | v0.1 | Produced — accuracy bake-off still pending |
| FDE-E-SBB-15 | MCP (Tool-Calling) | Solution Design (Resolution) | v0.1 | Produced — realised as LangGraph capability, no new component |
| FDE-E-SBB-16 | OpenTelemetry | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-17 | G-Eval (via DeepEval) | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-18 | React/TypeScript SPA (Front-End) | Solution Design (Low-Level) | v0.1 | Produced — build/deploy mechanism only; UI design unscoped |
| FDE-E-SBB-19 | Temporal (Workflow Orchestrator) | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-20 | LangGraph (Agent Orchestration + MCP Client) | Solution Design (Low-Level) | v0.1 | Produced |
| FDE-E-SBB-21 | Neo4j (Knowledge Graph) | Solution Design (Low-Level) | v0.2 | Produced — corrected to Community Edition + native auth (no commercial licence needed) |
| FDE-E-SBB-22 | UX/UI Design Specification | Solution Design (Product/UX) | v0.1 | Produced — 5 screens specified; implementation effort not yet estimated |
| FDE-E-SBB-23 | Presidio (PII Redaction) | Solution Design (Low-Level) | v0.1 | Produced — Arabic support via AraBERT |
| FDE-E-SBB-24 | NeMo Guardrails | Solution Design (Low-Level) | v0.1 | Produced — open-source tier, not NVAIE |
| FDE-E-SBB-25 | LiteLLM Gateway | Solution Design (Low-Level) | v0.1 | Produced — confirmed real 1.82.7/1.82.8 supply-chain compromise, avoided |
| FDE-E-SBB-26 | Langfuse (LLM Observability) | Solution Design (Low-Level) | v0.1 | Produced — added 3 new dependencies (ClickHouse, Redis, MinIO) |
| FDE-E-SBB-27 | Prometheus (Metrics) | Solution Design (Low-Level) | v0.1 | Produced — 2 CVEs independently verified real |
| FDE-E-SBB-28 | Grafana (Dashboards) | Solution Design (Low-Level) | v0.1 | Produced — 3 CVEs independently verified real |
| FDE-E-SBB-29 | vLLM (Model-Serving Runtime) | Solution Design (Low-Level) | v0.1 | Produced — 2 of 3 cited CVEs independently verified real |
| FDE-E-SBB-30 | Data Integration Layer (custom-built) | Solution Design (Requirements Brief) | v0.1 | Produced — bespoke component, no product to pin; requirements brief for future engineering work |

**CORRECTION:** *ALL 30 planned SBBs complete. PLUS real, verified code and screenshots now in the repository (not just documentation): FDE-E-SBB-22A (Persona Builder, real React/TS, type-checked clean), FDE-E-SBB-22B (Activity Queue Monitor, same), FDE-E-SBB-14A (synthetic Arabic OCR test, real Tesseract run). Source files live in the /code subfolder, real screenshots (actual compiled components rendered in headless Chromium, not mockups) live in /screenshots — both under 05_PhaseE_Opportunities-Solutions.*

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-E-SBB-22A | Persona Builder — Real Implementation | Working Code | v0.1 | Produced — type-checked clean (zero errors) against real React 18; source in /code/PersonaBuilder.tsx; screenshot in /screenshots |
| FDE-E-SBB-22B | Activity Queue Monitor — Real Implementation | Working Code | v0.1 | Produced — same verification standard; source in /code/ActivityQueueMonitor.tsx; screenshot in /screenshots |
| FDE-E-SBB-14A | Synthetic Arabic Document — Real OCR Test Results | Test Report | v0.1 | Produced — real Tesseract OCR run against a generated synthetic national-format insurance document; image in /screenshots |

## 8. Phase F — Migration Planning

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-F-MIG-01 | Migration/Implementation Plan | Implementation Plan | — | Produced — Golden Image build, wipe mechanism, and Lifecycle Process Architecture deployment/operations/wipe stages recast as implementation activities |
| FDE-F-MIG-02 | Golden Image Content Manifest | Bill of Materials | v0.4 | Produced — living BOM, all 30 SBBs reflected, updated through Day 10 |
| FDE-F-LLD-01 | Low-Level Design — Data Integration Layer | Low-Level Design | v0.1 | Produced — distinct from FDE-E-SBB-30; 9 functions specified with a full integration matrix against all 29 other Golden Image components; refined effort estimate 12.5 person-days (supersedes the SBB's 9.0-day placeholder) |
| FDE-F-LLD-02 | Low-Level Design — Core Application (Persona/Workflow Orchestration) | Low-Level Design | v0.1 | Produced — delegated code scaffolding, TDA-reviewed and passed the SP-06 bypass check; schema, translation layer, FastAPI endpoints, worked example; conditional-edge translation flagged as genuinely hard; no effort estimate yet |
| FDE-F-MIG-03 | Resource Budget Validation | Validation Report | v0.1 | Produced — corrected delegated research (removed 5 phantom components incl. a Qdrant/pgvector contradiction, added missing OpenTelemetry); 32.6–61.0GB RAM / 29–52 CPU cores / 329GB disk; cannot fully close until system RAM capacity is confirmed via supplier quote |
| FDE-F-LLD-02A | Conditional-Edge Translation Prototype | Working Code Prototype | v0.1 | Produced — drafted directly (not delegated), verified against the real installed temporalio SDK; surfaced a genuine follow-on validation need once a model checkpoint is selected |

## 9. Phase G — Implementation Governance

| **Doc ID** | **Title** | **TOGAF Artefact Type** | **Version** | **Status** |
| --- | --- | --- | --- | --- |
| FDE-G-01 | Implementation Governance & Sign-Off Gates | Governance Process | v0.1 | Produced — Golden Image release gate, engagement gate, exception handling |
| FDE-G-02 | Independent Certification & Configuration Verification Process | Governance Process | v0.1 | Produced — TSCM-equivalent sweep, config verification, penetration test cadence |
| FDE-G-03 | Implementation Action Tracker | Action Tracker | v0.1 | Produced — the first artefact converting every readiness gap (engineering, procurement, legal, sales/marketing, documentation) into an owned, dated, tracked action rather than a narrative paragraph; 15 tracked items, none yet complete |

## 10. Repository Summary

111 documents produced to date. A CTO/CDIO/TDA-level readiness assessment (24 July 2026) confirmed the architecture is genuinely mature — all 30 SBBs, both LLDs, and the six-guide operational set are complete — but identified that every remaining path to a shippable product now runs through real, un-started engineering, procurement, and legal work, not further documentation. This produced the Implementation Action Tracker (FDE-G-03), which is now the single place all 15 outstanding actions are tracked with an owner and status, superseding the previous pattern of narrative-only Risk Register entries for actionable items. Sales & Marketing readiness was newly identified as the least mature area — the Governance Pack has never been assembled as a standalone document despite its content existing. See the Architecture Risk Register (FDE-A-06) and the Implementation Action Tracker (FDE-G-03) together for the complete, current picture.

*Document status: DRAFT — update this index each time a new document is produced or an existing one is versioned.*

## Addendum v0.2: New and Changed Documents

| ID | Title | Status |
| --- | --- | --- |
| FDE-A-09 | Assurance Passport | New |
| FDE-A-10 | Client and Supplier Customisation Guide | New |
| FDE-PRE-06 | Architecture Repository Definition | New |
| FDE-PRE-07 | Architecture Decision Log | New |
| FDE-E-HAR-01 | Agent Harness Layer | New |
| FDE-E-REF-01 | Reference Implementation Annex | New |
| FDE-PRE-01, 02, 04, 05, AB-01, PLAN-01, A-01, A-02, A-06 | Updated for generic, gate-based, harness-aware design | Changed |

**Availability note:** documents listed above as produced but not included in this package (for example FDE-E-SBB-01 to 11 and 28 to 30, and the Phase F and G documents) were not present in the source set and must be regenerated or supplied separately. All other documents are included.
