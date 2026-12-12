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
