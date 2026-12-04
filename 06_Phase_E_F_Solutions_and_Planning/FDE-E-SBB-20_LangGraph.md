# FDE-E-SBB-20

*Solution Building Block — LangGraph (Agent Orchestration)*

*Phase E — Opportunities* ***&*** *Solutions — Solution Design (Low-Level)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Solution Design (Low-Level) |
| **Phase** | Phase E — Opportunities & Solutions |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Product and Version

| **Field** | **Value** |
| --- | --- |
| Product | LangGraph + langchain-mcp-adapters + mcp + temporalio |
| Version | LangGraph 1.2.9; langchain-mcp-adapters 0.3.0; mcp 1.28.0 (explicit pin — plausible packaging conflict claimed by research, not independently verified); temporalio 1.7.0 (UNVERIFIED, self-flagged by source) |
| Licence | MIT (LangGraph) |
| Role | Agent orchestration; realises MCP client capability (FDE-E-SBB-15) and connects to Temporal for durable execution |

**OPEN ITEM:** *VERIFICATION NOTE: the claimed langchain-mcp-adapters 0.3.0 packaging flaw (missing minimum mcp version enforcement, causing an ImportError) is a plausible, specific technical claim but was not independently confirmed against the package's actual changelog/issue tracker. Treat the mcp==1.28.0 pin as a reasonable precaution to test at build time, not a confirmed-necessary fix.*

## 2. Installation (Air-Gapped, Rootless Podman)

- Staging: build a complete offline wheelhouse (pip download --only-binary=:all:, manylinux2014_x86_64) including the mcp==1.28.0 pin
- Target: extract wheelhouse, pip install --no-index --find-links from the local directory only — no PyPI access ever attempted
- Runs as a rootless Podman container via Uvicorn, reverse-proxied by NGINX (FDE-E-SBB-08)

## 3. Configuration — MCP Client (Stdio Transport)

MCP is implemented via MultiServerMCPClient using stdio transport (not HTTP/SSE) — the MCP server (e.g. the local OCR engine, FDE-E-SBB-14) runs as a subprocess, communicating via stdin/stdout JSON-RPC. This avoids exposing internal network ports and inherits the parent process's security context rather than needing separate auth middleware. handle_tool_errors=True ensures a failed OCR call is returned to the LLM as a tool message rather than crashing the graph.

## 4. Configuration — Temporal Durable Execution

LangGraph's StateGraph orchestration logic runs as a deterministic Temporal Workflow (no I/O, no randomness); every LLM call, MCP tool call, and DB query runs as a Temporal Activity (can fail/retry/timeout). This gives automatic crash recovery — if the OCR engine exhausts GPU memory, Temporal replays the Workflow and retries only the failed Activity. Human-in-the-loop approval (e.g. UBO resolution sign-off) uses LangGraph's interrupt() combined with a Temporal Signal, durably pausing at zero compute cost rather than holding a process open.

## 5. Dependencies

- Requires: Temporal (FDE-E-SBB-19), the local OCR MCP server (FDE-E-SBB-14), FastAPI (FDE-E-SBB-12) for the triggering endpoints

## 6. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Offline dependency resolution (wheelhouse, mcp version pin) | 1.0 person-days |
| MCP stdio integration | 1.5 person-days |
| Temporal Workflow/Activity mapping | 2.0 person-days |
| TOTAL | 4.5 person-days |
