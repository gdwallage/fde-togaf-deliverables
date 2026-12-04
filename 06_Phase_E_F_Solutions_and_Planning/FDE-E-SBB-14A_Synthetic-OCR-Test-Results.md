# FDE-E-SBB-14A

*Synthetic Arabic Document — Real OCR Test Results*

*Phase E — Opportunities* ***&*** *Solutions — Test Report*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Test Report |
| **Phase** | Phase E — Opportunities & Solutions |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## 1. Why This Was Done Now, Not Blocked

Correcting an earlier sequencing error: 100 real national-format insurance/trade-license documents are not required to START testing — a realistic synthetic document can be generated and tested today, with real documents refining the result later rather than gating it entirely.

## 2. What Was Actually Done

- Installed a real Arabic font (Noto Sans Arabic) and real Arabic text-shaping libraries (arabic-reshaper, python-bidi) — raw text drawing does not correctly render Arabic ligatures/joining, these are required
- Generated a synthetic national-format insurance accident report: bilingual header, a metadata table mixing Arabic labels with digits and Latin vehicle-plate characters, a multi-line Arabic narrative paragraph, and a handwritten-style checkbox section — deliberately including the exact difficulty patterns flagged in the original bake-off research (AIAPPL-OCR-036): mixed-script fields, simulated low-quality capture (added noise + slight rotation)
- Installed Tesseract 5.x with the Arabic language pack and ran REAL OCR against the generated image — not a simulated or assumed result

## 3. Real Result

| **Content Type** | **OCR Outcome** |
| --- | --- |
| Simple, clean Arabic sentence (location field: طريق الملك فهد، الرياض) | Recognised CORRECTLY — a synthetic street address read accurately |
| Mixed Arabic-label + digit fields (report number, date, time) | Garbled — digits and Arabic labels interleaved incorrectly, consistent with the bake-off research's prediction |
| Vehicle plate (mixed Arabic letters + Western digits) | Badly garbled — the exact failure mode flagged as a known risk for national-format insurance documents |
| Long-form Arabic narrative paragraph | Recognisable but with character substitution errors — readable with effort, not production-accurate |

**OPEN ITEM:** *This CONFIRMS, on real (if synthetic) test data rather than literature review alone, the exact prediction made in the original bake-off research: Tesseract handles clean prose reasonably but struggles badly with mixed-script structured fields — precisely the content type that dominates real national-format accident reports and trade licences. This does not replace testing against 100 real documents (real scanning artifacts, real handwriting, and real stamps/watermarks cannot be fully simulated), but it moves the OCR question from ‘untested’ to ‘partially tested, with a confirmed specific failure mode to engineer around.’*

## 4. Implication for the OCR SBB

This strengthens the case for the hybrid approach already recommended in FDE-E-SBB-14: structured/tabular regions (where the mixed-script garbling occurs) should be handled by PaddleOCR/PP-Structure's layout-aware extraction BEFORE passing cropped regions to Tesseract, rather than running Tesseract against the whole document uniformly. This is now an evidenced recommendation, not just a literature-derived one.
