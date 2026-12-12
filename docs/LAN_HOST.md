# Optional PC/NAS LAN host prototype

This is a free, optional local-network experiment. It is not required for the GitHub Pages static preview and does not replace the same-device BroadcastChannel preview.

## Requirements

- An existing PC or NAS on the same trusted home Wi-Fi/LAN as the TV and phones.
- Node.js 22 or later.
- Install the repository dependencies with `npm ci`.

## Start

```sh
npm run lan:serve
```

The server builds the static app, serves `dist`, and exposes a WebSocket relay at `/ws`. Default bind is `0.0.0.0:4173`; set `PORT` to change the port. Open the PC/NAS private LAN address from the TV and phone browsers.

## Prototype protocol

A WebSocket client first sends a JSON join message:

```json
{"type":"join","room":"AB12","role":"tv"}
```

A phone joins the same room with `"role":"controller"`. A room accepts one TV and at most eight controllers. Controllers can relay only `{"type":"roll","pins":0..10}` or `{"type":"reset"}` messages to the TV. Invalid room names, duplicate TV hosts, invalid rolls, oversized messages, and excessive message rates are rejected. Empty rooms are removed after the last peer disconnects.

## Important boundaries

- This milestone implements and unit-tests the LAN relay protocol; it does not yet wire the browser UI to the LAN relay or provide QR pairing.
- BroadcastChannel remains a same-device, same-browser-profile preview bridge only. It is not cross-device multiplayer.
- The LAN host is not a cloud service. Do not expose port 4173 to the public internet; the prototype has no user authentication or TLS.
- A phone opening the LAN app over plain HTTP may not have a secure context for motion sensors. Motion permission and sensor availability vary by browser; touch input must remain usable regardless.
- GitHub Pages is HTTPS, while a local `ws://` endpoint may be blocked as mixed content. This prototype serves both the app and WebSocket from the same LAN origin to avoid that particular mismatch.
- Unit tests cover browser API unavailable, explicit motion permission denied/granted, and the touch-only fallback selection. These are mocked browser-API tests, not physical sensor verification.
- No physical PC/NAS, phone, Samsung/LG/KT TV, Wi-Fi isolation, firewall, or reconnect test has been performed. Device compatibility and actual latency remain unverified.
