# Pattern Recall LAN boundary review — v0.30

**Decision: do not connect Pattern Recall to the existing LAN relay.** The current relay and checkpoint contract is bowling-specific. Pattern Recall can be given a deterministic, TV-authoritative command reducer, but a real socket adapter, schema migration, and authentication improvements require a separate reviewed change. The reducer added in this cycle is deliberately pure and is not imported by `LanClient`, `RoomRegistry`, or `lan-host.mjs`.

## Existing trust and authority model

- The TV is the application-level authority for player-slot assignment and game-state revision. The server routes controller intents only to the TV and accepts state sync only from the socket that joined with role `tv`.
- The host does **not** authenticate the TV role. A socket can claim `role: "tv"` when no TV is connected, provided it knows the room code. First-join ownership is not a cryptographic credential.
- Room codes are pairing convenience, not authentication. Plain HTTP LAN mode uses `ws:`; the host does not provide TLS or user accounts. Use only a trusted private network; do not expose the port to the internet.
- Controller IDs are anonymous browser-localStorage identifiers supplied by the client. They are identity labels, not secrets or proof of device ownership. A duplicate live ID is rejected, but a disconnected ID can reconnect and claim its saved slot.
- The server does not validate the WebSocket `Origin` header in its upgrade handler. This remains part of the untrusted-LAN/browser-origin boundary; do not assume the room code provides CSRF protection.
- The server enforces a 1 KiB WebSocket payload cap, disables per-message compression, and limits each socket to 20 messages per one-second window. These are resource bounds, not authentication.
- A single LAN host process per checkpoint directory is an operational rule; the current checkpoint store does not acquire a cross-process lock.

## Threat / boundary matrix

| Area | Existing enforcement | Remaining boundary / risk | v0.30 decision |
|---|---|---|---|
| TV role | One active TV socket per room; host commands accepted only from that socket | No TV credential; first socket knowing room code can claim TV role | Do not widen role or claim strong authentication |
| Room pairing | Room code syntax and room existence | Code is a bearer pairing value, not user/device authentication; no TLS on plain LAN | Trusted private LAN only; future auth review separate |
| Controller identity | Stable localStorage ID; duplicate simultaneous live ID rejected; slot is server-assigned | ID is client-supplied and not cryptographic; disconnected ID can be reclaimed | Treat ID as routing identity only |
| Turn ownership | Controller slot must equal authoritative `state.activePlayer` | Existing rule is bowling-shaped; Pattern Recall needs explicit phase and player-turn checks | Pure reducer validates actor ID + slot + active player |
| Message validation | JSON parsing, 1 KiB payload cap, event-ID and pin bounds, 20 msg/s/socket | Host state sync is structurally validated as bowling state, not independently recomputed from roll history | Keep Pattern Recall off current server path |
| Duplicate events | Event IDs stored in a 512-entry Set; duplicates inside retained window return duplicate | Old IDs are evicted; bounded dedupe is not permanent replay protection | New reducer keeps a 512-entry processed-event ledger and binds ID to command fingerprint |
| Concurrent actions | One `pendingRoll`; further rolls rejected until matching host sync | Only one bowling roll shape exists | New reducer stages one pending action and rejects competing commands |
| Revision / stale sync | Host sync must be exactly current revision + 1; pending roll requires matching `appliedEventId` | No Pattern Recall phase/turn schema; state is trusted from TV client | New reducer checks expected revision and increments exactly once |
| Pending outbox | Pending roll checkpointed before forwarding; TV clears it only with matching revision + event ID | Outbox is `pendingRoll`, not a general game action | New reducer models a pending action; caller contract requires persist-before-apply and persist-before-broadcast |
| Reconnect | TV rejoins saved room; controllers reuse localStorage ID; server restores slots/state/pending roll | Identity is not proof; controller input itself is not durably queued by browser client | New reducer returns state/revision/pending action for reconciliation; no socket retry logic added |
| Checkpoint | Schema v1, SHA-256 integrity checksum, 8 MB cap, temp-file + fsync + rename; invalid files quarantined | Checksum detects accidental/tampered bytes only if attacker cannot rewrite checksum too; bowling-only validator | No schema v1 edits or migration in this cycle |
| Restore history | Separate append-only JSONL hash chain; verification/recovery CLI; indefinite retention | Local file is not tamper-proof against an actor who can rewrite it | No restore-history files touched |
| Process ownership | Docs require one host process per data directory | No inter-process lock is acquired | Keep operational restriction; do not claim lock enforcement |
| Free/local | Static app and optional local Node/WebSocket host | Host is manually run on local PC/NAS | No paid service, relay, cloud, secret, or new runtime service |

## Pattern Recall contract added in this cycle

`src/network/pattern-recall-authority.ts` is a pure state/revision reducer, not a LAN transport:

1. Create a snapshot from the deterministic Pattern Recall engine and a complete slot-to-controller-ID map.
2. Validate a command's event ID, action shape, actor ID, assigned slot, active player, and exact expected revision.
3. Stage one pending action. The caller **must durably persist this staged snapshot before applying/forwarding** it.
4. Commit the pending action through the existing pure game engine, add a fingerprint-bound processed-event record, increment revision exactly once, and clear the pending action.
5. The caller **must durably persist the committed snapshot before broadcasting state/acknowledgement**.
6. After reconnect, provide the authoritative state, revision, and pending action. A pending action can be deterministically committed once; a previously committed event ID returns duplicate without scoring again.

The snapshot is a proposed v1 in-memory/checkpoint shape for contract tests only. It is **not** added to the production checkpoint schema and has no file I/O, socket access, identity authentication, encryption, or cross-process locking. The future adapter must derive `actorId` from trusted server-side connection membership; it must never trust an `actorId` supplied in a controller payload.

## Tests added

- Deterministic command-log replay.
- Forged slot and out-of-turn rejection.
- Stale revision rejection.
- Duplicate event suppression and event-ID/payload conflict rejection.
- Concurrent/in-flight command rejection.
- Pending action serialization/reconnect/recovery and exactly-once scoring.
- Invalid snapshot rejection.
- Full-turn replay after restart without duplicate score.
- Malformed actor/tile rejection without state mutation.

These tests prove the pure reducer contract only. They do not prove WebSocket authentication, real PC/NAS filesystem durability, cross-process locking, real network reconnect, power-loss behavior, or physical-device compatibility.

## Required before any future LAN integration

- Resolve TV role ownership/authentication and WebSocket origin policy without weakening existing restrictions.
- Design an explicit versioned multi-game checkpoint envelope and migration; preserve existing bowling schema-v1 restore compatibility.
- Define durable outbox ordering and replay/ack protocol for Pattern Recall; test crashes at each persistence/broadcast boundary.
- Define event-ID retention and stale replay policy beyond the bounded cache.
- Add real RoomRegistry/host integration tests before enabling any Pattern Recall message type.
- Prove bowling behavior and append-only restore history remain unchanged.
- Keep Pattern Recall same-device-only if any invariant cannot be proven.
# Pattern Recall LAN boundary review — v0.30

**Decision: do not connect Pattern Recall to the existing LAN relay.** The current relay and checkpoint contract is bowling-specific. Pattern Recall can be given a deterministic, TV-authoritative command reducer, but a real socket adapter, schema migration, and authentication improvements require a separate reviewed change. The reducer added in this cycle is deliberately pure and is not imported by `LanClient`, `RoomRegistry`, or `lan-host.mjs`.

## Existing trust and authority model

- The TV is the application-level authority for player-slot assignment and game-state revision. The server routes controller intents only to the TV and accepts state sync only from the socket that joined with role `tv`.
- The host does **not** authenticate the TV role. A socket can claim `role: "tv"` when no TV is connected, provided it knows the room code. First-join ownership is not a cryptographic credential.
- Room codes are pairing convenience, not authentication. Plain HTTP LAN mode uses `ws:`; the host does not provide TLS or user accounts. Use only a trusted private network; do not expose the port to the internet.
- Controller IDs are anonymous browser-localStorage identifiers supplied by the client. They are identity labels, not secrets or proof of device ownership. A duplicate live ID is rejected, but a disconnected ID can reconnect and claim its saved slot.
- The server does not validate the WebSocket `Origin` header in its upgrade handler. This remains part of the untrusted-LAN/browser-origin boundary; do not assume the room code provides CSRF protection.
- The server enforces a 1 KiB WebSocket payload cap, disables per-message compression, and limits each socket to 20 messages per one-second window. These are resource bounds, not authentication.
- A single LAN host process per checkpoint directory is an operational rule; the current checkpoint store does not acquire a cross-process lock.

## Threat / boundary matrix

| Area | Existing enforcement | Remaining boundary / risk | v0.30 decision |
|---|---|---|---|
| TV role | One active TV socket per room; host commands accepted only from that socket | No TV credential; first socket knowing room code can claim TV role | Do not widen role or claim strong authentication |
| Room pairing | Room code syntax and room existence | Code is a bearer pairing value, not user/device authentication; no TLS on plain LAN | Trusted private LAN only; future auth review separate |
| Controller identity | Stable localStorage ID; duplicate simultaneous live ID rejected; slot is server-assigned | ID is client-supplied and not cryptographic; disconnected ID can be reclaimed | Treat ID as routing identity only |
| Turn ownership | Controller slot must equal authoritative `state.activePlayer` | Existing rule is bowling-shaped; Pattern Recall needs explicit phase and player-turn checks | Pure reducer validates actor ID + slot + active player |
| Message validation | JSON parsing, 1 KiB payload cap, event-ID and pin bounds, 20 msg/s/socket | Host state sync is structurally validated as bowling state, not independently recomputed from roll history | Keep Pattern Recall off current server path |
| Duplicate events | Event IDs stored in a 512-entry Set; duplicates inside retained window return duplicate | Old IDs are evicted; bounded dedupe is not permanent replay protection | New reducer keeps a 512-entry processed-event ledger and binds ID to command fingerprint |
| Concurrent actions | One `pendingRoll`; further rolls rejected until matching host sync | Only one bowling roll shape exists | New reducer stages one pending action and rejects competing commands |
| Revision / stale sync | Host sync must be exactly current revision + 1; pending roll requires matching `appliedEventId` | No Pattern Recall phase/turn schema; state is trusted from TV client | New reducer checks expected revision and increments exactly once |
| Pending outbox | Pending roll checkpointed before forwarding; TV clears it only with matching revision + event ID | Outbox is `pendingRoll`, not a general game action | New reducer models a pending action; caller contract requires persist-before-apply and persist-before-broadcast |
| Reconnect | TV rejoins saved room; controllers reuse localStorage ID; server restores slots/state/pending roll | Identity is not proof; controller input itself is not durably queued by browser client | New reducer returns state/revision/pending action for reconciliation; no socket retry logic added |
| Checkpoint | Schema v1, SHA-256 integrity checksum, 8 MB cap, temp-file + fsync + rename; invalid files quarantined | Checksum detects accidental/tampered bytes only if attacker cannot rewrite checksum too; bowling-only validator | No schema v1 edits or migration in this cycle |
| Restore history | Separate append-only JSONL hash chain; verification/recovery CLI; indefinite retention | Local file is not tamper-proof against an actor who can rewrite it | No restore-history files touched |
| Process ownership | Docs require one host process per data directory | No inter-process lock is acquired | Keep operational restriction; do not claim lock enforcement |
| Free/local | Static app and optional local Node/WebSocket host | Host is manually run on local PC/NAS | No paid service, relay, cloud, secret, or new runtime service |

## Pattern Recall contract added in this cycle

`src/network/pattern-recall-authority.ts` is a pure state/revision reducer, not a LAN transport:

1. Create a snapshot from the deterministic Pattern Recall engine and a complete slot-to-controller-ID map.
2. Validate a command's event ID, action shape, actor ID, assigned slot, active player, and exact expected revision.
3. Stage one pending action. The caller **must durably persist this staged snapshot before applying/forwarding** it.
4. Commit the pending action through the existing pure game engine, add a fingerprint-bound processed-event record, increment revision exactly once, and clear the pending action.
5. The caller **must durably persist the committed snapshot before broadcasting state/acknowledgement**.
6. After reconnect, provide the authoritative state, revision, and pending action. A pending action can be deterministically committed once; a previously committed event ID returns duplicate without scoring again.

The snapshot is a proposed v1 in-memory/checkpoint shape for contract tests only. It is **not** added to the production checkpoint schema and has no file I/O, socket access, identity authentication, encryption, or cross-process locking.

## Tests added

- Deterministic command-log replay.
- Forged slot and out-of-turn rejection.
- Stale revision rejection.
- Duplicate event suppression and event-ID/payload conflict rejection.
- Concurrent/in-flight command rejection.
- Pending action serialization/reconnect/recovery and exactly-once scoring.
- Invalid snapshot rejection.
- Full-turn replay after restart without duplicate score.
- Malformed actor/tile rejection without state mutation.

These tests prove the pure reducer contract only. They do not prove WebSocket authentication, real PC/NAS filesystem durability, cross-process locking, real network reconnect, power-loss behavior, or physical-device compatibility.

## Required before any future LAN integration

- Resolve TV role ownership/authentication and WebSocket origin policy without weakening existing restrictions.
- Design an explicit versioned multi-game checkpoint envelope and migration; preserve existing bowling schema-v1 restore compatibility.
- Define durable outbox ordering and replay/ack protocol for Pattern Recall; test crashes at each persistence/broadcast boundary.
- Define event-ID retention and stale replay policy beyond the bounded cache.
- Add real RoomRegistry/host integration tests before enabling any Pattern Recall message type.
- Prove bowling behavior and append-only restore history remain unchanged.
- Keep Pattern Recall same-device-only if any invariant cannot be proven.
