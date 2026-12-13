# Deployment preparation and status

**Not deployed.** No GitHub Relay repository was returned by the accessible connector; no repository was created or pushed. Supabase and Vercel showed sign-in in the available browser, including the founder-supplied Supabase organisation URL. Opening a URL does not transfer a separate browser's login session.

## Local operation

`npm ci && npm run dev` starts PostgreSQL, migrations, Next.js and the worker. The source includes a production Dockerfile and Docker Compose definition. Docker was unavailable here, so container build/start is untested. Use only fictional data.

## Hosted sandbox qualification

1. Select the actual existing project/repository and inspect its contents, ownership and billing before any mutation.
2. Confirm plan terms permit the actual use. In particular, do not assume Vercel Hobby permits a commercial-business demo merely because no payment is collected. Review current commercial-use restrictions and use an eligible alternative if needed without purchasing anything.
3. Use an isolated PostgreSQL database/private schema and non-superuser app role. Check Supabase anonymous/authenticated grants, RLS, connection pooling, TLS validation and project quotas. Do not overwrite THE QUEUE or any unrelated project.
4. Supply DATABASE_URL and a random SANDBOX_WEBHOOK_SECRET only through server-side secret settings. Never expose them with NEXT_PUBLIC prefixes.
5. Replace local captured verification/recovery with approved delivery or restrict the hosted environment to synthetic demo sessions. Add tenant quotas/expiry, shared rate limiting, retention and access controls before public exposure.
6. Decide how reservations and outbox processing run under actual free runtime limits. Current continuous worker is not a Vercel serverless function. Do not deploy a design that silently stops processing jobs.
7. Run production build, migrations, database/HTTP/browser tests, restore drill and live hosted health checks. Verify no charges, auto-upgrades or paid fallbacks.

Commercial deployment additionally requires Gates C and D, all four real provider qualifications, payment revenue eligibility, legal readiness and explicit founder authorisation. None is implied by hosting a sandbox.

## Rollback

Preserve the last known source commit and a verified database backup before migrations. Prefer backward-compatible migrations. Do not automatically reverse financial or append-only records. Roll back application code only when schema compatibility is established; restore a database only through an authorised tested recovery process. Current first migration has no destructive down script.
