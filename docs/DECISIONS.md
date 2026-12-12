# Decisions

## 2026-12-13 — Project foundation
- Public repository: `UForPel/wii-party-home`.
- Browser-first architecture with React, TypeScript, Vite.
- Smartphone controls support touch first and optional motion sensors.
- TV target includes Samsung/LG browser and KT Genie TV where a supported browser or HDMI/streaming fallback exists.
- Participant count is capacity-tested, not advertised as unlimited.
- Free-first operation: GitHub Pages for static assets; real-time networking must use a separately evaluated free/local option. GitHub Pages is not a WebSocket server.
- CI uses GitHub Actions with read-only repository permissions.
- No paid APIs, advertising, subscriptions, or required cloud runtime.
- Avoid Nintendo copyrighted assets, code, trademarks in product branding, and proprietary protocols; "Wii-inspired" is descriptive only.

## 2026-12-13 — Split-screen preview boundary
- TV and controller interfaces use separate query-string modes: `?screen=tv` and `?screen=controller`.
- BroadcastChannel is a same-device/same-browser-profile preview bridge only; it does not connect a separate smartphone to a TV.
- Cross-device pairing, room authority, network transport, QR codes, and reconnect behavior remain pending a free/local transport decision.
- Bowling uses ten-frame scoring, including strike, spare, and tenth-frame bonus rolls.

## 2026-12-13 — Reproducible install and free-network architecture
- Commit npm lockfileVersion 3 and use `npm ci` in CI.
- Preferred no-cloud multiplayer experiment: optional existing PC/NAS on the home LAN serves both static app files and a WebSocket room relay; this avoids a required cloud runtime but requires a host device and physical network/browser tests.
- The LAN relay uses the existing lockfile's `ws` package as a direct runtime dependency; no paid API or secret is introduced.
- Do not assume an HTTPS Pages app can connect to an insecure LAN WebSocket, or that TV browsers permit required local-network APIs. Serving the app and WebSocket from one LAN origin is the first experiment.
- WebRTC DataChannel remains a later option requiring out-of-band offer/answer and ICE-candidate signaling.

## 2026-12-13 — Pages activation boundary
- Pages Source was reported by the owner as set to GitHub Actions, but repository metadata still reports `has_pages: false`.
- The latest 56 Actions runs contain no `workflow_dispatch` event for Pages.
- The connected GitHub integration supports read-only Actions inspection but exposes no workflow-dispatch action. Do not claim deployment until a manual run succeeds, `page_url` is recorded, and the public URL responds.


## 2026-12-13 — LAN browser pairing and delivery
- TV creates an in-memory six-character room code; phone enters it manually. No account, token, QR scanner, paid service, or cloud runtime is required.
- Browser screens select either BroadcastChannel same-device preview or LAN WebSocket mode; they do not silently bridge the two.
- LAN client reconnects with bounded exponential backoff and rejoins its room. Inputs are enabled only after join acknowledgement.
- Each controller action has a unique event ID; the room retains the most recent 512 IDs and the TV retains the most recent 256 to suppress accidental duplicate deliveries. These bounded in-memory caches are not durable across server/room restart and are not authentication.
- LAN room code is a pairing convenience, not a security credential. Keep the unauthenticated prototype on a trusted private network; do not expose it to the public internet.


## 2026-12-13 — LAN participant identity and game authority
- Controllers receive an anonymous random ID stored in sessionStorage; refresh/reconnect in the same tab restores the ID and server-assigned player slot while the LAN room remains in memory.
- The TV is authoritative for player-slot assignment and bowling state. The server validates the active slot, remaining pin count, integer range, duplicate event ID, and single in-flight roll before forwarding.
- Controllers may submit rolls only; reset and assignment are host-only operations. The host synchronizes validated game state to all controllers after each state transition.
- Participant roster, connection state, assignments, game state, and deduplication are in-memory only. They are lost when the LAN host process or room is removed; no account or durable identity is introduced.
- BroadcastChannel remains a separate same-device/same-browser-profile preview and is not used by LAN mode.
