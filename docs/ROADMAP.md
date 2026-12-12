# Roadmap

## v0.1 — Foundation
- [x] Public repository and operating documents
- [x] React + TypeScript + Vite scaffold
- [x] CI workflow definition
- [x] Ten-frame bowling rules and deterministic scoring tests
- [x] Separate TV and controller UI previews
- [x] Green exact-head build/test verification on PR #1 (10/10)
- [x] Green main-branch build/test verification after PR #1
- [x] Commit npm lockfileVersion 3 generated with Node 22 / npm 10
- [x] Exact-head `npm ci` build/test verification on PR #3
- [x] Main push `npm ci` build/test verification after PR #3 merge
- [x] Pages build and artifact upload verification on PR #3
- [ ] Enable Pages source as GitHub Actions and verify real deployment URL

## v0.2 — Local multiplayer
- [x] Document same-device BroadcastChannel boundary
- [x] Evaluate WebRTC signaling requirements and a no-cloud LAN host option
- [ ] Prototype optional PC/NAS LAN host serving static app + WebSocket room relay
- [ ] Verify HTTPS/HTTP mixed-content and motion secure-context constraints
- [ ] Room code / QR pairing after transport prototype
- [ ] Two or more physical devices on same local network
- [ ] Reconnect, duplicate-input handling, and capacity/latency measurements

## v0.3 — Remote/networked sessions
- [ ] Compare browser-native peer connectivity and free relay options
- [ ] Document privacy and availability limits
- [ ] No paid service dependency

## v1.0 — Party collection
- [ ] Bowling polish and animation
- [ ] Tennis / table tennis / racing prototypes
- [ ] TV compatibility matrix
- [ ] Accessibility and input calibration
