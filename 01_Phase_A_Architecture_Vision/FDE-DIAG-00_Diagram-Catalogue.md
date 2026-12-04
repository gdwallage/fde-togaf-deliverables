### Slide 1

Diagram Catalogue

Frontier Deployment Engine

Placeholder deck for manual diagram insertion (ArchiMate 4 / BPMN / C4 / UML)

Version 0.2 Draft | 26 November 2026 | Lead Enterprise Architect

### Slide 2

How to Use This Deck

This deck contains draft v0.1 diagrams for every open diagram item across the Frontier Deployment Engine document set (Architecture Vision, Business Architecture, Architecture Principles). Each slide shows the diagram, its notation (ArchiMate 4 / BPMN 2.0 / C4 / UML), the source document/section it supports, and a content brief explaining what it depicts and why. These are hand-drafted v0.1 diagrams, not exports from a modelling tool — they are correctly notated (layer colours, element types, swimlanes, state syntax) but have not been validated in Archi, a BPMN engine, or equivalent, and should be treated as a strong starting draft rather than a final governed model. Recommended tool for producing a governed v1.0: Archi (open-source ArchiMate modeller) for D-01, D-03, D-04, D-05, D-07; a BPMN tool (e.g. Camunda Modeler) for D-02; any C4/UML-capable tool for D-06, D-08, D-09. To upgrade a diagram, rebuild it in the recommended tool using this slide's image as the reference layout, then replace the image on this slide — keep the metadata text so the deck remains a traceable index.

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 2

### Slide 3

Diagram Index & Status

ID Diagram Notation Status D-01 Business Vision Context Diagram ArchiMate 4 — Motivation & Business layer Produced (v0.1) D-02 Engagement Value Stream — Swimlane BPMN 2.0 swimlane Produced (v0.1) D-03 Business Footprint Diagram TOGAF standard artefact / ArchiMate 4 Produced (v0.1) D-04 Functional Decomposition Diagram TOGAF standard artefact Produced (v0.1) D-05 Capability Realisation View ArchiMate 4 — Common Domain (capability → resource → course of action) Produced (v0.1) D-06 Reference Hardware Configuration Diagram (v2, Corrected) Physical/deployment diagram (C4-style deployment or simple physical schematic) Produced (v0.1) D-07 Solution Software Architecture — Self-Hosted Stack ArchiMate 4 Application/Technology layer, adapted from C4 Container view Produced (v0.1) D-08 C4 System Context Diagram C4 Model — Level 1 (Context) Produced (v0.1) D-09 "Vetted Agent" Custodial State Diagram UML state machine Produced (v0.1) D-10 Porter's Value Chain — Agentic Business Solutions Porter Value Chain (standard strategic framework) Produced (v0.1)

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 3

### Slide 4

D-01

Business Vision Context Diagram

ArchiMate 4 — Motivation & Business layer

Source

Architecture Vision v0.3, §2.4

Content Brief

Show the appliance at the centre, connected to: the client's isolated dev/test network, the physical kill-switch control, and the Supplier demo team Show the explicit absence of any connection to the public internet Intended audience: bank security officer + business sponsor, first-look context

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 4

### Slide 5

D-02

Engagement Value Stream — Swimlane

BPMN 2.0 swimlane

Source

Business Architecture v0.2, §5

Content Brief

Lanes: Supplier Engineer / Client Security Officer / Client Business Sponsor Stages: Engagement Scheduled → Appliance Transported → Security Audit Presented → Controlled Connection Established → Live Demonstration Delivered → Secure Sanitisation Completed Mark the physical kill-switch action and the sanitisation choice point explicitly on the diagram

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 5

### Slide 6

D-03

Business Footprint Diagram

TOGAF standard artefact / ArchiMate 4

Source

Business Architecture v0.2 (standard TOGAF Phase B artefact)

Content Brief

Map: Goals → Business Functions → Organisation Units → Supporting Technology, in one view Should visually tie the Driver-Goal-Objective catalog to the capability map already documented

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 6

### Slide 7

D-04

Functional Decomposition Diagram

TOGAF standard artefact

Source

Business Architecture v0.2 (standard TOGAF Phase B artefact)

Content Brief

Decompose the Business Capability Map (§4) into a hierarchical function tree Engagement Delivery Capabilities and Governance & Assurance Capabilities as top-level branches

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 7

### Slide 8

D-05

Capability Realisation View

ArchiMate 4 — Common Domain (capability → resource → course of action)

Source

Business Architecture v0.2, §4 (flagged as companion artefact)

Content Brief

Show each Business Capability realised by specific Application/Technology elements Example: 'Secure Data Sanitisation' capability realised by cryptographic-erase + physical-destruction technology services

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 8

### Slide 9

D-06

Reference Hardware Configuration Diagram (v2, Corrected)

Physical/deployment diagram (C4-style deployment or simple physical schematic)

Source

FDE-E-SBB-01 v0.2 (corrected); supersedes an earlier discarded dual-GPU small-form-factor design

Content Brief

Single PNY workstation-class GPU (72 to 96 GB, ECC) in a standard standard desktop tower tower — no rack, no shock mounts, no special chassis Show: physical kill-switch, managed micro-switch, removable NVMe modules, absence of wireless modules, all contained within one standard case Flags the two remaining open gaps directly on the diagram: system RAM capacity unspecified (FDE-F-MIG-03) and hardware quote pending (Action P1)

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 9

### Slide 10

D-07

Solution Software Architecture — Self-Hosted Stack

ArchiMate 4 Application/Technology layer, adapted from C4 Container view

Source

Architecture Principles v0.1, AP-03; reference inspiration diagram (user-supplied)

Content Brief

Redraw the reference architecture diagram with every cloud component substituted: EKS→k3s/local orchestration, AWS Bedrock/Azure OpenAI/delegated research→self-hosted vLLM only, Azure Entra→local IdP (e.g. Keycloak) Keep: FastAPI + Temporal, PostgreSQL, LangGraph agent runtime, Presidio + NeMo Guardrails, Langfuse/Prometheus/Grafana, OpenBao — these self-host without modification Must visually flag 'zero external network dependency' as a design property, not just omit the cloud boxes

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 10

### Slide 11

D-08

C4 System Context Diagram

C4 Model — Level 1 (Context)

Source

Solution Architecture

Content Brief

Actors: Demonstrating Engineer, Client Security Officer, Client Business Sponsor System: Frontier Deployment Engine (single box) External system: Client's isolated dev/test network (the only permitted external connection)

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 11

### Slide 12

D-09

"Vetted Agent" Custodial State Diagram

UML state machine

Source

Architecture Principles v0.1, SP-02; delegated research TRACE-ID AIAPPL-STD-003

Content Brief

States: Shipped (cryptographically inert) → Activated (engineer token + key inserted) → Operating (network gated) → Sanitised (client-witnessed) → Shipped (inert, next engagement) This is the primary visual artefact for the strategic 'reframe from software to vetted agent' narrative — likely the single most valuable diagram in the whole set for winning over a skeptical audit committee

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 12

### Slide 13

D-10

Porter's Value Chain — Agentic Business Solutions

Porter Value Chain (standard strategic framework)

Source

Requested by the Lead Architect, 24 July 2026; Architecture Standards Catalog v0.2

Content Brief

Strategic positioning view: 5 primary activities (Inbound Logistics through Service), 4 support activities, mapped to the Data Integration Layer, the extended engagement model, and the Governance Pack Distinct from the Level 3 Business Process Decomposition (FDE-B-PROC-01), which details execution, not positioning

Frontier Deployment Engine — Diagram Catalogue (Placeholder Deck)

Page 13
