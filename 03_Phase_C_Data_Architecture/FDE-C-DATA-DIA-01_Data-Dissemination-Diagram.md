# FDE-C-DATA-DIA-01

*Data Dissemination Diagram*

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

Shows where each data entity physically resides across the appliance's application components.

**DIAGRAM SPECIFICATION — RENDERING PENDING:** *Show the appliance's internal application boundary (single physical enclosure, per Technology Architecture §2) with PostgreSQL, pgvector, and Neo4j as the only entities holding data beyond a single container's tmpfs lifetime. Explicitly show NO dissemination path leaving the appliance boundary except the single gated connection to the client's isolated network (per SP-01/SP-03) — this diagram's primary purpose is proving absence of external dissemination, not describing a distribution network.*
