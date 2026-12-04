# FDE-E-SBB-19

*Solution Building Block — Temporal (Workflow Orchestrator)*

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
| Product | Temporal Server + Admin Tools + UI |
| Version | Server/Admin Tools 1.31.2, UI 2.48.1 — independently verified: CVE-2026-33186 (gRPC-Go authorization bypass) and CVE-2026-34986 are both confirmed real CVEs. The specific claim that Temporal 1.31.2 is the fix release for these was not independently cross-checked against Temporal's own release notes — treat as plausible, confirm at build time. |
| Licence | MIT |
| Role | Durable workflow orchestrator; also realises Event Triggers natively (FDE-E-SBB-13) via Temporal Schedules |

## 2. Installation (Air-Gapped, Rootless Podman)

- Staging: pull server/admin-tools/UI images, podman save to tarballs
- Target: podman load; schema init via admin-tools' temporal-sql-tool against the ALREADY-SEPARATE application PostgreSQL 16.x instance (not Keycloak's) — creates temporal and temporal_visibility databases, runs setup-schema then update-schema
- Server + UI launched within a shared Podman pod (rootless containers can't share localhost networking otherwise) — gRPC port 7233, UI port 8233, both above the unprivileged port boundary so no sysctl changes needed

## 3. Configuration — Native Cron/Schedule (Event Trigger Replacement)

| **Parameter** | **Setting** | **Rationale** |
| --- | --- | --- |
| Overlap Policy | Skip (non-idempotent tasks e.g. AML/KYC sync) or BufferOne (queued document processing) | Prevents race conditions / thundering herd |
| Timezone | Explicit IANA names (e.g. Europe/Berlin) | Avoids DST double-fire/skip bugs that plague traditional cron |
| Catchup Window | 1 hour (not the 1-year default) | Prevents CPU/GPU exhaustion recovering from an extended outage on a single appliance |
| Pause-on-Failure | Enabled | Sequential failures indicate systemic issues; halts rather than infinite-retries |

## 4. Integration Points

Separate schemas (temporal, temporal_visibility) on the application PostgreSQL instance keep orchestration load isolated from Keycloak's identity data. Serves as the durable execution backbone for LangGraph (FDE-E-SBB-20) — LangGraph nodes run as Temporal Activities, orchestration logic as a deterministic Workflow, connected via the pod's gRPC port.

## 5. Dependencies

- Requires: application PostgreSQL 16.x (FDE-E-SBB-03/11), Podman (FDE-E-SBB-07)
- Required by: LangGraph (FDE-E-SBB-20)

## 6. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Staging and packaging | 1.0 person-days |
| Schema initialisation | 0.5 person-days |
| Rootless pod configuration | 1.0 person-days |
| Schedule migration (cron/webhook logic → Temporal Schedules) | 1.0 person-days |
| TOTAL | 3.5 person-days |
