# FDE-E-SBB-24

*Solution Building Block — NVIDIA NeMo Guardrails*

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
| Product | NeMo Guardrails — open-source Apache 2.0 tier (not NVIDIA AI Enterprise) |
| Version | 0.23.0 — claimed to replace the Annoy C++ library with NumPy-based exact search, removing the need for a C++ toolchain in the container; not independently verified this turn |
| Licence | Apache 2.0 |
| Role | Topic/grounding governance — input and output rails around the LLM |

TDA-consistent tier decision: NVIDIA AI Enterprise (NVAIE) provides enterprise support SLAs and fleet telemetry — both irrelevant/prohibited for a single-operator, air-gapped appliance that cannot phone home. Open-source Apache 2.0 tier contains the full Colang engine and local jailbreak-detection classifiers; correctly the only justified choice.

## 2. Installation (Air-Gapped, Rootless Podman)

- Staging: pre-download auxiliary models offline (sentence-transformer embeddings via fastembed, a local jailbreak-detection ONNX model) — these run BEFORE the main LLM call, so must also be fully local
- Environment flags: NEMOGUARDRAILS_OFFLINE=true, NEMO_GUARDRAILS_NO_USAGE_STATS=1 — explicit telemetry disablement at the application layer, not just network-level blocking
- Target: podman run on the governance-net network, port 8001

## 3. Configuration

- config.yml routes all generative requests to the local LiteLLM gateway (FDE-E-SBB-25) via the OpenAI-compatible engine, with a dummy api_key — no cloud model ever configured
- Rails activated: input (jailbreak detection), output (self-check hallucination)
- Colang (.co) files define semantic boundaries — vector-based intent matching intercepts off-topic queries before they reach the main LLM

## 4. Integration Points

Sits in the generative request path as an OpenAI-compatible proxy: upstream agents call NeMo Guardrails, which then calls LiteLLM, which calls vLLM. Latency note: output rails like self-check hallucination require a SECOND LLM call to validate the first response — monitor cumulative latency, this is a genuine throughput cost, not free governance.

## 5. Dependencies

- Requires: LiteLLM (FDE-E-SBB-25) as the downstream routing target
- Required by: all agentic use cases requiring output governance

## 6. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Offline model procurement and containerization | 1.0 person-days |
| Colang policy architecture | 2.5 person-days |
| Jailbreak/vulnerability testing | 1.5 person-days |
| LiteLLM integration tuning | 0.5 person-days |
| TOTAL | 5.5 person-days |
