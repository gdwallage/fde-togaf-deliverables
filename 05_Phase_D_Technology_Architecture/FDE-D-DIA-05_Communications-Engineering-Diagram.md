# FDE-D-DIA-05

*Communications Engineering Diagram*

*Phase D — Technology Architecture — Diagram*

| Field | Value |
| --- | --- |
| **Project** | Frontier Deployment Engine |
| **TOGAF Artefact Type** | Diagram |
| **Phase** | Phase D — Technology Architecture |
| **Version** | 0.2 (Draft) |
| **Date** | 26 November 2026 |
| **Notation** | ArchiMate 4 |

## Purpose

Details the communication protocols/standards used at each layer, independent of specific product.

| **Layer** | **Protocol/Standard Category** |
| --- | --- |
| Appliance-internal application communication | REST/gRPC over loopback or internal virtual network only |
| Appliance-to-client-network communication | Standard Ethernet, physically gated, VLAN-tagged, MAC-filtered |
| Local administration access | Local console, or loopback-bound web protocol (never routable) |
