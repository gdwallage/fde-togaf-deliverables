# FDE-E-SBB-14

*Solution Building Block — Local OCR Engine*

*Phase E — Opportunities* ***&*** *Solutions — Solution Design (Low-Level)*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Solution Design (Low-Level) |
| **Phase** | Phase E — Opportunities & Solutions |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Product and Version

| **Field** | **Value** |
| --- | --- |
| Product | Tesseract OCR (primary), with PaddleOCR as a fallback candidate for Arabic-heavy use cases |
| Version | Tesseract 5.x — exact patch NOT independently verified, confirm at build time |
| Licence | Apache 2.0 (Tesseract); Apache 2.0 (PaddleOCR) |
| Role | Document extraction — substitutes cloud document-extraction services from the reference inspiration diagram; required by the AML/KYC and trade-finance-LC use cases specifically |

**OPEN ITEM:** *BAKE-OFF COMPLETE (TRACE-ID AIAPPL-OCR-036, 24 July 2026): independently verified against KITAB-Bench, a real peer-reviewed benchmark (ACL 2025 Findings, MBZUAI, 8,809 samples) — Tesseract 5.x outperforms stock PaddleOCR on raw printed-text recognition (KITAB-Bench's own findings confirm Tesseract handles standard text well but struggles with tables/layout, matching this result's direction). RECOMMENDATION, HYBRID: Tesseract 5.x (with OpenCV preprocessing — CLAHE contrast, deskewing, binarization) as primary text recognition engine; PaddleOCR/PP-StructureV3 for layout/table detection on structured documents (e.g. trade licenses), cropping regions back to Tesseract for final text recognition. Exact CER figures cited (0.54 vs 0.79) are directionally confirmed but not independently re-verified line-by-line against the paper's own results table. MANDATORY REMAINING STEP, PER THE RESEARCH ITSELF: real testing against 100+ actual national-format accident reports and trade licenses — both engines are expected to struggle (<80% field accuracy) on handwritten notes, carbon-copy faintness, stamps/watermarks, and mixed Arabic/Latin/digit content without this validation. This has NOT been done and cannot be simulated.*

## 2. Installation (Air-Gapped, Rootless Podman)

- Staging: build a container bundling Tesseract (or PaddleOCR) plus the Arabic language/model pack — language packs must be explicitly included, as they are a separate download from the base engine
- Transfer and podman load on target, consistent with the established pattern

## 3. Configuration

- Arabic + English language packs both loaded (bilingual documents are the norm per Requirements Catalog REQ-L03)
- Runs as a rootless container, invoked by FastAPI as a synchronous or async document-processing step depending on latency requirements

## 4. Integration Points

Called by FastAPI (FDE-E-SBB-12) as part of the document-ingestion step for use cases requiring extraction (AML/KYC entity resolution, trade finance LC reconciliation, per the BIAN/ACORD use-case catalogue). Output text feeds into the agent runtime (LangGraph, Day 6) for downstream reasoning.

## 5. Dependencies

- Required by: AML/KYC and trade-finance use cases specifically — these cannot run credibly without this component

## 6. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Staging, packaging, language pack inclusion | 0.5 person-days |
| Accuracy bake-off (Tesseract vs. PaddleOCR on synthetic Arabic documents) | 1.0 person-days |
| Integration with FastAPI ingestion pipeline | 1.0 person-days |
| TOTAL | 2.5 person-days |
