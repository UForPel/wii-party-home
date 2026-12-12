# Buttons and Actions

## Development actions
- **Next: enable Pages source and verify deployment** — in repository Settings -> Pages -> Build and deployment, select Source = GitHub Actions. Then open Actions -> Deploy GitHub Pages -> Run workflow on main. Verify the returned `page_url` and public site before marking deployment complete.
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
