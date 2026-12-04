# FDE-B-DIA-08

*Event Diagram*

*Phase B — Business Architecture — Diagram*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Diagram |
| **Phase** | Phase B — Business Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | UML / ArchiMate 4 |

## Purpose

Catalogs the discrete business events that trigger a process transition, cross-referencing the Process/Event/Control/Product Catalog (FDE-B-CAT-06).

| **Event** | **Triggers Process** | **Source** |
| --- | --- | --- |
| Client opportunity qualified | Pre-Sales & Governance Pack | Sales/Delivery |
| Engagement window confirmed | Deployment | Sales/Delivery → EA Practice |
| Appliance passes on-site audit | Operations | Client Security Officer |
| Tamper/critical thermal event detected | Emergency Sanitisation (exception path) | Appliance (automated, per D-09) |
| Engagement concluded | Guaranteed Secure Wipe | Demonstrating Engineer |
