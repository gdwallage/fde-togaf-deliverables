# FDE-E-SBB-21

*Solution Building Block — Neo4j (Knowledge Graph)*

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
| Product | Neo4j COMMUNITY EDITION (corrected — see Revision Note) |
| Version | 2026.06.0; langchain-neo4j 0.10.0 — versions plausible given Neo4j calendar-versioning, not independently confirmed |
| Licence | GPLv3 (Community Edition) — no commercial licence required |
| Role | Knowledge graph for multi-hop entity resolution, specifically the AML/KYC UBO-resolution use case |

**OPEN ITEM:** *REVISION NOTE (TDA challenge, the Lead Architect): the original SBB recommended Enterprise Edition for Keycloak OIDC integration. Independently verified against Neo4j's own documentation that OIDC/SSO genuinely IS an Enterprise-only feature — that technical claim was correct. However, the underlying architectural need was wrong: OIDC/SSO exists to solve centralized access control for MANY users across an organisation. This appliance has exactly one operator at a time, whose access is already gated by the physical custody chain (tamper seals, kill-switch, cryptographic activation per the Vetted Agent state model, Diagram D-09) — there is no second, lower-privilege user population during a live engagement that database-layer federation is protecting against. Community Edition's native username/password authentication, with the credential generated per-appliance and stored in OpenBao (the same custody pattern used for every other secret on this box), achieves the same practical security outcome without a commercial licence. DECISION: switch to Community Edition; the Neo4j Enterprise cost item is REMOVED from the Risk Register and Operating Model Canvas Suppliers list.*

## 2. Edition Decision — Corrected

Community Edition. Authentication via native Neo4j credentials, generated per-appliance at provisioning time and stored in OpenBao (FDE-E-SBB-10), consistent with how every other service credential on the appliance is handled. No Keycloak federation at the database layer. If a future engagement model introduces genuinely multiple concurrent users with different clearance levels accessing the graph simultaneously, revisit this decision — but that is not the current single-operator model.

## 3. Installation (Air-Gapped, Rootless Podman)

- Staging: pull neo4j:2026.06.0 (Community, NOT -enterprise), podman save to tarball
- Target: podman load; create host directories for data/logs/import/plugins
- Rootless-specific fix: Neo4j's container drops to UID 7474 internally, which won't map to the host user by default — use podman unshare to enter the user namespace and chown the host directories to 7474:7474, and suffix volume mounts with :z for SELinux relabeling

## 4. Configuration — Native Authentication

- NEO4J_AUTH environment variable set to neo4j/, sourced from OpenBao at container start, never hardcoded in the image
- No OIDC/SSO configuration — Community Edition does not support it, and per the revised decision above, it is not needed

## 5. Integration Points — AML/KYC UBO Resolution

LangGraph connects via langchain-neo4j's GraphCypherQAChain over the Bolt port (7687), authenticating with the OpenBao-sourced native credential. Natural-language UBO resolution requests are translated to Cypher 25 by the LLM; fuzzy entity matching uses the APOC library's apoc.text.levenshteinSimilarity function. Results feed back into the LangGraph agent for AML sanction-list evaluation and human-in-the-loop escalation.

## 6. Dependencies

- Requires: OpenBao (FDE-E-SBB-10) for credential storage, Podman (FDE-E-SBB-07)
- Required by: LangGraph (FDE-E-SBB-20) for the AML/KYC use case

## 7. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Rootless infrastructure (namespace mapping, SELinux, volume durability) | 1.0 person-days |
| Native credential provisioning via OpenBao (reduced from OIDC federation work) | 0.5 person-days |
| Agent Cypher integration and UBO schema design | 2.0 person-days |
| TOTAL | 3.5 person-days (reduced from 5.0 — Enterprise/OIDC federation work removed) |
