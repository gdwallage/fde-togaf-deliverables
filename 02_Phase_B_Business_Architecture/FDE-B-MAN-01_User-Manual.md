# FDE-B-MAN-01

*User Manual — Operating the Frontier Deployment Engine*

*Phase B — Business Architecture — User Manual (Phase B Extension)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | User Manual (Phase B Extension) |
| **Phase** | Phase B — Business Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Who This Manual Is For

Written for the Demonstrating Engineer — the person who physically operates the appliance during a client engagement. This is deliberately plain, instructional, step-by-step documentation, distinct from the architecture and process documents that describe WHY the appliance is built this way. If you want the underlying business process, see Lifecycle Process Architecture (FDE-B-LIFE-01) and the Build & Breakdown Runbook (FDE-B-LIFE-02). If you want the technical design, see the SBB and LLD documents. This manual only tells you what to click, in what order, and what to expect.

## 2. Before You Begin

- Complete the full Build Checklist (FDE-B-LIFE-02, Section A) before you leave for the client site — this manual assumes the appliance is already built, verified, and dry-run tested
- Confirm you have: the appliance in its transit case, the physical kill-switch key/token, the Governance Pack (physical or digital copy), and the agreed use-case scope for this engagement
- Remember: the appliance ships “cryptographically inert” — it will not do anything until you activate it with your engineer token, by design (see the Vetted Agent state model, Diagram D-09)

## 3. Starting the Appliance

| **Step** | **What You Do** | **What You Should See** |
| --- | --- | --- |
| 1 | Power on the appliance from the wall outlet | Standard boot sequence; no network activity of any kind |
| 2 | Insert your physical engineer token and enter your time-limited activation key | The appliance transitions from “Shipped” to “Activated” — this is the moment it stops being inert hardware |
| 3 | Log in to the local web UI via the Keycloak-authenticated login screen | Standard username/password screen — there is no external identity provider, this is entirely local |
| 4 | The persistent dashboard loads, showing all five panels: Persona Builder, Workflow Designer, Activity Queue Monitor, Output Viewer, and Connection Control Panel | All panels are visible simultaneously — you should never need to navigate away from this screen during a demo |

## 4. Using the Persona Builder

**OPEN ITEM:** *The screenshot below is a REAL rendering of the actual built component (FDE-E-SBB-22A), shown with demonstration data — not a mockup or design sketch. Full production styling (shadcn/ui + Tailwind v4) is still pending Action E4; this shows the real structure and behaviour, not the final visual polish.*

Use this panel to show the audience exactly what an agent is and isn't allowed to do — this is your best tool for demystifying the AI early in the demo.

- Click the accordion section for the persona you want to configure or review — only one section is open at a time by design, so the audience isn't overwhelmed by a dense form
- Walk the audience through the System Prompt section: point out the plain-language instructions and any highlighted variable placeholders (e.g. {client_data}) — this is where you make the point that the agent's behaviour is explicitly bounded, not open-ended
- Show the Tool Assignment cards: only the tools with a glowing border are enabled for this persona — useful for demonstrating least-privilege in plain visual terms
- Use the “Test Persona” button to send a single live test query and show the response streaming back in real time — proves the configuration is actually active, not just a static screen

## 5. Using the Workflow Designer

This is usually the centrepiece of the demo — the visual proof that the bank's own approval hierarchies govern the AI, not the other way around.

- The canvas opens at a fixed, pre-set zoom level — you should not need to zoom or pan manually during a live demo; if you do, something is misconfigured and should be fixed before the next engagement, not worked around live
- Point out the node types as you talk through the workflow: Agent nodes, Human-in-the-Loop approval gateways, and API call nodes
- When you start a workflow run, narrate the node state changes as they happen: pulsing border = queued, animated gradient = running, solid green = completed, solid red = failed (this will open an error modal automatically)
- Watch for the animated particle effect along the edges — this is your visual cue that data is actually flowing between agents, worth calling out to the audience explicitly

## 6. Monitoring the Activity Queue

**OPEN ITEM:** *Real rendering of the actual built component (FDE-E-SBB-22B), shown with demonstration data — confirms the retry-attempt indicator, metric strip, and activity status colours all work as specified.*

- The Global Metric Strip at the top gives you Active Workflows / Tasks Queued / Worker Utilization at a glance — good to reference verbally while the workflow runs
- The Timeline View shows a maximum of 4–5 activity rows at once — if more are running, only the most relevant will display; this is intentional, not a bug
- If a task fails and you see a retry icon with an attempt counter (e.g. “Attempt 3/5”), let it run — this is the moment to tell the audience “watch it recover automatically,” which is a genuinely strong selling point, not something to apologise for
- Click any activity span to open the Task Detail Flyout and show the actual input/output payload, if the audience wants to go deeper on a specific step

## 7. Reading the Deliberation UI (Output Viewer)

This is where you prove the system is not a black box. Two panes: the Glass Box log on the left (agent reasoning), the compiled output on the right (the actual answer/report/chart).

- Let the audience watch the Glass Box cards appear: reasoning/intent cards (italicised), tool invocation cards (showing the exact data being queried), and — for sensitive actions — a large pulsing “Requires Authorization” card
- When a “Requires Authorization” card appears, this is a genuine pause point — walk the audience through the proposed action before clicking Approve or Deny. This is the single most important moment in the demo for a risk-averse banking audience: it visibly proves the AI cannot act unilaterally on critical decisions
- Completed steps auto-collapse to a one-line summary (e.g. “✓ Queried Client DB (1.2s)”) — don't worry about losing detail, it's still in the audit trail, just not cluttering the screen

## 8. Managing the Connection & Integration Control Panel

This panel is where you demonstrate air-gap integrity directly — arguably more important to a bank's security officer than anything else on screen.

- Before establishing the client network connection, show the Topology Visualizer in its disconnected state — explicitly point out there is no live conduit yet
- Physically close the kill-switch (this is a real hardware action, not a UI click) — the audience should see the topology diagram update to a live, green, flowing connection at the same moment
- If the connection drops for any reason, the UI will show a “Buffering” state with a live data-volume counter — this is expected, correct behaviour (store-and-forward), not an error; explain it as such if it happens during a demo
- The Immutable Audit Trail at the bottom shows recent boundary crossings with shield/octagon icons for pass/block — point to this if a security officer asks “how do I know nothing unauthorised happened”

## 9. Ending the Engagement

Do not attempt to improvise a shutdown — follow the Breakdown Checklist exactly (FDE-B-LIFE-02, Section B). In summary:

- Open the physical kill-switch FIRST, before anything else
- Let the container-level wipe complete (this happens automatically once containers are stopped)
- Offer the client's security officer the sanitisation choice (cryptographic erase or physical media surrender) — this is their decision, not yours to make for them
- Confirm the appliance has returned to its inert, “Shipped” state before you pack it away

## 10. Troubleshooting Common Situations

| **Situation** | **What To Do** |
| --- | --- |
| A workflow node shows solid red / error modal | Read the error modal — it will indicate which activity failed. Do not restart the whole workflow from scratch if a retry is already in progress; let Temporal's automatic retry attempt first |
| The Connection Control Panel shows “Buffering” unexpectedly | This means the network connection dropped. Check the physical kill-switch and micro-switch. Data is not lost — it will replay once reconnected |
| The audience asks to see raw data/JSON | Use the Task Detail Flyout (Activity Queue) or the Tool Invocation Cards (Deliberation UI) — both show real payloads on request, no need to open a terminal |
| A security officer asks about a specific past action | Use the Immutable Audit Trail on the Connection Control Panel, or request the full Assurance Record (compiled separately, per Lifecycle Process Architecture §7) |

## 11. Quick Reference Card

| **Colour/Icon** | **Meaning** |
| --- | --- |
| Pulsing border (node) | Queued |
| Animated gradient border (node) | Running |
| Solid green border (node) | Completed |
| Solid red border (node) | Failed — error modal opens |
| Green flowing conduit (topology) | Live, authorised connection |
| Red, severed conduit (topology) | Disconnected |
| Green shield (audit trail) | Guardrail check passed |
| Red octagon (audit trail) | Guardrail check blocked the payload |

**OPEN ITEM:** *This manual assumes the UX/UI implementation described in FDE-E-SBB-22 has been built as specified. Screenshots/visual walkthroughs should be added once the actual interface exists — this version is text-only, describing expected behaviour, not yet illustrated.*
