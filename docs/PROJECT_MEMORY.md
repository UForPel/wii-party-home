# Project Memory

## Mission
Make a household TV a shared party-game display and smartphones optional motion + touch controllers, using a free-first browser architecture.

## Non-negotiable principles
- No paid APIs, subscriptions, ads, or required paid services.
- No paid upgrade as an automatic response to quotas; degrade gracefully or use local play.
- Touch control must remain available when motion sensors are unsupported or denied.
- Do not claim unlimited participants, universal TV compatibility, or permanent free hosting without measured evidence.
- Minimize data collection; motion samples stay on-device until converted into necessary game input.
- Keep this project independent from Haewon Archive.
- Use original assets and mechanics; no Nintendo proprietary assets or code.

## Product direction
TV host screen + QR/manual room code + phone controller + party-game collection. First game: original bowling prototype.

## LAN host boundary
- Optional existing PC/NAS serves static files and a WebSocket room relay on a trusted private LAN.
- The first relay prototype is server-side only; browser pairing/QR and end-to-end game integration are not complete.
- BroadcastChannel remains same-device/same-browser-profile only.
- No paid runtime, cloud dependency, secrets, or public unauthenticated exposure.
