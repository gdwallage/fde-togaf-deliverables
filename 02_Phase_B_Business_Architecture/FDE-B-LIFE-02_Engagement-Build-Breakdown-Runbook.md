# FDE-B-LIFE-02

*Engagement Build & Breakdown Runbook*

*Phase B Extension — Business Process — Operational Runbook*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Operational Runbook |
| **Phase** | Phase B Extension — Business Process |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Turns Lifecycle Process Architecture (FDE-B-LIFE-01) Stages 2 and 4 into concrete, checkbox-level checklists a demonstrating engineer actually follows — the narrative process description made operational.

## A. BUILD Checklist (Start of Engagement)

### A.1 Hardware Check-In (per FDE-E-SBB-01)

- □ Confirm chassis, motherboard, GPU serial numbers match the appliance's registered asset record
- □ Confirm tamper-evident seals intact (no prior unauthorised access)
- □ Confirm wireless module absence by visual inspection (Principle SP-01)
- □ Power on; verify nvidia-smi reports expected GPU model, driver version, ECC status with zero pre-existing errors

### A.2 Golden Image Load

- □ Verify Golden Image release signature and checksums BEFORE loading (reject if verification fails — do not proceed on a warning)
- □ Load base OS image (if this is a fresh unit or an OS-layer update is due)
- □ Load application container bundle; confirm version matches the intended release per the Golden Image Content Manifest (FDE-F-MIG-02)
- □ Load model bundle for the agreed use cases only (per Lifecycle Process Architecture step 1.4 scope agreement)
- □ Run automated smoke tests: PostgreSQL reachable, Keycloak auth succeeds, OpenBao unseals, vLLM inference endpoint responds, all containers report healthy

### A.3 Engagement-Specific Configuration

- □ Apply client-specific jurisdiction/compliance overlay (per Requirements Catalog regulatory mapping for the client's jurisdiction)
- □ Load synthetic dataset(s) for the agreed use case(s) only — not the full library
- □ Dry-run each agreed use case end-to-end BEFORE the client is present

### A.4 Pre-Departure

- □ Confirm physical kill-switch is in the OPEN (disconnected) position — appliance must leave Supplier premises in the network-disconnected state
- □ Log build completion, Golden Image version, and use-case scope to the Assurance Record (Lifecycle Process Architecture §7)

## B. BREAKDOWN Checklist (End of Engagement)

### B.1 Live Session Close

- □ Confirm demonstration concluded; no further client interaction pending
- □ Open the physical kill-switch (disconnect from client network) — this is the FIRST breakdown action, before any data handling

### B.2 Container-Level Wipe (per Lifecycle Process Architecture §6.1)

- □ Stop and remove all application containers — tmpfs-held session data discarded as a structural side effect
- □ Confirm no session data was inadvertently persisted outside the dedicated audit-log volume

### B.3 Sanitisation Choice Point

- □ Offer the client's security officer the choice: (a) cryptographic erase (seconds) or (b) physical media surrender for client-controlled destruction
- □ Execute chosen method; capture client witness sign-off
- □ Confirm appliance has returned to “Shipped (Cryptographically Inert)” state per the Vetted Agent state diagram (D-09)

### B.4 Assurance Record Closure

- □ Consolidate build-stage, operations-stage, and wipe-stage evidence into the Assurance Record
- □ Log any incidents, deviations, or exceptions to the Architecture Risk Register (FDE-A-06)

**OPEN ITEM:** *This runbook assumes all SBBs (Days 1–10) are complete and the Golden Image Content Manifest is finalised. Until then, treat as a draft sequence — several smoke-test steps reference components not yet built.*
