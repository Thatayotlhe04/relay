# Incident response draft

For a local sandbox issue: stop the web process and worker; preserve the source version and redacted error/correlation ID; keep `.local` private; reproduce against the isolated test database. Do not delete financial/audit records to hide inconsistencies.

For any future live incident: disable affected automation/provider sends; revoke compromised credentials through the provider; isolate the tenant/connection; preserve receipts and audit evidence; assess payment/stock consequences; reconcile with provider truth; use append-only corrections; communicate factually to authorised parties. Potential personal-data incidents require documented assessment of applicable reporting obligations and timescales.

No operational support team, on-call coverage, notification service, incident SLA or exercised runbook exists yet. Commercial activation requires named owners, secure contacts, tested emergency shutdown, restoration, financial reconciliation and approved communication templates.
