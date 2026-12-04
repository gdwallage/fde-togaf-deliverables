# FDE-E-SBB-27

*Solution Building Block — Prometheus (Metrics)*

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
| Product | Prometheus (open-source) |
| Version | v3.13.x — independently verified: must be at or beyond the patched point releases for two real CVEs (below); exact “3.13.1” patch and “LTS” branding not independently confirmed, confirm current release at build time |
| Licence | Apache 2.0 |
| Role | Metrics collection across the locked stack |

**OPEN ITEM:** *BOTH CVES INDEPENDENTLY VERIFIED REAL (confirmed via GitHub's own security advisories and NVD): CVE-2026-40179 (stored XSS via unescaped metric names/labels in the web UI, affecting 3.0–3.5.1 and 3.6.0–3.11.1, fixed in 3.5.2/3.11.2) and CVE-2026-42154 (remote-read snappy-decode memory exhaustion DoS, fixed in 3.5.3/3.11.3). Any version at or beyond these point releases is safe — the specific “3.13.1 LTS” framing in the original SBB was not independently confirmed as an official release name, but the underlying security requirement (avoid pre-fix versions) is correct and verified.*

## 2. Installation (Air-Gapped, Rootless Podman)

- Staging/target: standard pull-save-load-run pattern
- Prometheus runs as UID 65534 (nobody) by default — podman unshare chown required on the TSDB volume before mount
- --web.enable-lifecycle flag allows config reload via HTTP POST without a full restart

## 3. Scrape Target Configuration

| **Component** | **Prerequisite for Metrics Exposure** |
| --- | --- |
| Neo4j 2026.06.0 CE | server.metrics.prometheus.enabled=true in neo4j.conf, built-in exporter on port 2004 |
| Temporal 1.31.2 | --metrics-port 8000 flag on the server; SDK workers need a custom scrape port (e.g. 8077) |
| Keycloak 26.7.0 | --metrics-enabled=true flag exposes auth throughput/latency on /metrics |
| OpenBao 2.6.0 | telemetry stanza in openbao.hcl; requires a bearer token with read capability on /v1/sys/metrics — authenticated scraping, not open |
| LiteLLM v1.92.0 | callbacks: ["prometheus"] in config.yaml; PROMETHEUS_MULTIPROC_DIR required if running multiple ASGI workers |
| FastAPI | prometheus-fastapi-instrumentator library for a standard /metrics endpoint |

## 4. Dependencies

- Requires: metrics-exposure configuration changes on Neo4j, Temporal, Keycloak, OpenBao, LiteLLM, FastAPI — this is genuinely broad configuration surface, not just standing up one container
- Required by: Grafana (FDE-E-SBB-28) as its primary data source

## 5. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Container deployment (mechanically simple) | 0.5 person-days |
| Configuring metrics exposure across 6 upstream components + OpenBao bearer-token automation | 1.5 person-days |
| TOTAL | 2.0 person-days |
