# Decisions

## 2026-12-13 — Project foundation
- Public repository: `UForPel/wii-party-home`.
- Browser-first architecture with React, TypeScript, Vite, Canvas-ready UI.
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
