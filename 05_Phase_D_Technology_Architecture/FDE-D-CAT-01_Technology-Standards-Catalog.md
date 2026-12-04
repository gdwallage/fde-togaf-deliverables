# FDE-D-CAT-01

*Technology Standards Catalog*

*Phase D — Technology Architecture — Catalog*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Catalog |
| **Phase** | Phase D — Technology Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Design-agnostic re-draft of Technology Architecture v0.1. States each technology STANDARD the appliance must satisfy as a category or property, never as a named product. The specific product satisfying each standard is documented in FDE-E-SBB-01/02, not here.

| **Technology Standard** | **Required Property** | **Rationale** |
| --- | --- | --- |
| Compute platform | GPU-accelerated inference platform, ECC memory, professional/enterprise-validated (not consumer-grade) | Audit/lifecycle documentation credibility (Principle SP-02) |
| Physical form factor | Freestanding, no server-rack dependency, transportable by 1–2 people | Principle TP-01 |
| Persistent storage | Removable, self-encrypting, standards-conformant (TCG Opal 2.0 or equivalent, FIPS-140 where required) | Principle TP-02 |
| Operating system | Hardened enterprise Linux distribution with an active LTS support cycle and a published CIS (or equivalent) benchmark | REQ-S04 |
| Secure boot chain | UEFI Secure Boot with verifiable firmware-to-kernel trust chain | REQ-S04 |
| Model-serving runtime | Open, locally-hostable inference runtime with no mandatory external licensing call at runtime | Principle SP-01 (no internet) |
| Network isolation | Two governed connectivity modes only: (A) batch physical-media transfer, no live connection; (B) gated live connection to client is isolated dev/test network via physical, operator-visible isolation mechanism. Public internet path physically absent in both modes. | Principle SP-01, SP-03 |
| Data integration / boundary control | A governed data-inspection layer applying allow-list enforcement and content governance to all data crossing the appliance boundary in either mode — the physical gate controls the connection, this controls the content | Principle SP-06 |
| Deployment mechanism | Offline-transferable, versioned, signed release bundle with offline rollback capability | Principle BP-03 |
| Container runtime hardening | Read-only root filesystem support with ephemeral (memory-backed) writable storage | Lifecycle Process Architecture §6 |

## Addendum v0.2

| Category | Technology standard |
| --- | --- |
| Agent harness | Governed harness enforcing tool allowlist, per-tool approval, context offload, isolated sub-agents (AP-04) |
| Compute | Single GPU, 72 to 96 GB, ECC memory, workstation class |
