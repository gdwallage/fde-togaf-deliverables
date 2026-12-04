# ARCHITECTURE PRINCIPLES

*Frontier Deployment Engine*

*TOGAF ADM Preliminary Phase Deliverable*

| Field | Value |
| --- | --- |
| **Project Name** | Frontier Deployment Engine |
| **Phase** | TOGAF ADM Preliminary Phase — Architecture Principles |
| **Prepared By** | Lead Enterprise Architect |
| **Document Version** | 0.3 (Draft) |
| **Document Date** | 26 November 2026 |
| **Predecessor Documents** | Architecture Vision v0.3; Business Architecture (Phase B) v0.2 |
| **Framework Basis** | TOGAF Standard, 10th Edition — Preliminary Phase; ArchiMate 4 motivation elements |
| **Standards Conformance** | ISO/IEC/IEEE 42010, ISO/IEC 42020, ISO/IEC 42030, ISO/IEC 42001, ISO/IEC 27001 |

## 1. Purpose and Approach

This document is the Architecture Principles catalog produced under the TOGAF ADM Preliminary Phase. It establishes the durable rules and guidelines that bind every subsequent architecture decision across the Business, Data, Application, Technology, and Security domains for the Frontier Deployment Engine (FDE).

Each principle follows the standard TOGAF format — Name, Statement, Rationale, Implications — and is tagged to one of the five architecture domains. Security is treated as an explicit, first-class domain in its own right, consistent with the TOGAF Standard, 10th Edition, reflecting the fact that this project's central engineering challenge is security and audit posture rather than a conventional application delivery concern.

Principles are grounded in the Architecture Vision and Business Architecture already produced, and in externally delegated research (delegated research, TRACE-IDs AIAPPL-HW-001, AIAPPL-CTX-002, AIAPPL-STD-003, AIAPPL-VER-004, AIAPPL-REG-005). Where a principle rests on a claim carrying residual verification uncertainty, this is noted explicitly rather than presented as settled fact.

## 2. Business Principles

| **ID** | **BP-01** | **Category** | **Business** |
| --- | --- | --- | --- |
| **Name** | **Audit-Readiness is a Product Feature, Not Overhead** |  |  |
| **Statement** | *The FDE's documentation, controls, and physical design shall be engineered to actively accelerate a client's security audit, not merely to survive one.* |  |  |
| **Rationale** | The commercial value of the FDE depends entirely on how quickly a bank's security function can approve it. A documentation set that merely achieves passive compliance is a cost centre; one engineered to pre-answer the audit is a competitive differentiator and the core mechanism for the strategic "vetted agent" reframing. |  |  |
| **Implications** | Every architecture artefact must be produced with an explicit audit-facing audience in mind. Documentation quality and physical evidencing (seals, certificates, logs) are first-class deliverables, resourced and scheduled alongside the engineering build — not an end-of-project afterthought. |  |  |

| **ID** | **BP-02** | **Category** | **Business** |
| --- | --- | --- | --- |
| **Name** | **GCC-First, Globally Extensible Positioning** |  |  |
| **Statement** | *The architecture and its compliance mapping shall prioritise Gulf Cooperation Council regulatory regimes (SAMA, CBUAE, QCB/QFCRA, CBB) while remaining structurally extensible to other jurisdictions.* |  |  |
| **Rationale** | Explicit Middle East client demand makes the GCC the first-priority regulatory overlay. However, Supplier's global client base means the architecture must not be so GCC-specific that it cannot be re-mapped to EU, UK, US, or APAC regulatory regimes for future engagements. |  |  |
| **Implications** | Compliance documentation is structured as a core, jurisdiction-agnostic control catalog with a jurisdiction-specific mapping layer on top — GCC populated first and in most depth, other regions added incrementally without re-architecting the core. |  |  |

| **ID** | **BP-03** | **Category** | **Business** |
| --- | --- | --- | --- |
| **Name** | **Reusable Engagement Model** |  |  |
| **Statement** | *The FDE and its delivery process shall be designed for repeated use across multiple client engagements, not as a one-off build for a single event or client.* |  |  |
| **Rationale** | A bespoke, single-use build would not justify the architectural investment described in this document set, and would not serve the identified Middle East "must solution" demand beyond a single showcase event. |  |  |
| **Implications** | Configuration, data, and client-specific content must be cleanly separable from the reusable appliance platform, enabling rapid reset between engagements without re-engineering. |  |  |

| **ID** | **BP-04** | **Category** | **Business** |
| --- | --- | --- | --- |
| **Name** | **Complementary to Existing Supplier Capability** |  |  |
| **Statement** | *The FDE shall be positioned as complementary to an adjacent supplier AI offering, with an explicit, documented capability boundary between the two.* |  |  |
| **Rationale** | the adjacent offering is internal prior art now under the same corporate umbrella (Supplier). Ambiguity about capability overlap creates internal confusion and risks undermining both offerings' market positioning. |  |  |
| **Implications** | A capability boundary statement must be maintained and referenced in client-facing materials; sales and delivery teams must be able to articulate when to propose the FDE versus the adjacent offering. |  |  |

## 3. Data Principles

| **ID** | **DP-01** | **Category** | **Data** |
| --- | --- | --- | --- |
| **Name** | **No Data Persists Beyond the Engagement** |  |  |
| **Statement** | *No client data, synthetic or real, processed by the FDE during an engagement shall persist on the appliance beyond that engagement's conclusion.* |  |  |
| **Rationale** | Financial institutions across all researched jurisdictions (SAMA/PDPL, CBUAE, QCB, CBB, and the broader global set) treat data residency and retention as a primary regulatory concern. A verifiable, complete data purge at engagement close is the FDE's core trust proposition. |  |  |
| **Implications** | Secure sanitisation (cryptographic erase and/or physical media destruction) must be automatic, verifiable, and witnessable by the client, per the Security domain principles below. |  |  |

| **ID** | **DP-02** | **Category** | **Data** |
| --- | --- | --- | --- |
| **Name** | **Synthetic-First Demonstration Data** |  |  |
| **Statement** | *Live demonstrations shall be designed to run convincingly on synthetic or heavily pseudonymised data wherever possible, minimising any need to ingest a client's real sensitive data.* |  |  |
| **Rationale** | Ingesting real client PII or proprietary data during a sales/marketing demonstration significantly increases regulatory exposure (data masking/pseudonymisation obligations under ISO 27001 Control A.8.11 and equivalent PDPL/CBUAE provisions) for comparatively little demonstrative benefit. |  |  |
| **Implications** | Each agentic use case must have a credible synthetic dataset built and validated before it is used in any live demonstration; real client data ingestion is treated as an exception requiring explicit client sign-off, not a default. |  |  |

| **ID** | **DP-03** | **Category** | **Data** |
| --- | --- | --- | --- |
| **Name** | **Data Provenance is Documented for Every Model** |  |  |
| **Statement** | *The provenance, training data lineage, and licensing basis of every AI model loaded onto the FDE shall be documented and available for client review.* |  |  |
| **Rationale** | ISO/IEC 42001 (Annex A.7) requires explicit controls over data provenance and quality as a foundational AI governance concern, distinct from and in addition to ISO 27001's information-asset controls. |  |  |
| **Implications** | A model registry/bill-of-materials must be maintained and versioned alongside the appliance's software configuration. |  |  |

## 4. Application Principles

| **ID** | **AP-01** | **Category** | **Application** |
| --- | --- | --- | --- |
| **Name** | **Deterministic-Stochastic Blend for High-Stakes Reasoning** |  |  |
| **Statement** | *Agentic workflows addressing financially or legally consequential outputs shall combine deterministic, rule-based logic with stochastic LLM reasoning, rather than relying on LLM output alone.* |  |  |
| **Rationale** | Regulators across the researched jurisdictions (notably QCB and CBUAE) and risk-averse banking audiences distrust pure LLM output for high-stakes decisions due to hallucination risk. A hybrid approach, similar in spirit to patterns observed in the competitive landscape (e.g. the deterministic/stochastic blend used by comparable vendors), directly addresses this. |  |  |
| **Implications** | Each agentic use case design must explicitly identify which steps are deterministic (rules engines, verified calculations) versus stochastic (LLM reasoning/generation), and this split must be visible in the live demonstration, not hidden. |  |  |

| **ID** | **AP-02** | **Category** | **Application** |
| --- | --- | --- | --- |
| **Name** | **Mandatory Human-in-the-Loop for High-Impact Decisions** |  |  |
| **Statement** | *Any agentic workflow step that would constitute a high-impact decision in production (e.g. credit approval, AML case closure, claims adjudication) shall include an explicit human-in-the-loop checkpoint in the demonstration.* |  |  |
| **Rationale** | The CBUAE's February 2026 guidance and equivalent GCC regulatory posture mandate human oversight for high-impact automated decisions. Demonstrating this checkpoint, rather than omitting it for demo simplicity, is itself part of the compliance narrative. |  |  |
| **Implications** | Demo scripts must include a visible, deliberate human-approval step at the appropriate point in each relevant use case, not just at the end of the workflow. |  |  |

| **ID** | **AP-03** | **Category** | **Application** |
| --- | --- | --- | --- |
| **Name** | **Self-Hosted Substitution for Every Cloud-Dependent Component** |  |  |
| **Statement** | *Any software component drawn from external reference or inspiration architectures (e.g. a cloud-native reference pattern) that depends on a cloud service shall be replaced with a self-hosted, offline-capable equivalent before adoption.* |  |  |
| **Rationale** | This directly operationalises the project's absolute no-cloud constraint at the software architecture level, preventing well-intentioned reuse of cloud-native reference patterns from silently reintroducing an internet dependency. |  |  |
| **Implications** | A standing substitution map (cloud component → self-hosted equivalent) must be maintained and checked against every new software component considered for the platform. |  |  |

## 5. Technology Principles

| **ID** | **TP-01** | **Category** | **Technology** |
| --- | --- | --- | --- |
| **Name** | **Freestanding, Field-Portable Hardware Only** |  |  |
| **Statement** | *The reference hardware platform shall be freestanding (no server rack dependency) and transportable by one or two people without specialised freight.* |  |  |
| **Rationale** | Confirmed constraint: portability means freestanding, not rack-mounted. Research (TRACE-ID AIAPPL-HW-001) identified rack-grade edge servers as functionally excellent but logistically unworkable for this delivery model. |  |  |
| **Implications** | The custom dual-GPU SFF workstation-in-transit-case configuration is adopted as the current reference platform; any future hardware revision must be evaluated against the same portability tier constraints. |  |  |

| **ID** | **TP-02** | **Category** | **Technology** |
| --- | --- | --- | --- |
| **Name** | **Removable, Standards-Based Storage Only** |  |  |
| **Statement** | *All persistent storage media shall be standard, removable, TCG Opal 2.0 (or equivalent) self-encrypting NVMe/SSD modules — never soldered or non-removable storage.* |  |  |
| **Rationale** | Research confirmed that non-removable storage (e.g. as found in some consumer unified-memory devices) is a severe audit red flag, since it prevents the client's option of physical media destruction. |  |  |
| **Implications** | Hardware procurement and any future platform revision must explicitly exclude soldered-storage devices, regardless of their computational advantages. |  |  |

| **ID** | **TP-03** | **Category** | **Technology** |
| --- | --- | --- | --- |
| **Name** | **Hierarchy of Intervention for Thermal/Environmental Events** |  |  |
| **Statement** | *In the event of a severe environmental event (e.g. loss of facility cooling), an unconditional hard power-cut for physical/fire safety shall take precedence over graceful, security-preserving shutdown procedures.* |  |  |
| **Rationale** | Cross-standard analysis (ISO 27001 physical/environmental controls vs. facility/environmental management principles) identified a genuine conflict between security-preserving graceful shutdown and safety-preserving immediate shutdown. A explicit, hardcoded precedence order resolves this rather than leaving it ambiguous. |  |  |
| **Implications** | The appliance's hardware orchestrator must implement staged thresholds: early warning triggers graceful, security-preserving degradation; a critical threshold unconditionally overrides this in favour of immediate power-cut, accepting potential log truncation. |  |  |

## 6. Security Principles

| **ID** | **SP-01** | **Category** | **Security** |
| --- | --- | --- | --- |
| **Name** | **Architecturally, Not Just Procedurally, Air-Gapped from the Public Internet** |  |  |
| **Statement** | *The impossibility of PUBLIC INTERNET connectivity shall be enforced through physical hardware design (e.g. removed wireless modules) wherever feasible, not solely through software configuration or policy. This is distinct from, and does not prohibit, the two governed client-network connectivity modes defined in SP-03.* |  |  |
| **Rationale** | Auditors reasonably distrust software-only network disablement, since a compromised process could theoretically re-enable a software-disabled interface. Physical removal of wireless hardware is a verifiable, unhackable guarantee. Earlier drafts of this principle conflated ‘no internet’ with ‘no client network connectivity at all’ — the two are not the same requirement, and the distinction matters for both the batch-transfer and live-LAN modes to be usable. |  |  |
| **Implications** | Wireless (Wi-Fi/Bluetooth) modules must be physically absent from the shipped configuration, not merely disabled; this must be independently verifiable by a client auditor on inspection. The absolute prohibition is on reaching the public internet — it is not a prohibition on the governed connectivity modes in SP-03. |  |  |

| **ID** | **SP-02** | **Category** | **Security** |
| --- | --- | --- | --- |
| **Name** | **"Vetted Agent"** Custodial Posture** |  |  |
| **Statement** | *The FDE shall be delivered and operated using custodial and physical-vetting conventions analogous to controlled cryptographic equipment and independently-swept secure equipment, rather than conventional unmanaged IT asset handling.* |  |  |
| **Rationale** | Research (TRACE-ID AIAPPL-STD-003) identified real-world precedents — COMSEC/CCI custody, SCIF/TEMPEST practice, TSCM sweeps, and the CSfC commercial-hardware trust model — that directly support reframing the appliance's audit posture from a software risk assessment to something closer to a vetted contractor's equipment. |  |  |
| **Implications** | The appliance ships in a cryptographically inert state, requiring an authorised engineer's physical token and key to activate; an independent pre-shipment sweep/certification and tamper-evident sealing should be adopted as standard practice, not an optional upsell. |  |  |

| **ID** | **SP-03** | **Category** | **Security** |
| --- | --- | --- | --- |
| **Name** | **Two Governed Connectivity Modes, Both Operator-Gated and Fully Audited** |  |  |
| **Statement** | *Data exchange with a client environment shall occur only via one of two governed modes: (A) Batch Physical-Media Transfer — discrete, file-based data exchange via removable media, simulating a network transfer without any live connection; or (B) Gated Live LAN Connection — a live, physically visible, operator-gated connection to the client's own isolated dev/test network only. Both modes are mutually exclusive with any path to the public internet (SP-01) and both require full audit logging of everything transferred.* |  |  |
| **Rationale** | A single 'network vs no network' framing was too blunt: real engagements need either offline batch exchange or a live dev/test connection depending on the use case, and each carries a different audit burden. Naming both explicitly, rather than treating live connection as the only mode, lets the architecture support both without weakening the no-internet guarantee. |  |  |
| **Implications** | Mode A requires no additional network hardware, only a documented media-handling and checksum-verification procedure. Mode B requires the physical inline Ethernet kill-switch and managed micro-switch (MAC/VLAN controls) already specified, PLUS the Data Integration Layer (SP-06) to inspect and audit traffic in both directions while the connection is live. |  |  |

| **ID** | **SP-04** | **Category** | **Security** |
| --- | --- | --- | --- |
| **Name** | **Verifiable, Client-Witnessable Sanitisation** |  |  |
| **Statement** | *End-of-engagement data sanitisation shall be executable as either (a) a cryptographic erase completing in seconds, or (b) physical surrender of the removable storage module for client-controlled destruction — the client's choice.* |  |  |
| **Rationale** | Offering both options was identified as a key audit accelerant, since it removes the client's dependency on trusting a software-only erase certificate for data they consider highly sensitive. |  |  |
| **Implications** | Deployment procedure must include a documented, client-facing sanitisation choice point at the close of every engagement, with both paths tested and demonstrable. |  |  |

| **ID** | **SP-05** | **Category** | **Security** |
| --- | --- | --- | --- |
| **Name** | **Unified Risk Register Across Security and AI Governance** |  |  |
| **Statement** | *Security and AI-specific risks (bias, hallucination, societal impact) shall be tracked in a single, unified risk register rather than separate, disconnected catalogs.* |  |  |
| **Rationale** | Standards cross-reference analysis found that ISO 27001 (confidentiality/integrity/availability) and ISO 42001 (fairness/accountability/transparency) risk paradigms are complementary but distinct; managing them separately risks blind spots and duplicated effort. |  |  |
| **Implications** | The architecture repository must maintain one Integrated Risk Register covering both CIA and FAT dimensions, reviewed by a single governance function rather than parallel, disconnected committees. |  |  |

| **ID** | **SP-06** | **Category** | **Security** |
| --- | --- | --- | --- |
| **Name** | **Governed Data Integration Layer for All Boundary Crossings** |  |  |
| **Statement** | *Every data exchange across the appliance boundary, in either connectivity mode (SP-03), shall pass through a dedicated Data Integration Layer that inspects, logs, and audits both egress and ingress content — the physical kill-switch gates the connection, but does not by itself guarantee the safety of what flows through it while open.* |  |  |
| **Rationale** | A physical kill-switch proves a connection is open or closed, but says nothing about what travels across it while it is open. An auditor asking ‘how do you know no unauthorised packet crosses, and nothing malicious enters’ needs an answer at the software layer, not just the physical layer — this principle closes that gap explicitly, since earlier drafts addressed only the physical gating. |  |  |
| **Implications** | The Data Integration Layer must: (a) enforce an allow-list of expected data flows/endpoints for the specific engagement, rejecting anything else; (b) log every batch transfer (Mode A) and every session's traffic (Mode B) to the audit trail (Requirements Catalog REQ-A01–04); (c) apply the same PII/guardrail governance (Presidio, NeMo Guardrails) to ingress data as to any other data entering the appliance, treating the client's dev/test network as untrusted input, not a trusted internal source. |  |  |

## 7. Governance

These principles are owned by the Enterprise Architecture practice and take precedence over individual delivery decisions unless a formal, documented exception is raised and approved. Any principle found to conflict with a specific client's local regulatory requirement should be resolved through the jurisdiction-specific mapping layer (per BP-02), not by silently overriding the principle.

**OPEN ITEM:** *A formal principles governance/exception process (who can approve a deviation, and how it is logged) has not yet been defined — candidate content for the Organizational Model for EA, also a Preliminary Phase deliverable.*

*Document status: DRAFT — for stakeholder review. Open items are marked in red throughout.*

## Addendum (v0.2): Technology-Neutral Principle Set and Harness Principle

- Principles are stated technology-neutral; named products appear only in Phase E/F content and the Reference Implementation Annex (FDE-E-REF-01).
- **New principle AP-04, Governed Agent Harness.** Statement: every agent action shall pass through a governed harness that enforces tool allowlists, per-tool approval, context management and full audit logging. Rationale: bounded AI behaviour is a primary accreditation claim. Implication: the harness is a first-class architecture component, not a library choice.
- Existing principle AP-03 maps to the Data Integration Layer and to harness tool governance.
- Exceptions follow the process in FDE-PRE-02 and are recorded in the Decision Log (FDE-PRE-07).
