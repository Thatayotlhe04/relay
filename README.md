# Relay

A working **sandbox foundation**, not a completed V3.0 product or a commercial launch. Next.js, TypeScript and PostgreSQL power four messaging simulators and deterministic commerce. No paid external service is required for local operation.

## Run

Node.js 24 LTS and an unprivileged user are required. From this directory:

```sh
npm ci
npm run dev
```

Open http://localhost:3000 and choose **Experience the demo**. The development command initialises a real PostgreSQL 18.7 cluster, applies the migration, creates a restricted application role and starts Next.js plus a local background worker. Generated credentials and data live in `.local/`, which must never be committed or shared. Stop with Ctrl+C. The embedded PostgreSQL npm wrapper is beta and development-only; PostgreSQL itself is 18.7.

Every visit to `/demo` creates a fresh private fictional workspace. Retain the browser session to return to its data. Use `/signup` for a password account. Verification emails are captured locally, not sent. Use fictional account information.

## Validate

```sh
npm run typecheck
npm test
NEXT_TELEMETRY_DISABLED=1 npm run build
```

Tests use an independent `.local-test/` PostgreSQL cluster on port 54339. The normal development cluster uses 54329. Do not start two processes against the same data directory. Actual latest results are in TESTING.md.

Browser suite, on a machine with Playwright Chromium installed, against a running local application:

```sh
npx playwright install chromium
RELAY_TEST_URL=http://localhost:3000 npm run test:e2e
```

The browser suite was authored but **not executed successfully here**; the browser download returned HTTP 403. The marketing page was visually inspected in the available cloud browser, but the application journey remained unverified there before environment access failed.

## Recovery mailbox

While the local database is running:

```sh
npm run mailbox -- fictional-account@example.test
```

This private operator command prints captured verification/recovery links. Do not expose it as a public web endpoint. Password reset revokes previous sessions. Public production email delivery, MFA and OAuth remain unimplemented.

## Other environments

The Docker Compose definition is provided but not executed here. Set random hex values for `RELAY_DB_ADMIN_PASSWORD`, `RELAY_APP_PASSWORD` and `SANDBOX_WEBHOOK_SECRET`, then `docker compose up --build`. It binds web access to 127.0.0.1:3000 and does not publish a database port.

For an existing isolated PostgreSQL database, run `npm run db:setup` with `ADMIN_DATABASE_URL` and `RELAY_APP_PASSWORD`, then configure `DATABASE_URL` for the `relay_app` role and `SANDBOX_WEBHOOK_SECRET`. `npm run dev:external` runs only Next.js; run `npm run worker` separately. Never point migrations at an unrelated or production database. Supabase-specific grants and hosted access have not been qualified.

## Boundaries

- `FOUNDER_BUDGET_MODE=ZERO` is enforced. Live enable flags throw; live adapter methods reject.
- Four simulators: WhatsApp, Instagram Direct, Apple Messages and Messenger. None is VERIFIED_LIVE.
- Sandbox payments require authoritative server-created signed events. No card fields or actual payment provider.
- Original SVG product illustrations are included. They are **not product photographs**; the photographic requirement is outstanding.
- No remote repository, Vercel deployment or Supabase connection has been claimed or activated.

Start with OWNER-START-HERE.md, KNOWN-LIMITATIONS.md and FEASIBILITY.md.
