# FDE-PRE-05

*Architecture Standards Catalog*

*Preliminary Phase — Catalog*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Catalog |
| **Phase** | Preliminary Phase |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Consolidates every framework, notation, and compliance standard referenced across the document set into a single governed catalog, with rationale for each and a named governance owner for deviation decisions. Previously, these standards were named in individual document headers with no single consolidated reference or deviation-governance statement.

## 1. Architecture Frameworks

| **Standard** | **Scope of Use** | **Rationale** |
| --- | --- | --- |
| TOGAF Standard, 10th Edition | Overall ADM phase structure (Preliminary through Phase F, this engagement) | Industry-standard architecture method; Phase B/C/D kept design-agnostic per the core Architecture/Design separation rule |
| ArchiMate 4 | Structural business/application/technology views | Current Open Group notation (released April 2026); Common Domain model used for Business/Application/Technology layer diagrams |
| BPMN 2.0 | Process flow diagrams AND the product's own Workflow Designer screen (FDE-E-SBB-22) — RESOLVED 24 July 2026 via bpmn-js (Camunda's open-source BPMN library, v18.22.0, independently verified: real pools/lanes/actors/activities/gateways/data objects rendered and confirmed via headless-browser testing, not assumed) | Purpose-built for swimlane process modelling with full pool/lane/actor/data-object semantics — confirmed Temporal has NO native BPMN support (its own official position argues against BPMN-style tooling); bpmn-js handles AUTHORING/VISUALISATION, Temporal remains the execution engine underneath, decoupled by design |
| SAFe 6.0 (Scaled Agile Framework) | Value Stream terminology and delivery cadence for the Supplier agentic delivery team | Adopted 24 July 2026 per the Lead Architect's direction — the existing Engagement Value Stream Swimlane (Diagram D-02) needs explicit mapping to SAFe's Operational/Development Value Stream concepts, not yet done |
| Porter's Value Chain | Strategic positioning view — primary vs. support activities for the Agentic Business Solutions offering | Requested 24 July 2026; a standard, well-known fixed-layout diagram, produced directly without needing a specialised tool |
| UML | Behavioural/state diagrams (e.g. the Vetted Agent state diagram, D-09) and use-case diagrams | Purpose-built for state-machine and use-case modelling |
| C4 Model | Application communication/container-level views (e.g. D-08 System Context) | Purpose-built for software architecture communication at context/container granularity |

## 2. Compliance & Management System Standards

| **Standard** | **Scope** |
| --- | --- |
| ISO/IEC/IEEE 42010 | Architecture description — stakeholder/concern/viewpoint conformance |
| ISO/IEC 42020 | Architecture processes — governance, conceptualisation, evaluation, elaboration |
| ISO/IEC 42030 | Architecture evaluation — objectives, criteria, risk-based assessment |
| ISO/IEC 42001 | AI Management System — bias, hallucination, societal impact (beyond ISO 27001's CIA scope) |
| ISO/IEC 27001 | Information security management — confidentiality/integrity/availability |

## 3. Industry Reference Models

| **Standard** | **Scope** |
| --- | --- |
| BIAN (Banking Industry Architecture Network) | Service Domain mapping for 8 of 10 agentic demo use cases (banking-specific) |
| ACORD | Claims Management domain for the insurance claims-triage use case (BIAN does not cover insurance) |
| ISO 20022 | Financial messaging data entity grounding (Party, PaymentTransaction, etc.) |

## 4. Business Process Classification

| **Standard** | **Scope** |
| --- | --- |
| APQC Process Classification Framework (PCF) | Level 1–5 process hierarchy (Category → Group → Process → Activity → Task) used to structure the Business Service/Function Catalog (Level 1–2, FDE-B-CAT-04), the Level 3 Business Process Decomposition (FDE-B-PROC-01), and the Build & Breakdown Runbook (Level 4–5, FDE-B-LIFE-02) |

## 5. Security & Vendor Assurance Standards

| **Standard** | **Scope** |
| --- | --- |
| Shared Assessments SIG | Vendor security questionnaire structure — the ~900-question benchmark traces to SIG Core/Detail scope |
| Saudi NCA ECC/CSCC/OTCC | GCC-specific critical-systems and OT cybersecurity controls |
| CIS Ubuntu 24.04 LTS Benchmark | OS hardening baseline, applied via offline Ansible-Lockdown (not Canonical's usg, per Day 2 SBB correction) |

## 6. Governance

Per the Organizational Model for EA (FDE-PRE-02): the Architecture Governance Owner approves adoption of any new standard and any deviation from a standard listed here. A deviation must be logged in the Architecture Risk Register (FDE-A-06), not silently applied.

## 3. Additional Standards (v0.2)

| Standard | Scope |
| --- | --- |
| NIST SP 800-88 Rev. 2 | Media sanitisation |
| NIST AI RMF and AI 600-1 | AI risk management |
| OWASP Top 10 for LLM Applications; MITRE ATLAS | AI threat modelling |
| CycloneDX, SLSA, NIST SSDF | Software supply-chain evidence |
| Shared Assessments SIG 2026 | Vendor questionnaire alignment |
| TCG Opal 2.0 | Self-encrypting storage |
| Status of each | Adopted for use; clause-level mapping subject to legal sign-off |
