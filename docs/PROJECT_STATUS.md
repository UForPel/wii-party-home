# Project Status

Updated: 2026-12-13

## Verified
- Public repository: `UForPel/wii-party-home`.
- Base main HEAD at cycle start: `b3c4be325358353cbdef08bfda30a0cdabef8169`.
- PR #1 remains merged; main bowling CI previously passed 10/10.
- PR #3 lockfile-bootstrap run `49033014870` completed successfully on initial PR head `78ddf9bd2dbd11b53e633379be709692a953c4d3`.
- Lockfile generation job passed and committed `package-lock.json` as `github-actions[bot]` commit `48e80f75ed4d6a1be2874b5122d689693c8d0fed`.
- `package-lock.json` is lockfileVersion 3, 131,357 bytes, and was generated from current package.json using npm 10 / Node 22 with lifecycle scripts disabled.
- The bootstrap PR run's verify job passed `npm install`, `npm run build`, and `npm test`.
- CI has now been changed to read-only `npm ci --no-audit --no-fund`; this final workflow change still needs exact-head CI evidence.
- Added `.github/workflows/pages.yml` for static GitHub Pages build/deploy, with deploy gated to pushes on main.

## Important boundaries
- BroadcastChannel connects tabs only in the same device/browser profile; it is not cross-device multiplayer.
- GitHub Pages hosts static files and cannot act as a WebSocket signaling/game server.
- Preferred local multiplayer design is an optional LAN host (existing PC/NAS) serving the app and a WebSocket room relay on the same home network. No cloud runtime or paid service is required, but this requires an always-on local host and TV/phone browser compatibility testing.
- WebRTC DataChannel is a possible direct peer transport, but requires signaling exchange; QR-only two-way signaling may be awkward on TVs without cameras. Treat as an experiment, not a committed implementation.

## Not yet verified
- Exact-head CI for the final `npm ci` workflow and lockfile commit.
- GitHub Pages repository setting/source, deployment run, and public URL. The available GitHub integration does not expose Pages settings; direct public endpoint checks did not return a verifiable site.
- Actual Samsung/LG/KT Genie TV browser compatibility, physical motion input, local-host networking, and cross-device reconnection.
- Repository-wide Actions history: available integration supports commit-specific run lookup, not a complete repository-wide run listing.
- Permanent free-tier quotas or availability.

## Current milestone
Lockfile committed and Pages workflow authored. PR #3 remains open while exact-head `npm ci` and Pages deployment are verified.
