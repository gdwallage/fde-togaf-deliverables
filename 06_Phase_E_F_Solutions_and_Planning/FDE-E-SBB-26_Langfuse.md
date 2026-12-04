# FDE-E-SBB-26

*Solution Building Block — Langfuse (LLM Observability)*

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
| Product | Langfuse (self-hosted, open-source MIT tier) |
| Version | v3.223.0 — v4 exists but is preview/beta with unstable Metrics/Observations APIs for self-hosted use; v3 correctly the mature choice |
| Licence | MIT |
| Role | LLM tracing/observability for LiteLLM and LangGraph |

TDA-consistent tier decision: Langfuse Cloud/Enterprise adds SAML/SSO and multi-tenant RBAC, both irrelevant to a single-operator appliance — open-source self-hosted correctly selected, same reasoning pattern as every other component this fortnight.

**OPEN ITEM:** *SIGNIFICANT NEW INFRASTRUCTURE, NOT PREVIOUSLY IN THE GOLDEN IMAGE MANIFEST: Langfuse v3's architecture requires THREE new components beyond the existing PostgreSQL instance — ClickHouse (OLAP analytics store for traces), Redis (cache + BullMQ event queue), and MinIO (S3-compatible object storage for raw events/media). This is a real, legitimate architectural expansion confirmed by Langfuse's own v3 self-hosting requirements, not something to fold in quietly — added explicitly to the Golden Image Manifest and resource sizing below.*

## 2. New Dependency Components

| **Component** | **Version** | **Role** | **Rootless Podman Note** |
| --- | --- | --- | --- |
| ClickHouse | 24.3-alpine | Columnar OLAP store for traces/observations/scores | Container defaults to UID 101; requires podman unshare chown before mount |
| Redis | 7.2-alpine | Cache + event queue (BullMQ) for ingestion API responsiveness | Container defaults to UID 999 |
| MinIO | RELEASE.2026-06-08 (exact current release unverified) | S3-compatible object storage for raw events/media, ensures recoverability if DB unavailable | Requires accessible ownership, commonly UID 1000 |

## 3. Installation (Air-Gapped, Rootless Podman)

- Staging: pull and save Langfuse core + worker images, plus ClickHouse/Redis/MinIO images, to separate tarballs
- Target: podman load all images; create persistent volumes; podman unshare chown each to its container's internal UID (101/999/1000) before first mount — this rootless namespace step is required for all three new dependencies, not optional
- PostgreSQL: Langfuse does NOT need its own PostgreSQL container — a dedicated logical database (langfuse_db) is created on the existing locked application PostgreSQL 16.x instance
- Headless initialisation via environment variables (LANGFUSE_INIT_*) avoids relying on the web UI for first-run setup, appropriate for an air-gapped provisioning flow

## 4. Configuration

Standard env-var wiring for DATABASE_URL, CLICKHOUSE_URL, REDIS_CONNECTION_STRING, S3_ENDPOINT. Secrets (NEXTAUTH_SECRET, SALT, ENCRYPTION_KEY) generated per-appliance, consistent with the OpenBao custody pattern used everywhere else — not hardcoded in the image.

## 5. Integration Points

- LiteLLM (FDE-E-SBB-25): add callbacks: ["langfuse"] to config.yaml, with LANGFUSE_PUBLIC_KEY/SECRET_KEY/HOST env vars
- LangGraph (FDE-E-SBB-20): initialise the Langfuse CallbackHandler; set LANGFUSE_TRACING_ENVIRONMENT to enforce logical separation even on one machine

## 6. Resource Sizing Impact

**OPEN ITEM:** *This SBB adds THREE new containers (ClickHouse, Redis, MinIO) to the appliance's resource budget beyond what Technology Architecture originally sized. Flag for a resource re-check once all of Week 2's SBBs are complete — the cumulative RAM/CPU/disk footprint across 26 components should be validated against the locked hardware (single workstation-class GPU (72 to 96 GB, ECC) tower) before Day 10 wrap-up.*

## 7. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Deploy + configure Langfuse core/worker, ClickHouse, Redis, MinIO (rootless namespace mapping) | 3.5 person-days |
