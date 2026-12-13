# Data governance

Use fictional records only. Store each merchant-owned record under exactly one tenant. Keep channel identities separate unless a future verified linking workflow establishes ownership. Do not export/merge unrelated merchant customer records.

Local data: account email/password hash, sessions, captured verification/recovery mail, fictional catalogue/customer/conversation/order records and audit/ledger history. No external AI/messaging/email destination is active. Production role assignments as controller/processor, lawful bases, retention schedule, deletion exceptions, exports, subprocessor register, DPA and international access safeguards are unresolved.

Data-subject-request and consent fields exist in the schema, but complete export/deletion processing is not implemented. Marketing defaults false. Do not claim UK GDPR compliance because the database has consent fields or the site has a privacy draft.

Protect runtime credentials and local mail links. Do not publish `.local` or `.local-test`. Before any real pilot, determine required record retention separately for commerce/financial evidence and conversation content; implement authorised deletion and export with auditable exceptions.
