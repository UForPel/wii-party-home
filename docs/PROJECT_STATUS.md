# Project Status

Updated: 2026-12-13

## Verified baseline before this cycle
- Main HEAD: `c9e264560009dc7cef9a4340d79e2465cb0e90cb`.
- Open PRs: 0.
- Actions listing: 87 runs; latest baseline main CI `49037450288` succeeded.
- All seven operating documents were re-read before implementation.

## LAN host restart recovery (implementation pending CI)
- Local checkpoint schema v1 uses SHA-256 integrity verification, bounded size, restrictive file modes, temporary-file write, fsync, and atomic rename.
- Default path: `.wii-party-home-data/lan-checkpoint.json`; override: `WII_PARTY_HOME_DATA_DIR`.
- Persists room code, anonymous participant identity/name/player slot, authoritative bowling state, monotonic state revision, last 512 event IDs, and pending roll. WebSocket connections always restore as disconnected.
- Controller identity and TV room code use browser localStorage. Identity survives browser restarts in the same profile; clearing site data loses it. A single active controller tab per browser profile is supported.
- Pending rolls are durably recorded before forwarding. On host restart the TV receives the saved base state and pending roll; it replays the roll and sends the matching next revision/appliedEventId. Only then is the pending outbox cleared.
- Stale/out-of-order state syncs are rejected. Explicit room close removes the saved room; ordinary disconnect and process restart preserve it.
- Corrupt/unsupported checkpoints are quarantined; the host starts a clean registry and reports that recovery was rejected instead of partially restoring state.
- BroadcastChannel remains same-device/same-browser-profile preview only; it is not used by LAN recovery.

## Verification pending
- Exact-head PR CI, Pages artifact build, merge, and main CI.
- Physical PC/NAS restart, actual TV/phone browser reconnect, real power-loss and disk-failure behavior remain unverified.
- Checkpoint is local and unencrypted; it is not a backup or authentication system. Only one host process should use a given data directory.
- Pages deployment URL remains unverified; PR artifact build is not a deployment.
