# RELAY — Commercial feasibility assessment

**Gate A decision: CONDITIONAL GO.**

Prepared 12 December 2026 (Africa/Gaborone). Specification: Relay V3.0. Founder expenditure authorised: P0 / £0 / $0. Research is based on public official documentation accessed on this date; published terms are not an approval of Relay or its founder.

## Decision and scope

A functional local prototype can be engineered without buying external services, using local PostgreSQL, deterministic assistance, four independent channel simulators and sandbox payments. This is a technical feasibility conclusion, not a claim that an application has been built or tested. It assumes an existing computer and internet connection; no new equipment, hosting or electricity purchase is authorised.

**There is no verified zero-founder-expenditure commercial launch path today.** All four channels remain mandatory. Apple MSP contracting, payment-platform eligibility and settlement, actual merchant demand, legal obligations and production operations remain unresolved. A conditional verdict is justified because these are unresolved arrangements, not proof that every lawful merchant-funded arrangement is impossible. If they cannot be resolved without founder liability, the commercial verdict becomes NO-GO under the existing mandate.

Per specification sections 05 and 53, founder approval is required before substantial Gate B development. This assessment does not grant that approval. Gates C and D remain blocked. Nothing was registered, purchased, deployed, connected to live customers or submitted for provider approval. No identity documents or credentials were collected.

The selected workspace contained no Relay repository, application files or existing project instructions. The new `relay/` directory contains feasibility work only and has no external Git remote.

## Executive findings

| Area | Finding | Effect |
|---|---|---|
| WhatsApp | Official Tech Provider onboarding includes the merchant adding its own payment method [S02]. Current developer pricing differs from the marketing page [S01, S03]. | Merchant-funded use is a documented route, subject to approval and liability review; never assume unlimited free replies. |
| Instagram | Official professional-account messaging and Instagram Login exist [S05, S06]. | Plausible integration; permissions, business verification and real-account qualification are outstanding. |
| Messenger | Official platform overview describes customer-initiated Page messaging and free platform use [S07]. | Direct integration avoids an unnecessary paid inbox vendor, but approval and operations still matter. |
| Apple | Apple instructs businesses to select an approved MSP, test, and pass experience review [S08]. | Blocking: no written MSP offer establishing pricing, Relay eligibility, delegated access and merchant-only financial liability. |
| Sendblue | Free API sandbox for up to ten verified contacts; production advertised at $100 per line/month [S12]. | Separate iMessage product. Not evidence of Apple Messages for Business accreditation or a substitute for that requirement. |
| Stripe | UK appears on Stripe's supported-country list; Botswana does not [S13]. | A UK merchant account does not make the Botswana operator eligible for a Connect platform account. |
| PayPal | Botswana appears in payout and seller-onboarding documentation; multiparty platforms require live approval [S16–S18]. | Worth qualifying, but country support for a seller/recipient does not establish platform approval or fee settlement to the founder's bank. |
| AI | Gemini terms require Paid Services for UK-facing API clients [S22]. | No UK production dependency on its unpaid tier. Local deterministic operation remains feasible. |
| Hosting/auth | Free infrastructure allowances exist, with significant operational and email limits [S25–S32]. | A local prototype is credible; public registration and reliable production are not yet qualified. |
| Demand | No interviews or pilot commitments were obtained. | Ten qualified pilots is a target, not traction. |

## Five financial categories

1. **Free local development:** no external credentials, local database, local test mail inbox, filesystem media, deterministic assistant, local logs. Incremental provider invoice £0.
2. **Free provider sandbox:** limited external test service under its own terms and approvals. Not needed for Gate B. No signup undertaken.
3. **Free limited public demonstration:** potentially Cloudflare and Supabase Free, but only after runtime, security, terms, quota and signup checks. Synthetic data only; no deployment claimed.
4. **Merchant-funded production:** merchant contracts directly with messaging/payment/AI providers, with provider-approved delegation to Relay. Relay must not guarantee payment, share its credit line or incur master-account charges reimbursed later. Shared hosting, support, legal and operational expenses still need funding.
5. **Founder-funded production:** forbidden. Revenue-dependent reimbursement is not a zero-liability arrangement. Earning commission does not itself authorise spending it.

## Mandatory channel qualification

### WhatsApp Business Platform

Proposed route: Meta Cloud API through an approved Tech Provider app, with merchant-owned business assets and direct billing. The documented onboarding sequence includes token exchange, asset subscription/registration and the customer's payment method. Embedded Signup v2/v3 are documented as deprecated from 15 October 2026; qualification must use the current v4 flow [S02]. Exact permissions, business verification and app review must be checked against the final configured use case.

Meta's developer pricing page explicitly reflects 1 October 2026 changes: incoming user messages are not charged; each business number has 1,000 free delivered service messages monthly, then service charges apply. No-payment-method accounts stop delivering after the allowance. Utility messages in the service window are no longer generally free. Destination and category determine charges. The public marketing page still says service/reply utility messages are free. Prefer the dated developer policy; preserve this conflict [S01, S03].

**Exact current UK GBP message rates: UNVERIFIED.** The retrieved developer page names downloadable rate cards but did not expose usable links or the amounts. Do not substitute a historical 2025 rate or a reseller markup. Before activation, obtain the effective GBP card, account currency, applicable tiers, taxes and service allowance rules. Paid messaging stays off until this evidence is captured.

Business Solution Terms allow ancillary AI under restrictions but constrain AI-as-primary-functionality and use of messaging data to train models [S04]. Relay's deterministic commerce purpose is consistent with an ancillary-AI design hypothesis, not a provider approval. Avoid AI-training-enabled services for this data; legal/provider qualification remains necessary.

### Instagram Direct

Use professional Business or Creator accounts. Prefer the documented Instagram Login messaging pathway when applicable rather than imposing historical Facebook Page requirements indiscriminately. Its permission names and access requirements differ from the Facebook Login route; record one chosen OAuth flow and its current scopes before coding. Conversation initiation, messaging windows, media and delivery capabilities must follow that flow's current documentation [S05, S06]. Consumer-password collection is forbidden.

No separate direct-platform per-message fee was established for ordinary replies from the reviewed material. This is not proof that all messaging features, advertisements or third-party providers are free. Advanced access, review, account authority, token revocation and UK-specific capabilities remain untested.

### Facebook Messenger

Use official Page messaging, not personal inboxes. Meta's overview calls the platform free and requires the user to initiate. The standard reply window is 24 hours; exceptions must be explicitly supported and authorised [S07, S38]. Plan for Page access tokens and approved messaging permissions, signed webhook verification and human takeover. No live Page was connected and no permissions were granted.

### Apple Messages for Business

Apple's documented route is MSP selection, use-case planning, internal test registration, experience construction, QA recording and Apple experience review [S08]. It includes live-agent routing and supported interactive experiences. A standard Apple Account or personal iMessage number does not supply this business integration.

| Candidate | Public technical evidence | Commercial evidence and gaps |
|---|---|---|
| Infobip | AMB API, routing, pickers, rich links and Apple Pay documented [S09]. | Public pricing is use-case/volume/integration dependent and requires a quote [S10]. Setup, minimum, term, cancellation and direct merchant contract for Relay are unknown. |
| CM.com | UK AMB offering and provider-selection onboarding instructions [S11]. | UK-facing offering exists. Exact AMB fees, resale/delegation rights, Botswana platform eligibility and liability allocation are unverified. |
| Webex Connect | Provider documentation explains selecting Webex as MSP in Apple registration [S40]. | API pathway is documented; commercial quote and independent Relay integration rights are unverified. |
| Microsoft Dynamics 365 | AMB requires selecting Microsoft and support-assisted onboarding [S41]. | Existing Dynamics customers may have an ecosystem route; no evidence of a free standalone Relay backend entitlement. |

Provider documentation is evidence of offered service, not a substitute for checking Apple's approved list and current contract at selection time. **No candidate is selected or activated.** No exact unavoidable Apple integration fee can honestly be quoted from public evidence. “Contact sales” means unknown, not £0. Require a merchant-addressed order form with setup/subscription/usage/support fees, taxes, deposits, minimums, termination rights, approval scope and no Relay guarantee. Also require API/webhook access, lawful subprocessors, human support expectations and a UK retail acceptance decision. Do not send enquiries without explicit authority to contact providers.

### Sendblue investigation

The actual Sendblue homepage and API page were inspected. Its shared free sandbox and paid dedicated lines are explicitly differentiated. Production advertises $100/line/month and no per-message fees; taxes, full contract, cancellation, UK number support and founder eligibility were not established [S12]. The API page compares its product to Apple business chat as a different service. Nothing reviewed establishes that Sendblue satisfies Relay's official AMB requirement. Do not classify it as an approved or disapproved MSP without evidence; it is **unqualified for Relay's required Apple adapter**. No account created, free trial started or API called.

## Payment and founder revenue eligibility

The founder's jurisdiction is Botswana. A verified Relay legal entity, tax registration, business bank eligibility and marketplace agreement were not supplied. Do not infer those from prior unrelated projects.

**Stripe:** standard country availability does not include Botswana. Opening elsewhere requires real entity/address/tax/banking conditions [S13, S14]. No incorporation workaround is authorised. UK merchants may qualify independently. Connect's pricing page distinguishes Stripe-handled pricing from platform-handled pricing. The latter lists £2 per monthly active account and 0.25% + 10p per payout, in addition to payment processing. Standard UK card pricing is listed as 1.5% + 20p [S15]. These are reference economics, not a verified Relay offer. Stripe-handled pricing does not cure operator jurisdiction restrictions or guarantee no application-fee-related charges.

**PayPal:** Botswana's appearance in payout and seller support tables is encouraging, but the platform overview requires approval for live use. Partner fees have special bank settlement/account conditions and refund enablement [S16–S18]. Confirm in writing: Botswana operator legal form; UK seller onboarding; GBP partner fees; supported bank withdrawal; FX; reserves; fees; refunds and disputes; liability for seller balances; minimum commitments. A functioning personal PayPal account is insufficient evidence. UK merchant receipts must go directly to their provider accounts, never through the founder's personal account.

**Adyen:** platform documentation supports UK users. That is not evidence that a Botswana platform operator will be accepted. Generic processing pricing advertises no setup/monthly fee, but other products are separately priced [S19, S20]. Platform underwriting, minimum invoice, contract and fee settlement remain unresolved; do not use generic pricing as a Connect-equivalent quotation.

**Alternative hypothesis, not adopted:** merchants could own their processors and receive goods payments directly, with Relay invoicing the agreed percentage separately. This preserves a percentage basis but changes collection/credit-risk mechanics and still needs provider permission, lawful revenue receipt and founder approval. It must not be quietly substituted for approved marketplace fee collection. Generic payment links alone cannot prove authoritative order reconciliation.

**Conclusion:** no approved commercial fee collection or payout route exists in the evidence. This is a launch blocker, not a claim that Botswana residents can never earn overseas income. BURS documents business/sole-trader income reporting and records [S37]. Determine applicable registration and tax treatment before invoicing; do not invent current tax thresholds from older guidance or assume UK revenue is untaxed in Botswana.

## Infrastructure, inference and operational feasibility

The companion COST-REGISTER.csv records dependency-level fields, including unknowns. Unknown contractual conditions block activation; they are not hidden zeroes.

- **Local:** propose Node/TypeScript, PostgreSQL, a modular monolith, transactional outbox, bounded worker and local test mail. Choose/pin stable versions only after Gate B approval. No package installation or runtime compatibility test has occurred. Local execution avoids external inference and messaging bills, not ordinary hardware and operating effort.
- **Cloudflare Workers/Pages:** Workers Free advertises 100,000 requests/day and 10ms CPU per invocation; Paid has a $5/month minimum [S25]. A long-running Node worker is not automatically compatible. Static marketing is easier than an entire commerce backend. Public-demo qualification needs deployment testing and bounded background execution, not just a Next.js build.
- **Supabase database/auth/storage:** Free lists 500MB database, 1GB storage, 50,000 MAU, 5GB egress and inactivity pausing [S26]. Cost-control documentation says Free does not incur overuse charges; restrictions apply [S27]. This is useful evidence for a bounded demo, not production resilience. UK region availability, DPA application, backups, restore tests, retention and operating ownership remain to be qualified.
- **Authentication email:** Supabase's default mail is restricted and non-production, with a documented two-message/hour limit [S28]. Resend Free lists 3,000 emails/month and 100/day, but testing senders only reach the owner's address until a DNS-controlled domain is verified [S29, S30]. No Relay domain is known. A free website subdomain does not grant email-domain DNS control. Use local captured mail for Gate B; public registration needs a legitimate sender arrangement.
- **Object storage:** use local media for Gate B. Supabase's allowance could serve synthetic public-demo images. R2 has metered storage/operations despite free allowances [S31]; no billable account activation. Confirm card/overage controls before treating any R2 arrangement as zero-liability.
- **Monitoring:** local structured logs and metrics need no SaaS account. Sentry Developer is free, one user, 5,000 errors; its documentation says no extra volume beyond included allowance on Free [S32]. Disable replay and personal-data capture. DPA, retention, region and signup/trial conditions need qualification before external telemetry.
- **AI:** deterministic structured commerce is the default. Gemini's terms prohibit using its unpaid services for UK-facing clients and describe training/data-use concerns [S22]. Anthropic lists Botswana and UK supported access and paid API pricing [S23, S24]. Merchant-owned inference may be feasible, but delegated credentials and commercial terms must explicitly permit the arrangement. Never request a consumer password or assume API-key sharing is permitted. No model has been selected, evaluated or purchased.
- **Vercel:** current Hobby documentation was inspected [S33]; it did not establish the applicable commercial-use permission in the retrieved material. Do not repeat historical restrictions as verified current facts. Not selected pending terms qualification. No paid trials.

Public DPAs exist for Cloudflare, Supabase and Anthropic [S42–S44]. Their existence does not prove that a selected account, processing region or Botswana transfer is covered. Review actual incorporation, subprocessors, international-transfer terms, deletion, support access and contract liability before activation. Free fees do not mean zero legal liability.

## UK and Botswana legal readiness

This is an issue register, not a legal clearance. Qualified review or applicable registrations may cost money; neither is funded. If required costs cannot be lawfully covered without founder liability, commercial launch remains blocked.

| Workstream | Required determination / product consequence | Evidence |
|---|---|---|
| Controller/processor | Merchant is provisionally controller for retail customer purposes; Relay likely processor for instructed operations and controller for its own account/security/billing purposes. Confirm activity by activity; payment/messaging providers have separate roles. | UK GDPR/DPA framework [S34, S45] |
| Botswana access | UK-hosted records accessed by a separate Botswana organisation can involve a restricted transfer. Assess transfer route, IDTA/Addendum, risk assessment and subprocessors; do not infer safety from server location. | ICO [S34] |
| UK representation | Assess territorial scope and Article 27; regular retail processing is not safely assumed to be occasional. Representative appointment/cost remains unknown. | ICO [S35] |
| ICO fee | Determine applicability and exemption first. Published micro tier is £52/year, £5 less by direct debit, if liable. No payment authorised. | ICO [S36] |
| Consumer checkout | Identify merchant, goods, full taxes/fees, delivery, payment obligation and cancellation terms before acceptance; preserve durable terms and receipt. Apply product-specific exceptions correctly. | GOV.UK and regulations [S46, S47] |
| Consumer Rights Act | Preserve statutory faulty-goods remedies independently of change-of-mind policies; obtain current legal review of returns and refund workflows. | Act review outstanding; do not publish blanket “no refunds”. |
| DMCC | No invented reviews, false scarcity or hidden mandatory charges. Accurate channel-readiness and demo labels. | CMA [S48] |
| PECR | Distinguish transactional messages and marketing. Social DMs can be electronic mail; sole traders have protections not identical to corporate subscribers. No blanket cold-DM campaign. | ICO [S49] |
| VAT | Separate goods VAT from Relay's B2B service supply; assess place of supply, reverse charge, merchant VAT status and fee VAT. Do not apply one universal UK VAT rule. | HMRC [S50] |
| Payments perimeter | Hosted checkout and no custody are design choices, not an automatic regulatory exemption. Determine actual fund flow and permissions with provider/legal review. | FCA [S51] |
| Botswana business | Establish lawful trading identity, registration, tax and business banking; preserve accurate founder location. | BURS [S37] |
| Northern Ireland | Remains disabled pending applicable consumer/goods/tax assessment. | [S46] |

The DUAA has amended the UK framework; the ICO page states its data-protection provisions are in force by June 2026 [S45]. Legal documents must use the current framework. Privacy/DPA/AUP/terms drafts belong after actual architecture and parties are known; do not fabricate addresses or present boilerplate as reviewed law.

## Commercial economics

The 1% hypothesis is retained. On a £50 order Relay's gross fee is £0.50, not £50. The reference UK Stripe fee of 1.5% + 20p equals £0.95, already greater than Relay's fee if Relay absorbs processing. Merchant-direct payment processing is therefore important even before messaging/support costs.

See UNIT-ECONOMICS.md, model.py and UNIT-ECONOMICS.csv. These contain transparent assumptions, five scale scenarios and downside sensitivity. They are not provider quotations or a profit forecast. Unknown Apple charges, real message mix, real merchant conversion and support effort prevent an actual contribution-margin claim. Owner time, unsuccessful conversations, refund adjustments, fraud/disputes, infrastructure, storage, acquisition and fixed operations are represented rather than omitted.

## Demand and differentiation

No merchant interviews have been conducted. No pilots, willingness-to-pay evidence, conversion lift or retention has been established. Competitive desk research confirms substantial overlap: commerce engines, social automation and shared inboxes already exist. Relay cannot credibly claim to invent conversational commerce.

Test the proposition: a small retailer can complete and fulfil a messaging-originated order without re-entering catalogue, stock, quote and payment records. Differentiation must be measured in successful reconciled fulfilments and time saved, not AI responses. The first vertical remains unselected. FORM & FIELD is a fictional demonstration concept only. See COMMERCIAL-STRATEGY.md for interviews and predeclared pilot criteria, and COMPETITIVE-ANALYSIS.md for sourced screening and gaps.

## Exact blockers and clearance evidence

| ID | Blocker | Owner / next evidence | Release consequence |
|---|---|---|---|
| B01 | Gate B not approved after conditional verdict | Founder explicitly authorises free local prototype | No substantial application development |
| B02 | Apple provider contract and funding unknown | Approved MSP written merchant-funded offer; current directory check; UK merchant acceptance; Relay delegation; no guarantees | All-four-channel launch blocked |
| B03 | Revenue collection not qualified | PayPal/alternative written operator acceptance, fee settlement, actual bank and liability terms | Live fee collection and payments blocked |
| B04 | Meta review/verification absent | Real business/app verification, scopes, v4 signup, merchant assets and independent live tests | All three Meta live channels blocked |
| B05 | WhatsApp exact UK prices and exposure unresolved | Effective GBP rate card, billing owner, taxes, account limits and no-credit-line evidence | Billable sends disabled |
| B06 | Trading/legal/privacy obligations unresolved | Actual entity, registrations, tax review, DPA/transfer mechanism, representative/fee determination | Real merchant/customer data blocked |
| B07 | Production ops and email unfunded/unqualified | Provider terms, sender DNS, backup/restore, worker compatibility, security/load results and funding | No public production signup or SLA |
| B08 | Demand unverified | Consented interviews and ten qualified pilot commitments | No claim of market validation |
| B09 | Merchant inference delegation unqualified | Provider-permitted scoped credential flow, DPA, direct billing and limits | External AI disabled; deterministic mode remains available |

If approved, Gate B can proceed with all four simulators, local email, sandbox financial records and no paid credentials. That approval would not authorise purchases, material commercial agreements, identity submissions, provider contact, production access or launch. All live features remain off until their independent gates clear.

## Evidence and verification limits

Every source below was accessed or searched on 12 December 2026. Dates are access dates, not a guarantee the publisher updated every page. Search/extraction failures and contradictions are recorded above. Pricing can change; preserve dated effective rate cards before activation. No account-specific onboarding, approval, payment, cancellation, bank settlement, security, load or restoration tests ran. Desktop Sendblue rendering was inspected; mobile reference behaviour and asset licences were not validated. No product screenshots or application tests exist yet.

## Official source register

| ID | Official source |
|---|---|
| S01 | https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing |
| S02 | https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-customers-as-a-tech-provider |
| S03 | https://business.whatsapp.com/products/platform-pricing (redirects to whatsappbusiness.com) |
| S04 | https://www.whatsapp.com/legal/business-solution-terms/ (official indexed text retrieved after direct open failed) |
| S05 | https://developers.facebook.com/documentation/business-messaging/instagram-messaging/overview |
| S06 | https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/messaging-api |
| S07 | https://developers.facebook.com/documentation/business-messaging/messenger-platform/overview |
| S08 | https://register.apple.com/resources/messages/messaging-documentation/ |
| S09 | https://www.infobip.com/docs/apple-messages-for-business |
| S10 | https://www.infobip.com/apple-messages-for-business |
| S11 | https://www.cm.com/en-gb/apple-messages-for-business/ and https://knowledgecenter.cm.com/knowledge-center/communications-platform/other-channels/apple-messages-for-business/how-can-i-get-an-apple-messages-for-business-accou |
| S12 | https://www.sendblue.com/ and https://www.sendblue.com/api |
| S13 | https://stripe.com/global |
| S14 | https://support.stripe.com/questions/requirements-to-open-a-stripe-account-in-another-country |
| S15 | https://stripe.com/gb/connect/pricing |
| S16 | https://developer.paypal.com/payouts/supported-features |
| S17 | https://developer.paypal.com/platforms/seller-onboarding |
| S18 | https://developer.paypal.com/platforms/overview and https://www.paypal.com/bw/legalhub/paypal/useragreement-full |
| S19 | https://docs.adyen.com/platforms |
| S20 | https://www.adyen.com/pricing |
| S21 | https://ai.google.dev/gemini-api/docs/pricing |
| S22 | https://ai.google.dev/gemini-api/terms (redirects to https://aistudio.google.com/docs/terms) |
| S23 | https://platform.claude.com/docs/en/api/supported-regions |
| S24 | https://platform.claude.com/docs/en/about-claude/pricing and https://www.anthropic.com/legal/commercial-terms |
| S25 | https://developers.cloudflare.com/workers/platform/pricing/ and https://www.cloudflare.com/terms/ |
| S26 | https://supabase.com/pricing |
| S27 | https://supabase.com/docs/guides/platform/cost-control and https://supabase.com/terms |
| S28 | https://supabase.com/docs/guides/auth/auth-smtp |
| S29 | https://resend.com/pricing |
| S30 | https://resend.com/docs/api-reference/errors |
| S31 | https://developers.cloudflare.com/r2/pricing/ |
| S32 | https://sentry.io/pricing/ |
| S33 | https://vercel.com/docs/plans/hobby |
| S34 | https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/what-is-an-international-transfer-of-personal-information/ |
| S35 | https://cy.ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/receiving-personal-information-from-the-eea/ |
| S36 | https://ico.org.uk/for-organisations/data-protection-fee/faqs-data-protection-fee-payment-and-online-registration |
| S37 | https://www.burs.org.bw/index.php/tax/registration and https://www.burs.org.bw/index.php/tax/income-tax/individuals |
| S38 | https://developers.facebook.com/docs/messenger-platform/send-messages/ |
| S40 | https://help.webexconnect.io/docs/apple-messages-for-business-setup |
| S41 | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-apple-messages-for-business-channel |
| S42 | https://www.cloudflare.com/cloudflare-customer-dpa/ |
| S43 | https://supabase.com/legal/customer-resources/data-processing-addendum |
| S44 | https://www.anthropic.com/legal/data-processing-addendum |
| S45 | https://ico.org.uk/about-the-ico/what-we-do/legislation-we-cover/data-use-and-access-act-2025/the-data-use-and-access-act-2025-what-does-it-mean-for-organisations/ |
| S46 | https://www.gov.uk/online-and-distance-selling-for-businesses |
| S47 | https://www.legislation.gov.uk/uksi/2013/3134/part/3/made (original instrument; consolidated review still required) |
| S48 | https://www.gov.uk/government/publications/unfair-commercial-practices-cma207/unfair-commercial-practices |
| S49 | https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/ |
| S50 | https://www.gov.uk/guidance/vat-place-of-supply-of-services-notice-741a |
| S51 | https://www.fca.org.uk/firms/payment-services-regulations-e-money-regulations |

Some provider sources expose only public plan details. No undisclosed fee, unsupported jurisdiction or contractual entitlement has been invented to fill gaps. The assessment is sufficient to refuse automatic progression, not to certify every dependency for production.
