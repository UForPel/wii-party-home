# Project Status

Updated: 2026-12-13

## Verified on current main
- PR #5 merged by squash as `efcdeced935d7021c0d8d176986e3eb8b3427855`.
- Main exact-head CI run `49036192310` passed on the merge commit.
- PR #5 final exact-head CI `49036149173` passed: npm ci, build, Vitest 20/20, Node room tests 5/5.
- PR #5 Pages artifact build `49036149189` passed; deploy skipped on pull_request.
- PR #4 final exact-head CI `49034930844` passed: npm ci, build, Vitest 16/16, Node room tests 4/4.
- PR #4 Pages build `49034930849` passed artifact upload; deploy skipped on pull_request.

## Verified before this development cycle
- Public repository: `UForPel/wii-party-home`; default branch `main`.
- PR #1 and PR #3 merged; no open PRs at cycle start.
- Latest main HEAD at cycle start: `587843a3cf5a1e1c10ab54866a4484dc2748feb6`.
- Exact-head CI `49033611763` passed on that SHA.
- Recent Actions listing returned 56 runs; no Pages `workflow_dispatch` run was present.
- Pages workflow `.github/workflows/pages.yml` is active and manual-dispatch deploy job is gated to main.
- Repository metadata still returned `has_pages: false`; public URL response could not be verified.
- The seven operating documents were read before changes.

## PR #5 implementation (merged and exact-head CI green)
- PR #5 final feature HEAD `b6a1c9dd783458a8c506ee24cc3ac2bfa481721b`; exact-head CI `49036149173` passed: npm ci, build, Vitest 20/20, Node room tests 5/5.
- Pages PR build `49036050375` passed artifact upload; deploy skipped for pull_request.
- TV can create a six-character LAN room; phones can enter the code and connect over same-origin WebSocket.
- BroadcastChannel preview and LAN mode are explicitly separated. Reconnect/rejoin and bounded duplicate event handling are implemented.
- Motion is opt-in; touch fallback remains available and tested.

## Current implementation on main
- TV room creation and six-character room code display; smartphone manual room-code entry and LAN join.
- Explicitly separated same-device BroadcastChannel preview and cross-device LAN WebSocket mode.
- Bounded exponential reconnect/rejoin; server acknowledgements; bounded event ID deduplication in the room and TV UI.
- Touch remains available when motion is denied or unsupported; motion permission is opt-in.

## Current implementation in this cycle
- Optional Node.js LAN host prototype serves `dist` and a WebSocket room relay. PR #4 exact-head SHA `b054405d2b4225b89ba246704b173ee4bde0fc88` CI run `49034852284` passed.
- Room relay allows one TV plus up to eight controllers, validates room IDs and roll payloads, limits message size/rate, and removes empty rooms.
- Added deterministic tests for room joins, duplicate TV, capacity, relay validation, cleanup, touch fallback, and browser motion permission grant/denial/unavailable branches. Final exact-head CI: Vitest 16/16 and Node room tests 4/4 passed.
- PR Pages artifact build run `49034852278` passed; deploy job skipped for pull_request.
- BroadcastChannel remains same-device/same-browser-profile only; LAN relay is a separate prototype and is not yet wired to the browser UI.
- Added `ws` as a direct runtime dependency using the already locked version.

## Not yet verified
- Browser UI integration is merged on main; physical hardware/network verification remains outstanding.
- Actual Pages deployment, returned `page_url`, and public URL response.
- PC/NAS startup on real hardware, phone/TV network reachability, browser UI integration, QR pairing, TLS, motion permissions on real devices, reconnect and latency.
- Secure-context behavior for device motion over plain HTTP LAN varies by browser; touch fallback is tested at the pure logic level only.
