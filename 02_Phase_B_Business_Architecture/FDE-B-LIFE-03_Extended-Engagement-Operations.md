# FDE-B-LIFE-03

*Extended Engagement Operations — the Supplier agentic delivery team*

*Phase B — Business Architecture — Business Process*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Business Process |
| **Phase** | Phase B — Business Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Status and Correction

CORRECTED (24 July 2026): the Engine supports the Supplier agentic delivery team — not a generic "Frontier Deployment engineering team" as earlier drafted, and not primarily a single-day visit. The team works continuously on-site, inside the client's office, for the full 4–6 week engagement. This is the PRIMARY operating model the Engine exists to support, not a secondary variant alongside a separate short-demo product.

## 2. One Engine, One Continuous Engagement — Not Two Products

Earlier drafting of this document framed a short live demonstration and the extended engagement as two separate "types." That framing is corrected here: there is one engagement, run by the Agentic Business Solutions team, and a short, compelling live demonstration (e.g. an opening moment at an industry event, or the start of a new client relationship) is ONE CAPABILITY the Engine provides within that continuous engagement — not a distinct product with its own separate lifecycle.

| **Moment** | **What Happens** |
| --- | --- |
| Opening / demonstration capability | A live, credible multi-agent demonstration — proves the Engine and the team's approach are real, not slideware. Synthetic or illustrative data is appropriate here. |
| The engagement itself (the actual work) | The Agentic Business Solutions team works on-site for 4–6 weeks: interviewing client staff, designing personas from real conversations, designing workflows, defining prompts, ingesting real client data (sneakernet or controlled API), moving toward agents performing tasks increasingly autonomously — always visible through the Glass Box UI. |

## 3. Custody and Support — Confirmed

Continuous on-site presence by the Agentic Business Solutions team throughout the engagement. This resolves custody and support cleanly: physical custody never breaks, and there is no remote-diagnostics gap because the team is physically present to troubleshoot directly.

## 4. Real Client Data — Legitimate and Governed by Existing Architecture

**OPEN ITEM:** *Distinct from the earlier* ***"never source real client documents"*** *principle, which was specifically about Supplier never requesting real bank documents for OUR OWN internal SBB/architecture testing. What happens during the actual engagement — the client's own real data flowing in via sneakernet or controlled API — is legitimate contracted work, already governed by the Data Integration Layer (allow-listing, audit logging), Presidio (PII redaction), and NeMo Guardrails. No architecture change needed; this was a documentation gap, not a design gap.*

- Mode A (sneakernet): real client files via BatchFileIngestor (FDE-F-LLD-01 F5) — checksum, allow-list, content governance
- Mode B (controlled API): real client systems via IngressInspector/EgressInspector (F3/F4) — treated as untrusted input requiring governance, confirmed as the correct posture for genuinely sensitive data

## 5. Evolving Autonomy

Agents performing tasks "much more autonomously" over the engagement implies workflows carry more Human Approval gateway nodes early (while trust is established) and fewer as configuration matures — a workflow-design pattern for the on-site team to apply, not an architecture change. The Glass Box Deliberation UI's always-visible reasoning is what makes reduced gating safe at all: autonomy increases, observability does not decrease.

## 6. Workflow Design Activity — Still Open

**OPEN ITEM:** *OPEN QUESTION, still awaiting the Lead Architect's answer: does the Workflow Designer screen need to support formal BPMN notation directly, or is BPMN modelling a separate upstream activity translated into the existing Agent/HumanApproval/APICall node graph? Affects real scope for the remaining UI build (Action E4).*

## 7. Still Not Yet Done

- Rewrite the Governance Pack (FDE-B-SALES-01) to reflect ONE continuous engagement model led by the Agentic Business Solutions team, with the live demonstration correctly positioned as an opening capability, not a separate product narrative
- Confirm the BPMN question before finalising remaining Workflow Designer scope
- Commercial/contractual implications of a 4–6 week on-site engagement — out of scope for architecture, flagged for Sales/commercial input
