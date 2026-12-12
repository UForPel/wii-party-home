# Project Status

Updated: 2026-12-13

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
- Optional Node.js LAN host prototype serves `dist` and a WebSocket room relay.
- Room relay allows one TV plus up to eight controllers, validates room IDs and roll payloads, limits message size/rate, and removes empty rooms.
- Added deterministic tests for room joins, duplicate TV, capacity, relay validation, cleanup, touch fallback, and browser motion permission grant/denial/unavailable branches.
- First PR CI attempt: npm ci passed; build caught one unused import. Removed it; corrected exact-head CI is pending.
- BroadcastChannel remains same-device/same-browser-profile only; LAN relay is a separate prototype and is not yet wired to the browser UI.
- Added `ws` as a direct runtime dependency using the already locked version.

## Not yet verified
- This branch's GitHub Actions exact-head CI and PR status until workflow completion.
- Actual Pages deployment, returned `page_url`, and public URL response.
- PC/NAS startup on real hardware, phone/TV network reachability, browser UI integration, QR pairing, TLS, motion permissions on real devices, reconnect and latency.
- Secure-context behavior for device motion over plain HTTP LAN varies by browser; touch fallback is tested at the pure logic level only.
