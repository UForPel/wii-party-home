# Optional PC/NAS LAN host

A free, optional local-network experiment. It is not required for GitHub Pages and does not replace the same-device BroadcastChannel preview.

## Start

Use an existing PC/NAS on the same trusted private Wi-Fi as the TV and phones, with Node.js 22+:

```sh
npm ci
npm run lan:serve
```

The host builds the app, serves `dist` and exposes same-origin WebSocket `/ws` (default `0.0.0.0:4173`). Open the PC/NAS private LAN address on the TV and phones. No paid hosting, API, account, or secret is used.

## Browser flow

1. Open the LAN host address on the TV and choose **LAN 방 만들기**. The TV creates a six-character room code and joins as the room's only TV.
2. Open the same LAN address on each phone, choose **Wi-Fi LAN 연결**, enter the TV code and connect. Up to eight controllers can join.
3. Controllers can send bowling rolls and reset events. The TV ignores repeated event IDs.
4. If Wi-Fi drops, the browser client retries with bounded exponential backoff and rejoins the same room. Input buttons remain disabled until the socket has rejoined. A room is in-memory only and disappears after every peer disconnects or the host restarts.

## Preview separation and safety boundaries

- **Same-device preview** uses BroadcastChannel only when the controller selects that mode. It works only within the same device and browser profile; it is not cross-device.
- **Wi-Fi LAN mode** uses WebSocket `/ws` on the same origin as the app. HTTPS pages use `wss:`; HTTP LAN hosts use `ws:`.
- Room codes are pairing convenience, not authentication. The host has no TLS/authentication for plain HTTP LAN mode; do not expose the port to the public internet and use only a trusted private network.
- Event IDs are deduplicated per in-memory room (last 512 IDs) and again on the TV (last 256). This protects against accidental duplicate delivery, not malicious clients. The in-memory cache resets when the room/server is recreated.
- Motion remains optional. Browser permission is requested only after the user presses the motion button. If denied/unavailable, touch fallback remains enabled. Some browsers require a secure context for motion sensors; verify on actual phones. Touch controls work without motion permission.
- Unit tests mock WebSocket reconnect and motion permission behavior. No physical PC/NAS, phone, Samsung/LG/KT TV, Wi-Fi isolation, firewall, TLS, sensor or latency test is claimed.
