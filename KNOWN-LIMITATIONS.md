## Verification update — 13 December 2026

The browser purchase flow now passes through product selection, quote confirmation, sandbox capture (£72.50), order preparation and a partial refund (£5). Fixed a route response bug that overwrote the login cookie with a checkout token. The new HTTP regression test passes; 19 tests, type checking and production build pass. All-four-channel browser coverage, mobile acceptance and production deployment remain outstanding. Earlier browser-loading observations below are superseded by this successful desktop run.

# Known limitations — release blocking where noted

This is a substantial local foundation, **not full engineering completion under Relay V3.0**.

1. No live messaging integration. The four concrete live adapter classes are disabled boundaries, not implemented provider APIs. Official onboarding, token refresh/revocation, signatures, delivery status, windows/templates, capability contracts, cost estimates and live tests are outstanding.
2. No live payment adapter, merchant onboarding, platform revenue collection, settlement/dispute reconciliation or provider refunds. Sandbox ledger names explicitly describe simulated events; Relay holds no funds.
3. Browser purchase journey did not complete in this environment. Marketing homepage rendering was inspected; authenticated workspace remained in a loading state before environment restrictions prevented further browser access. Treat the demo UI as unverified until acceptance tests run. Do not silently convert domain test success into UI success.
4. Playwright suite exists but Chromium installation returned HTTP 403. All seven viewport screenshots, mobile interactions, focus/contrast/screen-reader checks and performance measurements remain unexecuted. Modal focus containment and reduced motion exist but are not an accessibility audit.
5. Product assets are original SVG illustrations, not the required product photographs. Uploads/attachments, spreadsheet formats other than CSV, product editing/duplication/bulk operations, category management and complete variant editors are unfinished.
6. Team invitation UI, workspace switching, full permission management, platform administration and administrator MFA are unfinished. The schema is not proof of a finished feature.
7. Partial fulfilment, delivery slots, verified address collection, multiple inventory locations, comprehensive returns and cancellation workflows are unfinished. Current fulfilment transitions apply to an entire order.
8. Independent public customer checkout is unfinished: the token page currently requires the matching merchant session. Order-status links are limited and expiring.
9. Auth email is captured locally. Production email verification, Google auth, MFA/passkeys and secure hosted recovery remain outstanding. Demo creation needs expiry and quotas before public access.
10. Marketing channel/industry showcase changes presentation but redirects to the working sandbox for backend execution. Hero preview contains explicitly labelled illustrative UI, not live analytics.
11. Analytics has recorded totals and a simple order-value chart; complete period/channel/conversion/retention definitions and reports remain unfinished. Workspace snapshot reads are capped, not paginated; not suitable at scale.
12. Deterministic assistant supports limited catalogue/policy/order-related patterns. No LLM provider, structured model evaluation, merchant mutation proposals or grounded free-text intelligence has been qualified.
13. Live webhook durable-ingestion and asynchronous normalisation architecture is unfinished. The simulator atomically stores receipt and effects; local outbox and reservation worker are implemented. No continuously running worker has been qualified for free hosted infrastructure.
14. No restore drill, production monitoring, incident exercise, deployed CI, branch protection, production load test or independent security assessment completed.
15. No remote GitHub push, Supabase project connection or Vercel deployment. Signed-in browser sessions described by the founder were not available to the controllable browser. No paid workaround was activated.
16. Legal pages are clearly marked drafts. No trading-entity/payment eligibility, UK compliance, international transfer, VAT or merchant demand claim is established.

Do not remove a mandatory channel or rebrand these gaps as future commercial phases. All four remain initial-release requirements.
