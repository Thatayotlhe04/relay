# Intelligence evaluation

Executed local tests cover duplicate incoming events, product-led purchase journeys and human takeover. The deterministic code also contains explicit refusal handling for some payment claims/injection-like phrases, but a complete injection/frustration/ambiguity evaluation suite has not run. There is no model accuracy or cost benchmark to report because no model is active.

Before activating any model: create labelled merchant-specific cases for variants, stock absence, price changes, false payment claims, cross-tenant requests, unauthorised discounts/refunds, policy conflict, outages and budget exhaustion. Validate factual/tool/permission outcomes independently of generated wording. Require zero known critical financial/tenant/permission failures and record model/prompt versions, latency and token costs. Do not count local regex matching as a model safety certification.
