# FDE-E-SBB-15

*Solution Building Block — MCP (Model Context Protocol)*

*Phase E — Opportunities* ***&*** *Solutions — Solution Design (Architectural Capability, Not a Standalone Product)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Solution Design (Architectural Capability, Not a Standalone Product) |
| **Phase** | Phase E — Opportunities & Solutions |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Resolution

MCP is a protocol specification, not a product with its own version to pin. It is realised as a capability of the agent runtime (LangGraph, Day 6), which acts as an MCP client, plus a small number of lightweight local MCP servers exposing specific tools to the agent.

## What This Means Practically

- The agent orchestration framework (LangGraph) implements MCP client support to call tools in a standardised way
- Any tool an agent needs (e.g. document search, the local OCR engine, database queries) is exposed via a small local MCP server process — these are lightweight, bespoke, and built alongside the specific agentic use cases, not a single product to install
- No external MCP servers are used — consistent with Principle SP-01, everything runs locally

## Why This Was Missed Initially

MCP appeared as a labelled box in the reference inspiration diagram, which made it look like a discrete product to procure. It is better understood as an integration pattern that LangGraph (Day 6) will need to implement — this should be added explicitly to LangGraph's SBB scope, not tracked as a separate component.

## Dependencies

Fully dependent on LangGraph's SBB (Day 6) — flag this requirement explicitly when that SBB is drafted.
