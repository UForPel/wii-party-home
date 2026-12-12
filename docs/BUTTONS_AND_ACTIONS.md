# Buttons and Actions

## Development actions
- **Next: deploy Pages** — open Actions -> Deploy GitHub Pages, select `main`, and click Run workflow. Verify the `workflow_dispatch` event, successful deploy job, returned `page_url`, and public URL response. Current integration cannot dispatch Actions directly; open [Deploy GitHub Pages workflow](https://github.com/UForPel/wii-party-home/actions/workflows/pages.yml) to run it.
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
