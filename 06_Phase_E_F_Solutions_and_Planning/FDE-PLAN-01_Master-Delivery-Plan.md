# MASTER DELIVERY PLAN

*Frontier Deployment Engine*

*Architecture Programme Plan — Gate-Based Path to a Demonstrable, Accreditable Appliance*

| Field | Value |
| --- | --- |
| **Project Name** | Frontier Deployment Engine |
| **Prepared By** | Lead Enterprise Architect |
| **Document Version** | 0.2 (Draft) |
| **Document Date** | 26 November 2026 |
| **Planning Horizon** | Gate-based; durations are indicative and set after spikes |
| **Target Milestone** | Gate G4: demonstrable and accreditable appliance |

## 1. Planning Approach

This plan sequences every remaining TOGAF ADM deliverable against a set of acceptance gates rather than a fixed calendar date. Two things shape the approach:

- This is a demonstration appliance for repeatable on-site demonstrations and embedded engagements, not an enterprise-wide production rollout. Phases E–H (Opportunities & Solutions, Migration Planning, Governance, Change Management) are deliberately scoped lightweight — full TOGAF ceremony on those phases would consume runway the physical build and rehearsal need. Recommend flagging this scope calibration to any stakeholder expecting full enterprise rigour on every phase.
- Physical hardware procurement and build is the true critical path, not documentation. Single-GPU workstation procurement, transit-case shock-mounting, and independent TSCM/penetration testing all have real lead times measured in weeks, not days. Documentation work should run in parallel with procurement, not before it.

## 2. Deliverable Status Dashboard

| **Deliverable** | **TOGAF Phase** | **Status** |
| --- | --- | --- |
| Architecture Vision | Phase A | v0.3 — Complete |
| Business Architecture | Phase B | v0.2 — Complete |
| Architecture Principles | Preliminary | v0.1 — Complete |
| Requirements Catalog | A/B companion | v0.1 — Complete |
| Diagram Catalogue (9 diagrams) | A/B/C/D | v0.1 — Complete (draft-grade, tool-unvalidated) |
| BIAN/ACORD Service Domain mapping | C input | Research complete (AIAPPL-BIAN-009) |
| Data entity catalog (research) | C input | Research complete (AIAPPL-DATA-010) |
| Data Architecture document | Phase C | Not started — next |
| Application Architecture document | Phase C | Not started — next |
| Technology Architecture document | Phase D | Not started |
| Technology Standards Catalog | Phase D | Not started |
| Organizational Model for EA | Preliminary | Not started (gap flagged earlier) |
| Statement of Architecture Work | Phase A companion | Not started (gap flagged earlier) |
| Opportunities & Solutions (work packages) | Phase E | Not started |
| Migration Plan / Implementation Roadmap | Phase F | Not started |
| Implementation Governance (Architecture Contracts) | Phase G | Not started |
| Architecture Change Management approach | Phase H | Not started |
| Legal/compliance sign-off pass | Cross-cutting | Not started — flagged repeatedly as pre-external-use gate |
| BIAN/ACORD terminology verification pass | Cross-cutting | Not started |

## 3. Sequencing Rationale

Order is driven by dependency, not by TOGAF phase numbering alone:

- Data & Application Architecture (Phase C) come next because they consume research already in hand (BIAN-009, DATA-010) — lowest-risk, highest-readiness work available right now.
- Technology Architecture (Phase D) formalisation follows — it mostly consolidates existing research (HW-001, Principles TP-01–03) rather than requiring new discovery, but the Technology Standards Catalog (specific software versions, OS hardening baseline) is a genuine gap needing either vendor research or an internal engineering decision.
- Hardware procurement must start in parallel with Phase C, not after Phase D documentation completes — waiting for paper completion before ordering hardware would consume the build's own lead time unnecessarily.
- Phases E–H are sequenced last and deliberately compressed, since a demo appliance's “migration plan” is really “build, integrate, rehearse, ship” — not a multi-release enterprise transition.
- The two verification passes (legal/compliance sign-off, BIAN/ACORD terminology check) are cross-cutting and should run continuously against whatever documents exist at the time, not as a single end-of-project gate.

## 4. Phased Timeline (Gate-Based)

| **Gate** | **Focus** | **Acceptance Criteria** |
| --- | --- | --- |
| G0 | Preliminary and Phase A baseline | Principles, governance model, Request for Architecture Work, Decision Log and Architecture Repository approved |
| G1 | Phases B–D complete and technology-neutral | Business, Data, Application and Technology architectures reviewed by the Architecture Board; no product names in Phase B–D content |
| G2 | Spikes complete | Written outcomes for: workflow-engine checkpointing, observability stack, guardrail stack, harness patterns (offload, deferred tools, compaction), hardware performance baseline |
| G3 | Build and independent testing | Reference build integrated; Assurance Passport evidence at level 3 or above; independent penetration test and physical inspection reports received |
| G4 | Demonstrable and accreditable | Passport sections 1–8 populated; client-run acceptance test (Stage 4) scripted; demonstration rehearsal passed |

**RISK:** *Hardware lead time, independent testing and documentation all compete for the same effort. Hardware procurement and independent testing are harder to recover from than documentation delay, so confirm supplier lead times at the start of each gate.*

## 5. Immediate Next Actions

- Confirm hardware supplier and place order (or confirm lead time) — this is the actual critical path, independent of any document.
- Draft Data Architecture document, formalising AIAPPL-DATA-010 into TOGAF Data Entity/Component catalog format.
- Draft Application Architecture document, formalising the D-07 stack and AIAPPL-BIAN-009 mapping into an Application Portfolio Catalog.
- Begin the legal/compliance verification pass on regulatory citations already used in the Requirements Catalog, in parallel — don't wait for the full document set to be finished.

## 6. Hardware Procurement Decision

Procurement is a decision for the Approval Board, taken against a written supplier quote and the approved specification in FDE-E-SBB-01: a single-GPU, workstation-class tower (one GPU of 72 to 96 GB with ECC memory, ECC system memory, self-encrypting storage, TPM) in a transit case.

- An earlier dual-GPU small-form-factor design was discarded; procurement must action only against the current specification.
- A written quote from an authorised reseller or integrator is the prerequisite step before any purchase order. Pricing for workstation GPUs has been volatile and should not be assumed from earlier estimates.
- Export-control status of the configuration must be confirmed with the supplier before any cross-border movement.

*Document status: DRAFT — for stakeholder review.*
