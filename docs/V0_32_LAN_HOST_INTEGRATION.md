# v0.32 — Real LAN host integration gate (Issue #26)

**Safety gate: Pattern Recall LAN is explicitly rejected and remains disconnected.** The production host currently serves the existing bowling relay only.

## Live baseline and implementation branch

- Baseline main at cycle start: `a418b98436f98392343dcdd5bff4c2517824c202`.
- Baseline push CI: run `49105584490` succeeded; npm install, production build, and npm tests all completed successfully.
- Feature branch: `feat/v0.32-real-lan-host-integration`.
- Existing v0.31 design: `MULTI_GAME_CHECKPOINT_LAN_CONTRACT.md`.

## Real host security

- The host generates a 256-bit random TV bootstrap credential in memory at startup, prints it once to the local host console, and expires it after eight hours. It is not stored in checkpoint or restore history.
- TV join requires that credential; a room code or `role: tv` claim is not proof of ownership. Only one TV socket may own a room.
- TV browser prompts for the console credential and reuses it only in that LanClient instance for reconnect.
- WebSocket upgrade requires an exact serialized HTTP(S) Origin from `WII_PARTY_HOME_ALLOWED_ORIGINS`; absent, `null`, malformed, suffix-matched, and unlisted origins are rejected. Defaults permit loopback only. LAN deployments must explicitly configure the browser's exact origin.
- Controller actor ID, room, player slot, and session generation are derived from the server's private socket membership. Client identity/role/slot/room overrides are rejected. Reconnect advances a generation; stale close callbacks cannot disconnect the replacement session.

## Process lock and checkpoint compatibility

- `lan-host.mjs` acquires an exclusive `.wii-party-home-host.lock` in the checkpoint directory before reading the checkpoint. Contention fails startup.
- Lock records contain PID, hostname, start time, and a random ownership token. Release removes only the lock owned by the current process.
- Stale locks are never removed automatically. Recovery is manual only after verifying the prior host is stopped; this avoids PID-reuse and cross-host false assumptions.
- Schema-v1 load/write remains compatible and unchanged in format.
- Schema-v2 read is validated and projects the bowling game into the existing RoomRegistry view. Bowling writes update only the bowling game while preserving other game entries.
- Schema-v1 to v2 writes require explicit `saveMultiGame(..., { explicitOptIn: true })`, full legacy registry validation, a matching source digest, and an exact bowling projection. The original v1 bytes are copied to a digest-named preservation file before replacement.
- A fresh v1 writer refuses to overwrite an existing v2 checkpoint. Unknown or invalid formats fail closed.
- The restore-history JSONL path is not rewritten or compacted. Tests compare its bytes across the v1-to-v2 conversion.

## Outbox and recovery evidence

- Existing bowling host flow persists pending roll before forwarding to TV and persists committed state/revision before broadcasting to controllers.
- The multi-game checkpoint store supports fsync-backed pending and committed v2 snapshots. Node tests inject failures before committed persistence and after committed persistence/before broadcast, then restart from disk.
- Post-commit replay broadcasts/acks the persisted revision without reapplying the transition.
- Pattern Recall action messages receive `pattern_recall_lan_disabled`; no Pattern Recall state transition or network integration is enabled in this change.

## Regression tests

- Real HTTP/WebSocket upgrade tests for absent/unlisted Origin, TV credential acceptance/rejection/expiry, duplicate TV, controller reconnect generation, membership-derived actor fields, spoofed identity rejection, and Pattern Recall disabled response.
- RoomRegistry tests for pending-persist-before-forward and committed-persist-before-broadcast.
- Checkpoint tests for schema-v1 immutable bytes, explicit v2 migration, v2 dual-reader projection, preservation of Pattern Recall game data during bowling writes, downgrade rejection, and restore-history byte preservation.
- Filesystem-backed outbox tests for pending replay and committed notification replay without duplicate apply.
- Host security tests for token entropy/lifetime, exact Origin parsing, lock contention, ownership-safe release, and manual stale-lock policy.

## Remaining acceptance gates

- Exact-head PR CI must pass on the final feature HEAD.
- Pages artifact generation, live Pages deployment, and physical PC/NAS/TV/phone compatibility remain separate evidence gates.
- Pattern Recall LAN remains disabled even if the contract suite passes; enabling it requires a separately reviewed host protocol that uses the durable v2 game entry and server membership, plus final exact-head CI.
- Free/local only. No paid service, cloud relay, persistent host credential, local-device access, or external contact.


## Pattern Recall outbox transport integration (disabled in production)
- `PatternRecallOutbox` is wired into the real WebSocket host and resolves actor/room/slot/session only through `RoomRegistry.getActor(socket)`.
- In an enabled test harness, the action flow is: stage with server-derived identity/fingerprint -> fsync pending v2 snapshot -> deterministic injected reducer -> fsync committed state/revision/event ledger -> TV broadcast -> controller ack.
- Controller reconnect processes a durable pending action; after commit-before-broadcast failure, reconnect replays the committed snapshot without reapplying the action. The real WebSocket integration test injects crashes after apply and after commit and checks one committed transition.
- Production `lan-host.mjs` constructs the outbox with `enabled: false` and no reducer. Pattern Recall actions are rejected until the actual game-engine reducer and user-facing protocol are separately wired and reviewed. Test reducer injection is not production enablement.
