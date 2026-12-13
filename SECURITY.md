# Security status

Local controls: scrypt password hashes with random salts; random hashed session, verification, recovery, checkout and order-status tokens; HTTP-only/same-site cookies (Secure under HTTPS); session expiry; CSRF and origin checks; Zod request validation; parameterised SQL; role checks; forced RLS and composite tenant foreign keys; payload limits; in-memory rate limits; no external credential activation; signed/fresh sandbox financial events; unique deduplication keys; auditable financial state; balanced append-only ledger; reduced content in logs.

Tests reject cross-tenant reads/inserts/relationships, forged/stale/mismatched payment events, duplicate payments/refunds, excess refunds, negative inventory, unbalanced ledger, unauthenticated reads and invalid CSRF. This is not an exhaustive penetration test.

## Unresolved findings / release blockers

- No MFA/passkeys/Google OAuth, production email delivery, verified sender, trusted recovery operator or platform admin isolation.
- Captured signup verification links are intentionally returned in local mode. This is development convenience, not evidence of email ownership. Public deployment must replace it with real verification or restrict access to synthetic demonstrations.
- In-memory rate limits reset between instances and trust forwarded address headers. Public deployment needs trusted ingress and shared limiting; demo creation also needs storage/tenant quotas and expiry.
- CSP currently permits inline scripts and eval for development. A production nonce-based policy is outstanding.
- Database role can read global auth tables; never expose it through Supabase client credentials or browser bundles. Separate private schema and explicit anonymous-role revocations need hosted verification.
- No arbitrary upload endpoint exists. Photographs, attachments, scanning, MIME validation and object-store policies remain to be implemented.
- No full browser, mobile, accessibility, dependency/secret-scanning CI or disaster-recovery pass has been established.
- Password reset currently leaves verification status unchanged; unverified users must complete verification before login. The local operator must protect captured mail links.
- No merchant data should be considered production-safe until the remaining controls and review are completed.

No external production credentials were added. `.local`, `.local-test`, environment files and build caches are excluded from deliverable bundles and Git.
