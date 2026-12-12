# Buttons and Actions

## Development actions
- **Next: verify exact-head npm ci CI, merge, then confirm main CI and Pages deployment** — do not claim deployment until GitHub Pages publishes a reachable artifact.
- **Pages configuration** — repository Settings -> Pages -> Build and deployment -> Source must be set to GitHub Actions. This setting cannot currently be read or changed through the connected GitHub actions.
- **Cross-device controller** — prototype an optional existing PC/NAS LAN host that serves the app and WebSocket room relay; do not treat BroadcastChannel as a cross-device transport.
- **TV compatibility** — test on real Samsung/LG/KT Genie TV browsers; never claim hardware verification without it.

## User-visible product actions
- Create room (planned)
- Join room by QR or short code (planned)
- Calibrate motion
- Switch to touch controls
- Start / pause / reset game
- TV screen: `?screen=tv`
- Controller preview: `?screen=controller`
- Current BroadcastChannel preview: same device/browser profile only
