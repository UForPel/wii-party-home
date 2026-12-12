# Project Status

Updated: 2026-12-13

## Verified
- Public repository: `UForPel/wii-party-home`.
- PR #1 merged into `main`; merge commit: `2dfd507fae99aa8c6034c9e81e24b197feb2a26f`.
- Main push CI run `49031341269` completed successfully on the merge commit.
- `npm install --no-audit --no-fund`: passed.
- `npm run build`: passed.
- `npm test`: passed, 10/10 tests.
- Ten-frame bowling engine covers strike/spare bonuses, tenth-frame bonus rolls, multi-player frame progression, and game completion.
- TV and controller interfaces are separated with `?screen=tv` and `?screen=controller`.
- Touch controls remain available; optional DeviceMotion permission is guarded and event listeners are cleaned up.

## Important boundary
- BroadcastChannel connects tabs only in the same device/browser profile. It is a local preview bridge, not cross-device smartphone-to-TV multiplayer.
- QR pairing, room authority, network transport, reconnect, and participant capacity are not implemented.

## Not yet verified
- GitHub Pages configuration/deployment and public URL.
- Real Samsung/LG/KT Genie TV compatibility and physical-device motion behavior.
- Cross-device controller transport and local-network reliability.
- Repository-wide Actions history: available integration supports exact-commit run lookup, not listing all workflow runs.
- Permanent availability of free hosting quotas.

## Current milestone
Playable ten-frame bowling in a static browser app; PR #1 merged and main CI green. Free Pages deployment and real cross-device play remain next.
