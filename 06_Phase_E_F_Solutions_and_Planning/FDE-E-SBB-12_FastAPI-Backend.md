# FDE-E-SBB-12

*Solution Building Block — FastAPI (Backend Ingress)*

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
| Product | FastAPI |
| Version | 0.139.2 claimed — PARTIALLY VERIFIED: the underlying feature/fix cited (thread-safe router route building, PR #16013) is confirmed real on FastAPI's own release notes, appearing in a mid-July 2026 update. The exact patch number 0.139.2 was not independently confirmed from available sources — treat the version pin as “confirm at build time against the live PyPI listing” rather than as settled. |
| Licence | MIT |
| Role | Asynchronous REST ingress — orchestrates data flow between UI, pgvector, and GPU inference |

## 2. Installation (Air-Gapped, Rootless Podman)

- Staging: build a container from python:3.12-slim, pinned requirements (fastapi, uvicorn, PyJWT[crypto], SQLAlchemy, asyncpg, pgvector-python), running as a dedicated non-root user
- Transfer and podman load; run with --device nvidia.com/gpu=all (CDI-based passthrough, consistent with the pattern established for GPU access in rootless containers — no conflict, no privilege escalation needed)

## 3. Configuration & Integration — Authentication

Validates Keycloak-issued JWTs entirely OFFLINE via cached JWKS public keys (PyJWKClient), not via Token Introspection — this is the correct choice: introspection would require a network round-trip to Keycloak on every API call, adding latency and tight coupling unsuitable for a high-throughput inference ingress layer. Public keys fetched once, cached, used for local RS256 signature verification.

## 4. Configuration & Integration — Data Layer

Connects to the application PostgreSQL/pgvector instance (FDE-E-SBB-11) via SQLAlchemy 2.0 + asyncpg — an async driver is mandatory, since a synchronous driver would block FastAPI's event loop during vector searches. Database credentials obtained dynamically from OpenBao (FDE-E-SBB-10), never hardcoded.

## 5. Dependencies

- Requires: Keycloak (FDE-E-SBB-09) for JWKS endpoint, pgvector (FDE-E-SBB-11) for data layer, OpenBao (FDE-E-SBB-10) for dynamic credentials, NVIDIA Container Toolkit (FDE-E-SBB-06) for GPU passthrough
- Required by: the local web UI and, ultimately, the agentic application logic (LangGraph, vLLM — Days 6 and 9)

## 6. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Staging and packaging (CDI-enabled container) | 0.5 person-days |
| Keycloak integration (JWKS caching, offline RBAC verification) | 1.5 person-days |
| Database integration (SQLAlchemy/asyncpg/pgvector wiring) | 1.5 person-days |
| TOTAL | 3.5 person-days |
