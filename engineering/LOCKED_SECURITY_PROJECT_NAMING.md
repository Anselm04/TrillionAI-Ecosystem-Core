# Canonical security project naming — locked 2026-12-13

The sole authoritative security project is `TrillionOS-Security` at https://github.com/Anselm04/TrillionOS-Security. All first-party source, documentation, roadmaps, integration contracts and new product-facing identifiers must use this name or its appropriate machine representation (`trillionos-security`, `TRILLIONOS_SECURITY`). Do not invent or refer to a separate TrillionAI security product. Generic security terminology and unrelated internal identifiers are not product names.

Historical commits, signed evidence and previously approved payloads must not be rewritten. Any required compatibility alias must be explicit, scoped to an existing contract, covered by regression tests, and not presented as an independent product. Contract changes require consumer reconciliation and fresh verification; prior qualification is not automatically transferred.

## Repair record

- TestLab mathematical gate response version 2: `TRILLIONOS_SECURITY_REQUIRED`; source, tests and documentation corrected in https://github.com/Anselm04/TrillionAI-TestLab/commit/7dc15d29c9c4ed791bfbe23e9225ca6347582334.
- Manager canonical adapter routing and configuration, with explicit legacy input compatibility: https://github.com/Anselm04/-TrillionAI-Manager/commit/d0f2482fe995c33eec20758029c3a0fae29d265f.
- Ecosystem Core roadmap, architecture and technology intelligence naming corrections: d0e2ca5, 8bece82, 5edf6a3.
- Interactive Agent Engine integration documentation: 027e043.

These commits do not establish a clean exhaustive source audit, successful CI, operational integration or production readiness. Remaining consumers and all newly changed executable contracts require verification. Future engineering must follow this naming rule and preserve independent qualification.
