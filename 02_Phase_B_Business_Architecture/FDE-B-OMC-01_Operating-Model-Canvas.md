# FDE-B-OMC-01

*Operating Model Canvas (POLISM)*

*Phase B — Business Architecture — Operating Model*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Operating Model |
| **Phase** | Phase B — Business Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Applies the Operating Model Canvas (Campbell/Gutierrez/Lancelott — Processes, Organisation, Locations, Information, Suppliers, Management System) to the Frontier Deployment Engine business architecture. Five of six components already have content scattered across existing documents; this canvas is the first place they are presented together as a single operating model, and it closes the one genuine gap (Suppliers) that had no home anywhere in the repository.

## P — Processes

The five-stage engagement lifecycle (Lifecycle Process Architecture, FDE-B-LIFE-01), operationalised into checkbox-level detail in the Engagement Build & Breakdown Runbook (FDE-B-LIFE-02):

- Pre-Sales & Governance Pack → Deployment (hardware then software) → Operations → Guaranteed Secure Wipe → Full Lifecycle Assurance
- Detailed BPMN swimlane: Diagram D-02

## O — Organisation

Per the Organization/Actor Catalog (FDE-B-CAT-01), Role Catalog (FDE-B-CAT-03), and Organizational Model for EA (FDE-PRE-02):

- Supplier: Demonstrating Engineer, EA Practice, Sales/Delivery, Architecture Governance Owner, Approval Board
- Client: Information Security/Audit Officer, Business Sponsor
- Adjacent: adjacent offering business unit (capability boundary maintained, not a reporting relationship)

## L — Locations

Per the Location Catalog (FDE-B-CAT-05):

- Primary jurisdiction focus: Saudi Arabia, UAE, Qatar, Bahrain (GCC-first, Principle BP-02)
- Secondary: Kuwait, Oman, then global (EU, UK, US, Canada, Singapore, HK, Japan, Australia)
- Physical engagement location is variable by design — the appliance travels to the client, not vice versa

## I — Information

Per the Data Entity/Data Component Catalog (FDE-C-DATA-CAT-01) and Application Portfolio Catalog (FDE-C-APP-CAT-01):

- Data entities grounded in BIAN/ISO 20022/ACORD, plus GCC-specific extensions (Iqama/Emirates ID, Hijri dates, Wasel address format, national-format reports)
- Application stack: 16 application categories from access layer through compliance/security, per FDE-C-APP-CAT-01

## S — Suppliers (New — Not Previously Consolidated)

The one POLISM component with no prior single home. Consolidated here from research scattered across Technology Architecture, SBB documents, and Independent Certification Process:

| **Supplier Category** | **Named Suppliers / Status** |
| --- | --- |
| Hardware integrator | Named candidates from research: VRLA Tech, Puget Systems, BOXX, Exxact, Lambda, Scan 3XS, Armari, Boston Ltd, Thinkmate — no firm contract yet; written quote is the outstanding action (Master Delivery Plan) |
| GPU/compute silicon | GPU silicon vendor (workstation-class GPU of 72 to 96 GB, ECC) — no direct contract, sourced via integrator/retail channel |
| Open-source software ecosystem | Ubuntu/Canonical, Podman, PostgreSQL, Keycloak, OpenBao, pgvector, FastAPI, and remaining Week 2 components — community-supported, no commercial support contract currently planned |
| Independent physical certification (TSCM-equivalent sweep) | Not yet engaged — real procurement action, per Independent Certification Process (FDE-G-02) |
| Independent penetration testing | Not yet engaged — annual cadence defined (FDE-G-02), provider not yet selected |
| Model provider(s) | Not yet selected — commercial redistribution licence terms for candidate models (candidate open-weight model families) remain unverified, legal review pending |

**OPEN ITEM:** *Suppliers is the least mature POLISM component — four of six rows above show “not yet engaged/selected.” This is an honest reflection of where the engagement actually stands, not a gap in this canvas.*

## M — Management System

Consolidated from three previously separate governance documents:

- Governance roles and exception process: Organizational Model for EA (FDE-PRE-02)
- Release and engagement sign-off gates: Implementation Governance & Sign-Off Gates (FDE-G-01)
- Certification and configuration verification cadence: Independent Certification Process (FDE-G-02)
- Performance/maturity tracking: Capability Assessment (FDE-A-03, first-pass; workshop scoring still recommended)
- Stakeholder communication: Communications Plan (FDE-A-04)
- Standing risk tracking: Architecture Risk Register (FDE-A-06)

## Summary: Operating Model Maturity by Component

| **Component** | **Maturity** |
| --- | --- |
| Processes | Mature — fully documented to checkbox level |
| Organisation | Mature — catalogued, though Approval Board/Exception Authority not yet named to individuals |
| Locations | Mature — jurisdiction priority set |
| Information | Mature — data/application catalogues complete |
| Suppliers | Immature — four of six categories not yet engaged; the real gap in the operating model |
| Management System | Mature — governance gates and processes defined, though several roles remain unnamed |
