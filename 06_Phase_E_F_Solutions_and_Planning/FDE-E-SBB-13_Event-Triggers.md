# FDE-E-SBB-13

*Solution Building Block — Event Triggers*

*Phase E — Opportunities* ***&*** *Solutions — Solution Design (Resolution, Not a New Install)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Solution Design (Resolution, Not a New Install) |
| **Phase** | Phase E — Opportunities & Solutions |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Resolution

Event Triggers (webhook/cron/queue) do NOT require a new product. This capability is fully realised by components already locked:

- Webhook trigger: a FastAPI endpoint (FDE-E-SBB-12) receives the inbound call and starts a Temporal workflow (FDE-E-SBB pending, Day 6)
- Cron trigger: Temporal's native cron schedule feature (Temporal Cron Schedules) starts a workflow on a defined interval — no separate scheduler needed
- Queue trigger: Temporal's own task queue mechanism (which every Temporal workflow already uses to dispatch work to workers) serves this role directly

## Why No New SBB Is Needed

The original reference architecture diagram shows Event Triggers as a separate box because its cloud-native context assumed external services (e.g. a cloud queue, a scheduled Lambda). In our self-hosted, single-appliance architecture, Temporal already provides durable cron scheduling and task queueing as core features — introducing a second, separate trigger system would duplicate functionality Temporal already owns.

## Dependencies

Fully dependent on Temporal (Day 6) and FastAPI (complete, FDE-E-SBB-12). No standalone effort estimate — covered within Temporal's own SBB configuration work.
