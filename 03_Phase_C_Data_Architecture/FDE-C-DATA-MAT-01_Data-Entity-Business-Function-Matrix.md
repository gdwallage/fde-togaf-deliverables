# FDE-C-DATA-MAT-01

*Data Entity/Business Function Matrix*

*Phase C — Data Architecture — Matrix*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Matrix |
| **Phase** | Phase C — Data Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | TOGAF / ArchiMate 4 |

## Purpose

Maps data entities to the Business Functions (FDE-B-CAT-04) that create, read, update, or delete them.

| **Entity** | **Demonstration Delivery** | **Security Attestation** | **Secure Sanitisation** |
| --- | --- | --- | --- |
| Party / synthetic customer data | Read (during demo) | — | Delete (wipe) |
| KYCAssessment | Create, Read | — | Delete (wipe) |
| Golden Image release manifest | — | Read (verify) | — |
| Audit log / session record | Create | Read | Read then Delete/Export |
