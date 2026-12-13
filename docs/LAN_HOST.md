# Optional PC/NAS LAN host

A free, optional local-network host. It is not required for GitHub Pages and does not replace the same-device BroadcastChannel preview.

## Start

Use an existing PC/NAS on the same trusted private Wi-Fi as the TV and phones, with Node.js 22+:

```sh
npm ci
npm run lan:serve
```

The host builds the app, serves `dist`, and exposes same-origin WebSocket `/ws` (default `0.0.0.0:4173`). Open the PC/NAS private LAN address on the TV and phones. No paid hosting, API, account, or secret is used.

## Browser flow

1. Open the LAN host address on the TV and choose **LAN 방 만들기**. The TV creates a six-character room code and stores it in that browser profile's localStorage.
2. Open the same LAN address on each phone, choose **Wi-Fi LAN 연결**, enter the TV code and connect. Up to eight controllers can join. Each browser profile has one anonymous controller ID in localStorage; two simultaneous tabs from the same profile share an ID, so the second live connection is rejected.
3. The TV displays participant status and assigns player slots. The server accepts a roll only from the active assigned player and validates remaining pins, event ID, and one in-flight roll.
4. If Wi-Fi drops, the browser client retries with bounded exponential backoff and rejoins the same room. Input buttons remain disabled until the socket has rejoined.
5. If the host process restarts, the same TV browser profile automatically rejoins its saved room code. The server restores the game and disconnected participant roster from the local checkpoint. Phones rejoin with the same browser-profile IDs and recover their saved slots.

## Local checkpoint and recovery

- Default checkpoint: `.wii-party-home-data/lan-checkpoint.json`, relative to the directory where `npm run lan:serve` is started.
- To use a different local folder, set `WII_PARTY_HOME_DATA_DIR` before starting the host. This is a filesystem path, not a secret or external service.
- Schema version 1 stores the room code, anonymous participant IDs/names/player slots, bowling state, monotonic state revision, the most recent 512 event IDs, and any pending roll. Live sockets are never restored as connected.
- Checkpoint writes use a unique temporary file, restrictive file permissions where supported, file fsync, and atomic rename. The JSON envelope includes a SHA-256 integrity digest and has a bounded maximum size.
- A roll is written to the pending outbox before it is forwarded to the TV. After restart, the TV receives the checkpoint's base state and the pending roll, applies it, and sends the next state revision with the matching `appliedEventId`. The host clears the pending roll only after that matching state checkpoint succeeds.
- Stale/out-of-order state syncs are rejected, preventing an older TV update from erasing a pending roll or newer saved state.
- Invalid JSON, checksum, schema version, or registry data is quarantined to a sibling `.rejected-*` file when possible. The host starts an empty registry and the TV displays a recovery warning; corrupted state is not partially restored.
- **LAN 방 닫기** explicitly deletes that room from the checkpoint. Ordinary TV/phone disconnect and process restart preserve the room.
- Clearing browser site data loses the TV room code or controller ID. Moving/deleting the host data directory loses server-side recovery. Disconnected participants retain their slots until the room is explicitly closed.
- The checkpoint is local, unencrypted, and not a backup. Keep the host disk private and run only one LAN host process against a given data directory. Disk write failures fail closed: an unpersisted roll is not forwarded.

## Preview separation and safety boundaries

- **Same-device preview** uses BroadcastChannel only when the controller selects that mode. It works only within the same device and browser profile; it is not cross-device and is not involved in checkpoint recovery.
- **Wi-Fi LAN mode** uses WebSocket `/ws` on the same origin as the app. HTTPS pages use `wss:`; HTTP LAN hosts use `ws:`.
- Room codes are pairing convenience, not authentication. The host has no TLS/authentication for plain HTTP LAN mode; do not expose the port to the public internet and use only a trusted private network.
- Motion remains optional. Browser permission is requested only after the user presses the motion button. If denied/unavailable, touch fallback remains enabled.
- Unit tests mock WebSocket reconnect and exercise registry/checkpoint logic. No physical PC/NAS, phone, Samsung/LG/KT TV, Wi-Fi isolation, firewall, TLS, sensor, latency, or actual power-loss test is claimed.


## Backup quarantine behavior
A failed import preflight rejects and renames the invalid backup to `<filename>.rejected-<timestamp>` when possible. It does not alter the current checkpoint. Investigate or retain the quarantined file; do not treat it as a usable restore point.


## Detailed backup preview and restore diagnostics
Preview is read-only and reports each room's participant ID/name/player slot, game state revision, concise bowling state, and pending-roll event/participant/slot/pins plus awaiting-TV-acknowledgement status. It explains envelope migration (v1 to v2) separately from the nested room checkpoint schema (still v1). Invalid previews include structured conflict codes and details. Preview does not quarantine or alter files; import repeats validation and quarantines invalid input when possible before touching the live checkpoint.


## Detailed LAN backup preview
Preview output includes room code, participant IDs/names/player slots, state revision, compact bowling-state summary, and pending-roll event/participant/slot/pins with acknowledgement status. Invalid preview reports structured conflict codes. The v1-to-v2 migration message applies to the backup envelope only; nested room checkpoint remains schema v1. Preview does not write or quarantine; import does.


## LAN address discovery and QR invite (v0.38)
- By default the host discovers its own non-internal RFC1918 IPv4 interface addresses and adds their exact `http://address:port` origins to the WebSocket Origin allowlist. It does not scan the network or infer another device's address.
- At startup, the host prints each candidate with its local interface name. If multiple adapters are present, choose the address on the same Wi-Fi/LAN as the TV and phones. Virtual adapters may also appear; their interface names are shown so they are not silently selected as the only "correct" network.
- The TV reads `GET /api/lan-info` from the same local host. The response contains only exact allowlisted origins, interface labels, and whether each origin is suitable for a local invite; it never returns the TV bootstrap credential or checkpoint contents.
- The TV can generate a QR locally in the browser from a selected allowlisted RFC1918 address (or an explicitly configured `.local` / `.lan` origin). QR generation uses the MIT-licensed `qrcode-generator` package bundled with the app; no QR CDN, external API, or image service is called.
- The QR URL includes only the exact selected origin, Pattern Recall controller route, and validated room code. A room code is not authentication; the TV credential, explicit player assignment, current session, revision, event ID, and server outbox remain authoritative.
- Loopback, wildcard, public-IP, and public-domain origins are not offered as local QR destinations. If no verified local origin or QR rendering is available, the TV displays a manual connection fallback and does not guess an address.
- Setting `WII_PARTY_HOME_ALLOWED_ORIGINS` replaces automatic allowlist discovery. Only explicitly configured exact origins are accepted; local QR options are limited to private IPs and local DNS names.
