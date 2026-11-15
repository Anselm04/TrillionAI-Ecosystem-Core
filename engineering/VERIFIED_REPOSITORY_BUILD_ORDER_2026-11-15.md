# TrillionAI — Verified Product Repository Build Order and Repair Ledger
Date: 2026-11-15 NZ
Owner: Anselm04 / TrillionAI Tech

## Engineering operating rules

- Preserve all existing working files, project history, original reference archives, and pinned source provenance.
- Repair broken functionality in small, auditable changes; never mark a feature complete based on placeholders, mock outputs, or static screen tests.
- Each system must pass applicable offline type, unit, integration, security-boundary, and real-feature tests before commercial production certification.
- Use pinned source reference repos to research architecture, contracts, threat models and testing methods; implement original TrillionAI functionality.
- Keep customer and privileged owner authorization enforced by server, not client UI.
- Do not reconnect Fly.io, provision paid services, run paid provider tests, or deploy to production without owner authorization. Preserve all existing deployment holds.
- Do not merge products or assume the engineering reference library contains first-party proprietary product code.

## Verified repository inventory and priority

| Priority | Repository | Verified evidence on main | Research references | Next actual engineering gate |
|---|---|---|---|---|
| 1 | [AppForge](https://github.com/Anselm04/AppForge.) | Node.js application source, customer flow scripts/tests, worker queue, commercial testing; latest upstream main commit 492a819. Issue #342 and draft PR #343 created for mandatory customer SMS bug | OpenHands, Dyad, Bolt.diy, Playwright, Temporal, OPA, OSV Scanner | Fix confirmed customer email-only signup/authorization defect with offline tests; then certify real generate→edit→validate→export lifecycle without paid deployment |
| 2 | [TrillionAI Marketing](https://github.com/Anselm04/ai-marketing-agency) | npm workspaces frontend/backend; recent customer-approved marketing quotes, permissions and organic posting, cost containment | Activepieces, Chatwoot, PostHog, Medusa, Node-RED, MCP TS SDK | Verify consent→campaign→content→approval→organic publish→evidence and revoke/stop path end-to-end |
| 3 | [TrillionAI Manager](https://github.com/Anselm04/-TrillionAI-Manager) | Real backend/package.json and frontend/pubspec.yaml; recent commercial quotes and linked Marketing origin validation | Temporal, LangGraph.js, OPA, Activepieces, Twenty, PostHog | Prove real quote→approved action→execution→ledger→verified result with tenant isolation and reversible automation |
| 4 | [TrillionAI Identity](https://github.com/Anselm04/TrillionAI-Identity) | Architecture README, no verified backend/package.json or frontend/pubspec.yaml at canonical locations | Keycloak, openid-client, MCP TS SDK, OPA | Build secure stand-alone Node.js/PostgreSQL identity API and Flutter client foundation with password/passkey/MFA architecture, real integration tests; no automatic AppForge integration |
| 5 | [TrillionAI Connect](https://github.com/Anselm04/TrillionAI-Connect) | README-only at checked canonical locations | MCP TypeScript SDK, Node-RED, OpenID Client, Activepieces | Implement typed consent-scoped connector runtime with vault isolation, token refresh, idempotency, audit and revocation |
| 6 | [TrillionAI Observability](https://github.com/Anselm04/TrillionAI-Observability) | Backend/package.json and telemetry prototype commits; no frontend/pubspec.yaml at checked canonical location | OpenTelemetry JS, PostHog, Temporal, OSV Scanner | Prove ingestion→validation→persistent telemetry→incident→notification with correct tenancy and cost limits |
| 7 | [TrillionAI Audit](https://github.com/Anselm04/TrillionAI-Audit) | README-only at checked canonical locations | Trivy, OSV Scanner, Semgrep, Playwright, Syft, Grype, OPA, OSCAL, Cosign, Compliance Trestle | Create non-fabricating evidence ledger, signed artifact policies, SBOM/security scanning adapters and verification verdicts |
| 8 | [Ecosystem Core](https://github.com/Anselm04/TrillionAI-Ecosystem-Core) | Private architecture and locked Command Centre design; no canonical backend/package.json/front pubspec yet | LangGraph, Temporal, OPA, OpenTelemetry | Connect proven business events via scoped API contracts, not imitation account revenue or fake monitoring |
| 9 | [TrillionAI Tech website](https://github.com/Anselm04/trillionaitech-website) | Existing site content and publishing commits | Playwright, PostHog community, Medusa | Validate current product claims, privacy/terms, checkout links and actual working acquisition journey |
| 10 | [TrillionEngine](https://github.com/Anselm04/TrillionEngine) | Active C++ seL4 research and security probe commits | OPA, OpenTelemetry, Syft, Cosign where applicable | Independent C++ engine source/test/build qualification before game-specific integrations |

## Planned product lanes not found as dedicated repositories

The available connected GitHub repository search did **not** return separate repositories named TrillionAI Secure, TrillionAI Education, or TrillionAI Elite at this audit point. Do not imply that those products are implemented or completed. TrillionAI Secure is still a planned seL4-inspired security platform and should not be confused with the independent `TrillionAI-Audit` reference-driven verification product or `TrillionEngine` security experiments. Education and Elite remain planned product/business delivery lanes until real source repositories or implementation evidence is established.

## Current engineering work — AppForge first

- Confirmed bug: ordinary customer signup and protected API flow incorrectly required a phone and Twilio SMS.
- [Issue #342](https://github.com/Anselm04/AppForge./issues/342): source-path inventory and acceptance criteria.
- [Draft PR #343](https://github.com/Anselm04/AppForge./pull/343): actual source repairs and tests on an isolated branch. **Not merged or certified**.
- Security design: email confirmation for customers, owner-only step-up MFA for privileged actions; do not weaken owner/admin backend checks.
- Qualification requirements: targeted offline tests, TypeScript, security and release checks. Avoid Fly.io, paid cloud integrations and production deployment.
- Do not interpret a green static source contract as proof that real billing, generated app runtime or live services work.

## Sequential gate after AppForge

1. Marketing real campaign execution with consent, spend caps, revoked consent and traceable results.
2. Manager orchestrates only verified real Marketing and AppForge capabilities, with cancellation and complete evidence.
3. Identity standalone secure account lifecycle and owner TOTP authentication without forcing customer SMS.
4. Connect shared connector interfaces; stage behind explicit user authorization and scoped token vault.
5. Observability + Audit provide truthful telemetry and independent release evidence.
6. Ecosystem Core reads verified business signals; website may claim only tested capabilities.
7. TrillionEngine remains separately engineered until core game engine passes native platform qualifications.

## No false completion claims

Checked source and recent commits demonstrate implementation activity, not production readiness. Any missing canonical files or source at a different path must be investigated before asserting that a repository has no code. Do not invent percentage-complete estimates.
