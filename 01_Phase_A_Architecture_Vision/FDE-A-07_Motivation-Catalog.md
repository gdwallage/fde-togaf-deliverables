# FDE-A-07

*Motivation Catalog*

*Phase A — Architecture Vision — Catalog (ArchiMate Motivation Layer)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Catalog (ArchiMate Motivation Layer) |
| **Phase** | Phase A — Architecture Vision |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | ArchiMate 4 (Motivation layer) |

## Purpose

Consolidates every ArchiMate Motivation-layer element referenced across the document set — Stakeholder, Driver, Assessment, Goal, Outcome, Principle, Requirement, Constraint, and Value — into one place. Previously scattered across the Vision, Stakeholder Map, and Business Architecture documents with no single consolidated view; Outcome, Constraint, and Value elements had never been made explicit as distinct artefacts.

## 1. Stakeholders

Full detail in Stakeholder Map (FDE-A-05). Summary: Client Information Security/Audit Officer, Client Business Sponsor, Approval Board, Supplier Sales/Delivery, Regulators (indirect), Adjacent Offering (adjacent business unit).

## 2. Drivers

Full detail in Driver/Goal/Objective Catalog (FDE-B-CAT-02). Summary: data cannot leave bank premises; audits routinely fail vendor hardware; demand for a repeatable capability in regulated markets; an adjacent supplier offering exists and must be positioned against.

## 3. Goals (Aspirational) vs. Outcomes (Measurable) — Newly Distinguished

| **Goal (aspirational)** | **Outcome (measurable, newly stated)** |
| --- | --- |
| Enable credible on-site AI demonstration without data egress | A live agentic demonstration is delivered at a client site with zero internet connectivity and zero data retained afterward |
| Materially shorten bank audit outcomes | The appliance's documentation set pre-answers a defined majority of the ~900-question vendor security assessment before the client asks |
| Keep a demonstrable product ready | A working appliance, built to the approved hardware/software specification, is available for demonstration or embedded engagement on request |
| Establish a repeatable regional delivery capability | A second engagement is delivered using the same Golden Image and process within [target not yet set] of the first |
| Position the appliance as complementary to the adjacent offering | A documented capability boundary exists and is used consistently in sales conversations |

**OPEN ITEM:** *Outcome measures marked [target not yet set] are placeholders — these need an actual number/date from the business, not an architecture assumption.*

## 4. Principles

Full detail in Architecture Principles (FDE-PRE-01) — 16 principles across Business, Data, Application, Technology, and Security domains.

## 5. Requirements

Full detail in Requirements Catalog (FDE-AB-01) — 47 requirements across regulatory/compliance, vendor security assurance, and non-functional domains.

## 6. Constraints (Newly Consolidated as a Distinct Element)

- Absolute: no public internet connectivity, under any configuration, ever (Principle SP-01)
- Absolute: freestanding hardware only, no server-rack dependency (Principle TP-01)
- Flexible: no fixed external date; readiness is gated by the Master Delivery Plan (Architecture Vision)
- Fixed: no pre-set hardware budget — must be presented to an approval board with cost-efficiency comparisons (Requirements Catalog §1)
- Fixed: GCC jurisdictions (Saudi Arabia, UAE, Qatar, Bahrain) take documentation priority over global-secondary jurisdictions (Principle BP-02)

## 7. Value (Newly Consolidated — Value Proposition per Stakeholder)

| **Stakeholder** | **Value Delivered** |
| --- | --- |
| Client Information Security/Audit Officer | A documentation and physical-evidence set that answers the standard vendor questionnaire before it's asked, shortening approval time |
| Client Business Sponsor | A credible, live, multi-agent demonstration rather than a slide deck — evidence the technology actually works |
| Supplier Sales/Delivery | A repeatable, reusable engagement capability rather than a one-off bespoke build per client |
| Approval Board | A cost-transparent, comparative hardware/configuration decision rather than a single vendor-pushed option |
| Supplier EA Practice | A fully traceable, standards-conformant architecture repository usable across future engagements |

**OPEN ITEM:** *This Motivation Catalog should be treated as the master cross-reference for all four Motivation sub-elements going forward — update it whenever a Driver, Goal, Principle, Requirement, Constraint, or stakeholder Value changes, rather than letting these drift out of sync across separate documents.*
