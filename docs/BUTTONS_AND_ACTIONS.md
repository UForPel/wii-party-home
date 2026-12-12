# Buttons and Actions

## Development actions
- **Pages deployment (still pending)** — [open the workflow](https://github.com/UForPel/wii-party-home/actions/workflows/pages.yml), select `main`, and click Run workflow. Then verify the `workflow_dispatch` event, deployment job, `page_url`, and public response.
- **LAN physical test** — on an existing PC/NAS run `npm ci && npm run lan:serve`; open the LAN address on TV and phones connected to the same trusted Wi-Fi. Create a TV room, join from a phone, test bowling/reset, briefly interrupt Wi-Fi and verify rejoin. Do not expose the unauthenticated host to the public internet.
- **Physical network test** — start `npm run lan:serve` on an existing PC/NAS and test TV/phone on the same trusted LAN; do not expose the unauthenticated prototype to the public internet.

## User-visible product actions
- Create LAN room and display six-character code
- Join LAN room by manual short code
- Reconnect and duplicate event acknowledgement
- Calibrate motion
- Switch to touch controls
- Start / pause / reset game
- TV screen: `?screen=tv`
- Controller preview: `?screen=controller`
- Current BroadcastChannel preview: same device/browser profile only; explicit separate mode
- LAN mode: optional PC/NAS host, same trusted Wi-Fi; not yet hardware-verified
