# BUSINESS ARCHITECTURE

*Frontier Deployment Engine*

*TOGAF ADM Phase B — Contribution to the Architecture Definition Document*

| Field | Value |
| --- | --- |
| **Project Name** | Frontier Deployment Engine |
| **Phase** | TOGAF ADM Phase B — Business Architecture |
| **Prepared By** | Lead Enterprise Architect |
| **Document Version** | 0.3 (Draft) |
| **Document Date** | 26 November 2026 |
| **Predecessor Document** | Architecture Vision v0.2 (Phase A) |
| **Framework Basis** | TOGAF Standard, 10th Edition; ArchiMate 4 (Business layer / Common Domain) |

## 1. Purpose and Scope

This document develops the Business Architecture for the Frontier Deployment Engine, per TOGAF ADM Phase B. It translates the Architecture Vision (v0.2) into a description of the business capabilities, value streams, actors, and services required to deliver credible, audit-passable, on-site agentic AI demonstrations at regulated financial institutions.

Scope: the business of delivering a single client engagement, end to end — from engagement scheduling, through on-site security audit and demonstration, to secure appliance sanitisation on departure. Out of scope: the internal Supplier sales process that generates the engagement, and the client's own internal procurement process following a successful demonstration.

## 2. Baseline and Target Business Capability

### 2.1 Baseline (As-Is)

Today, Supplier has no repeatable, audit-passable mechanism for demonstrating live agentic AI capability inside a regulated financial institution's own premises. Existing approaches rely on either (a) cloud-hosted demo environments, which are categorically unacceptable to bank security policy, or (b) static, pre-recorded, or slideware-based demonstrations, which fail to establish credibility with technical stakeholders. an adjacent supplier AI offering, does not address this specific on-site, air-gapped demonstration capability.

### 2.2 Target (To-Be)

Supplier can carry a single, self-contained, portable appliance into any client site, have it pass an in-room security audit, connect it under visible physical control to the client's own isolated network, and run a live multi-agent demonstration — then sanitise and depart, all within a single engagement window.

## 3. Driver – Goal – Objective Catalog

| **Driver** | **Goal** | **Objective** |
| --- | --- | --- |
| Bank data cannot leave premises; cloud demos are refused | Enable credible on-site AI demonstration without data egress or internet access | Deliver an appliance architecturally incapable of internet connectivity |
| Bank security audits routinely fail vendor hardware | Materially shorten/improve audit outcomes for the appliance | Produce a documentation and control set that pre-answers the standard audit question set |
| Showcase and sales events | Demonstrate the capability credibly in high-visibility settings | Keep a demonstration-ready appliance build and kit available (no fixed external date) |
| Explicit Middle East client demand | Establish a repeatable regional delivery capability, not a one-off build | Design the appliance and process to be reusable across multiple engagements |
| the adjacent offering exists as adjacent internal capability | Position Frontier Deployment Engine as complementary, not competing | Define clear capability boundary between Frontier Deployment Engine and the adjacent offering |

## 4. Business Capability Map

Capabilities required to realise the target business, grouped by TOGAF/ArchiMate-style capability grouping:

### 4.1 Engagement Delivery Capabilities

- Appliance Transport & Logistics — moving the appliance to/from client site as portable freestanding equipment.
- Security Attestation & Audit Support — presenting the appliance and its documentation set for client inspection and approval prior to connection.
- Controlled Network Connection — physically gated, operator-controlled connection to the client's isolated dev/test network only.
- Live Agentic Demonstration — executing a multi-agent workflow visibly showing persona, tasks, workflow state, activity queues, and outputs.
- Secure Data Sanitisation — cryptographic and/or physical destruction of all session data prior to departure.

### 4.2 Governance & Assurance Capabilities

- Standards Conformance Management — maintaining conformance to ISO/IEC/IEEE 42010, 42020, 42030, 42001 (AI Management System), and 27001 across the appliance and its documentation.
- Architecture Documentation Management — maintaining the TOGAF/ArchiMate/BPMN/C4/UML artefact set as a living, audit-facing product.
- Cost & Configuration Governance — maintaining comparative hardware/configuration options with cost-efficiency metrics for approval-board decisions.

### 4.3 Capability Maturity (Preliminary)

**OPEN ITEM:** *Formal capability maturity scoring (e.g. None / Initial / Defined / Managed) against baseline has not yet been performed — candidate next step once stakeholder workshops begin.*

## 5. Value Stream: "Deliver On-Site Agentic AI Demonstration"

Primary value stream stages, stakeholder-facing:

| **Stage** | **Value Item Produced** | **Primary Actor** |
| --- | --- | --- |
| 1. Engagement Scheduled | Confirmed client site visit and network access window | Supplier sales / delivery |
| 2. Appliance Transported | Appliance physically present at client site | Supplier demonstrating engineer |
| 3. Security Audit Presented | Client approval to connect | Client information security officer |
| 4. Controlled Connection Established | Appliance joined to isolated dev/test network | Supplier engineer + client security officer |
| 5. Live Demonstration Delivered | Business stakeholder confidence in agentic AI capability | Client business sponsor (audience) |
| 6. Secure Sanitisation Completed | Verifiable assurance no data remains on the appliance | Client security officer (witness/executor) |

**OPEN ITEM:** *This value stream should be re-expressed as a BPMN swimlane diagram, and as an ArchiMate 4 Business layer view, in the Solution Architecture workstream.*

## 6. Organization / Actor Catalog

| **Actor** | **Organization** | **Primary Role in Value Stream** |
| --- | --- | --- |
| Demonstrating Engineer | Supplier | Operates appliance; controls physical network kill-switch; presents for audit |
| Information Security / Audit Officer | Client (bank) | Approves or rejects appliance; may witness/execute secure wipe |
| Business Sponsor | Client (bank) | Demonstration audience; evaluates business credibility |
| Enterprise Architecture Practice | Supplier | Owns the architecture and documentation set; governs conformance |

## 7. Business Service Catalog

| **Business Service** | **Description** | **Consumed By** |
| --- | --- | --- |
| Demonstration Delivery Service | End-to-end delivery of a live, on-site agentic AI demonstration | Client business sponsor |
| Security Attestation Service | Provision of documentation and physical evidence to satisfy client security audit | Client information security officer |
| Secure Sanitisation Service | Verifiable removal of all session data from the appliance at engagement close | Client information security officer |
| Appliance Provisioning Service | Preparation, configuration, and logistics of the appliance ahead of an engagement | Supplier delivery / EA practice |

## 8. Business Constraints and Principles (Carried from Phase A)

- Absolute, non-negotiable: no connectivity to the public internet at any time.
- Freestanding form factor — no server rack required.
- Must pass a bank's formal hardware/security audit process.
- No fixed external delivery milestone; delivery is gated by the assurance and spike criteria in the Master Delivery Plan.
- Documentation is a first-class product output, not an afterthought — it is the mechanism by which the appliance is reframed from unmanaged hardware to a vetted, audit-ready capability.

## 9. Gap Analysis Summary

| **Baseline Gap** | **Target Capability Closing the Gap** |
| --- | --- |
| No air-gapped, on-site demo capability exists | Frontier Deployment Engine appliance and delivery process |
| No standard audit-facing documentation set for AI hardware | Security Attestation Service, backed by full TOGAF/ISO-conformant documentation |
| No verifiable secure-wipe process for client-witnessed departure | Secure Sanitisation Service, cryptographic + physical destruction options |
| No reusable regional (Middle East) delivery model | Appliance and process designed for repeat, multi-engagement use |

**OPEN ITEM:** *Formal ArchiMate 4 Business-layer capability realisation views and a Business Footprint diagram to follow as companion artefacts to this document.*

*Document status: DRAFT — for stakeholder review. Open items are marked in red throughout.*
