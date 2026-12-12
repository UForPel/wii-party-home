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

## 2026-12-13 — Reproducible install and local network direction
- Commit npm lockfileVersion 3 and use `npm ci` in CI; the temporary lockfile-generation job is removed from the final CI workflow and ordinary CI remains read-only.
- GitHub Pages is the preferred no-cost static host for the public app, but it is not a real-time signaling or WebSocket host.
- Preferred local multiplayer experiment: optional existing PC/NAS on the home LAN serves the static app and a WebSocket room relay; all phones and TV connect to that LAN host. This avoids a required cloud runtime but requires a host device and physical network/browser tests.
- WebRTC DataChannel remains an optional later experiment. WebRTC requires out-of-band offer/answer and ICE-candidate signaling; QR exchange may be awkward where the TV has no camera or text-entry is difficult.
- Do not assume an HTTPS Pages app can connect to an insecure LAN WebSocket, or that TV browsers permit required local-network APIs. Prototype mixed-content, secure-context, and local-network permission behavior before choosing final transport.

## 2026-12-13 — Pages activation boundary
- Pages workflow is committed and its PR build/artifact upload passes, but the repository site is not yet enabled/configured.
- Automatic Pages enablement via `actions/configure-pages@v5` requires a token other than `GITHUB_TOKEN`; no extra token/secret is available or requested.
- The owner must select Settings -> Pages -> Source = GitHub Actions and manually run the Pages workflow on main. Do not claim a public URL before deployment returns `page_url` and the site is reachable.
