# Generation 1.0 — generated product assurance and independent product boundaries

Owner-directed 2026-12-14. LOCKED acceptance requirements, not implementation or legal certification. Reconcile with existing authoritative source and SSA-01–102 before engineering; preserve existing features, order and product independence. Apply to Generation 1.0 only. No new subsystem, mandatory subscription, production deployment, expenditure or repository consolidation authorized. Do not expose confidential design, customer data or operational details. Applicable legal requirements require current official-source review and qualified specialist input where necessary. Record evidence per exact revision, policy, target environment and applicable requirement. Never infer compliance from a template or successful compile. Continue ordinary engineering; block only unsupported claims and unauthorized or unsafe release actions.

## Local requirements

- AF-SA-09 — Maintain Gen1 independent product trust domains: separate deployment authority, service identity, tenant/data boundaries, secrets, recovery authority and resource limits; shared components are versioned and locally enforced, not shared privileged access. Qualify cross-product containment and independent operation during outages/compromise.
- AF-SA-10 — Route generated-product requirements and release evidence among AppForge., Audit, TestLab, Security, Identity and Observability using scoped, optional interfaces. No compulsory product subscriptions or shared administrator. Keep existing engineering order; do not merge products or activate Gen2.

## Related acceptance registers

- SSA-01–102 in the existing responsible repositories; AF-SA items refine particularly SSA-14, 19–26, 31–37, 42–48, 55–64, 66–77, 85–90, 100–102.
- AppForge source authority: `docs/SOURCE_OF_TRUTH.md` in the actual repository `Anselm04/AppForge.` (trailing period).
- Cross-product qualification: https://github.com/Anselm04/TrillionAI-TestLab/blob/main/docs/TECHNOLOGY_INTELLIGENCE_QUALIFICATION.md
