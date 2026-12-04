# FDE-B-SALES-01

*Governance Pack — Client-Shareable Extract*

*Phase B — Business Architecture — Sales* ***&*** *Marketing Asset*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Sales & Marketing Asset |
| **Phase** | Phase B — Business Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Purpose

Assembled per Implementation Action Tracker item S1: a standalone, version-controlled, client-shareable extract of the architecture repository — the asset a Supplier sales contact presents to a bank BEFORE the appliance ever arrives on-site, pre-answering the vendor security questionnaire rather than reacting to it. Content is drawn entirely from already-approved architecture documents; nothing new is asserted here.

**OPEN ITEM:** *LEGAL GATE: per Implementation Action Tracker items L2 and L3, the regulatory citations and marketing claims in this pack have NOT yet received legal/compliance sign-off. This document is NOT yet cleared for external client distribution — mark as INTERNAL DRAFT until L2/L3 close.*

## 1a. The Engagement Model — One Continuous Engagement, Not a One-Day Visit

CORRECTED FRAMING (24 July 2026): the Engine supports the Supplier agentic delivery team across a continuous, on-site engagement typically running 4–6 weeks — not a single-day visit. A short, compelling live demonstration is one capability the Engine provides at the OPENING of an engagement, proving the approach is real rather than slideware; it is not the whole product. The substance of the engagement is the team working inside the client's own office: interviewing staff, designing personas from real conversations, designing workflows, defining agent prompts, and working with the client's own real data (via controlled physical transfer or a gated live connection) — with agents performing tasks increasingly autonomously as the engagement matures, always visible through the Glass Box interface.

## 2. The Core Narrative — “Vetted Agent,” Not Unmanaged Hardware

Most vendor hardware entering a bank is assessed as an unmanaged IT asset — a slow, adversarial process. The Frontier Deployment Engine is designed and operated using custodial conventions closer to a vetted contractor's equipment: cryptographically inert until an authorised engineer activates it on-site with a physical token, custody-controlled throughout the engagement, and returned to an inert state before it leaves the building — provably, not just by assertion (Architecture Principles, SP-02).

## 3. What We Guarantee — Architecture-Level, Not Policy-Level

| **Guarantee** | **How It**'**s Enforced** |
| --- | --- |
| No public internet connectivity, ever | Wireless hardware is physically absent at build time — not disabled, absent (Principle SP-01) |
| No data survives an engagement | Every application container runs with a read-only root filesystem; session data exists only in memory (tmpfs) and is discarded the instant the container stops — a structural guarantee, not a policy promise |
| Full audit trail of everything that crosses the boundary | The Data Integration Layer inspects and logs every byte in both directions, in both connectivity modes, treating your network as untrusted input regardless of source |
| Client controls final sanitisation | Your security officer chooses cryptographic erase (seconds) or physical media surrender — our engineer never makes that call unilaterally |
| Freestanding, inspectable hardware | A standard desktop-class tower, not a server rack — sits on a table, no special infrastructure, nothing hidden |

## 4. Standards Conformance

- TOGAF Standard, 10th Edition — full architecture development method, Preliminary through Migration Planning
- ISO/IEC/IEEE 42010 — architecture description conformance
- ISO/IEC 27001 — information security management
- ISO/IEC 42001 — AI Management System (bias, hallucination, societal-impact risk — beyond what 27001 covers)
- Data entities grounded in BIAN, ACORD, and ISO 20022 — not bespoke schemas invented for this project

## 5. What We Can Show You, Live

Ten agentic use cases are demonstrable against synthetic data, spanning corporate lending, AML/KYC entity resolution, claims triage, regulatory gap analysis, trade finance, private banking covenant monitoring, and more — mapped to recognised industry service domains (BIAN/ACORD), not invented scenarios.

## 6. Regulatory Awareness — GCC-First

**OPEN ITEM:** *PENDING LEGAL SIGN-OFF (Action Tracker L2): the specific regulatory citations below are reported from architecture research and have NOT been independently verified against primary legal texts by qualified counsel. Do not present these to a client as confirmed legal fact until L2 closes.*

- Saudi Arabia: SAMA, SDAIA (PDPL)
- UAE: CBUAE
- Qatar: QCB, QFCRA
- Bahrain: CBB

## 7. Frequently Asked Vendor Security Questions — Pre-Answered

| **Question** | **Answer** |
| --- | --- |
| Can this device reach the internet? | No — architecturally impossible, wireless hardware is physically absent, not just disabled |
| What happens to our data after the demo? | Discarded automatically when containers stop (structural, not policy); disk-level sanitisation is your choice at engagement close |
| How do we know what data crossed the network? | Full audit trail from the Data Integration Layer, available on request |
| Is this rack equipment requiring special access? | No — a standard desktop tower, sits on any table |
| Who controls the network connection? | A physical kill-switch, operated visibly by our engineer, with your officer present |

## 8. Complementary Positioning

The Frontier Deployment Engine is complementary to, not competing with, an adjacent supplier AI offering — a distinct capability with a maintained boundary between the two.

## 9. Document Control

| **Field** | **Value** |
| --- | --- |
| Status | INTERNAL DRAFT — not cleared for external distribution pending Action Tracker items L2/L3 |
| Source documents | Architecture Principles (FDE-PRE-01), Requirements Catalog (FDE-AB-01), Architecture Vision (FDE-A-01), Diagram D-09 (Vetted Agent state model) |
| Version control | This pack must be re-extracted whenever any source document changes — it is a derived artefact, not independently maintained |
