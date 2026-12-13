# Implemented and outstanding journeys

Merchant demo: homepage → create fictional workspace → review catalogue → choose channel → simulate enquiry → select authoritative variant → basket → delivery/postcode → immutable quote → explicit acceptance → atomic reserve → sandbox checkout → signed capture → order → preparation → shipping/collection → delivered → authorised refund.

Registration: submit email/password/business name → captured local verification link → verify once → authenticated workspace. Empty shops can create products or import CSV and connect local simulators. Settings save business/fulfilment/policy details. Recovery captures a private local token and revokes sessions on successful reset.

Failures: unknown product returns no match; unavailable quantities reject; changed baskets/prices require fresh quote; unconfirmed/expired quotes reject; last-item race permits only one reservation; forged/mismatched/stale payment rejects; failed/expired payment releases; late capture becomes review; excess refund rejects; human takeover suppresses automatic replies.

Outstanding: public customer checkout without merchant session; actual fulfilment address/slots; partial fulfilment/returns; attachments; multi-location inventory; full onboarding readiness and team invites; all live provider journeys; complete browser verification. Customers in a future live release will not need Relay accounts. The current session-restricted checkout is a documented sandbox limitation.
