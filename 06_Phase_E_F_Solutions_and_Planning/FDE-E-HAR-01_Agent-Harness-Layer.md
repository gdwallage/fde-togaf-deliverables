# FDE-E-HAR-01

*Agent Harness Layer*

*Phase E — Solution Building Block*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Solution Building Block |
| **Phase** | Phase E — Opportunities and Solutions |
| **Version** | 0.1 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Specifies the governed agent harness that sits between the workflow platform and local model and tool endpoints. This is Phase E content; the technology-neutral requirement is principle AP-04 and requirements REQ-AG01 to REQ-AG06.

## Capabilities

| Capability | Behaviour | Requirement |
| --- | --- | --- |
| Large-result offload | Results above a configurable token threshold (default 6,000) are stored locally and replaced by a reference | REQ-AG01 |
| Deferred tool loading | Only tool names are exposed initially; full schemas load on demand from a signed catalogue | REQ-AG02 |
| Context compaction | Long sessions are summarised with an audit record of what was dropped | REQ-AG01 |
| Isolated sub-agents | Each sub-agent receives its own context and least-privilege tool set | REQ-AG03 |
| Per-tool approval | Each tool has policy: allow, ask human, deny; decisions logged | REQ-AG02 |
| Instruction-only skills | Skills are text instructions; executable skills require signature and approval | REQ-AG04 |
| Offline operation | Local model endpoints only; telemetry disabled | REQ-AG05 |

## Integration

- Workflow platform provides orchestration, human review nodes, promotion between environments and evaluation.
- Guardrail and PII services are called before and after model calls.
- Observability records traces locally and feeds the evidence export (REQ-AG06).

## Deferred

Sandboxed code execution and code-mode tooling are deferred (DEC-003).

## Spikes

| Spike | Question | Exit criterion |
| --- | --- | --- |
| S1 | Offload and deferred loading on local models | Context use falls measurably with no task-quality loss |
| S2 | Workflow checkpointing engine choice | Recovery after power loss within defined time |
| S3 | Observability stack choice | Fully offline, complete traces, acceptable footprint |
| S4 | Guardrail and PII stack choice | Meets T5 test with acceptable latency |
