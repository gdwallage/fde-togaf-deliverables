# FDE-B-MAN-04

*Guide 4 — Monitoring & Audit*

*Phase B — Business Architecture — User Guide (Phase B Extension)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | User Guide (Phase B Extension) |
| **Phase** | Phase B — Business Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose and Scope

Covers two related but distinct activities: (1) monitoring system health during an engagement, and (2) auditing what happened, either for your own assurance or in response to a client's security officer. Distinct from Guide 3 (Access & Use, FDE-B-MAN-01), which covers running the live demo itself.

## 1. Live Health Monitoring (During an Engagement)

| **Tool** | **What It Shows You** | **When To Check It** |
| --- | --- | --- |
| Grafana dashboards (FDE-E-SBB-28) | GPU utilisation, container health, request latency across the stack | Glance at this before and during a demo if you have a second screen or break in presenting |
| Prometheus (FDE-E-SBB-27) | Underlying raw metrics — rarely needed directly, Grafana is the normal interface | Only if a Grafana dashboard looks wrong and you need to check the raw data source |
| Activity Queue Monitor (in-app panel, FDE-E-SBB-22) | Live workflow/task state — this is what you show the AUDIENCE | Continuously visible during a demo, per Guide 3 |
| Connection Control Panel (in-app panel) | Live network connection state, buffering status | Continuously visible whenever Mode B (live connection) is active |

## 2. Reviewing LLM-Specific Behaviour (Langfuse)

- Langfuse (FDE-E-SBB-26) captures every LLM call: the exact prompt, the response, latency, and token usage — useful if a client asks “what exactly did the model see and say” after a demo
- Access via its own web interface (separate from the main appliance UI) using the operator credentials set at provisioning
- If you need to show a specific trace to a client, use Langfuse's trace view rather than trying to reconstruct it from the Deliberation UI's collapsed summary cards

## 3. Continuous Evaluation Review (G-Eval / DeepEval)

- DeepEval-based evaluations (FDE-E-SBB-17) run asynchronously against logged outputs, using vLLM itself as the judge model — these are not visible during a live demo, they are a post-hoc quality check
- Review evaluation scores after an engagement if you want to confirm output quality met the per-use-case rubrics defined during Golden Image provisioning

## 4. Auditing Boundary Crossings (Data Integration Layer)

This is the audit trail a client security officer will most likely ask about — everything that crossed the appliance's network boundary, in either connectivity mode.

- The in-app Immutable Audit Trail (Connection Control Panel, per Guide 3 §8) shows the most recent 4–5 entries with pass/block icons — sufficient for live reassurance during a demo
- For a FULL audit history, query the Data Integration Layer's audit log directly (stored in the application PostgreSQL per FDE-F-LLD-01 §6) — this is not exposed in the simplified in-app view, and requires direct database access via an administrator
- Each audit record includes: timestamp, direction (inbound/outbound), protocol, payload size, and the allow-list verdict — correlated with an OpenTelemetry trace ID if you need to cross-reference against the observability stack

## 5. Compiling the Assurance Record

Per Lifecycle Process Architecture §7, the Assurance Record consolidates evidence from every stage of the engagement (pre-sales through wipe) into one presentable package.

| **Stage** | **Evidence to Include** |
| --- | --- |
| Pre-Sales | Governance Pack version presented; any client-specific regulatory gap analysis |
| Deployment | Hardware inventory check results; Golden Image release version and signature verification result |
| Operations | Kill-switch open/close timestamps; audit log excerpt for the session; any incidents |
| Wipe | Sanitisation method used and client witness confirmation |

- Assemble this record after every engagement, not just when a client asks — it is far easier to compile immediately than to reconstruct later

## 6. If a Security Officer Asks a Direct Question

| **Question** | **Where To Find The Answer** |
| --- | --- |
| “What exactly connected to our network, and when?” | Data Integration Layer audit log (§4) — direction, timestamp, protocol per entry |
| “What did the AI actually see and generate?” | Langfuse trace view (§2) |
| “How do you know the model isn't hallucinating?” | G-Eval/DeepEval scores (§3), plus the live Deliberation UI's grounding checks (NeMo Guardrails) |
| “Prove nothing is still running/connected right now” | Connection Control Panel topology view (should show severed/red state after disconnection) |
