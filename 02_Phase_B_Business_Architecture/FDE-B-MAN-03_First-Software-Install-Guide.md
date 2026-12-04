# FDE-B-MAN-03

*Guide 2 — First Software Install (Loading the Golden Image & Starting Containers)*

*Phase B — Business Architecture — User Guide (Phase B Extension)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | User Guide (Phase B Extension) |
| **Phase** | Phase B — Business Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose and Scope

Covers loading the Golden Image onto verified hardware (from Guide 1) and bringing every container up in the correct dependency order for the first time. This is the practical “start the docker” sequence, drawn from the Golden Image Content Manifest (FDE-F-MIG-02) and the individual SBB installation instructions, but presented here as one linear walkthrough rather than 30 separate documents.

## 1. Verify Before You Load — Non-Negotiable

- Confirm the Golden Image release signature and SHA-256 checksums BEFORE loading anything. If verification fails, STOP. Do not proceed on a warning, and do not load an unverified release — this is a hard gate, not a recommendation (Implementation Governance, FDE-G-01)

## 2. Load Order — Base Layer

| **Order** | **Component** | **What You Do** |
| --- | --- | --- |
| 1 | Ubuntu Server 24.04.4 + CIS hardening | Already applied if this is a pre-built unit; if reinstalling from scratch, apply the offline Ansible-Lockdown playbook per FDE-E-SBB-04 |
| 2 | NVIDIA Driver + CUDA | Verify already installed and Secure Boot/MOK enrollment complete (should already be done per FDE-E-SBB-05); confirm via nvidia-smi |
| 3 | NVIDIA Container Toolkit | Confirm GPU passthrough works: run the standard test container with --device nvidia.com/gpu=all and check nvidia-smi output inside the container |
| 4 | Podman | Confirm the rootless service account, subordinate UID/GID allocation, and systemd lingering are active (FDE-E-SBB-07) |

## 3. Load Order — Foundational Services

Start these BEFORE the application layer — each later step depends on these being healthy first.

  - Application PostgreSQL + pgvector, and the SEPARATE Keycloak PostgreSQL instance (two distinct database containers, do not confuse them) — FDE-E-SBB-03, 09, 11
  - OpenBao — unseal using the appliance's static per-unit key; execute the bootstrap sequence to generate the Root Token, then securely shred the plaintext init output (FDE-E-SBB-10)
  - Keycloak — confirm it connects to its dedicated PostgreSQL instance and the admin console is reachable locally (FDE-E-SBB-09)
  - NGINX — confirm it starts as a native host service (not a container) and serves the self-signed TLS certificate correctly (FDE-E-SBB-08)

## 4. Load Order — Application & Agent Layer

  - FastAPI backend (FDE-E-SBB-12)
  - Temporal, including schema initialisation against the application PostgreSQL (FDE-E-SBB-19)
  - LangGraph (FDE-E-SBB-20)
  - Neo4j Community Edition, using its native OpenBao-stored credential (FDE-E-SBB-21)
  - Local OCR (Presidio's Arabic pipeline depends on this being available) (FDE-E-SBB-14, 23)
  - NeMo Guardrails, LiteLLM, then vLLM last — vLLM must be running before LiteLLM's health check will pass, and LiteLLM must be running before NeMo Guardrails' routing works (FDE-E-SBB-24, 25, 29)

## 5. Load Order — Observability Layer

  - OpenTelemetry Collector (FDE-E-SBB-16)
  - Langfuse plus its three dependencies: ClickHouse, Redis, MinIO — all four must be healthy before Langfuse reports ready (FDE-E-SBB-26)
  - Prometheus, then Grafana (FDE-E-SBB-27, 28)
  - DeepEval / G-Eval (FDE-E-SBB-17)

## 6. Load Order — Front-End & Data Integration Layer

  - React SPA static assets (served by the already-running NGINX) (FDE-E-SBB-18)
  - Data Integration Layer — starts last, since it depends on Redis (already up from step 12) and the application PostgreSQL (already up from step 1) (FDE-F-LLD-01)

## 7. Smoke Test

- Confirm: PostgreSQL reachable, Keycloak auth succeeds, OpenBao unseals and issues credentials, vLLM inference endpoint responds, all 30 components report healthy
- Run each of the 10 agreed demo use cases end-to-end at least once before departure — do not skip this even if time is short

**OPEN ITEM:** *This is the FIRST installation. Subsequent engagements reuse the same Golden Image (loaded once, reset between engagements per the wipe/reload cycle) — you will not normally repeat this full 16-step sequence for every engagement, only for a fresh build or a Golden Image version update.*
