# Buttons and Actions

## Development actions
- **Pages deployment (still pending)** — [open the workflow](https://github.com/UForPel/wii-party-home/actions/workflows/pages.yml), select `main`, and click Run workflow. Then verify the `workflow_dispatch` event, deployment job, `page_url`, and public response.
- **LAN physical test** — on an existing PC/NAS run `npm ci && npm run lan:serve`; open the LAN address on TV and phones connected to the same trusted Wi-Fi. Create a TV room, join from a phone, test bowling/reset, briefly interrupt Wi-Fi and verify rejoin. Do not expose the unauthenticated host to the public internet.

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

- **LAN participant management** — create a room on TV; join from phones using the six-character code; review connection state and assign each participant to an available player slot on TV.
- **Turn-aware controller** — a phone can roll only when its assigned player is active; the controller displays the synchronized frame/ball/turn state. Reset is host-only.
- **Reconnect identity** — the same browser tab reuses its anonymous participant identity and player slot while the in-memory LAN room remains alive. Closing/restarting the LAN host loses room state.
