# FDE-E-SBB-23

*Solution Building Block — Microsoft Presidio (PII Redaction)*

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
| Product | Presidio (Analyzer + Anonymizer) — open-source tier |
| Version | 2.2.363 — project has moved to the data-privacy-stack GitHub org and ghcr.io registry (claimed, not independently verified this turn); pin exact version and confirm registry location at build time |
| Licence | MIT |
| Role | PII redaction on input/output text |

TDA-consistent tier decision: commercial DLP alternatives (cloud-hosted commercial DLP services) all assume cloud connectivity and per-byte billing — architecturally incompatible with SP-01. Open-source Presidio is correctly the only justifiable choice, same reasoning pattern as the Neo4j Community Edition correction.

## 2. Arabic-Language Support (REQ-L01–05)

Default spaCy pipeline (en_core_web_lg) is English-centric; generic multilingual models (xx_ent_wiki_sm) perform poorly on Arabic's morphology. Recommended: swap to a Transformer-based NLP engine using AraBERT (aubmindlab/bert-base-arabertv02) — a genuinely well-established, real open Arabic BERT model — via Presidio's TransformersNlpEngine, entirely bypassing spaCy for Arabic text.

**OPEN ITEM:** *Same accuracy caveat as the OCR engine (FDE-E-SBB-14): AraBERT is a credible choice but has not been validated against our actual synthetic Arabic documents. Fold into the same accuracy bake-off rather than treating as a separate validation exercise.*

## 3. Installation (Air-Gapped, Rootless Podman)

- Staging: download AraBERT model files via HuggingFace Transformers offline; build a custom Dockerfile layering the model + config onto the base Analyzer image
- Target: podman load both Analyzer (custom, Arabic-enabled) and Anonymizer (stock) images; run on an isolated governance-net Podman network
- --security-opt label=disable used to avoid SELinux/AppArmor context mismatches when mounting config files rootless

## 4. Configuration

- analyzer-config.yaml: nlp_engine_name: transformers, with lang_code: ar mapped to the local AraBERT path — forces all Arabic text through the transformer model, not spaCy
- Anonymizer: replace operator with a static  token, not cryptographic hashing (simpler audit story)
- Allowlist for internal terms (e.g. "Frontier", "Appliance") to avoid false-positive redaction of the product's own name

## 5. Integration Points

Decoupled REST APIs (not an inline proxy) — FastAPI/LangGraph orchestrates: POST /analyze (port 5002) then POST /anonymize (port 5001). Analyzer requires a hard 4GB RAM minimum given AraBERT's memory footprint versus spaCy's lighter dictionary models — size this into the appliance's resource allocation (Technology Architecture §7.2).

## 6. Dependencies

- Required by: any use case processing Arabic-language documents (AML/KYC, trade finance, claims triage)

## 7. Effort Estimate

| **Task** | **Estimate** |
| --- | --- |
| Air-gapped staging and Dockerfile engineering | 1.0 person-days |
| Arabic transformer integration | 2.5 person-days |
| Custom recognizer definitions (regional ID formats) | 1.0 person-days |
| Pipeline orchestration (FastAPI/LangGraph) | 1.0 person-days |
| TOTAL | 5.5 person-days |
