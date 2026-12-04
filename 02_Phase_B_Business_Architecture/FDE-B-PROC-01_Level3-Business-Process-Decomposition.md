# FDE-B-PROC-01

*Level 3 Business Process Decomposition*

*Phase B — Business Architecture — Process Catalog*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Process Catalog |
| **Phase** | Phase B — Business Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Closes a structural gap identified on review: the document set had Level 1–2 (Business Service/Function Catalog, FDE-B-CAT-04) and Level 4–5 (Engagement Build & Breakdown Runbook, FDE-B-LIFE-02) but nothing at Level 3 — the discrete, named, numbered process with a defined trigger, inputs, outputs, owner, and step sequence. This document supplies that layer, using a standard Level 1–5 hierarchy (Category → Group → Process → Activity → Task).

| **Level** | **Granularity** | **Example** | **Documented In** |
| --- | --- | --- | --- |
| 1 — Category | Business Service | Demonstration Delivery Service | FDE-B-CAT-04 |
| 2 — Group | Business Function | Live Agentic Demonstration | FDE-B-CAT-04 |
| 3 — Process | Discrete process, this document | Establish Controlled Network Connection | FDE-B-PROC-01 (this document) |
| 4 — Activity | Checklist-level action | “Verify Golden Image release signature” | FDE-B-LIFE-02 |
| 5 — Task | Individual system command/click | sudo nvme sanitize command | SBB documents (e.g. FDE-E-SBB-01) |

## 1. Demonstration Delivery Service (Level 1) — Level 3 Processes

### 1.1 Conduct On-Site Security Audit Presentation

| **Field** | **Detail** |
| --- | --- |
| Trigger | Appliance arrives at client site, pre-departure checks complete |
| Inputs | Governance Pack; physical appliance with intact tamper-evident seals; HBOM/SBOM documentation |
| Outputs | Client security officer approval (or rejection) to proceed to network connection |
| Owner | Demonstrating Engineer (presents); Client Security Officer (approves) |

**Steps:**

- Present appliance and Governance Pack to client security/audit officer
- Demonstrate physical evidence: tamper seals intact, wireless modules absent, removable storage present
- Answer vendor security questionnaire items using pre-prepared Governance Pack content
- Record approval/rejection outcome to the Assurance Record

### 1.2 Establish Controlled Network Connection

| **Field** | **Detail** |
| --- | --- |
| Trigger | Client security officer approval granted (Process 1.1 output) |
| Inputs | Approved appliance; client's isolated dev/test network access point |
| Outputs | Live, gated, single connection between appliance and client network; connection event logged |
| Owner | Demonstrating Engineer |

**Steps:**

- Physically connect appliance to client network via managed micro-switch
- Close the physical Ethernet kill-switch (operator action, visible to client)
- Verify Data Integration Layer is inspecting/logging traffic in both directions
- Confirm no path exists to the public internet

### 1.3 Execute Live Agentic Demonstration

| **Field** | **Detail** |
| --- | --- |
| Trigger | Controlled network connection established (Process 1.2 output) |
| Inputs | Agreed use-case scope; loaded synthetic dataset(s); dry-run already completed pre-departure |
| Outputs | Completed demonstration; client business sponsor impression; session logged |
| Owner | Demonstrating Engineer (operates); Client Business Sponsor (audience) |

**Steps:**

- Launch the agreed use case(s) via the local web UI
- Display agent persona, task decomposition, workflow state, and outputs throughout (per original demo requirement)
- Surface the “deliberation” UI for complex use cases rather than a single opaque answer
- Log all activity per REQ-A01–A04 for the Assurance Record

## 2. Security Attestation Service (Level 1) — Level 3 Processes

### 2.1 Assemble and Present Governance Pack

| **Field** | **Detail** |
| --- | --- |
| Trigger | Client opportunity qualified and use-case scope agreed |
| Inputs | Architecture Principles; Requirements Catalog regulatory/vendor-assurance sections; Vetted Agent narrative |
| Outputs | Client-shareable Governance Pack extract |
| Owner | Synchron Sales/Delivery |

**Steps:**

- Extract current Principles, Requirements, and Vetted Agent summary into a standalone pack
- Version-tag the pack to the current architecture repository state
- Present to client sales contact ahead of any on-site visit

### 2.2 Respond to Vendor Security Questionnaire

| **Field** | **Detail** |
| --- | --- |
| Trigger | Client issues a SIG/ISO 27001/NCA-derived questionnaire |
| Inputs | Governance Pack; Requirements Catalog vendor-assurance section (REQ-S01–11) |
| Outputs | Completed questionnaire response, pre-answered where possible |
| Owner | Synchron EA Practice |

**Steps:**

- Map client questionnaire items to the 15-category consolidated question list (Requirements Catalog §3)
- Draft responses using existing Governance Pack content
- Escalate any item without an existing answer to the Architecture Governance Owner

## 3. Secure Sanitisation Service (Level 1) — Level 3 Processes

### 3.1 Execute Container-Level Wipe

| **Field** | **Detail** |
| --- | --- |
| Trigger | Live demonstration concluded (Process 1.3 output); kill-switch opened |
| Inputs | Running application containers holding session-scoped tmpfs data |
| Outputs | All session data discarded; containers stopped and removed |
| Owner | Demonstrating Engineer |

**Steps:**

- Open the physical kill-switch (network disconnect) as the first action
- Stop and remove all application containers
- Confirm no session data persisted outside the dedicated audit-log volume

### 3.2 Execute Disk-Level Sanitisation

| **Field** | **Detail** |
| --- | --- |
| Trigger | Container-level wipe complete (Process 3.1 output) |
| Inputs | Client's sanitisation method choice (crypto-erase or physical surrender) |
| Outputs | Sanitised, client-witnessed appliance; signed-off Assurance Record entry |
| Owner | Demonstrating Engineer (executes); Client Security Officer (witnesses) |

**Steps:**

- Offer the client security officer the choice of method
- Execute cryptographic erase (seconds) or facilitate physical media removal/surrender
- Capture client witness signature
- Confirm appliance has returned to “Shipped (Cryptographically Inert)” state (D-09)

## 4. Appliance Provisioning Service (Level 1) — Level 3 Processes

### 4.1 Hardware Check-In and Verification

| **Field** | **Detail** |
| --- | --- |
| Trigger | Appliance received from storage/prior engagement, or freshly built |
| Inputs | Asset register; physical appliance |
| Outputs | Verified, healthy hardware ready for Golden Image load |
| Owner | Demonstrating Engineer |

**Steps:**

- Confirm chassis/motherboard/GPU serial numbers against the asset register
- Confirm tamper-evident seals intact
- Confirm wireless module absence by visual inspection
- Power on; verify nvidia-smi reports expected GPU/driver state with zero pre-existing ECC errors

### 4.2 Golden Image Load and Verification

| **Field** | **Detail** |
| --- | --- |
| Trigger | Hardware check-in passed (Process 4.1 output) |
| Inputs | Current signed Golden Image release; Golden Image Content Manifest (FDE-F-MIG-02) |
| Outputs | Verified, running application stack; smoke tests passed |
| Owner | Demonstrating Engineer |

**Steps:**

- Verify release signature and checksums BEFORE loading — reject on any failure
- Load base OS image (if due), application container bundle, and model bundle
- Run automated smoke tests across all loaded services
- Confirm loaded version matches the intended release

### 4.3 Apply Engagement-Specific Configuration

| **Field** | **Detail** |
| --- | --- |
| Trigger | Golden Image verified (Process 4.2 output) |
| Inputs | Agreed use-case scope; client jurisdiction |
| Outputs | Appliance configured and dry-run-ready for this specific engagement |
| Owner | Demonstrating Engineer |

**Steps:**

- Apply jurisdiction/compliance overlay for the client's regulatory environment
- Load synthetic dataset(s) for the agreed use case(s) only
- Dry-run each agreed use case end-to-end before departure

## 5. Governance & Conformance Service (Level 1) — Level 3 Processes

### 5.1 Govern Golden Image Release

| **Field** | **Detail** |
| --- | --- |
| Trigger | New SBB or component version available for inclusion |
| Inputs | Candidate SBB; standing Architecture Principles |
| Outputs | Approved (or rejected) release candidate |
| Owner | Architecture Governance Owner; Approval Board |

**Steps:**

- Check candidate SBB against standing Principles (TP-01, SP-01–06) — the TDA check
- Confirm automated smoke tests pass
- Architecture Governance Owner signs off; Approval Board promotes to active if no blocking Risk Register items

### 5.2 Manage Certification Renewal

| **Field** | **Detail** |
| --- | --- |
| Trigger | Certification expiry approaching, or a triggering event occurs (chassis opening, major architecture change) |
| Inputs | Current certification status; renewal cadence table (FDE-G-02) |
| Outputs | Renewed or scheduled certification |
| Owner | Architecture Governance Owner |

**Steps:**

- Check renewal cadence table for due/overdue certifications
- Engage independent TSCM sweep or penetration test provider
- File the resulting certificate/report into the Governance Pack

### 5.3 Review Architecture Risk Register

| **Field** | **Detail** |
| --- | --- |
| Trigger | Scheduled review point, or a new risk identified during any other process |
| Inputs | Current Risk Register (FDE-A-06) |
| Outputs | Updated Risk Register; escalations raised where needed |
| Owner | Architecture Governance Owner |

**Steps:**

- Review open items for status change
- Log any newly identified risk from ongoing SBB/engagement work
- Escalate any Critical/High item to the Approval Board

## Summary

13 Level 3 processes now documented across the 5 Level 1 Business Services, each with a trigger, inputs, outputs, owner, and step sequence — closing the gap between the Business Service/Function Catalog (Levels 1–2) and the Build & Breakdown Runbook (Levels 4–5).

**OPEN ITEM:** *Cycle-time/KPI targets per Level 3 process (e.g. expected duration for Process 4.2) have not yet been set — these are operational metrics best defined once the first real engagement provides baseline timing data, not assumed in advance.*
