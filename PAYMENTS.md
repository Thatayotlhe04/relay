# Payment and financial boundaries

The only payment system implemented is the local sandbox. `/api/v1/sandbox/payment` requires the authorised merchant session and CSRF token. It retrieves expected session amounts server-side, constructs a synthetic event, signs it with a private local HMAC secret and calls the same signature/idempotency/financial-effect processor used in tests.

The processor validates schema, freshness, signature, tenant checkout, GBP and amount. A captured event creates one order, sells reserved stock and writes balanced postings. Duplicate IDs/content replay safely; changed content conflicts. Different event IDs for a captured checkout cannot credit twice. Failed/expired sessions release reservations. A late capture becomes review without overselling. Refunds lock the order, enforce remaining refundable amount, preserve idempotency and reverse proportional hypothetical platform fees with integer arithmetic.

Accounts named sandbox_processor_clearing, sandbox_merchant_sales and sandbox_fee_receivable are educational simulated entries. They do not imply Relay custody, actual fees charged or merchant settlement. There is no card form, real provider webhook, Connect onboarding, chargeback processing or actual refund.

Botswana founder platform eligibility and lawful fee settlement remain unresolved. Stripe UK merchant support is not approval for a Botswana platform. PayPal multiparty is not assumed approved. See FEASIBILITY.md for evidence and unknowns. No live commercial billing can be enabled.
