# FDE-C-APP-CAT-02

*Interface Catalog*

*Phase C — Application Architecture — Catalog*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Catalog |
| **Phase** | Phase C — Application Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Lists the interfaces between application components, all internal to the appliance boundary except the single gated external connection.

| **Interface** | **Between** | **Protocol/Style** |
| --- | --- | --- |
| Web UI ↔ API backend | SPA / API backend framework | REST over local network |
| API backend ↔ workflow orchestrator | Backend / orchestrator | gRPC or REST (internal) |
| Agent runtime ↔ LLM gateway | Agent framework / inference gateway | OpenAI-compatible API (local) |
| Agent runtime ↔ vector/graph DB | Agent framework / RAG stores | Native driver (internal) |
| Appliance ↔ client network | Appliance / client isolated dev-test network | Operator-gated, single physical link only (per SP-03) |
