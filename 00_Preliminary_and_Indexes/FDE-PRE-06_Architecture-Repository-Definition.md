# FDE-PRE-06

*Architecture Repository Definition*

*Preliminary Phase — Repository Structure*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Repository Definition |
| **Phase** | Preliminary Phase |
| **Version** | 0.1 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Defines how the architecture work products are stored, versioned and governed, following the TOGAF Architecture Repository and Enterprise Continuum.

## 1. Repository Areas

| Area | Content | Document prefix |
| --- | --- | --- |
| Architecture Metamodel | Notation policy, tailoring | FDE-PRE-03 |
| Architecture Capability | Governance, roles, standards | FDE-PRE-02, FDE-PRE-05 |
| Architecture Landscape | Business, Data, Application, Technology views | FDE-B, FDE-C, FDE-D |
| Standards Library | Standards catalogs | FDE-PRE-05, FDE-D-CAT-01 |
| Reference Library | Reference architectures, Reference Implementation Annex | FDE-E-REF-01 |
| Governance Log | Decision Log, risk register, dispensations | FDE-PRE-07, FDE-A-06 |
| Requirements Repository | Requirements Catalog | FDE-AB-01 |
| Assurance Library | Assurance Passport and evidence | FDE-A-09 |

## 2. Enterprise Continuum Placement

| Level | Examples |
| --- | --- |
| Foundation | TOGAF, ISO/IEC/IEEE 42010 |
| Common Systems | Zero-trust and air-gap patterns, NIST and ISO controls |
| Industry | Financial-services regulatory overlays (BIAN, ACORD) |
| Organization-specific | Supplier delivery process; client-specific customisations (see FDE-A-10) |

## 3. Governance of the Repository

- Single owner: Architecture Governance Owner (FDE-PRE-02).
- Naming: FDE-[phase]-[type]-[nn]; version increments on every approved change; date recorded in the header.
- Change control: material changes require an entry in the Decision Log.
- Retention: all versions retained; superseded documents marked, not deleted.
- Client-specific material is held outside this generic repository and never merged back without sanitisation.
