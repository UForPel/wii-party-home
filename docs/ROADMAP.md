# Roadmap

## v0.1 — Foundation
- [x] Public repository and operating documents
- [x] React + TypeScript + Vite scaffold
- [x] CI workflow definition
- [x] Ten-frame bowling rules and deterministic scoring tests
- [x] Separate TV and controller UI previews
- [x] Green exact-head verification on PR #1 and main
- [x] Commit npm lockfileVersion 3 and verify npm ci in CI
- [x] Pages build and artifact upload verification on PR #3
- [ ] Confirm real Pages deployment URL and public response

## v0.2 — Local multiplayer
- [x] Document same-device BroadcastChannel boundary
- [x] Evaluate WebRTC signaling and a no-cloud LAN host option
- [x] Implement optional PC/NAS static + WebSocket relay server prototype
- [x] Unit-test room validation, one-TV limit, eight-controller capacity, relay validation, and room cleanup
- [x] Unit-test touch fallback selection independent of motion availability
- [x] Unit-test unavailable/denied/granted motion permission branches
- [ ] Wire browser TV/controller UI to LAN relay
- [ ] Add QR/manual room pairing UI
- [ ] Verify LAN HTTP secure-context and motion permission constraints on physical devices (permission/fallback unit tests pass; device behavior unverified)
- [ ] Test on two or more physical devices and real Samsung/LG/KT TV browsers
- [ ] Measure reconnect, duplicate inputs, capacity, and latency

## v0.3 — Remote/networked sessions
- [ ] Compare browser-native peer connectivity and free relay options
- [ ] Document privacy and availability limits
- [ ] No paid service dependency

## v1.0 — Party collection
- [ ] Bowling polish and animation
- [ ] Tennis / table tennis / racing prototypes
- [ ] TV compatibility matrix
- [ ] Accessibility and input calibration
