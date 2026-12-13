# PostgreSQL model

`migrations/001_core.sql` is the initial migration. It creates identity/membership/session records, tenant-scoped catalogue and variants, customers/conversations/messages, baskets, immutable quotes, checkouts/reservations/orders, payment events/refunds, inventory movements, ledger transactions/postings, audit events, notifications, connection states, receipts, outbox and idempotency records. Some future-facing tables (invitations/data-subject requests/assistant runs) exist without completed product workflows; table existence is not implementation evidence.

Tenant-owned entities have composite `(tenant_id,id)` primary keys and composite relationship foreign keys. RLS is enabled and forced. Transactions set `app.tenant_id` locally from authenticated server context. The `relay_app` role is neither superuser nor BYPASSRLS. Global authentication tables rely on explicit server-side identity checks and are not safe to expose through a public database API.

Money uses integer pence and GBP. Timestamps are timestamptz; UI dates use British formats and Europe/London where implemented. Inventory checks enforce stock >= 0, reserved >= 0 and reserved <= stock. The quote trigger prevents changing snapshot/total/currency/expiry/cart version. Order snapshot/total are immutable. Audit and ledger records reject updates/deletes. Deferred ledger checks reject unbalanced postings at commit.

```mermaid
erDiagram
  TENANT ||--o{ PRODUCT : owns
  PRODUCT ||--o{ VARIANT : has
  TENANT ||--o{ CONVERSATION : owns
  CONVERSATION ||--o{ CART : opens
  CART ||--o{ QUOTE : snapshots
  QUOTE ||--o| CHECKOUT : authorises
  CHECKOUT ||--o{ RESERVATION : holds
  CHECKOUT ||--o| ORDER : confirms
  ORDER ||--o{ REFUND : adjusts
```

## Recovery

The local cluster persists under `.local/postgres`; test data uses `.local-test/postgres`. Stop both web and worker before a file-level copy. Prefer PostgreSQL `pg_dump`/`pg_restore` for portable backups. Restore to an isolated fresh database, apply correct role grants, validate row counts, balanced ledger and invariant tests, then document measured recovery time. A restore drill has **not** run here; no backup readiness claim is made. Never bundle `.local` or `.local-test`, because they contain credentials and account records.
