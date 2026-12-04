# FDE-C-APP-DIA-08

*Software Distribution Diagram*

*Phase C — Application Architecture — Diagram*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Diagram |
| **Phase** | Phase C — Application Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | ArchiMate 4 / UML Deployment |

## Purpose

The design-agnostic counterpart to the Golden Image mechanism described with specific tooling in Technology Architecture v0.1 §5. Describes the distribution PATTERN, not the specific implementation.

**DIAGRAM SPECIFICATION — RENDERING PENDING:** *Diagram showing three-layer distribution pattern: (1) Immutable base layer, rebuilt only on OS/driver baseline change; (2) Versioned application bundle layer, the primary update mechanism; (3) Versioned data/model bundle layer, updated independently. All three layers transferred via physical removable media to the air-gapped target — no network distribution path exists. Rollback shown as a two-slot promotion pattern. See FDE-F-MIG-01 for the specific named tooling (OCI containers, Cosign, etc.) that implements this pattern.*
