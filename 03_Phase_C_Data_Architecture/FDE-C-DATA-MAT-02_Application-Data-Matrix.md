# FDE-C-DATA-MAT-02

*Application/Data Matrix*

*Phase C — Data Architecture — Matrix*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Matrix |
| **Phase** | Phase C — Data Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Maps applications (from the Application Portfolio Catalog, FDE-C-APP-CAT-01) to the data entities they read/write.

| **Application** | **Entities Read** | **Entities Written** |
| --- | --- | --- |
| LangGraph agent runtime | Party, KYCAssessment, Claim, LetterOfCredit (use-case dependent) | Agent state (session-scoped, tmpfs only — see FDE-F-MIG-01) |
| pgvector / RAG store | SOP corpus, regulatory text | — (read-mostly) |
| Neo4j knowledge graph | UBO relationship graphs | — (read-mostly) |
| Langfuse | — | LLM telemetry / trace logs |
| OpenBao | — | Secrets, credentials |
