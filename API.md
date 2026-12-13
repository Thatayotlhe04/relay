# Implemented sandbox API

All routes below are under `/api/v1`. JSON success is `{data,correlationId}`. Errors are `{error:{code,message,correlationId}}`. Authentication uses an HTTP-only, same-site session cookie. Authenticated POST operations require the session CSRF token in `x-csrf-token`. Zod validates input. Tenant identity is resolved server-side, not accepted in these request bodies. Request payloads are limited to 64 KB. In-memory per-process rate limiting is a local safeguard, not distributed abuse prevention.

| Method/path | Body / effect |
|---|---|
| POST auth/demo | Creates an isolated fictional workspace and session |
| POST auth/signup | email, password (12+ chars), name; captured verification link |
| POST auth/verify | token; verifies and starts session |
| POST auth/login | email, password |
| POST auth/recovery | email; generic result, captured private mailbox link |
| POST auth/reset | token, password; revokes sessions |
| POST auth/logout | revokes user sessions in current workspace |
| GET workspace | Bounded current workspace snapshot (max 1,000 rows/table) |
| POST simulator/message | channel, text, eventId UUID, optional conversationId |
| POST cart | conversationId, variantId, quantity (0 removes) |
| POST quotes | conversationId, delivery shipping/collection/local_delivery, postcode |
| POST quotes/accept | id; explicit quote acceptance |
| POST checkout | quoteId, key; idempotent stock reservation and token URL |
| POST sandbox/payment | checkoutId, status captured/failed/expired, eventId |
| POST orders/refund | id, amount integer pence, reason, key UUID |
| POST orders/fulfil | id, state; validated transition |
| POST products | name, description, category, price pence, stock, variant, sku |
| POST products/import-preview | csv; validates and returns preview |
| POST products/import | csv, key UUID; all-or-nothing idempotent import |
| POST inventory | id (variant), change integer, reason |
| POST conversations | id and human/automation/reply/note/status |
| POST channels | channel and sandbox_connected/disconnected only |
| POST settings | validated business name/address/email/shipping/threshold/returns/tone/onboarding |

`/health` reports process status; `/ready` tests database connectivity and always reports commercialReady:false. Checkout URLs combine tenant ID with a 256-bit random token stored only as a hash. Current checkout page additionally requires a matching merchant session; independent public customer checkout is outstanding. Order status uses a high-entropy token and exposes limited state for 30 days.

Unknown endpoints fail with NOT_FOUND. The proposed full V3.0 resource API, OpenAPI export, cursor pagination, public API keys and official provider webhook endpoints are not yet implemented. The sandbox payment action signs and verifies an event inside the server; it does not masquerade as a live webhook test.
