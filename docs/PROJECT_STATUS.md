# Project Status

Updated: 2026-12-13

## Verified on current main
- PR #4 merged by squash as `0d4ec77297bc34b81cacbb2abd8525868e69a231`.
- Main exact-head CI run `49034996943` passed on the merge commit.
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

## Current implementation in this cycle
- Optional Node.js LAN host prototype serves `dist` and a WebSocket room relay. PR #4 exact-head SHA `b054405d2b4225b89ba246704b173ee4bde0fc88` CI run `49034852284` passed.
- Room relay allows one TV plus up to eight controllers, validates room IDs and roll payloads, limits message size/rate, and removes empty rooms.
- Added deterministic tests for room joins, duplicate TV, capacity, relay validation, cleanup, touch fallback, and browser motion permission grant/denial/unavailable branches. Final exact-head CI: Vitest 16/16 and Node room tests 4/4 passed.
- PR Pages artifact build run `49034852278` passed; deploy job skipped for pull_request.
- BroadcastChannel remains same-device/same-browser-profile only; LAN relay is a separate prototype and is not yet wired to the browser UI.
- Added `ws` as a direct runtime dependency using the already locked version.

## Not yet verified
- Browser UI integration and hardware verification remain outstanding.
- Actual Pages deployment, returned `page_url`, and public URL response.
- PC/NAS startup on real hardware, phone/TV network reachability, browser UI integration, QR pairing, TLS, motion permissions on real devices, reconnect and latency.
- Secure-context behavior for device motion over plain HTTP LAN varies by browser; touch fallback is tested at the pure logic level only.
