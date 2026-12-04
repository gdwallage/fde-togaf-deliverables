# FDE-PRE-02

*Organizational Model for Enterprise Architecture*

*Preliminary Phase — Governance Model*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Governance Model |
| **Phase** | Preliminary Phase |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Defines who governs the Frontier Deployment Engine architecture, their decision rights, and the escalation path for exceptions — the standing gap flagged repeatedly since Architecture Principles v0.1.

## Governance Roles

| **Role** | **Decision Rights** | **Held By (Current)** |
| --- | --- | --- |
| Architecture Governance Owner | Approves changes to Architecture Principles; approves each new Golden Image release baseline before field deployment | Supplier EA Practice |
| Approval Board | Approves hardware/configuration spend decisions and Gate G0–G4 passage | Role to be assigned by the Supplier; see RACI below |
| Principle Exception Authority | Approves a documented exception where a specific client's local regulation conflicts with a Principle (per Principles §7) | Not yet named — open item |
| Demonstrating Engineer | Operational authority during an engagement only — no architecture governance rights | Supplier field staff |

## Exception Process

- A proposed exception to any Architecture Principle must be documented: which principle, why it cannot be satisfied for this engagement, the compensating control proposed, and sign-off from the Principle Exception Authority
- Exceptions are logged in the Architecture Risk Register (FDE-A-06) as a standing risk, not closed once approved — they remain visible until the underlying principle conflict is resolved architecturally

**OPEN ITEM:** *The Approval Board and Principle Exception Authority have not yet been named to specific individuals/roles within Supplier — this is a real organisational decision outstanding, not an architecture gap.*

## RACI (v0.2)

| Activity | Architecture Governance Owner | Approval Board | Principle Exception Authority | Lead Architect | Security Accreditor (client) |
| --- | --- | --- | --- | --- | --- |
| Approve principles | A | C | C | R | I |
| Approve gate passage | C | A | I | R | I |
| Approve exception | C | I | A | R | C |
| Release golden image baseline | A | I | I | R | C |
| Accept appliance for use on client premises | I | I | I | C | A |

## Architecture Board and Maturity

The Approval Board acts as the Architecture Board for this programme: it meets at each gate, holds a quorum of the governance owner, security lead and delivery lead, and records every decision in the Decision Log (FDE-PRE-07). Target maturity for architecture governance is Defined (level 3) by Gate G3.
