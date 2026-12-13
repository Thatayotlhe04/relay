# Capacity planning

The existing UNIT-ECONOMICS.csv/model.py covers 10, 100, 1,000, 10,000 and 100,000 merchants with explicit illustrative assumptions. It is not a hosting benchmark or verified profitability forecast. Include unsuccessful enquiries and support, refunds, disputes, AI, messaging and acquisition costs before pricing.

This implementation uses a 12-connection process pool, a bounded 1,000-row/table workspace snapshot and a worker batch of 25. These are local design limits, not capacity claims. Multiple serverless instances multiply connection pools; use a provider-supported pooler and connection budget. The snapshot API needs cursor pagination and selective projections before substantial merchant data. Background scans of all tenants need measured scheduling/fairness changes at scale.

No 10/100/1,000-merchant load test ran. No infrastructure was provisioned for hypothetical demand. Record p50/p95 latency, DB locks, queue age, error rate, memory, connection count, storage and cost per fulfilled order under reproducible workloads before revising capacity or SLOs.
