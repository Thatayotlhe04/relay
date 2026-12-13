# ADR 001 — Local modular monolith

Status: implemented for Gate B; hosted qualification pending. Date: 2026-12-12.

Use Next.js for UI and authenticated web API, TypeScript for domain modules and PostgreSQL for transactions. This keeps financial rules on the server without separate service deployment costs. Stable internal boundaries isolate providers from commerce. The repository is deliberately smaller than the proposed monorepo skeleton because independent packages would not yet add operational value.

Development bootstraps real PostgreSQL through the pinned embedded-postgres beta wrapper; production preparation uses external PostgreSQL. The wrapper is not a production dependency on architecture, and its beta status is explicitly recorded. Tests use a different data directory and port to avoid corrupting demo state.

Consequences: API and UI share one release; authentication is custom and must be hardened before public production; a continuous local worker requires a qualified hosted scheduling alternative; no production-cost or live-provider claim follows from local success.
