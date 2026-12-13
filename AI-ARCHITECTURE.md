# Deterministic intelligence

No model is configured or called. The customer assistant checks human ownership and automation mode before replying. It recognises limited handover/refund/cancellation phrases, policy questions and product search words. Product names/prices come from published PostgreSQL records; available stock is checked again for basket changes and reservation. Ambiguous or unmatched searches return a limitation rather than inventing a product. Assisted mode writes an internal suggestion; manual mode waits for the merchant.

Merchant assistance summarises the authenticated workspace's recorded sales, orders and low stock. It does not perform arbitrary mutations. This is a bounded local demonstration, not general natural-language understanding.

A future model must sit behind typed retrieval/tools with server-side permission, quote, inventory, fee and channel checks. It must never establish authoritative price/payment facts, execute SQL/shell/network requests, or modify commercial rules. External inference remains disabled under ZERO budget mode. Model routing, provider-owned keys, token accounting, merchant knowledge retrieval and evaluation gates remain unfinished.
