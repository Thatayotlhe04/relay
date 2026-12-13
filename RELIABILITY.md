# Reliability and operations

Implemented: atomic PostgreSQL operations; deduplication records; bounded local outbox worker; exponential retries with jitter for unsupported jobs; dead state after five attempts; reservation expiry; API correlation IDs; `/health` and `/ready`; defensive financial transitions. Local notifications are created in the order transaction so external delivery is not required for a recorded order.

Unimplemented/unverified: provider circuit breakers and outages, live delivery reconciliation, central metrics, distributed tracing, alerts, production availability, load testing, backup restoration and formal incident exercises. The 99.9% availability / p95 latency targets in V3.0 are objectives, not measured results or guarantees.

Run `npm run worker` with the same server-only database and signing configuration in external-database mode. Never run multiple PostgreSQL clusters against one data directory. Multiple workers can claim independent outbox rows with SKIP LOCKED, but high-load fairness and retry behaviour require additional tests.

Recovery: stop automation and provider sends first; preserve financial receipts; reconcile authoritative provider state before replay; rerun idempotent operations only when event identity is retained. No production replay tool or verified restore process is claimed.
