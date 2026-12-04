# FDE-C-DATA-CAT-01

*Data Entity/Data Component Catalog*

*Phase C — Data Architecture — Catalog*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Catalog |
| **Phase** | Phase C — Data Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | ArchiMate 4 (Data object) / ISO 20022 & BIAN & ACORD grounded |

## Purpose

Formalises the data entity catalog researched under TRACE-ID AIAPPL-DATA-010, grounded in BIAN, ISO 20022, and ACORD standard entity names rather than invented field names, per Principle DP-03.

### Representative Entities (4 of 10 use cases shown; full set carried from AIAPPL-DATA-010)

| **Entity** | **Standard Source** | **Sensitivity** | **Synthetic Data Status** |
| --- | --- | --- | --- |
| Party | ISO 20022 | PII / Highly Confidential | Exists (standard Faker libraries) |
| UltimateBeneficialOwner (UBO) | ISO 20022 | PII / Highly Confidential | Exists (graph data generators) |
| KYCAssessment | BIAN | Confidential | Needs custom build (LLM text gen) |
| SuspiciousActivityReport (SAR) | UNVERIFIED as formal BIAN term | Highly Confidential | Needs custom build |
| Claim | ACORD | PII / Confidential | Exists (insurance mock data) |
| PolicyCoverage | ACORD | Confidential | Exists (insurance mock data) |
| LetterOfCredit | ISO 20022 / BIAN | Confidential | Needs custom build (trade-finance specific) |
| CorporateLoanFacility | BIAN | Highly Confidential | Needs custom build |

### GCC-Specific Data Extensions (beyond ISO 20022/BIAN/ACORD)

- National Identifiers — Saudi Iqama/National ID, UAE Emirates ID formats and expiration lifecycles
- Commercial Registrations — Wathiq CR (KSA), DED Licenses (UAE)
- Hijri Dates — dual-date storage or Umm al-Qura calculation, alongside ISO 20022's Gregorian-only ISODateTime
- Saudi National Address (Wasel) — discrete Building Number/Additional Number/District fields, not generic address lines
- national-format Accident Reports — custom entity mapped against ACORD's generic Incident object

**OPEN ITEM:** *Full 10-use-case entity table (all ~60 entities from AIAPPL-DATA-010) to be appended in v0.2 — this v0.1 shows representative entries across use case types to establish the catalog format.*
