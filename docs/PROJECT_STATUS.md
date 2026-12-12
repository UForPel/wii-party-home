# Project Status

Updated: 2026-12-13

## Verified before this cycle
- Public repository exists: `UForPel/wii-party-home`.
- Base HEAD: `52737a52bf0c49158469eded8a84c4fd7b3118fe`.
- Open PR search returned none.
- Exact-head CI run `49029497031` failed at `actions/setup-node@v4`: npm cache was enabled without a committed lockfile. Build and tests were skipped.

## Implemented in this cycle
- Ten-frame bowling engine with strike/spare bonuses, tenth-frame bonus balls, multi-player frame progression, and expanded tests.
- Separate TV and controller query-string views.
- Touch input and optional DeviceMotion input with listener cleanup.
- BroadcastChannel preview bridge for same-device/same-browser-profile tabs only.
- CI no longer requires an npm lockfile for cache setup.

## Not yet verified
- Exact-head CI for this cycle.
- Local npm install, tests, and production build (execution environment cannot resolve GitHub/npm hosts).
- GitHub Pages configuration/deployment and public URL.
- Real Samsung/LG/KT Genie TV compatibility and physical-device motion behavior.
- Cross-device controller transport, QR pairing, reconnect, and participant capacity.
- Permanent availability of free hosting quotas.

## Current milestone
Playable ten-frame rules engine and separated UI previews. Cross-device multiplayer and Pages deployment remain pending.
