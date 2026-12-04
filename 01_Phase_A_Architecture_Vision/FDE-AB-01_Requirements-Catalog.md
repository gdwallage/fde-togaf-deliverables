# REQUIREMENTS CATALOG

*Frontier Deployment Engine*

*TOGAF Phase A/B Companion Artefact*

| Field | Value |
| --- | --- |
| **Project Name** | Frontier Deployment Engine |
| **Artefact Type** | Requirements Catalog (TOGAF ADM Phase A/B) |
| **Prepared By** | Lead Enterprise Architect |
| **Document Version** | 0.5 (Draft) |
| **Document Date** | 26 November 2026 |
| **Predecessor Documents** | Architecture Vision v0.3; Business Architecture v0.2; Architecture Principles v0.1 |
| **Research Basis** | delegated research TRACE-IDs: AIAPPL-REG-005, AIAPPL-REQ-006, AIAPPL-REQ-007, AIAPPL-REQ-008 |

## 1. Purpose and Reading Guide

This catalog consolidates the requirements identified for the Frontier Deployment Engine (FDE) across regulatory compliance, vendor security assurance, and non-functional/industry expectation domains. It closes the Requirements Catalog gap flagged in the Architecture Vision (§5.3) and provides the basis for Phase C/D solution and technology design.

Priority uses MoSCoW (Must / Should / Could / Won't-this-phase). Each requirement traces to a delegated research (TRACE-ID cited) rather than being asserted from general knowledge. Where the source material itself flagged a claim as unverified, uncertain, or an inference rather than a citation, this catalog preserves that caveat rather than smoothing it into unqualified fact — this is deliberate and should not be "cleaned up" in later revisions without re-verification.

**VERIFICATION NOTE:** *Specific clause/article numbers (e.g. PDPL Article 29, CBB OM-5.5.57) and exact regulation dates in this catalog are drawn from delegated AI research and have not yet been independently checked against primary regulatory texts. Treat as* ***"reported"*** *pending legal/compliance sign-off before external use.*

## 2. Regulatory & Compliance Requirements

Source: TRACE-IDs AIAPPL-REG-005, AIAPPL-REQ-006.

### 2.1 Data Residency & Retention

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-D01 | All personal and financial data shall be stored and processed entirely on the physical appliance, with no cross-border transfer or cloud synchronisation. Rationale: cross-border transfer under the Saudi PDPL is conditional rather than prohibited (Art. 29 and its implementing regulations); local-only processing removes the need to satisfy those conditions and is the simplest compliant posture. | SDAIA PDPL Art. 29 (conditional-transfer regime; verify with counsel) | Must |
| REQ-D00 | The appliance shall support media sanitisation consistent with NIST SP 800-88 Rev. 2 (clear, purge, destroy) with a verification record per engagement. | NIST SP 800-88 Rev. 2 | Must |
| REQ-D02 | The appliance shall provide granular cryptographic data deletion capable of executing a data-subject deletion request. | SDAIA PDPL (reported) | Must |
| REQ-D03 | The appliance shall support configurable data retention policies preserving audit logs/transaction records for a defined minimum period (reported as 5 years for UAE LFIs) without premature deletion. | CBUAE Consumer Protection Reg. (reported) | Should |
| REQ-D04 | The appliance shall support secure cryptographic wiping or physical destruction of storage on decommissioning or contract termination. | SAMA CSF 3.3.11 (reported) | Must |
| REQ-D05 | The appliance shall support fine-grained data tagging to allow isolated redaction/erasure of a specific data subject's records without compromising broader datasets. | QCB DHPR / PDPPL (reported, inferred architecture implication) | Could |

### 2.2 Human Oversight & Explainability

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-H01 | The appliance shall support configurable Human-in-the-Loop (HITL) / Human-on-the-Loop (HOTL) checkpoints for designated high-impact decisions. | CBUAE AI/ML Guidance, Sec 7 (reported) | Must |
| REQ-H02 | The appliance shall generate plain-language explanations of AI-driven outputs, exportable in Arabic and English. | CBUAE AI/ML Guidance, Sec 4 (reported) | Must |
| REQ-H03 | The appliance shall include an overriding kill-switch allowing immediate halt of AI operation. | CBUAE AI/ML Guidance (reported) | Must |
| REQ-H04 | The appliance shall include embedded, offline bias/fairness testing utilities runnable locally without cloud dependency. | SDAIA AI Ethics Principles — UNVERIFIED, derived/inferred by research, not directly cited | Should |
| REQ-H05 | The appliance shall generate local explainability artefacts (e.g. SHAP-style logic trails) for risk assessment outputs. | QCB 2024 Ethical AI Guidelines (reported) | Should |

### 2.3 Audit Logging & Monitoring

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-A01 | The appliance shall export security/access/operational logs in standard formats (Syslog, CEF) to the client's on-premise SIEM via a unidirectional gateway. | SAMA CSF 3.3.14/15 (reported) | Must |
| REQ-A02 | The appliance shall enforce RBAC and require MFA for all administrative/privileged sessions. | SAMA CSF 3.3.5 (reported) | Must |
| REQ-A03 | The appliance shall generate immutable audit trails of user identity, timestamp, and configuration/model-parameter changes. | CBB Rulebook OM-5.5.15 (reported) | Must |
| REQ-A04 | The appliance shall encrypt all sensitive data at rest and in transit within the local network. | CBUAE Outsourcing Guidelines (reported) | Must |

### 2.4 Vendor Accountability & Third-Party Risk

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-V01 | The vendor shall disclose all sub-contracted code, sub-processors, and third-party models embedded in the appliance (SBOM/DBOM). | CBUAE Outsourcing Reg.; QCB DHPR — QCB item UNVERIFIED per source | Must |
| REQ-V02 | The vendor shall support independent annual penetration testing of the appliance by the client or its appointed agents. | CBB Rulebook (reported) | Must |
| REQ-V03 | The vendor shall provide a documented exit plan for secure data return/deletion on contract termination. | CBUAE Outsourcing Reg. (reported) | Should |
| REQ-V04 | The vendor shall support software escrow or direct code-review rights to verify absence of backdoors. | SAMA CSF Domain 4 — UNVERIFIED, derived by research not directly cited | Could |

### 2.5 Breach Notification & Incident Response

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-B01 | The appliance shall detect anomalies and generate real-time local alerts to support the client's regulatory incident-notification window (reported as short as 1 hour for QCB/CBB, 24 hours for CBUAE, 72 hours for SDAIA). | QCB / CBB / CBUAE / SDAIA (reported, ranges vary by jurisdiction) | Must |
| REQ-B02 | The appliance shall export detailed Indicators of Compromise (IoCs) and timeline logs to support root-cause analysis reporting. | CBB Rulebook (reported) | Should |
| REQ-B03 | The appliance shall support automated logical quarantine/isolation on detection of malware or unauthorised internal activity. | SAMA CSF (reported) | Should |

## 3. Vendor Security Assurance Requirements

Source: TRACE-ID AIAPPL-REQ-007. These map directly to the categories a GCC bank's vendor security questionnaire (Shared Assessments SIG / ISO 27001 Annex A / SAMA-NCA-CBUAE derived) will test.

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-S01 | The vendor shall provide a Hardware Bill of Materials (HBOM) and Software Bill of Materials (SBOM) for full component/supply-chain provenance. | SIG — Nth Party Mgmt; ISO 27001 A.5.21 | Must |
| REQ-S02 | The appliance chassis shall include tamper-evident seals and intrusion-detection switches triggering cryptographic zeroisation if breached. | SIG — Physical & Environmental Security; ISO 27001 A.7.8 | Must |
| REQ-S03 | The appliance shall implement a hardware root of trust (TPM/HSM) securing boot sequence and key storage. | SIG / ISO 27001 A.8.24 | Must |
| REQ-S04 | The appliance shall implement secure boot with cryptographic firmware signature verification. | SIG / ISO 27001 | Must |
| REQ-S05 | The appliance shall support secure, signed offline patch/model-update delivery via physical media, with no outbound/inbound internet connectivity required. | SIG — IT Operations; multiple GCC regulators | Must |
| REQ-S06 | The appliance shall provide documented AI model training-data provenance and hygiene evidence. | SIG — AI Governance domain; CBUAE AI Guidance | Should |
| REQ-S07 | The appliance shall prevent hardcoded/backdoor maintenance accounts and support local RBAC/MFA, with optional integration to the client's PAM vault via physical/unidirectional connection. | SIG — Access Control; SAMA 3.3.5 | Must |
| REQ-S08 | The appliance shall provide evidence of independent penetration testing covering hardware-level vulnerabilities (side-channel, fault injection), not just software API testing. | SIG — Threat Management | Should |
| REQ-S09 | The vendor shall commit to a vulnerability-disclosure SLA for hardware/AI-engine zero-days discovered post-shipment. | SIG — Incident Management | Should |
| REQ-S10 | The appliance shall document its architectural roadmap for Post-Quantum Cryptography (PQC) readiness (e.g. ML-KEM, ML-DSA). | SIG / NIST IR 8547 | Could |
| REQ-S11 | The appliance shall document Mean Time Between Failures (MTBF) and any hardware redundancy (dual PSU, RAID) supporting operational resilience. | SIG — Operational Resilience | Could |

## 4. Non-Functional & Industry Expectation Requirements

**VERIFICATION NOTE:** *Every requirement in this section originates from delegated AI research (TRACE-ID AIAPPL-REQ-008) inferring general industry/engineering practice — none were specified by the client or by the Lead Enterprise Architect. They are reasonable planning defaults, not confirmed constraints, and should be verified against the actual engagement site and client expectations rather than treated as fixed. Priorities below have been adjusted downward from earlier drafts to reflect that lower certainty.*

Source: TRACE-ID AIAPPL-REQ-008. Lower regulatory weight but directly determines whether the live demonstration itself lands credibly with a meeting-room audience.

### 4.1 Performance & Perceived Responsiveness

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-P01 | Time-To-First-Token under ~500ms is a reasonable target for routine/simple agentic queries, based on general HCI latency-perception research — not a client-specified SLA. | Turn-taking/latency-perception research — inferred, not client-stated | Should |
| REQ-P02 | Complex, high-stakes workflows (e.g. loan structuring) shall surface a visible “deliberation” UI showing intermediate reasoning/tool calls, rather than optimising purely for minimum latency. | research-inferred from HCI latency-perception research, not a cited standard | Should |
| REQ-P03 | Inter-token latency shall be consistent to avoid visible stuttering during streamed output on large displays. | research-inferred | Should |
| REQ-P04 | The agent orchestration architecture shall parallelise independent tool/API calls rather than executing them strictly sequentially. | research-inferred architecture implication | Should |

### 4.2 Arabic Language & Bilingual Support

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-L01 | The demonstration UI shall implement native Right-to-Left layout (navigation, charts, progress indicators all mirrored), not a translated LTR layout. | GCC localisation practice (reported) | Must |
| REQ-L02 | UI typography shall use Arabic-specific line-height/spacing rules to prevent truncation or illegible rendering of Arabic script. | GCC localisation practice (reported) | Must |
| REQ-L03 | The text engine shall correctly render mixed bidirectional content (Arabic prose containing English terms, IBANs, transaction IDs) without layout corruption. | GCC localisation practice (reported) | Must |
| REQ-L04 | The agentic reasoning engine shall support cross-lingual tool use — querying Arabic-language data sources and responding in English or vice versa without accuracy loss. | research-inferred capability requirement | Should |
| REQ-L05 | The appliance shall natively support the Hijri calendar alongside Gregorian, and locale-aware GCC currency formatting (SAR, AED, QAR). | Regional financial formatting practice (reported) | Should |

### 4.3 Meeting Room Display & Usability

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-U01 | The appliance shall provide a dedicated presentation/meeting-room display mode, rather than relying on OS-level display scaling. | AV/environmental graphics design practice (8H rule) (reported) | Must |
| REQ-U02 | Body text in presentation mode shall render at approximately 48–60pt for a typical 15–20ft meeting-room viewing distance. | AV design standards (reported) | Should |
| REQ-U03 | The UI shall use high-contrast theming (targeting ~7:1 contrast ratio) suited to brightly lit meeting rooms, avoiding thin/low-contrast typography. | Digital signage accessibility practice (reported) | Should |
| REQ-U04 | Streamed outputs shall be formatted into short, scannable blocks (bullets, bolded key-value pairs) rather than long unbroken prose. | research-inferred UX requirement | Should |
| REQ-U05 | Live numerical/financial figures shall use tabular (fixed-width) numerals to avoid horizontal jitter during token streaming. | research-inferred UX requirement | Could |

### 4.4 Physical & Environmental Tolerances

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-E01 | Current research suggests sustained <40dBA in-room acoustic operation is unlikely to be achievable with current-generation GPU hardware under sustained load; if confirmed on the actual selected hardware, physical decoupling (compute chassis in an adjacent space or acoustically baffled enclosure) would be the likely mitigation. This has NOT been validated against a specific room or client site, and should be tested on real hardware before being treated as fixed. | ASHRAE / meeting-room acoustic design (NC-25/30) — inferred general industry practice, not a client-stated requirement | Should |
| REQ-E02 | The vendor shall document the appliance's thermal output (BTU/hr) and coordinate with client facilities to confirm HVAC can absorb the load without triggering disruptive fan noise. | ASHRAE 62.1; thermal load calculations (reported) | Should |
| REQ-E03 | The appliance shall be supplied with native Type G (BS 1363) fused power cables suitable for both UAE and Saudi deployments. | UAE/KSA electrical standards (reported) | Must |
| REQ-E04 | The appliance PSU shall support universal input (100–240V, 50/60Hz) to operate reliably on both the UAE's 50Hz and Saudi Arabia's 60Hz grids. | UAE/KSA grid specifications (reported) | Must |

## 4.5 Network Connectivity & Data Integration (New — per SP-01, SP-03, SP-06)

| **ID** | **Requirement** | **Source / Rationale** | **Priority** |
| --- | --- | --- | --- |
| REQ-N01 | The appliance shall support a Batch Physical-Media Transfer mode: discrete, file-based data exchange via removable media with checksum verification, requiring no live network connection. | Principle SP-03 (Mode A) | Must |
| REQ-N02 | The appliance shall support a Gated Live LAN Connection mode: a live, operator-visible, physically-gated connection to the client's isolated dev/test network only, never the public internet. | Principle SP-01, SP-03 (Mode B) | Must |
| REQ-N03 | A Data Integration Layer shall inspect, log, and enforce an allow-list on all data flows in both modes, treating the client's network as untrusted input rather than a trusted internal source. | Principle SP-06 | Must |
| REQ-N04 | The Data Integration Layer shall apply the same PII redaction and guardrail governance to ingress data (Mode B) as to any other data entering the appliance. | Principle SP-06 | Must |
| REQ-N05 | Every batch transfer (Mode A) and every live session's traffic (Mode B) shall be logged to the audit trail per REQ-A01–A04. | Principle SP-06 | Must |

## 5. Priority Summary and Next Steps

A total of 42 requirements are catalogued across five domains. “Must” items dominate the Regulatory/Compliance and Vendor Security Assurance sections, reflecting that these are largely non-negotiable preconditions for a bank to allow the appliance on-site at all; the Non-Functional section carries more “Should/Could” items, reflecting demonstration polish rather than hard compliance gates.

**OPEN ITEM:** *Formal mapping of each requirement to a specific Architecture Principle (Section from the Preliminary Phase catalog) and to specific ArchiMate/C4 solution elements has not yet been performed — recommended as the immediate next step once Solution Architecture (Phase C/D) work begins.*

**OPEN ITEM:** *Legal/compliance sign-off on the specific regulatory citations in Section 2 has not yet been obtained — required before any of this catalog is shared externally or relied upon in a client-facing audit context.*

*Document status: DRAFT — for stakeholder review. Open items and verification notes are marked in red/amber throughout.*

## Verification Status Addendum (v0.2)

- Regulatory reference set to be cited alongside the GCC items above: Saudi Central Bank Cyber Security Framework (CSF, v1.0; a framework against which institutions self-assess, not a certifiable standard); National Cybersecurity Authority Essential Cybersecurity Controls (ECC-2:2024); UAE Central Bank guidance note on AI (issued February 2026, non-binding, onshore-oriented); Central Bank of Bahrain outsourcing module; NIST SP 800-88 Rev. 2; ISO/IEC 27001 and 42001; NIST AI RMF and AI 600-1; OWASP Top 10 for LLM Applications; MITRE ATLAS; CycloneDX, SLSA and NIST SSDF for supply-chain evidence; Shared Assessments SIG 2026.
- Export controls: AI accelerator and workstation GPU exports are subject to US Bureau of Industry and Security rules and local import regimes; classification and licence status must be confirmed per destination before movement.
- **All clause numbers remain unverified against primary texts and require legal and compliance sign-off before any external use.**

New requirements introduced by the harness layer (see FDE-E-HAR-01):

| ID | Requirement | Source | Priority |
| --- | --- | --- | --- |
| REQ-AG01 | Tool results above a configurable size shall be offloaded to local storage and referenced, not held in model context. | Harness design | Should |
| REQ-AG02 | Tools shall be loaded on demand from a signed catalogue; every tool invocation shall be subject to a per-tool approval policy. | OWASP LLM Top 10 (excessive agency) | Must |
| REQ-AG03 | Sub-agents shall run with isolated context and least-privilege tool sets. | NIST AI RMF; ISO/IEC 42001 | Must |
| REQ-AG04 | Skills shall be instruction-only unless signed and approved; no skill may execute unreviewed code. | Supply-chain integrity | Must |
| REQ-AG05 | The harness shall run entirely offline with local model endpoints and no telemetry egress. | Core principle | Must |
| REQ-AG06 | Evidence and KPI exports (audit log, test results, configuration hashes) shall be producible on demand in a client-readable format. | Assurance Passport | Must |
