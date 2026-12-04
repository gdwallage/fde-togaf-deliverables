# FDE-C-DATA-DIA-04

*Data Lifecycle Diagram*

*Phase C — Data Architecture — Diagram*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Diagram |
| **Phase** | Phase C — Data Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | UML State / ArchiMate 4 |

## Purpose

Formalises, as a standalone diagram, the data lifecycle already described narratively in Lifecycle Process Architecture §6.

**DIAGRAM SPECIFICATION — RENDERING PENDING:** *State diagram: [Not Present] → (Golden Image load, Stage 2) → [Loaded, Read-Only Reference] → (agent session start) → [Session-Scoped, tmpfs] → (container stop OR engagement close) → [Discarded] — with a parallel path for deliberately-persisted assurance/audit data: [Session Data] → (Stage 5 capture) → [Persisted to Dedicated Audit Volume] → (Stage 4 wipe) → [Cryptographically Erased / Physically Surrendered]. This should be drawn as a direct companion to the D-09 Vetted Agent state diagram.*
