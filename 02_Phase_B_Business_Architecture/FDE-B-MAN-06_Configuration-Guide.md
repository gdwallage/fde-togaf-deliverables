# FDE-B-MAN-06

*Guide 6 — Configuration: Building Personas, Agents, Tasks, Data & Models*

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

Guide 3 (Access & Use, FDE-B-MAN-01) assumes personas and workflows already exist and shows you how to narrate them to a live audience. This guide is different: it covers building a NEW persona, agent, workflow, and data connection from a blank slate — the configuration work you do BEFORE a demo, typically during Guide 2's dry-run step (First Software Install §7) or when preparing a new use case.

**OPEN ITEM:** *TERMINOLOGY CLARIFICATION: in this design, a configured Persona IS the Agent — there is no separate “create an agent” step beyond configuring a persona and binding it to a model and a set of tools. If a genuinely separate “agent” concept (distinct from persona) turns out to be needed — for example, one persona driving multiple differently-configured agent instances — that would require a design change to FDE-E-SBB-22, not just a documentation fix. Confirm this matches intent before relying on it.*

## 1. Creating a New Persona (= Creating an Agent)

| **Field** | **What You Enter** | **Guidance** |
| --- | --- | --- |
| Agent Name | A short, plain-language name (e.g. “KYC Investigator”) | Use a name a business audience will understand instantly — avoid internal codenames |
| Role Icon | A visual identifier | Helps the audience distinguish agents at a glance on the Workflow Designer canvas |
| System Prompt | The plain-language instructions governing this agent's behaviour and boundaries | Be explicit about what the agent MUST NOT do, not just what it should do — this is what you'll point to during a demo to prove the agent is bounded, not autonomous |
| Tool Assignment | Select which tools this agent may call (e.g. local OCR, database query, a specific API) | Only enable tools this specific agent genuinely needs — over-provisioning tools undermines the least-privilege story you want to tell a bank audience |
| Model Selection | Which locally-served model this agent uses (see §5) and its temperature setting | Lower temperature (closer to 0) for deterministic tasks like compliance checks; higher for more exploratory reasoning tasks |

- Use the “Test Persona” function immediately after configuring to send a single live query and confirm the persona behaves as expected BEFORE using it in a workflow or in front of a client

## 2. Defining Tasks for an Agent

Tasks are defined within the Workflow Designer, not the Persona Builder — a persona is a reusable agent definition; a task is that agent's specific role within a particular workflow.

- Drag an Agent node onto the canvas and select which configured persona it represents
- Connect it to the task sequence using directional edges — the edge direction defines execution order
- For each Agent node, define: what triggers this agent (the output of the previous node, or a workflow-level input), and what this agent is expected to produce (its output, consumed by the next node)
- Add Human-in-the-Loop approval gateway nodes at any point a real deployment would require sign-off (e.g. before a high-value transaction is approved) — per Principle AP-02, this is not optional for high-impact decision points
- Add API call nodes for any step requiring external data (see §3) or tool invocation

## 3. Giving an Agent Data

Three distinct data-access patterns exist, and a persona/task may use one or more:

| **Data Access Pattern** | **How You Configure It** | **Underlying Component** |
| --- | --- | --- |
| Synthetic dataset (structured records) | Select the pre-loaded dataset for your agreed use case during engagement configuration (per Build & Breakdown Runbook, FDE-B-LIFE-02 step A.3) | Application PostgreSQL (FDE-E-SBB-03) |
| Document/knowledge retrieval (RAG) | Assign the agent a tool that queries the vector store — no separate configuration needed beyond tool assignment (§1) | pgvector (FDE-E-SBB-11) |
| Entity/relationship data (e.g. UBO resolution) | Assign the agent a tool that queries the knowledge graph | Neo4j (FDE-E-SBB-21) |
| External client-network data (live connection only) | Assign an API call tool targeting a client endpoint — this MUST go through the Data Integration Layer's allow-list; it cannot be configured to bypass it | Data Integration Layer (FDE-F-LLD-01) |

**OPEN ITEM:** *An agent cannot be given a data source not already covered by one of these four patterns without new engineering work — there is no generic “upload any file/connect any API” capability by design, since every data path must pass through an existing governed component (Presidio, NeMo Guardrails, the allow-list).*

## 4. Selecting AI Models

The Model Selection field in the Persona Builder (§1) determines which locally-served model this agent uses — all options are served by vLLM (FDE-E-SBB-29), never a cloud provider.

- Primary reasoning model: the main 70B-class model loaded for this engagement (exact checkpoint pending legal review — Architecture Risk Register)
- Embedding model: used automatically by any RAG-tool-assigned agent, not usually selected directly by the operator
- Temperature: lower for deterministic/compliance tasks, higher for exploratory reasoning — set per-persona, not globally

**OPEN ITEM:** *There is currently only one primary reasoning model loaded per engagement (per the vLLM VRAM budget, FDE-E-SBB-29 §3) — you cannot yet offer a live “choose between multiple different foundation models” selector to an audience; this would require additional VRAM headroom validation before being offered as a feature.*

## 5. Executing Tasks

- From the Workflow Designer, use the Run control to start the workflow — this starts a Temporal workflow execution (FDE-E-SBB-19), not a simple script call, so it survives a crash or restart mid-run
- Watch node states change in real time (per Guide 3 §5): queued → running → completed/failed
- For a scheduled/recurring task (rather than a live-triggered one), use Temporal's native schedule configuration rather than any separate trigger mechanism — there is no separate “Event Trigger” component to configure (per FDE-E-SBB-13)

## 6. Viewing Results

Covered in full in Guide 3 §7 (Reading the Deliberation UI) — not repeated here. In summary: the Output Viewer's Glass Box pane shows the agent's reasoning and tool calls as they happen; the compiled output pane shows the final result.

## 7. Status of the Professional User Interface

**OPEN ITEM:** *IMPORTANT: everything in this guide describes the INTENDED interface per the UX/UI Design Specification (FDE-E-SBB-22) — a genuinely professional, custom-built (shadcn/ui + Tailwind v4), meeting-room-grade design. As of this revision, that interface has NOT yet been built; implementation effort remains unestimated, and 3 technical risks (RTL edge-routing in the workflow canvas, RTL timeline axis reversal, dual-direction code blocks) are flagged for a spike before a build timeline is committed (see the Architecture Risk Register, FDE-A-06). This guide should be treated as accurate to the DESIGN, and re-validated against the real, built interface once it exists.*
