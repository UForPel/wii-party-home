# Project Status

Updated: 2026-12-13

## Verified
- Public repository: `UForPel/wii-party-home`.
- Base main HEAD at cycle start: `b3c4be325358353cbdef08bfda30a0cdabef8169`.
- PR #1 remains merged; main bowling CI previously passed 10/10.
- PR #3 final candidate head before this documentation refresh: `5d3bbc006247eb204ceef4b68513d03f7a903988`.
- Lockfile generation committed `package-lock.json` as `github-actions[bot]` commit `48e80f75ed4d6a1be2874b5122d689693c8d0fed`.
- `package-lock.json` is lockfileVersion 3, 131,357 bytes, generated from current package.json using Node 22 / npm 10 with lifecycle scripts disabled.
- Exact-head CI run `49033308170` passed: `npm ci --no-audit --no-fund`, production build, and tests.
- Exact-head Pages build run `49033308171` passed `npm ci`, production build, and Pages artifact upload. Deployment was skipped on pull_request as designed.
- Final CI workflow is read-only and uses `npm ci` plus npm cache.
- Added `.github/workflows/pages.yml`; it builds on PR and deploys only on manual workflow_dispatch from main.

## Important boundaries
- BroadcastChannel connects tabs only in the same device/browser profile; it is not cross-device multiplayer.
- GitHub Pages hosts static files and cannot act as a WebSocket signaling/game server.
- Preferred local multiplayer experiment is an optional existing PC/NAS on the home LAN serving the app and a WebSocket room relay. This avoids required cloud runtime but requires an always-on local host and real TV/phone browser testing.
- WebRTC DataChannel is a possible direct peer transport, but requires out-of-band signaling; QR-only exchange is awkward on TVs without cameras. It remains experimental, not implemented.

## Not yet verified / blocked
- GitHub Pages is not yet enabled/configured. The first `configure-pages` attempt failed with `Get Pages site failed` / `Not Found`; no public deployment or site URL is verified.
- `actions/configure-pages` documents that automatic enablement requires a token other than `GITHUB_TOKEN`; the connected GitHub integration exposes no Pages settings mutation or dedicated PAT/App token. User must set repository Settings -> Pages -> Source to GitHub Actions, then manually run the Pages workflow on main.
- Main CI after merging this PR remains pending.
- Actual Samsung/LG/KT Genie TV compatibility, physical motion input, local-host networking, and cross-device reconnect remain untested.
- Repository-wide Actions history: available integration supports commit-specific run lookup, not complete repository-wide listing.
- Permanent free-tier quotas/availability are not guaranteed.

## Current milestone
Reproducible npm install and PR build verification are complete. PR #3 awaits merge; GitHub Pages needs one repository setting action before its manual deployment can be run and verified.
