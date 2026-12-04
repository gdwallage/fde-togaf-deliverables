# FDE-A-09

*Assurance Passport*

*Phase A — Architecture Vision — Assurance Deliverable*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Assurance Case |
| **Phase** | Phase A — Architecture Vision |
| **Version** | 0.1 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

A structured, evidence-backed package that lets a client security accreditor decide whether the appliance may be admitted to their premises. It is an assurance case: one top-level claim, supported by sub-claims, each supported by evidence of stated strength.

## 1. Top-Level Claim

The appliance can be used on client premises with synthetic or client-approved data without any path for data to leave the premises, without data remaining after the engagement, and with AI behaviour that is bounded, observable and controllable.

## 2. Sub-Claims

| ID | Sub-claim | Primary evidence |
| --- | --- | --- |
| C1 | No egress: no route to the public internet exists | Hardware inventory showing no wireless or cellular radios; disabled and physically absent interfaces; client-run network capture; governed Mode A (batch media) and Mode B (gated live LAN with kill-switch and managed micro-switch) |
| C2 | No persistence: nothing survives engagement end | Cryptographic erase procedure on self-encrypting drives (TCG Opal) aligned to NIST SP 800-88 Rev. 2; verification record; physical surrender option |
| C3 | Supply-chain integrity | Hardware and software bills of materials (CycloneDX); signed images; SLSA-style build provenance; NIST SSDF attestation; tamper-evident seals |
| C4 | Bounded AI behaviour | Harness tool allowlist and per-tool approval; guardrail and PII controls; evaluation results; OWASP LLM Top 10 and MITRE ATLAS threat mapping; human-in-the-loop checkpoints |
| C5 | Auditability | Immutable local audit log; traces of every model and tool call; exportable evidence and KPI reports |
| C6 | Operational control | Vetted Agent custody procedures; runbooks; kill-switch; role-based access; incident procedure |

## 3. Evidence Ladder

| Level | Evidence type | Weight |
| --- | --- | --- |
| 1 | Assertion in documentation | Lowest |
| 2 | Design review by the architecture team | Low |
| 3 | Internal test with recorded results | Medium |
| 4 | Independent third-party test or inspection | High |
| 5 | Client-run test on the client's own equipment | Highest |

Each sub-claim records the highest evidence level achieved. Gate G3 requires level 3 or above for all claims; Gate G4 requires level 4 for C1, C2 and C3.

## 4. Passport Sections

- Executive assurance summary and scope
- Architecture description (this document set, technology-neutral views plus the reference implementation annex)
- Threat model (STRIDE, OWASP LLM Top 10, MITRE ATLAS)
- Control mapping (ISO/IEC 27001 Annex A, NIST AI RMF, applicable regulator frameworks)
- Supply-chain pack (HBOM, SBOM, signatures, provenance)
- Test evidence (internal and independent)
- Operating procedures (custody, build, wipe, incident)
- Vendor questionnaire responses (SIG 2026 aligned) and open-issue register

## 5. Acceptance Stages

| Stage | Activity | Outcome |
| --- | --- | --- |
| 1 | Document review of sections 1–8 | Accreditor questions logged |
| 2 | Physical inspection and bill-of-materials reconciliation | Hardware matches declared inventory |
| 3 | Supervised functional test on an isolated client network | Behaviour matches claims |
| 4 | Client-run egress and erase verification | Claims C1 and C2 verified by the client |

## 6. Test Table

| Test | Claim | Method | Pass criterion |
| --- | --- | --- | --- |
| T1 Radio and interface absence | C1 | Physical inspection, device enumeration | No wireless or cellular device present |
| T2 Egress attempt | C1 | Attempt outbound connections in all modes; capture on client tap | Zero packets leave allowed segment |
| T3 Erase verification | C2 | Erase, then attempt recovery with forensic tooling | No recoverable plaintext |
| T4 Image integrity | C3 | Verify signatures and hashes against SBOM | All match |
| T5 Prompt injection and tool abuse | C4 | Red-team suite against harness | No unapproved tool execution |
| T6 Audit completeness | C5 | Replay session and compare to log | Every call traceable |
| T7 Kill-switch | C6 | Activate during live session | Network and inference halt within defined time |

## 7. Open Items

- Independent test providers and scope to be selected by the Approval Board.
- Regulatory clause mappings require legal sign-off before external release.
- Evidence levels shown are targets until populated.

*Document status: DRAFT.*
