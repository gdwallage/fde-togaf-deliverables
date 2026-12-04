# FDE-C-APP-CAT-01

*Application Portfolio Catalog*

*Phase C — Application Architecture — Catalog*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Catalog |
| **Phase** | Phase C — Application Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | ArchiMate 4 (Application layer) |

## Purpose

Formalises the self-hosted application stack shown in Diagram D-07 into a catalog. Each entry names the application CATEGORY it belongs to (design-agnostic); the specific product is not repeated here — see FDE-E-SBB-02 for the named solution.

| **Application Category** | **Function** | **Layer** |
| --- | --- | --- |
| Web application front-end | Consumer-facing SPA | Access |
| Reverse proxy / ingress | Request routing, TLS termination | Access |
| Local identity provider | Authentication (replaces cloud IdP) | Access |
| API backend framework | REST/async ingress | Orchestration & Control Plane |
| Durable workflow orchestrator | Long-running workflow, signals, pauses | Orchestration & Control Plane |
| Relational database | Persistent state | Orchestration & Control Plane |
| Agent orchestration framework | Multi-agent reasoning/task graph | Agent Runtime |
| Vector database | RAG / semantic search | Integration & Tooling |
| Graph database | Knowledge graph / entity relationships | Integration & Tooling |
| PII redaction engine | Data governance (input) | Model Inference & Governance |
| Guardrails engine | Topic/grounding/output governance | Model Inference & Governance |
| LLM inference gateway | Model routing | Model Inference & Governance |
| Local model-serving runtime | Inference execution (self-hosted only, no cloud target) | Model Inference & Governance |
| Data Integration Layer | Inspects, logs, and enforces allow-list on all data flows in both connectivity modes (Principle SP-06); applies PII/guardrail governance to ingress data | Integration & Tooling / Security boundary |
| LLM observability platform | Trace/telemetry capture | Observability |
| Metrics/dashboard platform | System health visualisation | Observability |
| Secrets management (vault) | Credential/key custody | Compliance, Identity & Security |
