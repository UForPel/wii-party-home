# Project Status

Updated: 2026-12-13

## Verified on main
- Public repository: `UForPel/wii-party-home`.
- PR #1 (bowling) and PR #3 (reproducible install / Pages workflow) are merged.
- PR #3 squash merge commit: `9ea4701b0ab2e9212cb5e7353962f78da247e509`.
- Main push CI run `49033466916` passed on the merge commit.
- Latest full main verification before this status refresh: commit `8353bdc047e4badcb04feb9700bb720d99ca3fce`, CI run `49033547141` passed.
- `package-lock.json` is committed (lockfileVersion 3, 131,357 bytes).
- CI uses read-only permissions, npm cache, and `npm ci --no-audit --no-fund`.
- PR exact-head CI `49033408885`: npm ci, production build, tests passed.
- PR exact-head Pages build `49033408874`: npm ci, production build, Pages artifact upload passed; deployment skipped for pull_request.
- Ten-frame bowling remains implemented and previously passed 10/10 tests.
- TV/controller screens are separate; BroadcastChannel is explicitly same-device/same-browser-profile preview only.
- Open PR search after merge: 0.

## Important boundaries
- GitHub Pages is static hosting only, not a WebSocket or realtime multiplayer server.
- Preferred no-cloud multiplayer experiment: optional existing PC/NAS on the home LAN serves the app and a WebSocket room relay. This requires an always-on local host and physical TV/phone testing.
- WebRTC DataChannel is a later experiment requiring out-of-band offer/answer and ICE signaling; QR-only signaling is awkward on TVs without cameras.

## Not yet verified / blocked
- GitHub Pages site is not yet enabled/configured. Initial `actions/configure-pages@v5` probe run `49033216783` returned `Get Pages site failed` / `Not Found`.
- Repository owner must set Settings -> Pages -> Build and deployment -> Source = GitHub Actions, then manually run Actions -> Deploy GitHub Pages on main. No suitable Pages settings mutation action or non-GITHUB_TOKEN Pages-enablement token is available in the connected integration.
- No deployment `page_url` or publicly reachable Pages site is verified.
- Real Samsung/LG/KT Genie TV compatibility, physical motion input, local-host networking, cross-device pairing/reconnect, and participant capacity remain untested.
- Complete repository-wide Actions history cannot be listed by the available integration; exact commit runs were checked.
- Permanent free-tier quotas/availability are not guaranteed.

## Current milestone
Playable ten-frame bowling and reproducible npm CI are merged and green. Static Pages workflow is ready for manual deployment after the single Pages source setting is enabled. Cross-device multiplayer remains design-only.
