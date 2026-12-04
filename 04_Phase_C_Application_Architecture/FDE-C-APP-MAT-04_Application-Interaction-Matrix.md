# FDE-C-APP-MAT-04

*Application Interaction Matrix*

*Phase C — Application Architecture — Matrix*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Matrix |
| **Phase** | Phase C — Application Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Shows which application categories interact with which others directly (cell = interaction exists).

|  | **API Backend** | **Workflow Orch.** | **Agent Runtime** | **LLM Gateway** | **Vector/Graph DB** |
| --- | --- | --- | --- | --- | --- |
| API Backend | — | Yes | No | No | No |
| Workflow Orch. | Yes | — | Yes | No | No |
| Agent Runtime | No | Yes | — | Yes | Yes |
| LLM Gateway | No | No | Yes | — | No |
