# FDE-B-MAN-02

*Guide 1 — Hardware Installation*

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

Covers physically installing the already-built appliance at a location — whether that's Supplier premises after assembly, or a client site at the start of an engagement. This is not the factory assembly guide (see FDE-E-SBB-01 for the physical build spec); this is what the demonstrating engineer does with a completed unit.

## 1. Unpacking

- Remove the appliance from its transit case. Inspect the tamper-evident seals on the chassis BEFORE opening or powering on — if a seal is broken or shows signs of tampering, stop and escalate per the Independent Certification Process (FDE-G-02); do not proceed
- Visually confirm the absence of any wireless module (per Principle SP-01) — this is something you can and should show a client security officer directly, not just assert

## 2. Placement

- Place the appliance on a stable surface — a meeting-room credenza or side table is ideal. It is a standard desktop tower (standard desktop tower), not rack equipment; no special mounting is required
- Ensure adequate ventilation clearance around the case, particularly the rear exhaust — refer to Technology Architecture §7.2 for thermal guidance if the room is small or poorly ventilated

## 3. Power Connection

- Use the native Type G (UK) or appropriate regional fused power cable — never an unfused travel adapter for a device drawing this much current
- Confirm the wall circuit can support the appliance's peak draw (~1.5–2.2kW under sustained load) — a standard mains circuit is normally sufficient, but check if the room also has other high-draw equipment on the same circuit

## 4. Network Hardware Connection

- DO NOT connect any network cable yet — the appliance should remain fully disconnected until Guide 3 (Access & Use) and only after the client's security review is complete
- Visually confirm the physical Ethernet kill-switch and managed micro-switch are present and in the OPEN (disconnected) position

## 5. Power-On and Hardware Self-Test

| **Step** | **Action** | **Expected Result** |
| --- | --- | --- |
| 1 | Power on the appliance | Standard boot sequence begins; no network activity of any kind should occur |
| 2 | Once booted to the login prompt, run a local hardware check (nvidia-smi via direct console access) | Reports the expected GPU model (a workstation-class GPU of 72 to 96 GB with ECC), correct driver version, and zero pre-existing ECC errors |
| 3 | Confirm chassis/motherboard/GPU serial numbers against the appliance's registered asset record | Serials match exactly — any mismatch means this may not be the correct/expected unit |

**OPEN ITEM:** *At this point the appliance is physically installed and verified, but still cryptographically inert (per the Vetted Agent state model, Diagram D-09). Do not proceed to Guide 2 until this checklist is fully complete.*
