# DOCUMENT HIERARCHY & TRACEABILITY MAP

*Frontier Deployment Engine*

*TOGAF Standard, 10th Edition — Full B/C/D Artefact Set, 1:1 to Individual Documents*

| Field | Value |
| --- | --- |
| **Project Name** | Frontier Deployment Engine |
| **Document Purpose** | Master index mapping every standard TOGAF 10 Phase B/C/D artefact to its own individual document |
| **Prepared By** | Lead Enterprise Architect |
| **Document Version** | 0.2 (Draft) |
| **Document Date** | 26 November 2026 |

## 1. Governing Principle: B/C/D Is Architecture, E/F Is Design

TOGAF is explicit on this separation, and it has not been consistently honoured in the document set so far. Phases B, C, and D define the target architecture: the categories, standards, catalogues, and structural relationships a solution must satisfy — design-agnostic by definition. Phase E (Opportunities & Solutions) and Phase F (Migration Planning) select and sequence the actual, specific, named solution that satisfies that architecture.

**CORRECTION:** *Technology Architecture v0.1 and parts of the Requirements Catalog currently name specific products (a specific GPU, operating system and inference engine). These are Phase E/F content — a solution selection — not Phase D architecture. This document corrects that by re-splitting content: Phase D retains the abstract Technology Standard (e.g. “GPU-accelerated inference platform, ECC memory, air-gap capable, TCG Opal 2.0 removable storage”); the specific product selection moves to a new Phase E Solution Building Block document.*

Every artefact below follows the standard TOGAF 10 catalogue/matrix/diagram taxonomy for its phase. Each becomes its own document, at a 1:1 ratio, rather than being folded into a consolidated narrative document as several earlier drafts did.

## 2. Phase B — Business Architecture Artefact Set

### 2.1 Catalogs

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Organization/Actor Catalog | Catalog | Content exists (BA v0.2 §6) | FDE-B-CAT-01 |
| Driver/Goal/Objective Catalog | Catalog | Content exists (BA v0.2 §3) | FDE-B-CAT-02 |
| Role Catalog | Catalog | Partial (implied in actor catalog) | FDE-B-CAT-03 |
| Business Service/Function Catalog | Catalog | Content exists (BA v0.2 §7) | FDE-B-CAT-04 |
| Location Catalog | Catalog | Not started — GCC-first jurisdictions per REG-005 | FDE-B-CAT-05 |
| Process/Event/Control/Product Catalog | Catalog | Partial (Lifecycle Process Architecture covers process) | FDE-B-CAT-06 |
| Contract/Measure Catalog | Catalog | Not started — SLA/KPI definitions needed | FDE-B-CAT-07 |

### 2.2 Matrices

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Business Interaction Matrix | Matrix | Not started | FDE-B-MAT-01 |
| Actor/Role Matrix | Matrix | Not started | FDE-B-MAT-02 |

### 2.3 Diagrams

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Business Footprint Diagram | Diagram | Complete (D-03) | FDE-B-DIA-01 |
| Business Service/Information Diagram | Diagram | Not started | FDE-B-DIA-02 |
| Functional Decomposition Diagram | Diagram | Complete (D-04) | FDE-B-DIA-03 |
| Product Lifecycle Diagram | Diagram | Not applicable — service, not product, engagement (confirm) | FDE-B-DIA-04 |
| Business Use-Case Diagram | Diagram | Not started | FDE-B-DIA-05 |
| Organization Decomposition Diagram | Diagram | Not started | FDE-B-DIA-06 |
| Process Flow Diagram | Diagram | Complete (D-02, BPMN swimlane) | FDE-B-DIA-07 |
| Event Diagram | Diagram | Not started | FDE-B-DIA-08 |

## 3. Phase C — Data Architecture Artefact Set

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Data Entity/Data Component Catalog | Catalog | Research complete (DATA-010), not yet formalised as standalone doc | FDE-C-DATA-CAT-01 |
| Data Entity/Business Function Matrix | Matrix | Not started — derivable from DATA-010 + BIAN-009 | FDE-C-DATA-MAT-01 |
| Application/Data Matrix | Matrix | Not started | FDE-C-DATA-MAT-02 |
| Data Dissemination Diagram | Diagram | Not started | FDE-C-DATA-DIA-01 |
| Data Security Diagram | Diagram | Partial overlap with Security Principles (SP-01–05) | FDE-C-DATA-DIA-02 |
| Data Migration Diagram | Diagram | Not applicable pre-launch (no legacy data to migrate) — confirm scope | FDE-C-DATA-DIA-03 |
| Data Lifecycle Diagram | Diagram | Content exists in Lifecycle Process Architecture §6, not yet in standard diagram form | FDE-C-DATA-DIA-04 |

## 4. Phase C — Application Architecture Artefact Set

### 4.1 Catalogs

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Application Portfolio Catalog | Catalog | Content exists (D-07 diagram), not yet formalised as catalog | FDE-C-APP-CAT-01 |
| Interface Catalog | Catalog | Not started | FDE-C-APP-CAT-02 |

### 4.2 Matrices

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Application/Organization Matrix | Matrix | Not started | FDE-C-APP-MAT-01 |
| Role/Application Matrix | Matrix | Not started | FDE-C-APP-MAT-02 |
| Application/Function Matrix | Matrix | Not started | FDE-C-APP-MAT-03 |
| Application Interaction Matrix | Matrix | Not started | FDE-C-APP-MAT-04 |

### 4.3 Diagrams

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Application Communication Diagram | Diagram | Partial overlap (D-07, D-08) | FDE-C-APP-DIA-01 |
| Application and User Location Diagram | Diagram | Not started | FDE-C-APP-DIA-02 |
| Application Use-Case Diagram | Diagram | Not started — derivable from 10 agentic use cases (CTX-002) | FDE-C-APP-DIA-03 |
| Enterprise Manageability Diagram | Diagram | Content overlaps Technology Architecture §6 (needs re-split) | FDE-C-APP-DIA-04 |
| Process/Application Realization Diagram | Diagram | Not started | FDE-C-APP-DIA-05 |
| Software Engineering Diagram | Diagram | Not started — belongs partly to Phase E once specific stack chosen | FDE-C-APP-DIA-06 |
| Application Migration Diagram | Diagram | Not applicable pre-launch — confirm scope | FDE-C-APP-DIA-07 |
| Software Distribution Diagram | Diagram | Content exists (Golden Image concept) but currently mis-filed in Technology Architecture v0.1 — needs re-split | FDE-C-APP-DIA-08 |

## 5. Phase D — Technology Architecture Artefact Set (Design-Agnostic)

Every artefact in this section must describe a category or standard — never a specific named product. Where Technology Architecture v0.1 currently names workstation-class GPU (72 to 96 GB, ECC), Ubuntu 24.04, or vLLM specifically, the abstract requirement is retained here and the specific choice is relocated to the new Phase E Solution Building Block document (§6).

### 5.1 Catalogs

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Technology Standards Catalog | Catalog | Needs re-draft, design-agnostic (e.g. “ECC-capable GPU-accelerated inference platform”, not “workstation-class GPU (72 to 96 GB, ECC)”) | FDE-D-CAT-01 |
| Technology Portfolio Catalog | Catalog | Not started | FDE-D-CAT-02 |

### 5.2 Matrices

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Technology/Business Function Matrix | Matrix | Not started | FDE-D-MAT-01 |
| Application/Technology Matrix | Matrix | Not started | FDE-D-MAT-02 |

### 5.3 Diagrams

| **TOGAF 10 Artefact** | **Type** | **Status** | **Target Document** |
| --- | --- | --- | --- |
| Environments and Locations Diagram | Diagram | Not started | FDE-D-DIA-01 |
| Platform Decomposition Diagram | Diagram | Content exists (D-06) but is solution-specific — needs an abstract-layer companion | FDE-D-DIA-02 |
| Processing Diagram | Diagram | Not started | FDE-D-DIA-03 |
| Networked Computing/Hardware Diagram | Diagram | Content exists (D-06 physical network path) — needs abstraction pass | FDE-D-DIA-04 |
| Communications Engineering Diagram | Diagram | Not started | FDE-D-DIA-05 |

## 6. Phase E/F — Where the Named Solution Now Lives

The specific product decisions already researched and documented (workstation-class GPU (72 to 96 GB, ECC), Ubuntu Server 24.04 LTS, vLLM/NIM, the Golden Image build, the read-only container wipe mechanism) are real and valuable work — they are simply Phase E/F artefacts, not Phase D. Recommended new documents:

- FDE-E-SBB-01: Solution Building Block — Compute & Hardware (the workstation-class GPU (72 to 96 GB, ECC) decision, cost/lead-time range, integrator options)
- FDE-E-SBB-02: Solution Building Block — Software Stack (Ubuntu 24.04, vLLM/NIM, the full container list)
- FDE-F-MIG-01: Migration/Implementation Plan — the Golden Image build and deployment sequence, the read-only wipe mechanism, and the Lifecycle Process Architecture's Deployment/Operations/Wipe stages recast as implementation activities

**CORRECTION:** *This means the Technology Architecture v0.1 and Lifecycle Process Architecture v0.1 documents already produced need to be split, not discarded — their design-agnostic content stays and gets rewritten into the Phase D artefacts above; their solution-specific content moves into these new Phase E/F documents.*

## 7. Summary Count

Phase B: 7 catalogs, 2 matrices, 8 diagrams (17 documents). Phase C Data: 1 catalog, 2 matrices, 4 diagrams (7 documents). Phase C Application: 2 catalogs, 4 matrices, 8 diagrams (14 documents). Phase D: 2 catalogs, 2 matrices, 5 diagrams (9 documents). Total: 47 individual Phase B/C/D documents, plus the Phase E/F solution documents above.

**CORRECTION:** *Producing all 47 in full is a significant effort. Recommend prioritising by what a bank auditor or the approval board would actually ask to see first: Business Service/Function Catalog, Data Entity/Data Component Catalog, Application Portfolio Catalog, and Technology Standards Catalog (re-drafted design-agnostic) as the first tranche, since these four are the ones with the most existing content ready to formalise.*

*Document status: DRAFT — for stakeholder review and prioritisation of the production sequence.*
