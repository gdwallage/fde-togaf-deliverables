# FDE-E-SBB-25

*Solution Building Block — LiteLLM Gateway*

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
| Product | LiteLLM Gateway — open-source MIT tier |
| Version | v1.92.0 — plausible given release cadence since the confirmed March 2026 incident (below), exact patch not independently confirmed |
| Licence | MIT |
| Role | Central routing/abstraction layer between governance (NeMo Guardrails) and inference (vLLM) |

**OPEN ITEM:** *SECURITY INCIDENT — INDEPENDENTLY VERIFIED (not just the SBB's claim): LiteLLM versions 1.82.7 and 1.82.8 WERE genuinely compromised on 24 March 2026. Confirmed via multiple independent sources (NHS England, Snyk, Trend Micro, Sonatype, and LiteLLM's own official incident postmortem): a threat actor group ('TeamPCP') compromised the Trivy security scanner used in LiteLLM's CI/CD pipeline, stole PyPI publishing credentials, and published malicious versions containing a credential-stealing, Kubernetes-lateral-movement, persistent-backdoor payload via a malicious litellm_init.pth file. LiteLLM's own fix release was v1.83.0. CORRECTION TO THE ORIGINAL SBB CLAIM: the specific exfiltration domain ‘models.litellm.cloud’ could NOT be independently verified against any of six independent security research sources — do not repeat this specific domain as fact; the confirmed IOCs are a sysmon.py/sysmon.service persistence mechanism and Kubernetes secret access, not that domain. DECISION: absolutely avoid 1.82.7/1.82.8; pin a version well after the fix (1.83.0), confirm the exact current stable at build time.*

## 2. Tier Decision

TDA-consistent: LiteLLM Enterprise adds SSO/SAML/OIDC, Okta SCIM, and multi-tenant budgeting — all solving a many-users/many-teams problem this single-operator appliance does not have, same reasoning as Neo4j and NeMo Guardrails. Open-source MIT tier includes virtual key generation, cost-based routing, and PostgreSQL logging — sufficient and correctly the only justified choice.

## 3. Installation (Air-Gapped, Rootless Podman)

- Staging: pull and save the confirmed-safe image version to a tarball
- Target: podman load; connect to the existing application PostgreSQL 16.x instance (FDE-E-SBB-03) for telemetry persistence
- LITELLM_SALT_KEY must be generated once as a static offline value and preserved permanently — changing it renders historical telemetry undecipherable

## 4. Configuration — Sole vLLM Routing (Principle SP-01)

model_list maps a single alias directly to the local vLLM endpoint via the hosted_vllm/ prefix. Critically: fallbacks and context_window_fallbacks are entirely OMITTED from router_settings — not set to empty, simply absent. This means a vLLM failure returns an honest HTTP 503/429 to the caller rather than silently falling back to any external provider, which would violate SP-01. This is the correct way to implement 'no cloud fallback', not a configuration flag that could be accidentally left permissive.

## 5. Integration Points

Fixed pipeline: NGINX → NeMo Guardrails → LiteLLM → vLLM. Human operators and dashboards never talk to LiteLLM or vLLM directly. LiteLLM logs synchronously to PostgreSQL — database latency directly impacts LLM response latency, so DB health monitoring matters for more than just data integrity.

## 6. Dependencies

- Requires: application PostgreSQL (FDE-E-SBB-03), vLLM (Day 9, pending)
- Required by: NeMo Guardrails (FDE-E-SBB-24)

## 7. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Image staging and DB schema initialisation | 0.5 person-days |
| Routing config and strict fail-closed testing | 0.5 person-days |
| End-to-end telemetry verification | 0.5 person-days |
| TOTAL | 1.5 person-days |
