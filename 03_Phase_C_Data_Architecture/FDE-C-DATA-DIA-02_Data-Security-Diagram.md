# FDE-C-DATA-DIA-02

*Data Security Diagram*

*Phase C — Data Architecture — Diagram*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Diagram |
| **Phase** | Phase C — Data Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | ArchiMate 4 |

## Purpose

Shows the security controls wrapping each data entity, cross-referencing Architecture Principles SP-01–05.

**DIAGRAM SPECIFICATION — RENDERING PENDING:** *Layered diagram: Data Entity → wrapped by Application-layer control (Presidio PII redaction, NeMo Guardrails) → wrapped by Container-layer control (read-only root filesystem + tmpfs, per Lifecycle Process Architecture §6) → wrapped by Storage-layer control (TCG Opal 2.0/FIPS-140 encryption, per Technology Architecture §7.3). Each layer independently removable/verifiable by an auditor.*
