# LOCKED DESIGN — TrillionAI Ecosystem Core Command Centre

> **Design status: APPROVED / LOCKED by the product owner, 6 November 2026.**  
> **Classification: PRIVATE — TrillionAI internal operations only.**  
> **Reference visual:** TrillionAI Manager — Ecosystem Revenue & Operations Command Centre (approved rendered dashboard in the product-owner conversation).  
> **Image asset status:** The original generated artwork is a design reference; its binary is not yet committed under `design/reference/`. Do not claim that the source screenshot is stored in Git until verified.

## Product identity and separation

The approved full-ecosystem design belongs to **TrillionAI Ecosystem Core**, not the public standalone TrillionAI Manager SaaS.

- **Ecosystem Core:** private organisation-wide business and operational command centre, accessible only to TrillionAI-authorised identities.
- **TrillionAI Manager (commercial):** standalone customer SaaS with customer-specific data, integrations and subscription accounts. No internal TrillionAI portfolio, financials, repositories, internal agents or infrastructure visible to external subscribers.
- **TrillionAI Manager (internal integration):** an explicitly authorised internal instance/adapter, with independently scoped, audited permissions, may use the Ecosystem Core gateway to request or perform approved actions. **No unrestricted administrative backdoor or shared tenant credentials.**
- Ecosystem Core remains operationally independent; an outage of Manager must not interrupt other products.

## Non-negotiable visual design

Match the approved reference's visual language; this is the acceptance reference, not a generic dashboard template.

1. **Composition:** full-width high-density dark command centre; persistent narrow left navigation rail; richly detailed KPI cards and status panels; top contextual search, notification, help, and restricted operator profile.
2. **Branding:** TrillionAI infinity mark and TrillionAI Manager ecosystem orchestration branding in the private integration context; distinguish the underlying system as **Ecosystem Core** in accessible page metadata, security banner, operator settings and documentation.
3. **Visual theme:** almost-black/deep navy background; electric blue/cyan edge illumination; violet/purple/magenta accents; green for verified healthy statuses; amber for attention; red for critical incidents.
4. **Signature art:** dramatic purple-blue mountain range in the left sidebar and subtle mountain header scenery, aligned with locked Identity and Observability visual language.
5. **Components:** fine luminous borders, rounded cards, coherent typography, readable labels, real chart axes and timestamps, connected-service diagrams, recognisable product icons, consistent padding and keyboard-accessible controls.
6. **Clarity:** use distinct labels for **Live / Delayed / Stale / Unavailable / Demo**; real figures should cite their data source, freshness, currency and observation period in detail views.
7. **Responsiveness:** full desktop command centre, responsive tablet layout, and carefully prioritised mobile monitoring; do not silently hide critical alerts.
8. **Accessibility:** reduced-motion option, colour-independent status labels, screen-reader summaries, keyboard navigation and accessible chart alternatives.

## Exact approved dashboard sections

### Global KPI strip
- Total ecosystem revenue (currency and chosen period)
- Monthly recurring revenue (MRR)
- Active products connected and authorisation status
- Active customers
- Revenue growth
- Pending approvals
- Critical alerts

Amounts and percentages in the reference image are **illustrative placeholders**, not claims about actual TrillionAI earnings or live operations.

### Revenue by Product
Render individual cards for:
1. AppForge
2. TrillionAI Identity
3. TrillionAI Observability
4. TrillionAI Marketing
5. TrillionAI Education
6. TrillionOS-Security
7. TrillionAI Website / Platform

Every card should show, where available and authorised:
- Selected-period recognised or collected revenue, explicitly labelled
- MRR or subscription component, if applicable
- Growth versus specified comparison period
- Integration connectivity and data freshness
- Operational status and a link to the product detail view

Reconcile Stripe and other approved financial sources, distinguish gross revenue from refunds/fees/taxes, and never double-count transfers or subscriptions across products.

### Revenue Trend (Ecosystem)
A consolidated line chart with date range, currency, financial metric definition, trend comparison, source health and drill-down filters. Missing or stale data must not be shown as zero.

### Live Product Monitoring
A searchable table of every authorised TrillionAI service with:
- Product/service name
- Online / degraded / offline / unknown status
- Health/uptime with explicit measurement window
- Error and availability trend
- Last observed heartbeat
- Connected integration and escalation state

### Unified Product Network
A clear topology diagram: Ecosystem Core/authorised internal Manager integration at centre, linked through approved adapters to products. Lines depict validated connectivity and permitted data flows, not unrestricted privileges. Use distinct directional arrows for read telemetry, control requests and acknowledgement.

### What Manager Is Doing Now
A live evidence-backed list:
- Monitoring ecosystem revenue and reconciliation
- Checking service health and performance
- Routing approval requests
- Prioritising operational alerts
- Reviewing verified subscriptions and renewals
- Coordinating approved cross-product workflows

Each entry must show agent/service identity, execution state, start time, permission scope, source evidence and details. Never call an agent 'Running' unless a real execution record supports it.

### Approvals & Alerts
Owner/staff approval queue and independent incident records with severity, requested action, requesting agent, affected product, timestamp, risk, expiry, required approver(s), and immutable decision trail.

### Autonomous Operations
Verified background work: resilience checks, approved capacity adjustments, financial reconciliation, data synchronisation and analysis. Clearly distinguish recommendations, scheduled actions, awaiting approval, executed actions and verified results.

### Top Opportunities
AI-proposed business improvements with assumptions, estimated value range, confidence, cost and approval status. **Predicted revenue is not booked revenue** and must never be presented as achieved income.

### Recent Completed Actions
Immutable or tamper-evident log of proven completed tasks, including target product, execution identity, time, impact, verification evidence and rollback/recovery reference where applicable.

## Navigation

- Dashboard
- Ecosystem
- Revenue
- Products
- Customers (aggregated authorised data only)
- Agents
- Workflows
- Approvals
- Reports
- Settings

No customer-facing SaaS tenant may enumerate or query these internal screens.

## Functional data and control architecture

```text
      Internal owner / authorised operator
                    |
        Private Ecosystem Core UI
                    |
         Identity & policy gateway
            (MFA + RBAC/ABAC)
                    |
       Internal audited operations API
          /                      \
  Read-only adapters        Approval gateway
  telemetry + finance       bounded write intents
          |                       |
  Authorised products        Policy evaluation
  + payment sources          explicit approvals
          |                       |
      Verified data          Approved task executor
          \                       /
        Durable audit and evidence
```

- Ingestion uses per-product service identities and independently revocable, minimal scopes.
- Product-level financial data is aggregated without exposing raw payment credentials.
- Privileged write actions require independent policy and, where necessary, human approval.
- No subscription credential or public Manager SDK credential is accepted on internal owner/admin endpoints.
- Never route untrusted logs, prompts or customer text directly to shell commands, secrets or deployment actions.
- No shared root tokens or network trust between customer-facing Manager and internal Ecosystem Core.
- Secret material belongs in dedicated secret managers, never Git, frontend bundles, screenshots or audit payloads.
- A monitor disconnection cannot stop identity sign-in, customer billing or critical product workflows.
- Define a documented fallback/internal break-glass path that is separately secured and audited.

## Implementation target

- Flutter/Dart frontend using a shared **TrillionAI design system**, with responsive layouts and accessibility.
- Node.js/TypeScript backend with policy-enforced service APIs.
- PostgreSQL for trustworthy financial summaries, state and operational evidence; queue/coordination infrastructure where needed.
- Independent, least-privilege service adapters; versioned contracts; safe bounded retries and circuit breakers.
- Signed/validated webhooks, idempotency, reconciliation and explicitly defined currency conversions.
- Strong tests for cross-tenant denial, dashboard data correctness, financial double counting, approval bypass prevention and failure containment.

## Development and integration gates

1. Lock this design and its component acceptance specification in the private repository.
2. Build the UI shell using clearly labelled **demo data only** until real adapters are operational.
3. Implement real backend contracts, source health, durable state and operator identity.
4. Implement financial aggregation and reconciliation against approved test sources.
5. Add authenticated per-product **read-only** adapters in isolated test environments.
6. Validate permissions, threat model, operational resilience and data correctness.
7. Implement policy-controlled actions only after independent approval safeguards.
8. Prove audit trails and recovery in staging.
9. Obtain explicit owner authorisation before connecting Identity, Observability, AppForge or any production TrillionAI product.

**No external TrillionAI product integration is authorised by this design lock. No production service is represented as connected or running until separately verified.**

## Change control

This design is **locked**. Changes to the colour system, layout language, product visibility, content hierarchy, branding or trust separation require explicit owner approval. Functional usability, responsive behavior and accessibility may be refined without weakening the approved look.

**Approved product statement:** _One private view of the entire TrillionAI ecosystem: revenue, product health, autonomous work, approvals, security and verified outcomes._
