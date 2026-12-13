# Messaging contracts

`ChannelSimulator` takes an authenticated Actor, channel, content, UUID event ID and optional conversation ID. The server validates a connected simulator, resolves the actor's tenant, deduplicates the event and writes conversation effects transactionally. Event IDs reused with changed payloads are rejected. Customer identities are separate for each channel. No automatic cross-channel identity merge is performed.

`WhatsAppAdapter`, `InstagramAdapter`, `AppleMessagesAdapter` and `MessengerAdapter` currently inherit a disabled live boundary. `connect()` and `sendMessage()` reject external activation. They are not complete implementations of the specified ChannelAdapter interface. Missing live methods include credential refresh, provider-specific verification/normalisation, media, interactive capabilities, policy-window checks, delivery reconciliation and verified cost estimates.

Presentation adapters distinguish channel identities and bubble styling. Simulator rich cards are internal UI components, not proof that the official channel supports an identical payload. `getCapabilities()` labels the environment simulated or blocked and never verifiedLive:true.

Commercial qualification requires official merchant authorisation, trusted connection-to-tenant mapping, signed webhook validation, durable ingest before acknowledgement, bounded async processing, supported reply fallback, policy tests, provider account billing review and independent live purchase tests for all four channels.
