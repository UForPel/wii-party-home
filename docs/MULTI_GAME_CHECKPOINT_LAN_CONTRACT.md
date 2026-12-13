# v0.31 — Multi-game checkpoint and LAN trust contract (Issue #23)

**Gate: Pattern Recall remains disconnected from LAN.** This document defines the design and test contract only. It does not change `lan-host.mjs`, `RoomRegistry`, `LanClient`, `CheckpointStore`, or restore-history behavior.

## Checkpoint compatibility

- Existing production checkpoint schema v1 remains the canonical bowling format: `{ schemaVersion: 1, savedAt, rooms, checksum }`. Its checksum inputs, room fields, pendingRoll semantics, validator, atomic write path, and quarantine behavior are unchanged.
- Schema v2 is a separate checksummed envelope, not an in-place reinterpretation of v1. It retains `savedAt` and a SHA-256 checksum over the canonical payload, and uses per-room `games[]` entries keyed by `gameId`, each with its own `gameSchemaVersion`, state, monotonic revision, pending action, and fingerprint-bound processed-event ledger.
- v1 is always readable through the existing v1 reader. A v1-to-v2 adapter is explicit, copy-only, validates the full legacy envelope/checksum, and produces a new checksummed object; it never overwrites or deletes the original v1 bytes. The wrapper records the source digest. Because v1 `seenEvents` contains both completed and currently pending IDs but has no per-event fingerprint/revision, the adapter preserves it as opaque `legacyEventIds` and does not fabricate processed-event metadata. Rollback is simply continued use of the untouched v1 file.
- Do not deploy v2 until a future integration includes a dual-reader, explicit opt-in writer, backup-before-upgrade, byte-for-byte v1 fixture preservation, v2 round-trip, downgrade/unknown-game rejection, and interrupted-write recovery tests. No automatic migration is permitted.
- Bowling remains gameId `bowling`; its scoring authority remains `scoreRolls`. Pattern Recall is gameId `pattern-recall`; no state is routed through bowling `validBowlingState` or `pendingRoll`.

## TV host authentication and WebSocket Origin

- Room code and controller localStorage ID are pairing/routing labels only. A claimed `role: "tv"` is never proof of host ownership.
- Future host startup must create a short-lived, high-entropy pairing credential on the local host, deliver it only through the owner's local console/bootstrap flow, bind it to one room/TV session, compare it in constant time, expire it, and invalidate it on host shutdown/replacement. Do not commit it, persist it in checkpoint/history, or send it to controller peers.
- Browser WebSocket upgrade must reject absent, `null`, malformed, and unlisted Origin values. Compare the exact serialized origin (scheme + host + port) against a bounded explicit allowlist; do not use suffix, substring, wildcard, or reflected-origin checks. Non-browser clients require a separate explicitly enabled local policy, not an Origin bypass.
- This is not internet authentication or TLS. Continue trusted-private-LAN-only operation; do not expose plain `ws:` to the internet. No cloud identity, paid service, account, or remote relay.

## Server-derived actor identity

- On successful controller join, the host stores `socket -> { roomCode, role, participantId, playerSlot, sessionGeneration }` in its private membership map.
- For every action, derive `actorId`, `playerSlot`, and room from that map. Ignore/reject client-supplied `actorId`, `playerSlot`, role, or room overrides after join.
- Reconnect creates a new socket membership after the prior socket is removed. A stale socket/session generation cannot act. A disconnected localStorage ID is still only a routing key; credential proof is a separate join step.

## Durable pending-action outbox

Required order (adapter must await durable fsync-backed persistence):

1. Validate command against server membership, active player, phase, and exact expected revision; bind event ID to a canonical fingerprint.
2. Persist `pendingAction` and its fingerprint before any game transition, forwarding, or positive acknowledgement.
3. Apply the deterministic pure Pattern Recall transition exactly once in memory.
4. Persist committed state, revision + 1, cleared pending action, and processed-event record.
5. Broadcast committed state/revision to peers.
6. Send acknowledgement only after the committed checkpoint is durable and the authoritative broadcast has been attempted.

Crash/replay behavior:
- Before step 2 completes: no acceptance; client may retry.
- After step 2 but before step 4: startup/reconnect replays the persisted pending action through the pure reducer. A repeated event ID with same fingerprint resumes; different fingerprint rejects.
- After step 4 but before step 5/6: never re-apply. Re-send committed state and acknowledgement from the persisted processed-event ledger.
- During/after step 5: broadcast is at-least-once; clients reconcile by monotonic revision and event ID. Ack is idempotent.
- Acknowledgement is not a substitute for durable commit. A duplicate event within retention returns the original committed revision and does not score again. Retention expiry must be coupled to a persisted checkpoint epoch/compaction policy; never silently accept a stale replay solely because its ID was evicted.

## Process ownership and history

- The current single-process-per-data-directory assumption remains operational guidance, not enforced locking. Before production multi-game writes, add an exclusive OS lock with owner metadata, stale-lock recovery policy, and startup refusal on contention; do not rely on PID existence alone.
- Existing append-only restore-history JSONL is independent of game checkpoints. Never truncate, rewrite, compact, or repurpose it. Any new history event must append a hash-chained record through the existing verified append path.
- No Pattern Recall LAN integration, socket changes, new service, paid dependency, secret storage, device access, or external contact is included in v0.31.

## Regression tests in this design slice

- Schema-v1 fixture is byte-for-byte unchanged by validation and explicit copy-only wrapping.
- Schema-v2 accepts bowling + Pattern Recall entries; duplicate/unknown game IDs reject.
- Origin policy rejects missing/null/malformed/unlisted origins and allows exact allowlist entries only.
- TV credential contract rejects weak/missing/mismatched credentials.
- Actor identity comes only from the server membership map.
- Outbox order is pending persist -> apply -> committed persist -> broadcast -> ack.
- Crash before commit leaves a recoverable pending action; post-commit reconnect replays notification without reapplying.
- Broadcast retry is idempotent by committed revision/event ID.

These are contract tests, not proof of real socket authentication, OS lock behavior, production filesystem crash consistency, hardware compatibility, or LAN integration. Pattern Recall stays same-device-only until separate real-host integration tests pass.
