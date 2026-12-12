# Buttons and Actions

## Development actions
- **Pages deployment (still pending)** — [open the workflow](https://github.com/UForPel/wii-party-home/actions/workflows/pages.yml), select `main`, and click Run workflow. Then verify the `workflow_dispatch` event, deployment job, `page_url`, and public response.
- **PR #5 LAN browser integration** — TV room creation, phone room-code entry, reconnect and deduplication are implemented; merge is pending exact-head review.
- **Physical network test** — start `npm run lan:serve` on an existing PC/NAS and test TV/phone on the same trusted LAN; do not expose the unauthenticated prototype to the public internet.

## User-visible product actions
- Create LAN room and display six-character code (PR #5)
- Join LAN room by manual short code (PR #5)
- Reconnect and duplicate event acknowledgement (PR #5)
- Calibrate motion
- Switch to touch controls
- Start / pause / reset game
- TV screen: `?screen=tv`
- Controller preview: `?screen=controller`
- Current BroadcastChannel preview: same device/browser profile only; explicit separate mode
- LAN mode: optional PC/NAS host, same trusted Wi-Fi; not yet hardware-verified
