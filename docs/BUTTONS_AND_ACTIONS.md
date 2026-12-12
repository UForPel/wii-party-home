# Buttons and Actions

## Development actions
- **Pages deployment (still pending)** — [open the workflow](https://github.com/UForPel/wii-party-home/actions/workflows/pages.yml), select `main`, and click Run workflow. Then verify the `workflow_dispatch` event, deployment job, `page_url`, and public response.
- **Next: integrate LAN controller UI** — connect TV and phone screens to the optional PC/NAS `/ws` room relay with manual room code, while keeping BroadcastChannel preview same-device only.
- **Next: integrate LAN controller UI** — connect TV and phone screens to the optional PC/NAS `/ws` room relay with manual room code, while keeping BroadcastChannel preview same-device only.
- **Physical network test** — start `npm run lan:serve` on an existing PC/NAS and test TV/phone on the same trusted LAN; do not expose the unauthenticated prototype to the public internet.

## User-visible product actions
- Create room (planned UI integration)
- Join room by QR or short code (planned)
- Calibrate motion
- Switch to touch controls
- Start / pause / reset game
- TV screen: `?screen=tv`
- Controller preview: `?screen=controller`
- Current BroadcastChannel preview: same device/browser profile only
