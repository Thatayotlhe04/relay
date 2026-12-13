# Actual validation evidence — 2026-12-12

| Command / check | Actual result |
|---|---|
| `npm run typecheck` | PASS after final code changes |
| `npm test` | PASS: 18 tests, 0 failures, 3.63 seconds latest run |
| `NEXT_TELEMETRY_DISABLED=1 npm run build` | PASS: compiled, type-checked and generated routes |
| `npm audit --omit=dev --json` | PASS: 0 known production dependency vulnerabilities reported |
| `npx playwright install chromium` | FAIL: distribution download HTTP 403; no local browser installed |
| Playwright browser acceptance suite | NOT RUN successfully; do not infer pass from source |
| Cloud browser marketing inspection | Rendered homepage inspected; font import issue found and fixed |
| Cloud browser authenticated journey | INCOMPLETE: loading state observed; later URL-policy denial prevented further control |
| Seven responsive viewport screenshots | NOT RUN |
| Docker / Compose startup | NOT RUN; Docker unavailable |
| GitHub Actions | Authored only; not deployed or run |
| Database restore / load / penetration tests | NOT RUN |

Full latest domain/API test output is in TEST-RESULTS.txt. Build output is in BUILD-RESULTS.txt. Tests initialise real PostgreSQL 18.7, run under the restricted application role and use independent test tenants.

## Coverage

Four channels each complete conversation → product → cart → quote → acceptance → reservation → signed capture → idempotent replay → fulfilment → partial refund → balanced ledger. Additional tests exercise simultaneous final-item checkout, tenant read/write/FK isolation, forged/stale/mismatched payments, failed/expired and late captures, changed/unaccepted/expired quotes, refund permissions/limits, negative inventory, unbalanced journals, duplicate incoming messages, human takeover, 10,000 deterministic money cases, CSV parsing/idempotency/atomicity, bounded outbox processing, authentication/CSRF, single-use verification/recovery and session revocation.

These tests call domain services and Next route handlers. They are not real provider tests and are not browser end-to-end tests. Date/time/output IDs are test artefacts, not merchant activity.

## Reproduce browser checks

Start the application, install Playwright Chromium on a permitted machine, then `RELAY_TEST_URL=http://localhost:3000 npm run test:e2e`. The suite covers four purchase/refund journeys and seven viewport widths. Verify its selectors against the actual rendered application and fix failures; do not mark it TESTED_LOCAL until it really passes. Screenshots are generated under test-results on a successful run.
