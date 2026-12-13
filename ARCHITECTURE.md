# Architecture

## Implemented structure

Next.js App Router provides the marketing site, client workspace and versioned API routes. `lib/auth.ts` owns sessions, password hashing and permission checks. `lib/messaging.ts` isolates four simulated channels and rejects all live channel operations. `lib/commerce.ts` owns pricing, baskets, quotes, reservations, payment effects, refunds and fulfilment. `lib/workspace.ts` handles catalogue and workspace reads; `lib/imports.ts` validates CSV imports; `lib/jobs.ts` processes bounded local background work. PostgreSQL is authoritative.

The small modular-monolith structure intentionally avoids empty packages, separate services and duplicated financial logic. React renders records and submits intentions. It cannot establish payment success. Display-only GBP formatting is separate from authoritative integer calculations.

## Transaction boundaries

A quote snapshots current commercial terms and the basket version. Acceptance is explicit. Preparing checkout locks the quote, basket and variants in deterministic order, checks current price and availability, then creates reservations and an idempotency record in one transaction. Payment ingestion validates the signature, freshness, merchant session, amount and currency before creating order and ledger effects atomically. Refunds lock the order and reject excess refunds.

The local message simulator stores a deduplicated receipt and conversation effects in one transaction. This is not the final asynchronous live webhook ingestion architecture. External webhook authentication, provider connection resolution, credential refresh and remote delivery reconciliation remain unimplemented.

## Background work

The worker scans tenant IDs, expires pending reservations, then claims up to 25 due outbox rows with `FOR UPDATE SKIP LOCKED`. Known local order events are audited and marked done. Unsupported events receive exponential backoff plus jitter and become dead after five attempts. No job sends messages or incurs provider usage. A hosted serverless platform needs an explicitly supported scheduling strategy; do not assume a continuous worker runs on Vercel.

## Deployment boundary

Local development uses embedded PostgreSQL for reproducibility. Container deployment uses an external PostgreSQL service and non-superuser app role. No deployed configuration is verified. The application is not yet safe for an unrestricted public multi-merchant service. See SECURITY.md.
