# FDE-B-MAN-05

*Guide 5 — Decommissioning & Proving Safe Removal*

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

Covers two distinct scenarios: (1) End-of-engagement wipe — the routine sanitisation between engagements, and (2) Permanent decommissioning — retiring a physical unit entirely. Both must leave the client with tangible PROOF, not just a verbal assurance.

## 1. End-of-Engagement Wipe (Routine — Every Engagement)

| **Step** | **Action** | **Why This Order Matters** |
| --- | --- | --- |
| 1 | Open the physical kill-switch — FIRST, before any other action | No further data can cross the boundary once this is done, regardless of what happens next |
| 2 | Stop and remove all application containers | Every container runs with a read-only root filesystem and tmpfs-only writable storage (Lifecycle Process Architecture §6) — stopping them discards all session data as a structural side effect, not a policy promise |
| 3 | Confirm no session data persisted outside the dedicated audit-log volume | The audit log is deliberately NOT in tmpfs (it must survive to feed the Assurance Record) — confirm nothing ELSE leaked into persistent storage |
| 4 | Offer the client's security officer the sanitisation choice | Cryptographic erase (seconds) or physical media surrender for client-controlled destruction — this is the CLIENT's decision, not yours to make for them |
| 5 | Execute the chosen method and capture witness sign-off | This is the evidence that becomes your proof of safe removal, below |

## 2. Generating Proof of Safe Removal

A verbal “it's wiped” is not sufficient for a risk-averse banking client. Provide tangible evidence:

- If cryptographic erase was chosen: capture and provide the erase command's confirmation output (e.g. the storage controller's acknowledgement that encryption keys were destroyed) — this is a verifiable, timestamped technical artefact, not just your word
- If physical media surrender was chosen: the client's own security officer physically removes and retains the storage module — no further evidence needed beyond their own possession of the hardware
- Either way, complete a simple sign-off record: engagement date, sanitisation method, witness name, and timestamp — attach this to the Assurance Record (Guide 4 §5)
- Confirm the appliance has returned to its “Shipped (Cryptographically Inert)” state (Vetted Agent state model, Diagram D-09) before repacking — it should require your engineer token and a fresh activation key to do anything again, exactly as it did on first delivery

**OPEN ITEM:** *This is what makes the “vetted agent” narrative real rather than aspirational: the appliance is provably inert both before AND after every engagement, not just when it first arrives.*

## 3. Permanent Decommissioning (Retiring a Unit Entirely)

Distinct from the routine end-of-engagement wipe above — this is for a unit being taken permanently out of service, not reset for the next engagement.

- Perform the full end-of-engagement wipe sequence (§1) first, regardless of decommissioning status
- Additionally: revoke and destroy all per-appliance cryptographic material — the unique MOK Secure Boot signing keys, the OpenBao Root Token and unseal key, and any Neo4j/database credentials specific to this physical unit
- Physically remove and destroy (or securely retain per your organisation's asset disposal policy) the storage modules — do not simply reformat and reissue a unit's drives into a different appliance without a full asset-record update
- Update the hardware asset register (referenced in Guide 1 §5) to reflect the unit's retired status

## 4. Quick Reference — What Counts as Proof

| **Audience** | **What Satisfies Them** |
| --- | --- |
| Client security officer (routine engagement) | Witnessed sanitisation + sign-off record + (if physical surrender chosen) their own physical possession of the storage module |
| Your own Supplier governance process | The completed Assurance Record, filed per engagement |
| A future audit of this specific appliance unit | The Architecture Risk Register and Independent Certification Process (FDE-G-02) records — sweep certificates, penetration test history, tied to this unit's serial number |
