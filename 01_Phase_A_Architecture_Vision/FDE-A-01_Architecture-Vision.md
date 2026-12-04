# ARCHITECTURE VISION

*Frontier Deployment Engine*

*A Portable Agentic AI Appliance for Regulated Financial Institutions | Supplier | Enterprise Architecture Practice*

| Field | Value |
| --- | --- |
| **Project Name** | Frontier Deployment Engine |
| **Client / Sponsor** | Supplier — the adjacent offering / Enterprise Architecture practice |
| **Prepared By** | Lead Enterprise Architect |
| **Document Version** | 0.4 (Draft) |
| **Document Date** | 26 November 2026 |
| **Target Milestone** | No fixed external date; readiness gated by the criteria in the Master Delivery Plan (FDE-PLAN-01) |
| **Framework Basis** | TOGAF Standard, 10th Edition (ADM Phase A); ArchiMate 4; BPMN; C4; UML |
| **Standards Conformance** | ISO/IEC/IEEE 42010, ISO/IEC 42020, ISO/IEC 42030, ISO/IEC 42001, ISO/IEC 27001 |

## 1. Purpose of this Document

This Architecture Vision is produced under TOGAF ADM Phase A. It provides a high-level, aspirational view of the end architecture for a portable, self-contained AI appliance capable of demonstrating credible agentic AI solutions on-site at regulated financial institutions — without ever connecting to the internet.

The purpose of this document is to agree, at the outset, the desired outcome for the architecture, so that the Enterprise, Solution, and Technical Architecture workstreams can focus on validating feasibility against a shared, approved vision. It also serves as an executive-summary communication vehicle for stakeholders who will not read the full Architecture Definition.

This document follows the standard structure of the Open Group TOGAF™ Architecture Vision template as carried forward into the TOGAF Standard, 10th Edition. Phase A content and deliverables are structurally unchanged from earlier editions, though Security is now treated as an explicit first-class architecture domain alongside Business, Data, Application, and Technology — relevant given this engagement's audit-driven nature.

*Framework currency note: the Solution Architecture layer will be modelled in ArchiMate 4 (released by The Open Group, April 2026), which replaces the previous Business/Application/Technology layered matrix with a unified Common Domain model. As a very recent release, tool support (e.g. Archi) may lag; views will be authored in ArchiMate 4 concepts where stable, with a documented 3.2 fallback where tooling requires it.*

## 2. Problem Description

### 2.1 Stakeholders and their Concerns

Key stakeholder groups and their primary concerns:

- Supplier sales & pre-sales — need a repeatable, credible way to demonstrate agentic AI capability inside client premises, particularly across Middle East banking prospects, on demand and at short notice.
- Bank information security / audit teams (the approving stakeholder) — must be satisfied that the appliance cannot exfiltrate data, cannot bridge to the internet, and can be physically or cryptographically sanitised to their standard before or after any engagement.
- Bank business sponsors / technology leadership — want to see agentic AI working against realistic data and processes, not a slideware pitch, without waiting for a formal cloud onboarding or procurement cycle.
- Supplier delivery / architecture practice — need the appliance and its documentation set to be reusable across multiple client engagements, not a one-off build.
- Adjacent supplier AI offering business unit — internal prior art and positioning to reconcile with.

### 2.2 List of Issues/Scenarios to be Addressed

- Highly regulated financial institutions make it extremely difficult, often practically impossible, to extract documents, designs, REST data, or templates from their environment for use in vendor prototyping.
- Those same institutions want to see agentic AI solutions that look and behave like real, working systems — not static demos — before committing to a procurement or PoC process.
- Standard cloud-hosted or internet-dependent AI demo stacks are categorically unacceptable inside these environments.
- A physical device brought on-site must survive a formal hardware/security audit (informally, “~900 questions”) covering wireless emissions, storage sanitisation, telemetry, and physical tamper resistance.
- The appliance must be treated by bank security processes less like a piece of unmanaged consumer hardware and more like a vetted contractor/agent — i.e. the vetting posture should shift from a software-risk assessment to something closer to a person-equivalent security clearance.

### 2.3 Business Vision Statement

*“Bank security teams can watch, in real time, exactly what the appliance can and cannot do — and approve it in the room.”*

A single, portable, freestanding appliance that Supplier can carry into any regulated financial institution, connect only to the client's own isolated dev/test network, and use to run credible, multi-agent agentic AI demonstrations — with zero internet connectivity, verifiable physical/cryptographic data sanitisation, and a documentation and control set thorough enough to be approved by an in-room bank security audit rather than a multi-week offline review process.

### 2.4 Business Vision Diagram

**OPEN ITEM:** *Business Vision context diagram (appliance ↔ bank isolated network ↔ physical audit/kill-switch controls ↔ Supplier demo team) to be produced in ArchiMate as part of Solution Architecture. Placeholder in this draft.*

### 2.5 Change Drivers & Opportunities

- No fixed external deadline: readiness is gated by assurance evidence (the Assurance Passport, FDE-A-09) rather than by a calendar event, which allows spikes and independent testing to complete before commitment.
- Explicit Middle East client demand identified as a “must solution” for this market.
- an adjacent supplier AI offering provides internal prior art — an opportunity to position this appliance as complementary (the on-site, air-gapped agentic demo capability the adjacent offering cannot currently provide) rather than competing.
- A reference logical architecture exists as design inspiration for the agent/orchestration software layer, subject to substituting every cloud-dependent component with a self-hosted equivalent.
- Independent hardware/security research (delegated, TRACE-ID AIAPPL-HW-001) has already identified a credible reference hardware configuration — a single-GPU (72 to 96 GB, ECC) workstation-class tower in a transit case — balancing compute, portability, and audit defensibility.

## 3. Detailed Objectives

- Deliver a freestanding (non-rack), physically portable AI appliance capable of running credible multi-agent agentic AI demonstrations using 7B–70B-class local LLMs.
- Guarantee, by hardware and architecture design (not policy alone), that the appliance can never reach the internet.
- Allow the appliance to connect to a client's isolated dev/test network under explicit, visible, operator-controlled conditions (e.g. physical kill-switch).
- Provide verifiable secure data sanitisation — cryptographic erase and/or physical media destruction — acceptable to bank security policy.
- Produce a full architecture and security documentation set (technical, process, operational, security) sufficient to materially shorten a bank's hardware/security audit.
- Reframe the appliance, in the eyes of the approving security function, from “unmanaged third-party hardware” to something closer to a vetted, credentialed agent — tipping the psychological and procedural balance in the appliance's favour.
- Conform the resulting architecture artefacts to ISO/IEC/IEEE 42010 (architecture description), ISO/IEC 42020 and 42030 (architecture process and evaluation), ISO/IEC 42001 (AI Management System — covering AI-specific risks such as bias, hallucination, and societal impact that ISO 27001 does not address), and ISO/IEC 27001 (information security management).
- Keep a demonstrable product ready, gated by the Master Delivery Plan acceptance criteria rather than by an event date.

**OPEN ITEM:** *Whether success is measured primarily by (a) number of bank audits passed, (b) sales pipeline generated, or (c) time-to-approval reduction has not yet been confirmed — needed to prioritise objectives 4 and 6 against each other.*

## 4. Environment and Process Models

### 4.1 Process Description

At a high level, the target engagement process is: (1) Supplier transports the appliance to the client site as hand/checked luggage; (2) the appliance is presented for security audit/inspection prior to any network connection; (3) upon approval, the appliance is connected to an isolated client dev/test network via a physical, operator-controlled link; (4) a live, multi-agent agentic AI demonstration is run against representative or client-provided data/processes; (5) at the end of the engagement, the appliance is disconnected and a secure wipe (cryptographic and/or physical media surrender) is performed, witnessed by the client if required.

### 4.2 Process Steps Mapped to Environment

**OPEN ITEM:** *Detailed swimlane mapping (transport → security lobby/audit → client dev/test network → secure wipe) to be modelled in BPMN as part of Solution Architecture.*

### 4.3 Process Steps Mapped to People

**OPEN ITEM:** *RACI across Supplier demo engineer, client information security officer, and client business sponsor to be confirmed — candidate content for Q&A once the interview resumes.*

### 4.4 Information Flow

No data flow may cross the boundary of the appliance to the public internet under any circumstance. The only permitted external data flow is a controlled, operator-gated, bidirectional connection to the client's own isolated dev/test network, used solely for the duration of the live demonstration.

## 5. Actors and their Roles and Responsibilities

### 5.1 Human Actors and Roles

- Supplier demonstrating engineer — operates the appliance, controls the physical network kill-switch, presents the appliance for audit.
- Client information security / audit officer — inspects and approves (or rejects) the appliance prior to network connection; may witness or perform secure wipe.
- Client business sponsor — audience for the live agentic AI demonstration; evaluates business credibility of the output.

### 5.2 Computer/System Actors and Roles

- Agent orchestration runtime — executes the multi-agent workflow shown to the audience (persona, tasks, workflow, activity queues, outputs).
- Local LLM inference layer — self-hosted model serving (no cloud model providers).
- Guardrail / governance perimeter — PII redaction and topic/grounding controls on all model input and output.
- Physical network isolation control — hardware kill-switch and managed micro-switch governing the sole external connection.

### 5.3 Requirements

**OPEN ITEM:** *Full requirements catalogue (functional, security, performance, portability) to follow as a dedicated artefact once objectives are prioritised.*

## 6. Resulting Architecture Model

### 6.1 Constraints

- Absolute, non-negotiable: no connectivity to the public internet at any time, under any configuration.
- Freestanding form factor — no server rack required.
- Must pass a bank's formal hardware/security audit process.
- No fixed external delivery milestone; delivery is gated by the assurance and spike criteria in the Master Delivery Plan.
- No fixed hardware budget, but options must be presented to an approval board with comparative cost-efficiency metrics (e.g. tokens/£, throughput/£).

### 6.2 Architecture Principles

- Offline-first by design, not by policy — the absence of internet connectivity must be architecturally and, where possible, physically enforced (e.g. removable wireless modules), not merely disabled in software.
- Audit-readiness is a first-class design goal, equal in priority to functional demo capability.
- Every cloud-dependent component in any reference/inspiration architecture (e.g. a cloud-native reference architecture) must have a self-hosted substitute before it is adopted.
- Documentation must be produced to a standard that itself accelerates audit approval — the document set is part of the product, not an afterthought.

### 6.3 Architecture Overview (Preliminary)

The target solution comprises three architecture layers, aligned to the parallel Enterprise / Solution / Technical Architecture workstreams of this engagement:

- Enterprise layer — business vision, stakeholder and driver model, capability map, and value proposition (this document and its Phase A companions).
- Solution layer — ArchiMate/C4/BPMN views of the agent orchestration, integration/tooling, model inference & governance, and observability software stack, adapted from the reference inspiration architecture with all cloud dependencies replaced by self-hosted equivalents.
- Technical layer — the physical appliance: reference hardware configuration (custom dual-GPU SFF workstation, per delegated research TRACE-ID AIAPPL-HW-001), secure storage/wipe design, and physical network isolation controls.

### 6.4 Requirements Mapped to Architecture

**OPEN ITEM:** *To be completed once the requirements catalogue (§5.3) is finalised.*

## 7. End Vision Statement

A Supplier engineer walks into a bank's meeting room carrying a single transit case. Within minutes of arrival, the client's security officer has physically inspected the appliance, confirmed the absence of any wireless hardware, and watched the sole network connection being made through a visible, manual kill-switch onto the bank's own isolated test network. What follows is not a slide deck: a live multi-agent AI system reasons, plans, and acts against realistic banking workflows, its persona, tasks, and outputs visible throughout. At the end of the session, the officer either watches a cryptographic wipe complete in seconds or physically removes the storage module themselves. No data has left the room. No byte has touched the internet. And the client leaves the room with fewer questions about whether agentic AI belongs inside their walls than when the engagement began.

*Document status: DRAFT — for stakeholder review. Open items are marked in red throughout.*

## Addendum v0.5: Solution Direction

Platform direction: a Supplier-owned agentic workflow studio provides the base, with an offline appliance profile and a governed agent harness layer (FDE-E-HAR-01). Readiness is gated by the Assurance Passport (FDE-A-09). Decisions are logged in FDE-PRE-07.
