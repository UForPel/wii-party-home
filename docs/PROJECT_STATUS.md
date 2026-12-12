# Project Status

Updated: 2026-12-13

## Latest verified feature merge
- LAN restart recovery PR #7 merged by squash as `1be74cd9cb99361041a13d432fffe160de1191eb`.
- Final PR feature HEAD: `dd71a32e5b17244bb327fee7ccf36c649c008531`.
- PR exact-head CI `49039290902` passed: `npm ci`, TypeScript/Vite production build, Vitest 24/24, Node checkpoint/registry tests 18/18 (42 total).
- PR Pages artifact build `49039290927` passed build and artifact upload; deploy was skipped for `pull_request`.
- Main merge commit CI `49039370801` passed on `1be74cd9cb99361041a13d432fffe160de1191eb`.
- Post-merge Actions listing: 108 runs; open PRs: 0.
- All seven operating documents were reviewed at cycle start; SESSION_LOG, PROJECT_STATUS, ROADMAP, PROJECT_MEMORY, DECISIONS, BUTTONS_AND_ACTIONS, README, and LAN_HOST were updated.

## LAN host checkpoint recovery
- Versioned schema v1 local checkpoint with SHA-256 integrity envelope, 8 MB size bound, restrictive file modes where supported, temporary-file write, file fsync, and atomic rename.
- Default path: `.wii-party-home-data/lan-checkpoint.json`; optional local override: `WII_PARTY_HOME_DATA_DIR`.
- Persists room code, anonymous participant ID/name/player slot, bowling state, monotonic state revision, most recent 512 event IDs, and pending-roll outbox. WebSocket connections always restore as disconnected.
- Controller identity and TV room code use browser localStorage. IDs survive browser restarts in the same profile; clearing site data loses them. One active controller tab per browser profile is supported.
- Pending rolls are durably recorded before relay. After restart, TV receives base state + pending roll; it replays the roll and sends the matching next revision/ `appliedEventId`. Only then does the host clear the outbox and broadcast state.
- Stale/out-of-order state syncs are rejected. Storage failures fail closed; unpersisted rolls are not forwarded. Automatic retry storms are avoided.
- Corrupt/unsupported checkpoints are quarantined; the affected room starts clean with a visible warning rather than partially restoring data.
- Explicit room close removes the room checkpoint. Ordinary disconnect and process restart preserve it.
- BroadcastChannel remains separate and same-device/same-browser-profile only.

## Not yet verified
- Physical PC/NAS restart and TV/phone reconnection; real browser compatibility, firewall/Wi-Fi reachability, latency, motion permission, disk-full and power-loss behavior.
- Checkpoint is local and unencrypted; it is not a backup or authentication system. Use one host process per data directory and a trusted private LAN.
- GitHub Pages deployment URL and public response. PR artifact builds are not deployments.


## Portable LAN checkpoint backup/import (PR pending)
- Local CLI provides export, read-only preview, and import. Portable format v2 uses SHA-256; valid format-v1 backup envelopes migrate in memory to v2. Nested room checkpoint remains schema v1.
- Export refuses to overwrite an existing file or the live checkpoint. Import validates outer/inner checksums, registry schema, participant IDs, slot uniqueness, and pending-roll references before write; verifies the result and restores the original checkpoint on post-write failure.
- Host startup prunes only disconnected rooms older than 30 days without pending rolls. Missing legacy activity timestamps are retained conservatively.
- Exact PR CI and merge status are pending. Physical-device and power-loss tests remain unverified.


## Verification notes
- PR #8 exact-head CI and post-merge validation will be appended after Actions complete. The CLI and automated tests do not substitute for physical PC/NAS + TV + phone testing.
