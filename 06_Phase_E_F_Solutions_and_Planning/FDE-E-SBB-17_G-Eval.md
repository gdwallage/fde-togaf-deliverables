# FDE-E-SBB-17

*Solution Building Block — G-Eval (Continuous LLM Evaluation)*

*Phase E — Opportunities* ***&*** *Solutions — Solution Design (Low-Level)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Solution Design (Low-Level) |
| **Phase** | Phase E — Opportunities & Solutions |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Product and Method

| **Field** | **Value** |
| --- | --- |
| Method | G-Eval — an LLM-as-judge evaluation methodology, not itself a standalone deployable product |
| Implementation vehicle | DeepEval (open-source Python evaluation framework implementing the G-Eval metric) |
| Version | DeepEval current stable — exact version NOT independently verified, confirm at build time |
| Licence | Apache 2.0 (DeepEval) |
| Role | Continuous evaluation of agent outputs — correctness, groundedness, use-case-specific quality checks |

**OPEN ITEM:** *CLARIFICATION vs. the original diagram: G-Eval was labelled as if it were a discrete service. It is a methodology (LLM grades LLM output against a rubric); DeepEval is the library that implements it. The 'judge' LLM call can reuse the same self-hosted vLLM instance (Day 9) already running the primary model — no separate model-serving infrastructure needed, though a smaller/cheaper judge model is often preferred in production to control compute cost.*

## 2. Installation (Air-Gapped)

- Staging: pip download DeepEval and its dependencies into an offline wheel cache
- Transfer and pip install --no-index --find-links on target, into the FastAPI/agent runtime's Python environment

## 3. Configuration

- Configure DeepEval's G-Eval metric to call the local vLLM endpoint (Day 9) as the judge model, rather than any cloud API (DeepEval defaults often assume OpenAI — this must be explicitly overridden)
- Define per-use-case evaluation rubrics (e.g. “does the Sharia Audit Agent's flagged clause genuinely violate Riba principles”) rather than using generic, one-size-fits-all criteria

## 4. Integration Points

Runs as a post-hoc evaluation step, not in the live demonstration critical path — evaluates logged agent outputs (captured via Langfuse/OpenTelemetry, Day 8) asynchronously, surfacing quality metrics via Grafana dashboards (Day 8).

## 5. Dependencies

- Requires: vLLM (Day 9) for the judge model call, Langfuse/OpenTelemetry (Day 8, this batch) for the output data being evaluated

## 6. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Staging and offline package installation | 0.5 person-days |
| Judge-model configuration (pointing at local vLLM, not cloud default) | 0.5 person-days |
| Per-use-case rubric definition (10 use cases) | 1.5 person-days |
| TOTAL | 2.5 person-days |
