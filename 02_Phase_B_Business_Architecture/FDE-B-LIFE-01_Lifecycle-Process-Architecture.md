# LIFECYCLE PROCESS ARCHITECTURE

*Frontier Deployment Engine*

*TOGAF ADM Phase B Extension — Business Process Detail, Pre-Sales to Wipe-Down*

| Field | Value |
| --- | --- |
| **Project Name** | Frontier Deployment Engine |
| **Phase** | TOGAF ADM Phase B Extension — Lifecycle Business Processes |
| **Prepared By** | Lead Enterprise Architect |
| **Document Version** | 0.2 (Draft) |
| **Document Date** | 26 November 2026 |
| **Predecessor Documents** | Business Architecture v0.2; Architecture Principles v0.1; Technology Architecture v0.1; Requirements Catalog v0.1 |
| **Position in Hierarchy** | Sits above Phase C/D technical artefacts — defines the business processes that operate them across a full engagement |

## 1. Purpose and Position in the Document Hierarchy

The document set produced so far has a clear hierarchy: Phase A/B establish vision, drivers, and a single high-level value stream; Phase C/D establish the technical building blocks (data, application, technology) that realise it. What has been missing is the layer that connects them — the detailed business processes that a real engagement team follows, stage by stage, from first client conversation to the moment the appliance leaves the building sanitised.

This document supplies that missing layer. It expands the single value stream in Business Architecture v0.2 (§5) into five detailed lifecycle stages, each with its own process steps, governance artefacts, and explicit links down into the Phase C/D technical artefacts that support it. It is a Phase B document because it describes business process, not technology — but every stage below points to the specific Phase D artefact that implements it.

## 2. The Five-Stage Lifecycle

| **Stage** | **Business Question It Answers** | **Primary Governance Artefact** |
| --- | --- | --- |
| 1. Pre-Sales & Governance Pack | Can we credibly propose this before a single client meeting? | Standing governance pack (security attestation, standards conformance, principles catalogue) |
| 2. Deployment — Hardware then Software | How does the appliance go from empty box to demo-ready? | Golden Image build & provisioning runbook |
| 3. Operations | How does the engineer actually run a live engagement? | Engagement Operations Runbook |
| 4. Guaranteed Secure Wipe | How do we prove nothing survives the engagement? | Wipe Assurance Procedure (read-only image architecture) |
| 5. Full Lifecycle Assurance | How do we prove the whole chain, start to finish, to an auditor? | End-to-End Assurance Record |

This corresponds directly to the “Vetted Agent” custodial state diagram (D-09): Stage 1 precedes the Shipped state; Stage 2 is the Shipped→Activated transition; Stage 3 is the Operating state; Stage 4 is Operating→Sanitised; Stage 5 wraps the entire cycle.

## 3. Stage 1 — Pre-Sales & Governance Pack

The commercial problem this stage solves: a sales conversation that promises audit-readiness but cannot produce evidence on demand loses credibility instantly. The pre-sales process therefore treats the architecture document set itself as a sales asset, not a post-sale formality.

### 3.1 Process Steps

- 1.1 Qualify the opportunity against the Business Vision (client archetype, regulator, use-case fit — Business Architecture v0.2 §2–3)
- 1.2 Present the standing Governance Pack: Architecture Principles, Requirements Catalog (regulatory + vendor-assurance sections), and the “Vetted Agent” narrative (D-09) — pre-answering the standard vendor security questionnaire (REQ-S* series) before it is even asked
- 1.3 Confirm jurisdiction-specific regulatory mapping (GCC-first, per BP-02) and flag any client-specific gap against the Requirements Catalog
- 1.4 Agree engagement scope: which of the 10 agentic use cases will be demonstrated, and confirm synthetic data availability for each (per the BIAN/ACORD-grounded data catalogue)
- 1.5 Schedule the engagement window, including site security clearance lead time

### 3.2 Governance Material Required at This Stage

- A standing, version-controlled “Governance Pack” bundling: Architecture Principles v0.1, the Requirements Catalog's Regulatory and Vendor Security Assurance sections, and a one-page “Vetted Agent” explainer — all reusable across engagements without rework

**OPEN ITEM:** *The Governance Pack itself has not yet been assembled as a standalone, client-shareable artefact — it currently exists as sections spread across other documents. Recommend producing it as its own extract/summary document.*

## 4. Stage 2 — Deployment (Hardware, Then Software)

Deployment is deliberately sequenced hardware-first, software-second, mirroring the “Shipped (cryptographically inert) → Activated” transition in the Vetted Agent state diagram (D-09).

### 4.1 Hardware Provisioning

- 2.1 Receive and inventory-check the appliance against the Technology Architecture v0.1 reference configuration (GPU, ECC memory, removable storage serials)
- 2.2 Confirm physical controls present and functioning: kill-switch, managed micro-switch, tamper-evident seals, absence of wireless modules (per SP-01, SP-03)
- 2.3 Power-on and hardware self-test (nvidia-smi health check, ECC error count baseline — per Technology Architecture §6) — appliance remains cryptographically inert at this point, no data loaded

### 4.2 Software Deployment (Golden Image)

- 2.4 Load the current signed Golden Image release (base OS + application container bundle + model bundle) from encrypted removable media, per Technology Architecture §5
- 2.5 Verify signatures and checksums before promotion; run automated smoke tests (service health checks, vLLM inference endpoint, Keycloak auth, OpenBao secret decryption)
- 2.6 Load the engagement-specific synthetic dataset for the agreed use case(s), per the BIAN/ACORD data catalogue
- 2.7 Dry-run the demonstration script end-to-end before the client is present
- This is the point at which the appliance transitions from “Shipped” to “Activated” in D-09 — the engineer's physical token and time-limited key are what make this transition possible, not a network credential

## 5. Stage 3 — Operations (The Engagement Runbook)

This is the process the demonstrating engineer actually follows once on client premises, corresponding to the “Operating (Network-Gated)” state in D-09 and stages 3–5 of the BPMN value stream (D-02).

### 5.1 On-Site Sequence

- 3.1 Present the appliance and Governance Pack for the client's security audit (per the SIG/ISO 27001/NCA-derived question categories in the Requirements Catalog §3)
- 3.2 Upon approval, establish the controlled network connection: close the physical kill-switch to join the client's isolated dev/test network only — the sole permitted external link
- 3.3 Run the live demonstration, ensuring the audience can see agent persona, task decomposition, workflow state, activity queues, and outputs throughout (per the original demo requirement)
- 3.4 Maintain the deliberation UI pattern for complex use cases (REQ-P02) so reasoning steps remain visible rather than appearing as an opaque black box
- 3.5 Log all engagement activity locally per the audit logging requirements (REQ-A01–A04) for later inclusion in the assurance record

### 5.2 Local Administration During Operations

Per Technology Architecture §6: all engineer interaction with the appliance during operations is local-only — direct console or a 127.0.0.1-bound web UI — never a networked management plane.

## 6. Stage 4 — Guaranteed Secure Wipe

This stage directly answers the question raised: how do we guarantee nothing survives, using immutable/read-only container images as the architectural basis rather than relying on disk-level erasure alone.

### 6.1 The Read-Only Container Principle

Every application container in the Golden Image (FastAPI, Temporal, LangGraph, Presidio, NeMo Guardrails, Langfuse, OpenBao, Keycloak, vLLM) runs with a read-only root filesystem. No engagement data — conversation history, agent state, synthetic dataset, generated outputs — is ever written into a container's image layer. Any data a running container needs to write during a session is directed exclusively to memory-backed, ephemeral storage (tmpfs) that exists only for the life of that container process.

The practical consequence: stopping and removing a container instantly and completely discards every trace of session data held within it, because there was never a persistent, on-disk layer for that data to occupy in the first place. This gives the appliance two independent, stacked guarantees rather than one:

| **Layer** | **Mechanism** | **What It Guarantees** |
| --- | --- | --- |
| Container layer (new) | Read-only root filesystem + tmpfs-only writable paths, per running service | Session data cannot persist beyond a single container's lifetime, by construction — not by policy |
| Storage layer (existing) | TCG Opal 2.0 / FIPS-140 cryptographic erase or physical media surrender (Technology Architecture §7.3) | Any data that did reach persistent disk (e.g. logs required for the assurance record) is destroyed verifiably at engagement close |

### 6.2 Wipe Procedure

- 4.1 At engagement close, stop and remove all application containers — tmpfs-held session data is discarded immediately and irrecoverably as a side effect of container removal
- 4.2 Any data that was deliberately persisted to disk for assurance purposes (audit logs, per Stage 5) is isolated to its own dedicated, removable storage volume — never mixed with the read-only application layer
- 4.3 Execute the disk-level sanitisation choice point already defined in the value stream (D-02): cryptographic erase (seconds) or physical media surrender, client's choice, per SP-04
- 4.4 Client security officer witnesses and signs off the wipe, completing the transition to “Sanitised (Client-Witnessed)” in D-09
- 4.5 The appliance and its removable storage return to the “Shipped (Cryptographically Inert)” state, ready for the next engagement's Golden Image load (Stage 2)

**OPEN ITEM:** *The specific tmpfs size limits and per-service read-only container configuration have not yet been engineered or tested — this is an implementation task for whoever builds the Golden Image, not yet a validated build.*

## 7. Stage 5 — Full Lifecycle Assurance

This stage does not add new activity; it is the discipline of capturing evidence at every preceding stage so the complete start-to-wipe-down chain can be presented to an auditor or client on request — the practical realisation of BP-01 (audit-readiness as a product feature).

### 7.1 What Gets Captured at Each Stage

| **Stage** | **Assurance Evidence Captured** |
| --- | --- |
| 1. Pre-Sales | Governance Pack version presented; client-specific regulatory gap analysis (if any) |
| 2. Deployment | Hardware inventory/serial check; Golden Image release version and signature verification result; smoke-test results |
| 3. Operations | Kill-switch open/close timestamps; audit logs per REQ-A01–A04; any incidents |
| 4. Wipe | Container removal confirmation; disk sanitisation method used (crypto-erase or physical surrender) with client witness sign-off |
| 5. Assurance | Consolidated end-to-end record assembled from stages 1–4, retained by Supplier as evidence of process conformance |

### 7.2 Why This Matters Commercially

A consolidated, evidenced record spanning pre-sales through wipe-down is precisely what converts the “Vetted Agent” narrative (Architecture Principles, SP-02) from a rhetorical device into a demonstrable, repeatable audit trail — the single strongest asset for accelerating future bank approvals.

**OPEN ITEM:** *The Assurance Record template itself (the document/data structure that consolidates all five stages' evidence) has not yet been designed — recommended as the next artefact once this lifecycle is agreed.*

## 8. Cross-Reference to Existing Artefacts

| **Lifecycle Stage** | **Supporting Phase C/D / Diagram Artefact** |
| --- | --- |
| 1. Pre-Sales | Architecture Principles v0.1; Requirements Catalog v0.1 (§2–§3); D-09 |
| 2. Deployment | Technology Architecture v0.1 (§2, §5); D-06; D-09 |
| 3. Operations | Technology Architecture v0.1 (§6); D-02; D-07; D-08 |
| 4. Wipe | Technology Architecture v0.1 (§7.3); D-02; D-09 (this document's new read-only-container principle extends §5) |
| 5. Assurance | Requirements Catalog v0.1 (audit logging section); D-09 |

*Document status: DRAFT — for stakeholder review. Open items are marked in red throughout.*
