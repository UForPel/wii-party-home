# Project Status

Updated: 2026-12-13

## Verified before this cycle
- Public repository exists: `UForPel/wii-party-home`.
- Base main HEAD: `52737a52bf0c49158469eded8a84c4fd7b3118fe`.
- Open PR search before implementation returned none.
- Previous main CI run `49029497031` failed at setup-node because npm cache was configured without a lockfile.

## Implemented in PR #1
- Ten-frame bowling engine with strike/spare bonuses, tenth-frame bonus balls, multi-player frame progression, and deterministic scoring.
- Separate TV and controller query-string screens.
- Touch input and optional DeviceMotion input with listener cleanup and fallback.
- BroadcastChannel bridge for same-device/same-browser-profile preview only; not cross-device multiplayer.
- CI setup no longer requires a committed npm lockfile for caching.
- Multi-file implementation and docs were committed through a single Git tree/commit; subsequent CI fixes are separate focused commits.

## Verified on exact PR head
- PR #1 head: `f43b3c69a386e00469115a4b3a25645e9ef92ae6`.
- GitHub Actions run `49031189372` completed successfully.
- `npm install --no-audit --no-fund`: passed.
- `npm run build`: passed.
- `npm test`: passed, 10/10 tests.
- PR remains open pending final documentation commit and its own exact-head CI.

## Not yet verified
- Main-branch CI after merge.
- GitHub Pages settings/deployment and public URL.
- Full Actions history: the available GitHub integration exposes exact-commit run lookup, not a repository-wide workflow-run listing.
- Real Samsung/LG/KT Genie TV compatibility and physical-device motion behavior.
- Cross-device controller transport, QR pairing, reconnect, and participant capacity.
- Permanent availability of free hosting quotas.

## Current milestone
Ten-frame bowling build/tests pass on PR #1. TV/controller views are split, but cross-device play is not yet connected. Pages deployment is not claimed.
