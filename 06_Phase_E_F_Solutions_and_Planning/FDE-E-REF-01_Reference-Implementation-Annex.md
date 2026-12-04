# FDE-E-REF-01

*Reference Implementation Annex*

*Phase E/F — Informative Annex*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Annex |
| **Phase** | Phase E/F |
| **Version** | 0.1 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

The only place where named products may appear. It is informative: any item may be substituted provided the Phase D technology standards are met.

| Standard category | Reference choice (illustrative) | Alternatives |
| --- | --- | --- |
| Hardware | Single workstation-class GPU tower, 72 to 96 GB GPU memory, ECC RAM, TPM, self-encrypting NVMe | Any equivalent from authorised integrators |
| Operating system | Long-term-support Linux server, hardened baseline | Other hardened Linux |
| Inference | Open-source high-throughput inference server | Other local inference engines |
| Models | Open-weight models in the 7B–70B class, licence-reviewed | Any approved open-weight model |
| Workflow platform | Supplier agentic workflow studio (offline profile) | Open-source orchestration frameworks |
| Database | PostgreSQL with vector extension | Equivalent |
| Identity and secrets | Open-source identity provider and secrets manager | Equivalent |
| Observability | Open-source tracing stack | Equivalent, per spike S3 |
| Guardrails / PII | Open-source guardrail and PII detection libraries | Per spike S4 |
| Graph, orchestration engine | Open-source graph database; durable workflow engine | Per spike S2 |

The Phase E SBB documents (FDE-E-SBB-12 to 27) describe the reference choices in detail.
