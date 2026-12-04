# FDE-E-SBB-18

*Solution Building Block — React/TypeScript SPA (Front-End)*

*Phase E — Opportunities* ***&*** *Solutions — Solution Design (Low-Level)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Solution Design (Low-Level) |
| **Phase** | Phase E — Opportunities & Solutions |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Resolution — Build-Time Only, No Runtime Container

The original reference architecture diagram itself annotates this as “Node.js build-time only” — correctly anticipating that the SPA does not need a running Node.js server in production. React/TypeScript compiles to static HTML/CSS/JS, which NGINX (FDE-E-SBB-08, already complete) serves directly. No new runtime component is needed; what was missing was simply the build-and-transfer SBB for the static assets themselves.

## 2. Product and Version

| **Field** | **Value** |
| --- | --- |
| Product | React + TypeScript, built via Node.js/npm (staging machine only) |
| Version | Not yet specified — depends on the actual UI codebase, which has not yet been designed/built |
| Licence | MIT (React) |
| Role | Consumer-facing local web UI — the interface the Client Business Sponsor and Demonstrating Engineer actually see |

## 3. Installation (Air-Gapped)

- Staging (connected): run npm install and npm run build on the staging machine — Node.js/npm is NEVER needed on the air-gapped target
- Transfer: the build output (static HTML/CSS/JS bundle) is copied via encrypted media, not the Node.js toolchain
- Target: static files placed in NGINX's serving directory; no application server process required

## 4. Integration Points

Authenticates via Keycloak (FDE-E-SBB-09) using a standard OIDC redirect flow; calls the FastAPI backend (FDE-E-SBB-12) for all data operations. NGINX (FDE-E-SBB-08) serves the static bundle and reverse-proxies API calls to FastAPI.

## 5. Dependencies

- Requires: NGINX (complete), Keycloak (complete), FastAPI (complete) — all foundational pieces already exist; this SBB has been unblocked since Day 4

## 6. Open Item

**OPEN ITEM:** *The actual UI design/component set for displaying agent persona, task decomposition, workflow state, and outputs (the original core demo requirement) has not yet been designed. This SBB covers the build/deployment mechanism only — the UI's actual content and component design is separate work, not yet scoped into any Day.*

## 7. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Build pipeline setup (staging npm build → static bundle → transfer → NGINX serve) | 1.0 person-days |
| Keycloak OIDC integration on the front-end | 1.0 person-days |
| TOTAL (excludes actual UI design/component work — separate, unscoped) | 2.0 person-days |
