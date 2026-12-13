# Roadmap

## v0.1 — Foundation
- [x] Public repository and operating documents
- [x] React + TypeScript + Vite scaffold
- [x] CI workflow definition
- [x] Ten-frame bowling rules and deterministic scoring tests
- [x] Separate TV and controller UI previews
- [x] Commit npm lockfileVersion 3 and verify npm ci in CI
- [ ] Confirm real Pages deployment URL and public response

## v0.2 — Local multiplayer
- [x] Optional PC/NAS static + WebSocket relay host
- [x] TV room creation and manual phone room-code join
- [x] Explicit separation of BroadcastChannel preview and LAN mode
- [x] Reconnect and bounded duplicate-event handling
- [x] Anonymous browser-profile controller identity and reconnect slot restoration
- [x] TV participant roster and connection status
- [x] Host-controlled player-slot assignment
- [x] Server-side active-turn, remaining-pin, duplicate, and pending-roll validation
- [x] Authoritative TV game-state synchronization to controllers
- [x] Unit tests for registry, client reconnect, identity, assignment, validation, sync, and checkpoint recovery
- [ ] QR pairing (optional)
- [ ] Verify LAN HTTP secure-context and motion permission constraints on physical devices
- [ ] Test on two or more physical devices and real TV browsers
- [ ] Measure reconnect, capacity, and latency on physical devices
- [x] Define versioned local checkpoint recovery, pending-roll replay, and corrupt-checkpoint quarantine
- [x] Add checkpoint and state-sync race tests
- [x] Add local checkpoint export/preview/import with checksum validation, format migration and rollback
- [x] Add per-room backup preview details and structured restore-conflict explanations
- [x] Add conservative stale-room cleanup and participant/slot collision tests
- [ ] Verify LAN host restart recovery on physical PC/NAS + TV + phone

## v0.3 — Remote/networked sessions
- [ ] Compare browser-native peer connectivity and free/local relay options
- [ ] Document privacy and availability limits
- [ ] No paid service dependency

## v1.0 — Party collection
- [ ] Bowling polish and animation
- [ ] Tennis / table tennis / racing prototypes
- [ ] TV compatibility matrix
- [ ] Accessibility and input calibration


- [x] Add room-selective LAN backup restore with confirmation plan, preservation of unselected rooms, and hash-chained restore history (CI verification pending)


- [x] Verify room-selective LAN restore, confirmation plan, preservation of unselected rooms, hash-chained restore history, and rollback verification (PR #10; CI 61/61)


- [x] Add read-only LAN restore history verification, interrupted `prepared` detection, and digest-bound unchanged-state reconciliation (PR pending; exact-head CI pending)


- [x] Add read-only LAN restore history verification, interrupted `prepared` detection, and digest-bound unchanged-state reconciliation (PR #12; exact-head CI 64/64; main CI passed)

- [x] Add real-process integration tests for LAN history/history:verify/recover CLI and digest-confirmed prepared reconciliation (PR pending)
- [x] Improve partial JSONL, duplicate/discontinuous sequence, previousDigest and recordDigest corruption diagnostics (PR pending)
- [x] Define permanent append-only history retention with separate-copy archival and no automatic pruning/compaction (PR pending)

- [x] Add real-process integration tests for LAN history/history:verify/recover CLI and digest-confirmed prepared reconciliation (PR #13; exact-head CI 68/68; merge CI passed)
- [x] Improve partial JSONL, duplicate/discontinuous sequence, previousDigest and recordDigest corruption diagnostics (PR #13 merged)
- [x] Define permanent append-only history retention with separate-copy archival and no automatic pruning/compaction (PR #13 merged)
