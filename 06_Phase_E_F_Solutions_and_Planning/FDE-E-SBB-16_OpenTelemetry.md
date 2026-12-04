# FDE-E-SBB-16

*Solution Building Block — OpenTelemetry*

*Phase E — Opportunities* ***&*** *Solutions — Solution Design (Low-Level)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Solution Design (Low-Level) |
| **Phase** | Phase E — Opportunities & Solutions |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Product and Version

| **Field** | **Value** |
| --- | --- |
| Product | OpenTelemetry Collector + language SDKs (Python) |
| Version | Collector: current stable contrib distribution — exact version NOT independently verified, confirm at build time |
| Licence | Apache 2.0 |
| Role | Traces/logs instrumentation — feeds Prometheus (metrics) and Langfuse (LLM-specific traces), both Day 8 |

## 2. Installation (Air-Gapped, Rootless Podman)

- Staging: pull the OpenTelemetry Collector contrib image, save to tarball; also stage the Python OTel SDK packages for FastAPI/LangGraph instrumentation
- Transfer and podman load on target

## 3. Configuration

- Collector configured with OTLP receiver (from instrumented FastAPI/LangGraph) and two exporters: Prometheus (metrics) and Langfuse (LLM-specific traces)
- No external/cloud exporter configured — both destinations are local containers, consistent with Principle SP-01

## 4. Integration Points

FastAPI (FDE-E-SBB-12) and LangGraph (Day 6) are instrumented with the OTel Python SDK; both send traces to the local Collector, which fans out to Prometheus and Langfuse. This clarifies the ambiguity flagged in the Golden Image Manifest — OpenTelemetry is its own component, feeding into rather than being replaced by Day 8's Prometheus/Langfuse.

## 5. Dependencies

- Required by: Prometheus and Langfuse (Day 8) both depend on this being correctly instrumented upstream

## 6. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Staging and packaging | 0.5 person-days |
| Collector configuration and exporter wiring | 0.5 person-days |
| SDK instrumentation of FastAPI/LangGraph | 1.0 person-days |
| TOTAL | 2.0 person-days |
