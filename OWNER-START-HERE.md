# Relay — owner handover

**Gate B is authorised and partially implemented. The complete V3.0 engineering deliverable is not finished. Commercial launch remains blocked. No money was spent.**

## What is built

The source is in `/workspace/scratch/66892d5b92aa/relay`. It contains an original blue-and-white marketing site, a merchant workspace, account registration/login, captured verification emails, a 22-product fictional catalogue, product creation and validated CSV imports, inventory adjustments, a three-column inbox, four independent channel simulators, deterministic product discovery, human takeover, baskets, immutable quotes, explicit confirmation, atomic stock reservations, signed sandbox payment outcomes, orders, fulfilment transitions, partial/full refunds, balanced ledger records, notifications, calculated analytics and business settings. The local worker expires reservations and handles local outbox events with bounded retries.

The frontend and backend are connected in source. The full browser journey still needs verification; a working domain test does not prove every UI interaction works.

## Run it

Install Node.js 24 LTS, extract the source bundle, open a terminal in `relay`, and run:

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Select **Experience the demo**. In Conversations, choose a channel and start a purchase. Add a jacket variant, review the quote, confirm it and choose a sandbox payment result. Orders provides fulfilment and refund actions. Repeat with each channel.

For an account you can return to, use Sign up. The verification link is displayed as a captured development email. No email is delivered. Password recovery links are available through `npm run mailbox -- your-fictional-email` to the local operator.

## What actually passed

`npm run typecheck` passed. Eighteen PostgreSQL-backed tests passed, including four complete domain purchase/refund journeys, final-item concurrency, tenant isolation, payment forgery/replay/mismatch rejection, duplicate effects, refund limits, ledger balance, CSV atomicity, background-job bounds and API authentication/CSRF rejection. The final production build passed after the workflow additions; see TESTING.md for the recorded outcome.

The rendered marketing homepage was inspected and its font build error fixed. Browser acceptance testing is incomplete: the test-browser download returned HTTP 403 and the available cloud browser subsequently rejected preview access under its URL policy. No mobile screenshot pass, accessibility certification or production performance result is claimed.

## Integrations and deployment

| Service | Actual status |
|---|---|
| WhatsApp Business | Simulator tested locally; live adapter disabled |
| Instagram Direct | Simulator tested locally; live adapter disabled |
| Apple Messages for Business | Simulator tested locally; approved MSP and Apple approval outstanding |
| Messenger | Simulator tested locally; live adapter disabled |
| Payments | Signed local simulator; no provider account or real money |
| AI | Deterministic rules; external inference disabled |
| GitHub | Connector available; no Relay repository returned among accessible repositories; no source push performed |
| Supabase | Supplied organisation URL redirected to sign-in in the controllable browser; not connected |
| Vercel | Controllable browser showed sign-in; not deployed |

Your signed-in in-app tabs were not the browser session available to this task. This is an access limitation, not a claim that you lack those accounts.

## Costs and revenue

Authorised expenditure is P0 / £0 / $0. The local source uses no paid APIs. It still uses your existing computer/storage and requires internet to install dependencies. No hosting or permanent free-production promise is made. Proposed 1% fees are recorded only as hypothetical sandbox accounting, not collected. Botswana founder eligibility for lawful platform revenue collection is unresolved. UK merchant payment eligibility does not establish Relay platform eligibility.

## What prevents launch

Approved Apple MSP terms and merchant-only liability; Meta business/app approvals and current rate verification; payment-platform approval for the actual entity and bank; UK consumer/privacy/tax and international-access arrangements; funded secure production operations; real customer discovery; all four live integration tests; explicit founder commercial-launch approval. No mandatory channel has been removed.

## Remaining engineering work

Read KNOWN-LIMITATIONS.md. Major gaps include complete browser acceptance and mobile/accessibility checks, team invitations and workspace switching, platform administration/MFA, upload security and photographs, advanced catalogue operations, partial fulfilment, production reconciliation, complete policy enforcement, public customer checkout, recovery restoration tests and hosted deployment. The current foundation is useful, but it must not be described as the whole product being done.
