# Threat model

| Threat | Current mitigation | Residual gap |
|---|---|---|
| Cross-tenant disclosure | Server session tenant + RLS + composite foreign keys; tested | Full endpoint and hosted-role audit |
| Account takeover | scrypt, random expiring sessions, reset revocation | MFA, verified email delivery, breached-password controls |
| Forged/replayed payments | HMAC + freshness + session/amount/currency + dedup | Real provider signatures/rotation and live contracts |
| Overselling | Atomic reservation, locks, nonnegative DB constraints | Load/failure testing beyond local cases |
| Unauthorised refund | Role checks, locked order, refundable bound | Real provider/account and dispute workflows |
| Prompt injection | No LLM; deterministic allow-listed handlers and domain checks | Evaluation before any future model activation |
| Denial of wallet | All live adapters reject; external AI/email/payment disabled | Provider-level controls before merchant-funded activation |
| Denial of service | Payload caps and local rate limits | Distributed limiting, quotas, retention and monitoring |
| Secret leakage | Hashed tokens; runtime secrets excluded; no client credentials | Independent source/dependency/CI review |
| Malicious media | Uploads unavailable | Scanner, quotas, validation, safe delivery |
| Insider misuse | Role checks and immutable audit | Restricted admin, MFA, explicit support-access grants |

Trust boundaries: browser to authenticated API; API to tenant-scoped DB transaction; simulator to deterministic commerce; payment event verification to order commit; future provider gateway to trusted connection mapping. Client/customer content is untrusted and never establishes payment status or permission.
