# FDE-D-MAT-02

*Application/Technology Matrix*

*Phase D — Technology Architecture — Matrix*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Matrix |
| **Phase** | Phase D — Technology Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Maps application categories (FDE-C-APP-CAT-01) to the technology standards (FDE-D-CAT-01) they run on.

| **Application Category** | **Technology Standard(s) Required** |
| --- | --- |
| Local model-serving runtime | GPU-accelerated compute platform; model-serving runtime standard |
| All containerised application categories | Hardened OS; container runtime hardening (read-only root FS) |
| Secrets vault | Hardened OS; removable self-encrypting storage (for key material) |
