# FDE-E-SBB-22

*Solution Building Block — UX/UI Design Specification*

*Phase E — Opportunities* ***&*** *Solutions — Solution Design (Low-Level, Product/UX)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Solution Design (Low-Level, Product/UX) |
| **Phase** | Phase E — Opportunities & Solutions |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Purpose and Scope

Closes a High-severity gap identified in the Architecture Risk Register: every SBB through Day 6 addressed backend infrastructure, and nothing had designed what the demo audience or operator actually sees — despite “visible agent persona, workflow, tasks, queues, outputs” being the original core requirement since the Architecture Vision. This specification covers five screens/areas within a persistent global dashboard, not five separate pages.

## 2. Global Architecture Decision

| **Decision** | **Choice** | **Rationale** |
| --- | --- | --- |
| Layout paradigm | Persistent Global Dashboard — CSS Grid, multi-pane HUD, NOT traditional page routing | The requirement that persona/workflow/tasks/queues/outputs stay visible simultaneously rules out navigation that hides prior context |
| Component library | Custom, built on shadcn/ui primitives (source code owned in-repo, not a packaged dependency) + Tailwind CSS v4 | Standard libraries (MUI, Ant Design, Bootstrap) assume a 14–16pt desktop base font; forcing 48–60pt meeting-room typography into their fixed internals breaks layouts — confirmed reasonable rejection, not an arbitrary preference |
| RTL mechanism | Tailwind v4 logical properties (ms-*, pe-*, text-start/text-end) driven by the | Automatically mirrors layout on direction toggle without maintaining duplicate stylesheets — correct, current Tailwind v4 capability |
| Theming | OKLCH colour space, dark theme, ~7:1 contrast minimum (WCAG AAA for large text) | Matches Requirements Catalog REQ-U03 and meeting-room projector glare conditions |
| Graph/canvas library | xyflow (React Flow) | Industry-standard node-based UI library for React; supports custom nodes needed for 8H-compliant typography |

**OPEN ITEM:** *KNOWN LIBRARY LIMITATION (self-flagged by research, worth keeping visible): xyflow has documented edge-case bugs with edge/arrow alignment under RTL. Mitigation is custom SVG edge-routing using logical (not physical) coordinates — budget explicit engineering time for this, don't assume it works out of the box.*

## 3. Screen 1 — Persona Builder

Single-column, accordion/progressive-disclosure layout (not a dense multi-column form) — correct response to 8H-rule typography scaling. Sections: Header Identity (bidirectional-safe name input using  tags), System Prompt (monospaced, scrollable at large font, variable placeholders highlighted), Tool Assignment (toggleable capability cards, not a dropdown list), Model Selection (oversized select + temperature slider). Includes a persistent “Test Persona” action to prove the configuration is live during the demo, not just a static form.

## 4. Screen 2 — Multi-Agent Workflow Designer

Visual drag-and-drop DAG editor (xyflow), not form/YAML/JSON authoring — correctly justified as mandatory for a non-technical executive audience. The canvas produces a structured JSON workflow definition consumed by a generic Temporal interpreter workflow, keeping Temporal focused on durable execution while the authoring experience stays visual.

| **Element** | **Specification** |
| --- | --- |
| Custom nodes | Large card-style (not small flowchart boxes), 48pt bold agent name + status pip |
| Connection handles | Oversized (40x40px minimum) for projector visibility and presenter manipulation |
| Edges | Thick high-contrast SVG paths; animated particle effect during active simulation |
| Viewport | Zoom/pan locked at a fixed high magnification on load — presenter should never need to manually zoom during a live demo; minimap disabled (illegible at meeting-room distance) |
| Node states | Pulsing border = Queued, animated gradient = Running, solid green = Completed, solid red + error modal = Failed |

## 5. Screen 3 — Activity Queue Monitor

The native Temporal Web UI is an engineer's observability tool, not a presentation surface — correctly rejected as insufficient. This screen re-interprets Temporal execution data as a Gantt-style Timeline View (custom wrapper, e.g. vis-timeline or D3.js), NOT a data grid.

- Global Metric Strip: Active Workflows / Tasks Queued / Worker Utilization at 72pt numeric values
- Timeline: max 4–5 concurrent activity rows visible at once (8H-rule discipline), major tick marks only (10–20s intervals), low-level Temporal events (Scheduled/Started/Completed) grouped into one visual span per activity
- Task Detail Flyout: side-sheet anchored to the logical end of the screen, showing input/output payloads
- Failure/retry visualisation: rotating retry icon + attempt counter (e.g. “Attempt 3/5”) rendered directly in the span — turns Temporal's resilience into a visible selling point, not a hidden backend detail

**OPEN ITEM:** *RTL TIMELINE NOTE: a timeline is inherently directional. For RTL, time-zero must anchor at the right edge with events plotting right-to-left — standard charting libraries don't support this natively; this requires custom axis-reversal logic, not a library flag.*

## 6. Screen 4 — Output/Results Viewer (Deliberation UI)

Asymmetrical split-pane: logical-start pane (~35% width) is the scrolling ‘Glass Box’ deliberation log; logical-end pane (~65%) is the compiled human-readable output (report/chart).

Theoretical grounding cited: the Self++ framework (Transparency/Adaptivity/Negotiability principles), independently verified as a real, published framework (arXiv, 2026). CAVEAT: Self++ was designed for Extended Reality/immersive interfaces, not standard 2D web dashboards — applying its T.A.N. principles here is a reasonable cross-domain analogy, not a framework built for this exact context. Treat the three principles as sound generic UX guidance, not as a perfectly-fitted citation.

| **Glass Box Card Type** | **Function** |
| --- | --- |
| Intent/Reasoning Cards | Chain-of-thought stream, italicised/muted styling — satisfies Transparency |
| Tool Invocation Cards | Tool name + exact JSON payload, high-contrast |
| Negotiability/Approval Cards | Large pulsing “Requires Authorization” card for high-risk actions with explicit Approve/Deny — visibly proves the proposal-approval-rollback pattern to the audience, directly supporting the “not an autonomous black box” narrative |

- Auto-collapsing states: completed steps collapse to a single-line summary (e.g. “✓ Queried Client DB (1.2s)”); only the active step and pending approvals stay expanded — necessary given 48pt+ text would otherwise consume the whole viewport

**OPEN ITEM:** *RTL/BIDI COMPLEXITY: the final output pane flows RTL (Arabic), but Tool Invocation payloads (raw JSON/SQL) must stay strictly LTR even inside an RTL page — requires explicit **<**div dir=**"**ltr**"**>** overrides on code blocks nested within the RTL layout, using Tailwind logical properties only for the surrounding structure (borders/padding/icons), not the payload text itself.*

## 7. Screen 5 — Connection & Integration Control Panel

Visualises the Data Integration Layer (Principle SP-06) and the single permitted network connection — directly addresses the “data sovereignty anxiety” of client risk officers, tying the on-screen state to the physical kill-switch.

- Topology Visualizer: animated diagram (Appliance ↔ Data Integration Layer/Firewall ↔ Client Secure Network); green flowing particles when live/authorised, red + visual severance when disconnected
- Store-and-forward buffering state: if connection drops, shows a “Buffering” state with a live counter of locally-queued data volume — demonstrates no data loss during disconnection, not just isolation
- Immutable Audit Trail: max 4–5 visible rows (8H rule), columns Timestamp/Protocol/Direction/Payload Size/Guardrail Status — Guardrail Status rendered as large shield/octagon icons, not text, for instant legibility at 20ft
- RTL: entire topology must flip orientation — Appliance node originates right, flow moves right-to-left toward Client Network node on the left

## 8. Cross-Cutting Requirements Satisfied

| **Requirement** | **How This Spec Satisfies It** |
| --- | --- |
| REQ-U01–05 (meeting-room legibility) | 8H-rule typography (48-96pt tiers), 7:1+ contrast, custom component sizing throughout all 5 screens |
| REQ-L01–05 (Arabic/RTL) | Tailwind v4 logical properties globally; explicit bidi handling (, dir="ltr" overrides) called out per-screen where mixed-direction content occurs |
| REQ-P02 (deliberation UI) | Screen 4 built specifically around this requirement, with auto-collapse to manage cognitive load |
| Original demo requirement (persona/workflow/tasks/queues/outputs visible) | All 5 screens live simultaneously in the persistent dashboard, not hidden behind navigation |

## 9. Open Items

**OPEN ITEM:** *This is a DESIGN SPECIFICATION, not yet built. No effort estimate for implementation has been produced — that requires a separate engineering estimation pass once this spec is reviewed and accepted, likely substantial given the custom component work involved (explicitly rejecting off-the-shelf libraries increases build effort in exchange for meeting constraints no packaged library satisfies).*

**OPEN ITEM:** *xyflow RTL edge-routing, the custom timeline RTL axis-reversal, and the dual-direction Glass Box code blocks are the three highest-risk implementation items flagged by this spec — recommend a technical spike on these three before committing to a full build timeline.*
