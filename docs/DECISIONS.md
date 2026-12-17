## 2026-12-14 — v0.43 TV replay and stale-session verification
- An identical replay with the same revision, event ID, and payload is an acknowledgement retry, not a second state application. The UI must resend the acknowledgement after reconnect.
- Only current TV membership may acknowledge/clear `pendingDelivery`; controller sockets are rejected even if their participant identity is current.
- Controller reconnect increments server-issued session generation. The old disconnected socket is closed; accepted actions from the new session record the new generation.
- TV acknowledgement timeout and graceful shutdown must preserve the durable pending marker for same-directory process retry. No checkpoint migration or restore-history retention changes are authorized by this work.

# Decisions

## 2026-12-13 — Project foundation
- Public repository: `UForPel/wii-party-home`.
- Browser-first architecture with React, TypeScript, Vite.
- Smartphone controls support touch first and optional motion sensors.
- TV target includes Samsung/LG browser and KT Genie TV where a supported browser or HDMI/streaming fallback exists.
- Participant count is capacity-tested, not advertised as unlimited.
- Free-first operation: GitHub Pages for static assets; real-time networking must use a separately evaluated free/local option. GitHub Pages is not a WebSocket server.
- CI uses GitHub Actions with read-only repository permissions.
- No paid APIs, advertising, subscriptions, or required cloud runtime.
- Avoid Nintendo copyrighted assets, code, trademarks in product branding, and proprietary protocols; "Wii-inspired" is descriptive only.

## 2026-12-13 — Split-screen preview boundary
- TV and controller interfaces use separate query-string modes: `?screen=tv` and `?screen=controller`.
- BroadcastChannel is a same-device/same-browser-profile preview bridge only; it does not connect a separate smartphone to a TV.
- Cross-device pairing, room authority, network transport, QR codes, and reconnect behavior remain pending a free/local transport decision.
- Bowling uses ten-frame scoring, including strike, spare, and tenth-frame bonus rolls.

## 2026-12-13 — Reproducible install and free-network architecture
- Commit npm lockfileVersion 3 and use `npm ci` in CI.
- Preferred no-cloud multiplayer experiment: optional existing PC/NAS on the home LAN serves both static app files and a WebSocket room relay; this avoids a required cloud runtime but requires a host device and physical network/browser tests.
- The LAN relay uses the existing lockfile's `ws` package as a direct runtime dependency; no paid API or secret is introduced.
- Do not assume an HTTPS Pages app can connect to an insecure LAN WebSocket, or that TV browsers permit required local-network APIs. Serving the app and WebSocket from one LAN origin is the first experiment.
- WebRTC DataChannel remains a later option requiring out-of-band offer/answer and ICE-candidate signaling.

## 2026-12-13 — Pages activation boundary
- Pages Source was reported by the owner as set to GitHub Actions, but repository metadata still reports `has_pages: false`.
- The latest 56 Actions runs contain no `workflow_dispatch` event for Pages.
- The connected GitHub integration supports read-only Actions inspection but exposes no workflow-dispatch action. Do not claim deployment until a manual run succeeds, `page_url` is recorded, and the public URL responds.


## 2026-12-13 — LAN browser pairing and delivery
- TV creates an in-memory six-character room code; phone enters it manually. No account, token, QR scanner, paid service, or cloud runtime is required.
- Browser screens select either BroadcastChannel same-device preview or LAN WebSocket mode; they do not silently bridge the two.
- LAN client reconnects with bounded exponential backoff and rejoins its room. Inputs are enabled only after join acknowledgement.
- Each controller action has a unique event ID; the room retains the most recent 512 IDs and the TV retains the most recent 256 to suppress accidental duplicate deliveries. These bounded in-memory caches are not durable across server/room restart and are not authentication.
- LAN room code is a pairing convenience, not a security credential. Keep the unauthenticated prototype on a trusted private network; do not expose it to the public internet.


## 2026-12-13 — LAN participant identity and game authority
- Controllers receive an anonymous random ID stored in sessionStorage; refresh/reconnect in the same tab restores the ID and server-assigned player slot while the LAN room remains in memory.
- The TV is authoritative for player-slot assignment and bowling state. The server validates the active slot, remaining pin count, integer range, duplicate event ID, and single in-flight roll before forwarding.
- Controllers may submit rolls only; reset and assignment are host-only operations. The host synchronizes validated game state to all controllers after each state transition.
- Participant roster, connection state, assignments, game state, and deduplication are in-memory only. They are lost when the LAN host process or room is removed; no account or durable identity is introduced.
- BroadcastChannel remains a separate same-device/same-browser-profile preview and is not used by LAN mode.


## 2026-12-13 — Local LAN host checkpoint and restart recovery
- Persist the optional LAN relay's authoritative room state only on the existing host PC/NAS; no cloud database, paid storage, API, credential, or secret is introduced.
- Checkpoint schema version 1 stores room code, anonymous participant IDs/names/player slots, bowling state, monotonic state revision, the bounded last 512 event IDs, and a pending-roll outbox. Connection sockets and connected flags are never restored as live connections.
- Default file: `.wii-party-home-data/lan-checkpoint.json` relative to the host working directory. `WII_PARTY_HOME_DATA_DIR` may select another local directory. The directory/file use restrictive modes where supported; writes use a unique temporary file, file fsync, atomic rename, and best-effort directory fsync.
- The envelope is SHA-256 integrity-checked and size-bounded. Invalid JSON, checksum, schema, or registry data is quarantined as `.rejected-*`; startup uses a clean registry and reports recovery failure rather than partially restoring data.
- A controller roll is added to the dedupe set and pending outbox and synchronously checkpointed before it is forwarded to the TV. After a restart, the pending roll is replayed to the TV; the TV must send the next monotonic state revision with the matching `appliedEventId` before the server commits the new game state and clears the outbox.
- Stale/out-of-order state syncs are rejected. Only the TV can advance authoritative game state; the server does not infer whether an unacknowledged roll was applied.
- Controller identity is stored in browser localStorage, so it survives tab/browser restart within the same browser profile; multiple simultaneously connected tabs in one profile share an ID and the second connection is rejected. TV room code is also stored locally to allow the same TV browser profile to rejoin.
- Clearing browser site data loses that browser's identity/room code. Moving/deleting the host checkpoint directory loses server-side participant-slot/game recovery. Explicit `close_room` removes the saved room; ordinary disconnect does not.
- This is local crash recovery, not backup, encryption, authentication, multi-host replication, or a guarantee against disk failure. Use one host process and a trusted private LAN.


## Backup preview reporting decision (2026-12-13)
- Preview is strictly read-only and returns per-room participant IDs/slots, state revision, concise game state, pending-roll acknowledgement details, and explicit envelope migration scope.
- Restore conflicts are structured and explain duplicate room codes, participant IDs/slots, and pending-roll references before import. Import independently revalidates; no preview result is trusted as authorization to write.
- Backup envelope v1 is migrated in memory to v2 for preview/import; nested room checkpoint schema remains v1 until a separate data-schema migration is designed and tested.


## 2026-12-13 — Room-selective restore and audit history
- Selected backup room codes replace same-code live rooms or are added if absent; all unselected live rooms are preserved. Empty, duplicate, and unknown selections are rejected.
- Restore planning is read-only and reports additions, replacements, preserved rooms, migration, and counts. CLI import binds to the exact current checkpoint SHA-256 observed before confirmation.
- Append-only local JSONL history records prepared/committed/rollback outcomes with a SHA-256 hash chain. Broken history fails closed. Rollback is checked against the exact original bytes.


## 2026-12-13 — Bind restore confirmation to the plan digest
- The read-only plan exposes checkpointDigest for the exact live checkpoint bytes. The CLI import requires the previously displayed digest using --confirm-digest (or missing if the checkpoint was absent); it does not silently calculate a fresh confirmation at import time.
- The plan and import commands are implemented in the CLI and accept optional comma-separated room codes.


## 2026-12-13 — Restore history inspection and interrupted operation handling
- Add `history` / `history:verify` CLI commands to verify JSONL framing, sequence continuity, previousDigest, and SHA-256 recordDigest, while reporting unresolved prepared operations.
- New restore operations receive transactionId; any unresolved prepared entry blocks subsequent imports.
- `recover` is read-only by default. An operator may append `reconciled_unchanged` only when the current checkpoint digest exactly matches the prepared record's beforeDigest and the same digest is explicitly confirmed. If it differs or is missing, automatic recovery is prohibited; manual comparison with an independent backup is required.

## 2026-12-13 — Restore history long-term retention
- The canonical `.restore-history.jsonl` is retained append-only for the lifetime of its checkpoint lineage. No automatic pruning, compaction, in-place rotation, deletion, or sequence reset is permitted.
- Independent archives must be separate copies; the canonical history remains beside the checkpoint. Under disk pressure, fail closed and stop new restores rather than deleting audit data.
- History diagnostics distinguish partial final JSONL records, malformed/blank lines, duplicate or discontinuous sequence values, previousDigest chain breaks, and recordDigest SHA-256 failures.
- CLI integration tests run actual Node child processes, including digest-confirmed unchanged-state recovery, and assert inspection does not alter checkpoint or history bytes.


## 2026-12-13 — Gameplay-first milestone sequencing
- The next product milestone is a complete bowling vertical slice, not additional network infrastructure.
- The score grid must be a pure projection of the existing deterministic `BowlingState`; scoring remains in `src/game/bowling.ts` and authoritative TV/LAN state flow is unchanged.
- Roll animation is presentation-only, must respect `prefers-reduced-motion`, and must never determine pins, scoring, turn ownership, or network delivery.
- Physical device compatibility must be established by recorded tests, not inferred from browser APIs or CI.
- Additional original party games begin only after bowling UX, accessibility, and regression criteria are met.


## 2026-12-13 — Autonomous improvement and conversation-record policy
**Decision:** conversation-level operating decisions and material improvement findings are project records, not disposable chat context. Record concise decisions and outcomes in GitHub without archiving full conversations or personal information.

**Authorization:** on 2026-12-13 the owner authorized autonomous routine development and repository operations for this public project, including implementation, tests, documentation, CI, PR creation/review, merging, and free static publishing where safeguards pass. Explicit exclusions: local-device access, external contact, and collection/exposure/processing of personal or private information or weakening security/privacy protections.

**Method:** use a recursive improvement loop over the work process (inspect evidence → identify bottleneck/risk → make smallest safe improvement → test → inspect exact-head CI/delivery → record metrics and unresolved items). This is not model-weight self-training and does not permit unilateral changes to governance or authorization. Preserve free/local architecture and all existing state/network/history invariants.


## v0.26 — LAN readiness checklist and bowling presentation (2026-12-13)
**Decision:** pinfall feedback is a presentation-only reaction to a roll event. It must not compute pins, scoring, turns, player authority, LAN messages, or checkpoint state. Reduced-motion preferences suppress decorative movement.

**Verification decision:** the LAN checklist is an owner-run test plan, not evidence of compatibility. Its record template uses coarse device/software classes and must not collect names, room codes, SSIDs, IP/MAC addresses, serials, account identifiers, exact locations, or private screenshots.

**Acceptance evidence:** PR #16 merged at `a2545736528f267ef3d5050ac78d27f86d89e9ac`; exact-head PR CI `49052145241` passed 33 Vitest tests and 44 Node tests, Pages artifact `49052145257` succeeded with deploy skipped for pull_request, and post-merge main CI `49052191343` passed. Real-device behavior remains unverified.

## 2026-12-13 — Bowling outcome feedback and Node 24 Actions
- Add explicit strike, spare, open-frame, and tenth-frame bonus outcome text as a presentation-only projection of the pre-roll `BowlingState` and accepted pin count. Do not alter `bowling.ts`, `scoreRolls`, LAN authorization, or network payloads.
- Keep outcome text visible and announced without requiring animation. Reduced-motion styling removes decorative motion only; it must not hide score, turn, or outcome information.
- GitHub removed Node.js 20 from Actions on 2026-09-23. Use Node-24-compatible action releases: checkout v5, setup-node v5, upload-pages-artifact v5, and deploy-pages v5. Keep the project build runtime at Node 22; action runtime and app runtime are separate.


## 2026-12-13 — v0.27 verified release
- Accepted persistent textual outcome feedback for strike, spare, open frame, and tenth-frame bonus rolls, with reduced-motion behavior that removes decoration but retains information.
- Accepted Node 24-compatible workflow action versions: checkout v5, setup-node v5, upload-pages-artifact v5 (embedding upload-artifact v7 / node24), and deploy-pages v5. Project build Node target remains 22.
- PR #17 merged at `4cae1298af4dd2b055f795b7c591ddf734817350`; exact-head CI and Pages artifact succeeded; post-merge main CI succeeded.


## 2026-12-13 — User-facing progress and mandatory next-action decision
- Every substantial report must include evidence-backed progress, remaining work, blockers, ETA assumptions/confidence, and a visible next-development action. GitHub is the durable ledger; chat is ephemeral.
- Show main SHA/time, open PRs, Actions total and inspected pages, exact-main CI, Pages evidence, completed/in-progress/blocked/unverified items. Never equate artifact upload with deployment or CI with hardware compatibility.
- Do not publish a numeric progress percentage until derived from explicit weighted acceptance criteria.
- Every cycle must provide a direct GitHub issue/PR link in BUTTONS_AND_ACTIONS and an interactive chat action that submits the documented next prompt. Missing either means incomplete handoff.
- Recursive improvement is useful only if measurable: first-pass CI rate, failure recurrence, regression coverage, cycle time, redundant steps removed, unsupported claims, and handoff completeness. It does not train model weights and cannot rewrite governance or permissions.


## 2026-12-13 — v0.28 tenth-frame guidance and progress measurement
- Tenth-frame guidance is presentation-only and derived from BowlingState/scorecard projection; `bowling.ts` and `scoreRolls` remain the only scoring authority.
- The scorecard is a keyboard-focusable named region. ArrowLeft/ArrowRight scroll horizontally; Home/End move to the first/last column. Screen-reader instructions, table caption, and spoken roll-mark names are required.
- Project progress uses 100 weighted acceptance points; only verified complete criteria count. Current score is 65/100; the v0.28 feature criterion remains in progress until exact-head CI passes. Planned games, blocked Pages, and unverified device testing remain excluded.
- ETA ranges are planning estimates with confidence and dependencies, not guarantees. Keep code completion, Pages enablement/deployment, and physical-device verification separate.


## 2026-12-13 — v0.28 verified acceptance and progress
- Exact-head CI on `8b8d33dcf01d1bb38a9513dc987a1d8ff62b0763` passed build + 44 Vitest + 44 Node tests. Pages artifact uploaded; deployment skipped for PR.
- The v0.28 tenth-frame bonus guidance and accessible scorecard acceptance criterion now counts as complete, bringing weighted progress to 75/100. Only evidence-backed complete criteria contribute.
- Pages deployment remains blocked/not verified and physical device compatibility remains unverified. A successful Pages artifact is not a deployment.


## 2026-12-13 — v0.28 merge and v0.29 game expansion
- v0.28 is merged as `966c1e0905e4390890ed0f6c78490c4f7a1b5673`; exact PR CI, Pages artifact build, and post-merge main CI succeeded. Pages deploy was skipped for PR; live deployment is not claimed.
- Project progress is 75/100 by the published weighted acceptance criteria. Additional original games, Pages deployment, and physical-device verification remain incomplete.
- v0.29 begins with a separate deterministic Pattern Recall engine and accessible TV/phone UI. LAN integration is a separate acceptance gate; do not broaden LAN authorization or alter bowling scoring authority.


## 2026-12-13 — v0.29 Pattern Recall rules and transport boundary
- Pattern Recall is an original memory-sequence game with deterministic seeded sequences; default match is two players over five rounds, with sequence length growing from three to seven and capped at eight.
- Score one point for each correct position; award a further two-point perfect-sequence bonus. Every player observes and enters the same round sequence in turn. The engine alone owns phase, turn, round, and score transitions.
- Use a four-tile vocabulary with both shape glyphs and letter/name labels; color is supplemental. TV and phone-controller layouts share the same pure engine.
- The initial controller bridge is a same-device BroadcastChannel preview only. Cross-device LAN integration is deferred until the existing host authorization, deduplication, revision, checkpoint/outbox, and recovery contracts are reviewed and tested. No LAN code or existing persistence was changed in v0.29.


## 2026-12-13 — v0.29 Pattern Recall verified acceptance
- Exact feature HEAD `eb1fceac8a39210b20076000a6aec54fef76f7a6` passed CI 49077680912: build, 61 Vitest tests, and 44 Node tests.
- Pages artifact 16660484409 uploaded successfully (86,383 bytes; SHA-256 `5479d777b139a3cab6dcebdbffe18a2d2588605507cb7f9a3842cf4e2c6adb17`); PR deploy skipped, so no live deployment is claimed.
- Weighted progress is now 90/100. Pages remains blocked/unverified and physical device testing remains unverified.
- PR #20 merged as `f344e6abd9bffcbe1437d51059ff1068d7976446`; Issue #21 is the next task for LAN authority/replay/recovery review. Pattern Recall remains disconnected from LAN until that review and tests pass.


## v0.30 — Pattern Recall LAN boundary decision (2026-12-13)
- **Decision: no LAN connection.** Existing `RoomRegistry` and checkpoint schema v1 are bowling-specific: `validBowlingState`, `pendingRoll`, and matching `appliedEventId` acknowledgement. Pattern Recall must not be passed through that protocol.
- Review found room codes and browser-localStorage controller IDs are pairing/routing labels, not authentication credentials. TV role is first-join ownership while vacant; WebSocket Origin is not checked. Plain HTTP LAN mode has no TLS. The trusted-private-LAN warning remains essential.
- Added a pure deterministic Pattern Recall authority reducer with actor/slot/turn validation, expected revision, event fingerprint dedupe, single pending action, and serialized pending-action recovery tests. It is not wired to any socket or checkpoint file.
- Caller persistence order is explicit: persist staged pending action before applying/forwarding; persist committed state/revision before broadcast/ack. This module alone does not provide durable storage.
- No changes to `server/lan-host.mjs`, `server/room-registry.mjs`, `server/checkpoint-store.mjs`, `src/network/lan-client.ts`, `src/game/bowling.ts`, or restore-history implementation. No schema migration, LAN enablement, paid service, or device access.
- Full threat matrix: [PATTERN_RECALL_LAN_BOUNDARY.md](PATTERN_RECALL_LAN_BOUNDARY.md). Future integration requires separate authentication/origin, versioned checkpoint migration, durable outbox crash-boundary tests, and real host integration tests.

- Future adapter boundary: the new reducer accepts an `actorId` only as an input to a pure contract. Any real transport adapter must derive this identity from trusted server-side socket membership, never from an untrusted client payload.


## 2026-12-13 — v0.31 multi-game checkpoint and LAN trust decision (Issue #23)
- Do not reinterpret or rewrite the live bowling checkpoint schema v1. It remains the legacy read/write contract until a separately reviewed dual-reader/opt-in writer migration exists.
- Proposed schema v2 is a separate checksummed multi-game envelope with per-game schema versions, revisions, pending action, and processed-event fingerprints. v1 conversion is explicit copy-only and preserves source bytes; legacy seen IDs remain opaque because v1 has no per-event fingerprints/revisions.
- TV ownership is not established by room code or role claim. Future LAN adapter must require a short-lived host bootstrap credential and exact WebSocket Origin allowlist; reject missing/null/unlisted origins.
- Derive actor identity only from server-side socket membership; client-supplied actorId/role/slot/room values are not authoritative.
- Durable ordering is pending persist, deterministic apply, committed persist, broadcast, then ack. Post-commit reconnect replays notification, never game transition.
- Pattern Recall remains same-device-only; no LAN host/client integration in this design slice. Existing restore history remains append-only and untouched. Free/local operation only.


## 2026-12-13 — v0.31 verified design/test acceptance
- PR #25 merged as `371b42b059490bf10e807dc3c381f4b3b8623aa8`; exact-head CI `49105358877` passed (build, Vitest 71/71 across 11 files, Node 55/55), and post-merge main CI `49105439335` passed.
- Pages artifact `16671744384` uploaded successfully; PR deploy was skipped. No live Pages deployment is claimed.
- Issue #23 is complete as a design/contract-test milestone only. This does not authorize Pattern Recall LAN enablement. Actual host integration, durable filesystem crash tests, and process locking are a separate gate in Issue #26.


## 2026-12-13 — v0.32 actual host security and dual-schema persistence
- TV role now requires a random 256-bit in-memory bootstrap credential with an eight-hour expiry. The TV browser prompts for the local console value; the token is not persisted or sent to controllers.
- WebSocket upgrades require exact serialized HTTP(S) Origin allowlist membership. Defaults are loopback only; remote LAN origins must be explicitly configured. Missing/null/unlisted origins are rejected.
- Controller actor identity and slot are derived from server-side socket membership with per-reconnect session generations. Client overrides are rejected.
- A process-wide checkpoint-directory lock is acquired before load; no automatic stale-lock deletion is allowed.
- CheckpointStore supports v1 and v2 reads. Explicit v1-to-v2 conversion validates the complete source, source digest and unchanged bowling projection, then preserves exact source bytes before replacement. Bowling writes to v2 preserve other games; v1 writes cannot downgrade v2.
- Pattern Recall LAN remains disabled and unsupported actions are rejected. Contract/store tests do not constitute permission to enable it.
- Restore history remains append-only and is not rewritten.


### v0.32 corrective decisions
- Bind the ephemeral TV credential to the first active room; retain the binding across reconnect and release it only after an explicit successful room close.
- Persistence failure must restore the full prior bounded event-ID cache and controller membership slot, not only the new pending event or participant record.
- Reject v1-to-v2 conversion if unknown top-level, room, or pending-roll fields cannot be preserved exactly.


### Pattern Recall outbox boundary
- The real WebSocket host now routes Pattern Recall messages through a membership-bound outbox adapter, but the production host instantiates it with `enabled: false` and no reducer. Integration tests use a deterministic injected reducer only to verify persist/apply/commit/broadcast/ack and reconnect replay. Do not enable LAN until the real Pattern Recall game reducer and client protocol are integrated and exact-head CI passes.


### Final v0.32 regression-test corrections
- Exact Origin parser explicitly rejects wildcard patterns.
- Real WebSocket tests assert session generation on forwarded controller actions and handle roster/join ordering without assuming a particular frame arrival order.
- Crash/reconnect fixtures wait for socket teardown before removing temporary checkpoint directories. A new exact-head CI run is required.


### WebSocket regression harness
- Use a persistent per-socket frame queue in integration tests. This avoids test-only races where a roster and joined frame arrive before the next one-shot listener is registered.


## 2026-12-13 — v0.32 host integration merge acceptance
- PR #31 merged as `ae5f561e77980829c62f9c905d89e5854fc12f93`.
- Exact feature-head CI `49110048038` passed (production build, 11 Vitest files, Node 72/72); post-merge main CI `49110196161` passed.
- Pages artifact `16674188840` uploaded; deploy job skipped. Live Pages deployment remains unverified.
- Host authentication, exact Origin, server-derived actor/session, exclusive process lock, v1/v2 checkpoint preservation, and outbox transport are accepted as infrastructure.
- Pattern Recall LAN remains disabled. Test-only injected reducer does not prove production game-engine integration. Issue #26 stays open for the real reducer and client protocol.


## 2026-12-13 — v0.33 Pattern Recall real reducer and protocol
- Decision: remove the test-only injected reducer from PatternRecallOutbox; the host now calls the exact deterministic reducer exported by src/game/pattern-recall.ts through a Node 22 adapter.
- Decision: use one runtime state guard for the game state, enforce active-player slot authorization from RoomRegistry.getActor, and bind event replay to the original action fingerprint.
- Decision: broadcast only the committed revisioned state to all room members. Shared TypeScript protocol definitions cover client action envelopes, server state frames, acknowledgements, and monotonic revision acceptance.
- Verification scope: PR #32 adds real host/registry crash/reconnect coverage across pending persist, apply, committed persist, broadcast, and ack; bowling v2 entry and restore-history bytes are asserted unchanged.
- Safety boundary: production LAN remains disabled. The current controller UI still offers same-device preview, not a finished LAN connection experience. Exact-head CI, live Pages, and physical devices remain separate gates.


### v0.33 exact code-head verification
- Code HEAD 719521582eba750b38dffaaaed5299aa5deec461 passed CI 49112795651: production build, 12 Vitest files / 73 tests, Node 77/77.
- Pages artifact 16674929226 (86,506 bytes; SHA-256 7add337bd06de7a91b7f2eb8576b8cac952acf5d502f55613e17de8c351c3d7a) was uploaded; deploy skipped.
- The Pattern Recall TV/controller LAN connection UI is still incomplete. Keep production disabled and Issue #26 open until that UI and its browser tests are complete.


## Decision — v0.34 Pattern Recall LAN
- TV room code is displayed only after host-authenticated initialization has durably saved the server-owned state.
- New empty local data directories can create schema-v2 checkpoints. Existing schema-v1 files are rejected with schema_v1_explicit_migration_required; no implicit conversion or byte replacement. This is intentionally fail-closed until a separate explicit migration workflow exists.
- Every controller action carries expectedRevision; duplicate replay is checked against the original event revision, while new stale actions are rejected. Reconnect preserves the same event ID and expected revision.
- Client is not a scoring authority. Server-side reducer owns round state, turn, and points.
- PR branch changes PatternRecallOutbox host enablement only after code HEAD 972bdd8 CI 49114977018 passed. The new final PR head must pass exact-head CI before merge. No cloud relay or paid services.


## v0.34 rollout decision — enabled after exact-head CI
- Pattern Recall LAN host flag is enabled in main after PR #33 exact-head CI 49115192115 passed and post-merge main CI 49115281405 passed.
- Main merge: 1f08835cef64ab1edda2a5c57b828157013baa12. Final PR HEAD: 54265dd072426eb3ac63fe58361668c5cdf23b3d.
- Schema-v1 remains fail-closed for Pattern Recall initialization; no automatic conversion. Fresh local directories create schema-v2 only after TV host authorization. Existing v2 bowling game data and append-only restore history are preserved by tests.
- Live Pages deployment and physical devices are not implied by CI or artifact upload. Free/local only.

## 2026-12-14 — v0.35 Pattern Recall player assignment boundary
- Decision: maintain an explicit TV-owned mapping from connected anonymous controller identities to Pattern Recall player slots. Do not infer a game slot from the general LAN roster slot.
- The mapping is a separate playerAssignments field in the existing schema-v2 Pattern Recall game record. Older schema-v2 records without the field remain valid but have no assigned players until the TV explicitly assigns them.
- Assignment requires a live controller membership and unique identity/slot ownership. Controller actions use the server-derived identity plus the assigned Pattern Recall slot; browser-provided identity and slot fields are rejected.
- Reconnect and host restart preserve assignments and the pending outbox. Replayed actions retain their original event ID, expected revision, and historical session generation. Stale sockets cannot act after a newer session takes over.
- The client remains input-only. Server-side Pattern Recall reducer is the sole scoring and turn authority. No paid service, cloud relay, public host, or local-device access is introduced.


## 2026-12-14 — Pattern Recall assignment lifecycle
- TV host may explicitly unassign a known controller identity, including a disconnected identity retained in the room roster, to recover from browser identity reset/replacement.
- Assignment changes remain separate from game-state revisions and event history. They update only the durable `playerAssignments` metadata and broadcast the new mapping.
- Reassignment never steals an occupied slot. The TV must release the old mapping or choose an unoccupied slot; conflicting slot requests fail closed.
- A new browser identity never inherits a previous identity's slot automatically. The TV sees it as unassigned and must deliberately assign it.


## 2026-12-14 — Pattern Recall invite deep link
- Decision: the TV's Pattern Recall controller link may include the current room code as a `room` query parameter so a phone can join without manually switching modes or typing the code.
- Only a valid 4–8 character uppercase alphanumeric code is accepted; invalid values are ignored.
- The room code is a pairing convenience, not an authentication credential. Host credential checks, server-derived controller identity/session, explicit TV-owned player-slot assignment, server-side scoring, revision/event ID checks, and outbox recovery remain authoritative.
- This is a free/local-only URL improvement. No third-party QR service, cloud relay, or paid dependency is introduced. QR rendering and local host-address discovery are separate future work.


## 2026-12-14 — LAN origin discovery and local QR invites
- Default WebSocket Origin allowlist now includes exact origins derived from this host's non-internal RFC1918 IPv4 interfaces, in addition to loopback. Explicit `WII_PARTY_HOME_ALLOWED_ORIGINS` replaces automatic discovery.
- The host exposes only allowlisted origin labels and shareability metadata through read-only `/api/lan-info`; it never returns the TV bootstrap credential or checkpoint.
- Pattern Recall QR generation is local browser-side using the MIT-licensed `qrcode-generator` package. QR destinations are selected from server-reported allowlisted private IP or explicitly configured local DNS origins; public, loopback, wildcard, malformed, and non-local destinations are rejected.
- Room codes remain pairing convenience only. TV bootstrap credential, explicit player assignment, server-side authority, identity/session, revision/event ID, and outbox checks remain authoritative.
- Explicit room close removes the room; a later controller-only join for that stale room code is rejected instead of recreating an empty room. Checkpointed rooms remain eligible for reconnect after host restart.
- No paid service, QR CDN, external API, cloud relay, or public host is introduced.


## 2026-12-14 — read-only LAN diagnostics
- The phone diagnostics panel may query only same-origin `GET /api/lan-info`; it must compare exact browser origin to server-reported shareable origins and display server-reported interface labels without guessing/scanning.
- Diagnostic data must exclude TV bootstrap credentials, checkpoint bytes/content, room roster, event IDs, controller identity/session secrets. Restored-room status is coarse metadata only.
- Room codes remain pairing hints, not authentication. TV host credential, explicit player assignment, server authority, identity/session generation, revision/event ID/outbox remain authoritative.
- Distinguish HTTP discovery failure, origin mismatch, WebSocket reconnect/upgrade failure, invalid/stale/closed room, duplicate controller, room capacity, and restored-room recovery.
- PR #40 merged as `208ee4c6cd8b08b2369293fb1e2ad630dbe24b48`; exact PR CI `49181008405` and post-merge CI `49181091776` passed. Pages and physical-device gates remain unverified.


## 2026-12-14 — v0.44 bounded delivery retry and shutdown telemetry
- Use a finite exponential retry schedule for pendingDelivery; retry only the currently authenticated TV membership and preserve the durable marker after retry exhaustion.
- Keep one retry/waiter per room + event ID. Concurrent recovery must not create parallel retry loops or duplicate state application.
- Exact duplicate TV acknowledgements are idempotent. A cleared marker remains cleared; mismatched acknowledgements and controller sockets cannot clear it.
- Shutdown telemetry is aggregate-only and must exclude credentials, room codes, participant identifiers, and checkpoint contents.
- No checkpoint schema, migration, bowling, unknown-game, or restore-history format change is permitted in this slice.

- After the final retry send, wait one final bounded acknowledgement window before declaring exhaustion; asynchronous TV acknowledgements must not lose a race against the retry timer.

- Preserve explicit player assignment as a separate TV-authorized step after controller reconnect. A reconnect integration test that sends a game action without re-assignment is invalid and must not be fixed by weakening server authorization. Ensure client socket cleanup runs on assertion failure.


## 2026-12-14 — v0.44 exact-head CI failure investigation and repair
- PR #50 HEAD `6300c1fd222dc4538f1522faa63acd1e930a1148` CI `49213804170` was cancelled; build passed and Vitest 14/14 files, 101/101 tests passed. Full Node logs proved test 41 teardown failed with `ENOTEMPTY` because the second host was not explicitly stopped before temporary-directory cleanup, and test 42 waited for `pattern_recall_ack` without first sending the required exact TV apply acknowledgement. Server authorization was correct and was not weakened.
- Fixes: `fc97b2e497d18238951a14632745d87bd562df3b` adds exact TV revision/event acknowledgement in the reconnect race test; `8ebbbc50249cb8566ff5a28d2b1f76a9e1ce930d` explicitly closes sockets and stops the second host before temporary-directory teardown.
- Exact-head CI `49216166300` on `8ebbbc50249cb8566ff5a28d2b1f76a9e1ce930d` failed Node test 73 at `server/pattern-recall-outbox.node.mjs:640`: the assertion counted four expected assignments/state replay broadcasts as if they were duplicate pending deliveries (actual 4, expected 2). The test now counts `requiresApplyAck` broadcasts separately and asserts exactly one pending delivery, while retaining explicit assertions for normal replay broadcasts.
- Latest code/test commit: `51402a78ffa1ae7429984534ed3e49a7ab103a74`. Its exact-head CI result is pending; do not merge until it passes. The cancelled CI is not a pass.
- Baseline CI `49198955683` remains in progress with `npm test` active; cause unverified. Repo metadata reports `has_pages=false`; artifact build success is not live Pages deployment. Physical-device validation remains unverified.
- Protected checkpoint/legacy bytes, migration backup, bowling and unknown-game payloads, append-only restore-history, free/local operation, TV credential, explicit player assignment, and server-authoritative acknowledgement boundaries remain unchanged.


## 2026-12-14 — v0.44 verified closeout
- PR #50 merged successfully (squash). Final reviewed PR HEAD: `ecd23702d0c2aafaf0bbaf64d53dbe420894474a`; merge commit and main HEAD at closeout: `bca6cc1d298f2b9123004c44028000e9e881982b`.
- Exact-head PR CI `49216450313` passed on the final reviewed HEAD: production build succeeded, Vitest 14/14 files and 101/101 tests passed, Node integration suite 95/95 passed. Pages artifact build workflow `49216450288` succeeded; deploy was skipped because repository metadata reports `has_pages=false`.
- Post-merge CI `49216543720` passed on the exact merge SHA `bca6cc1d298f2b9123004c44028000e9e881982b`: production build succeeded, Vitest 14/14 files and 101/101 tests passed, Node 95/95 passed.
- Earlier baseline CI `49198955683` on `5262cb2c5db9b4ae8af9c7052353a3c48a60300e9` ended cancelled after remaining active for about 2.5 hours. Its available job log proves Node test 41 failed teardown with `ENOTEMPTY` in the same restart test before the run was cancelled; cancellation logs show npm/node processes were terminated. Why the old run remained active for that duration is not fully established; retain that broader cause as unverified. Do not count it as a pass.
- The corrective work stopped the second host process and closed its sockets before temporary-directory teardown, sent the exact TV revision/event acknowledgement before expecting controller completion, and separated normal assignments/replay broadcasts from actual `requiresApplyAck` pending-delivery sends in the test counter.
- Final review changed 15 files. No checkpoint-store/schema, legacy bytes, migration backup, bowling fixture, opaque unknown-game payload, or append-only restore-history file was modified. Free/local operation, TV credential, explicit TV assignment, room-code pairing-only semantics, and server-authoritative acknowledgements remain intact.
- Repository Pages remains disabled (`has_pages=false`); live Pages deployment and physical-device validation remain unverified. PR #50 is closed/merged; no open PRs were present at final verification.


## 2026-12-14 — v0.45 recovery observability decision
- Keep recovery diagnostics local and aggregate-only. No third-party telemetry, network endpoint, paid service, or secret.
- Preserve the durable pendingDelivery marker after retry exhaustion and host shutdown; only exact TV revision/event acknowledgement may clear it.
- Prove this at actual child-process boundaries, not only in-process unit tests.


## 2026-12-14 — v0.45 process-boundary recovery observability (implementation in CI)
- Starting main: `2dd3d8b294233b99fc5f58032b492b346c98b1c9`; PR #50 merge SHA `bca6cc1d298f2b9123004c44028000e9e881982b` CI `49216543720` and documentation main CI `49216747516` were rechecked as successful. PR #50 is merged. No open PRs at cycle start. Repository Pages metadata still reports `has_pages=false`.
- Added privacy-safe aggregate delivery diagnostics to PatternRecallOutbox: retry attempts, send-unavailable/errors, retry exhaustion, exact acknowledgements, mismatches, duplicate acknowledgements, pending-delivery replay starts/completions. Diagnostic records intentionally omit room codes, event IDs, participant IDs, credentials, checkpoint contents, and player slots; callback failures cannot affect protocol outcomes.
- Wired structured diagnostics and aggregate metrics into real LAN host stdout and graceful shutdown summaries. No new endpoint, cloud service, paid API, secret, or remote telemetry destination was introduced.
- Strengthened actual OS child-process integration coverage: deliberately withhold the TV acknowledgement, observe all four bounded retry sends and retry exhaustion, verify each resend keeps the same event/revision, preserve the durable pending marker through graceful shutdown, restart a second host process with the same data directory, reject controller/wrong-revision/wrong-event acknowledgements, accept exact TV acknowledgement, verify duplicate exact acknowledgement is idempotent, and inspect safe diagnostics for private-data leakage.
- Expanded unit diagnostics assertions for reconnect recovery and retry exhaustion. Code changes currently on branch `feat/v0.45-process-recovery-observability`; local container network is unavailable, so local execution is not claimed. Exact-head GitHub CI and diff review are pending.
- Protected checkpoint schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, and append-only restore-history are not intentionally edited. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative acknowledgement remain unchanged.
- Pages and physical-device validation remain unverified.


## 2026-12-14 — v0.45 closeout decision
- Keep delivery diagnostics local, aggregate-only, and non-authoritative. Do not introduce cloud telemetry or remote diagnostics.
- Preserve durable pendingDelivery after exhaustion/shutdown; only exact TV revision/event acknowledgement clears it. Duplicate ACK after clear returns already_cleared.
- PR #51 passed exact-head and exact merge-SHA CI and was merged; Pages and physical devices remain unverified.


## 2026-12-14 — v0.45 verified closeout
- PR #51 merged by squash. Final reviewed PR HEAD: `b32c2bcfec4df1f4749ff03c043915936403576a`; merge SHA and post-merge main at feature closeout: `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`.
- Exact-head PR CI `49218264975` passed: production build succeeded, Vitest 14/14 files and 101/101 tests passed, Node integration suite 95/95 passed. Exact merge-SHA post-merge CI `49218428066` also passed with the same build/test totals.
- PR Pages artifact workflow `49218264965` passed build/upload; deploy was skipped because this was a pull_request. Repository metadata still reports `has_pages=false`; live Pages deployment and physical-device validation remain unverified.
- Two intermediate exact-head failures were diagnosed from full logs and corrected: `49218072418` exposed a test parser using a literal backslash-n separator instead of newline; `49218146355` exposed a privacy assertion that scanned ordinary startup output containing the local checkpoint path rather than structured diagnostic JSON. Neither was a server authorization or persistence failure.
- Actual OS child-process coverage now withholds TV acknowledgement, observes four bounded retry sends with the same committed revision/event, verifies retry exhaustion and durable pendingDelivery retention, gracefully stops the process, restarts a second process against the same data directory, rejects Controller/wrong-revision/wrong-event acknowledgements, accepts exact TV acknowledgement, and verifies duplicate acknowledgement idempotency. Aggregate diagnostics cover retries, send failures/errors, exhaustion, ACK mismatch/acceptance/duplicate, and recovery replay.
- Final PR diff: 13 files (nine operating/reference documents and four host/outbox source/test files). No checkpoint store/schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, or append-only restore-history file was modified. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative state/ACK boundaries remain intact.
- Full Actions history was reviewed across 8 pages (788 runs at that snapshot); PR #51 and its artifact were the two active entries then. The exact feature CI and post-merge CI are now successful. No live Pages or physical-device claim is made.


## 2026-12-14 — v0.46 scorecard clarity decision
- The scorecard's `pendingBonus` indicator is derived from existing frame projection state (`complete && cumulative === null`), not a second implementation of bowling rules.
- `Player.score` remains the source for displayed current totals. While bonus scoring is unresolved, the UI explicitly labels the total as provisional; once the existing projection resolves, the label disappears.
- The player column is sticky only within the horizontally scrollable scorecard; no external layout or game-state behavior changes.
- PR #52 merged as `c648149187e330890b8bb01d5381bac164e2e33b`; exact PR-head and post-merge CI passed.


## v0.46 verified evidence cross-reference
- Feature PR #52 merged; feature HEAD `93a1b3b96fa707b4bf4a631d84fc22264d166e00`, merge SHA `c648149187e330890b8bb01d5381bac164e2e33b`.
- Exact-head CI `49220005023` and exact merge-SHA post-merge CI `49220127315` both passed: build, Vitest 14/14 files / 103/103 tests, Node 95/95.
- Pages artifact build/upload `49220005115` passed; deployment skipped for pull_request. Pages disabled and physical-device validation unverified.
- Presentation-only bonus-pending state is derived from frame projection; score remains owned by BowlingState / scoreRolls. No protected checkpoint, legacy, migration, bowling payload, unknown-game, restore-history, or LAN authority files changed.

## 2026-12-14 — v0.47 final standings decision
- Final standings are a read-only projection of completed `BowlingState`; the UI must not become a scoring authority.
- Reuse `projectBowlingScorecards` and `Player.score`. Results remain absent until `state.complete` is true.
- Ranking policy is competition ranking: tied players share a rank and the next rank skips occupied positions (1, 1, 3). Sort by score descending while retaining deterministic source order for equal totals.
- Results use a semantic ordered list with text labels and totals. No essential information depends on animation; touch layout, keyboard access, and Reduced Motion are preserved.
- Protected checkpoint, legacy, schema-v2, unknown-game, append-only restore-history, and LAN authorization areas remain unchanged.

## v0.47 verified closeout — 2026-12-14
- PR #53 merged by squash. Final reviewed PR HEAD `0b302c9629ded252063d39e38fe09bec103e2396`; merge SHA `89750cad0b4210dd82141d05da024ba0e96dc5e2`.
- Exact final PR-head CI `49227521655` passed: build, Vitest 14/14 files / 106/106 tests, Node 95/95. Exact merge-SHA post-merge CI `49227644133` passed the same totals.
- PR Pages artifact workflow `49227521658` uploaded artifact `16723627728`; repository Pages setting remains `has_pages=false`. Live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- The final diff contains five feature/test/style files and these nine operating/reference documents. No scoring engine, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, or authorization files changed.

## 2026-12-14 — v0.48 end-screen rematch decision
- v0.47 results exposed a discoverability gap: the existing restart control was placed in the lower manual-input panel, away from final standings.
- Add a dedicated rematch button inside the completed-game results section. It calls existing `resetGame` rather than introducing a parallel reset or scoring path.
- Local reset retains existing player names and resets touch input to five pins. LAN retains the established eight-slot roster and existing revision/state-sync path.
- The action is native, keyboard-operable, touch-sized, responsive, and does not rely on motion. Bowling rules, persistence formats, restore-history, and LAN permissions remain untouched.

## v0.48 verified closeout — 2026-12-14
- PR #54 [feat(v0.48): add end-screen bowling rematch](https://github.com/UForPel/wii-party-home/pull/54) merged by squash. Reviewed PR HEAD `98a1236ec5c24bd768c98a6caade547420d83ffc`; exact merge SHA `c814a9c739076f380f063b4cafdfb380d8e7db2b`.
- Exact PR-head CI [49246018396](https://github.com/UForPel/wii-party-home/actions/runs/49246018396) passed: production build, Vitest 14/14 files / 107/107 tests, Node integration 95/95. Exact merge-SHA post-merge CI [49246169086](https://github.com/UForPel/wii-party-home/actions/runs/49246169086) passed the same totals.
- PR Pages build/artifact workflow [49246018435](https://github.com/UForPel/wii-party-home/actions/runs/49246018435) succeeded and uploaded artifact `16731293265`. Repository Pages remains disabled (`has_pages=false`); live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- Final PR diff: 12 files (three UI source/test/style files and nine operating/reference documents). No `src/game/bowling.ts`, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.

## 2026-12-14 — v0.49 local match-history decision
- Add a TV-side, session-only history of completed bowling results so a rematch can be compared with the immediately previous game.
- Snapshot only existing projectBowlingResults output; do not create a new score model or calculation.
- Keep at most 20 results in component memory. A page reload clears the history; no storage or checkpoint format is introduced.
- Compare only exact player-slot ID + name matches and show latest-minus-previous score delta. Missing matches are unavailable.
- Preserve all legacy/checkpoint data, append-only restore-history, LAN protocol/authentication/authorization, and free/local operation.

## v0.49 initial verification
- PR #55 exact code HEAD e8b0c8dd39134f8f7cfbf600d4dd84f74cc3acd3 passed CI 49249893252: build, 108 Vitest tests across 14 files, and 95 Node integration tests.
- The feature remains presentation-only and session-local; no protected scoring, persistence, restore-history, or LAN authority boundary changed.

## v0.49 verified closeout — 2026-12-14
- PR #55 merged by squash. Reviewed PR HEAD e8f56ee8078fcc16dad37d3ce0fbaf8d9d65d3c1; exact merge SHA c57124cd2d6f2079435e6a488cc3d6706d85e74c.
- Exact PR-head CI 49250247167 and merge-SHA CI 49250393169 both passed: build, Vitest 14/14 files / 108 tests, Node 95/95.
- The feature stores only read-only result projections in component memory. It does not change BowlingState / scoreRolls, persistence, restore-history, or LAN authority.


## Decision — v0.50 per-player trend projection
- Decision: derive chronological player trends in the TV presentation from the existing in-memory MatchHistoryEntry snapshots.
- Identity key: exact [playerId, playerName] pair; either field changing prevents a comparison.
- Each row reports the original projectBowlingResults total/rank and simple display deltas from the prior matching appearance. No alternate bowling scoring, new storage format, or changes to protected persistence/LAN paths.
- Keep all history session-local and capped at 20 matches.


## Decision outcome — v0.50 shipped
- Implemented as a read-only projection of existing session-local recent-20 MatchHistoryEntry snapshots; no new persistent storage or history schema.
- Exact identity key remains the pair (playerId, playerName). Changed slot or name begins a separate trend. A player's absent match does not produce a comparison row.
- The displayed score and rank come from projectBowlingResults. Score delta and rank movement compare adjacent matching appearances only.
- PR #56 merged at f15718388a25997948e2e2b68785c2409ad8ade3; exact PR CI 49262359435 and exact merge CI 49262544318 passed. Live Pages and physical-device behavior remain unverified.


## Decision — v0.51 first-appearance state
- A player trend with exactly one matching session-history appearance is a valid first record, not a zero-change result.
- Present a per-player explanation that a previous matching match is not yet available; suppress it after a second exact identity match appears.
- The exact identity remains (playerId, playerName); history stays in component memory and is capped at 20.



## Decision outcome — v0.51 shipped
- PR #57 merged by squash at 40a95cd228a8577d5f615658c912897e59a16819.
- Exact PR CI 49264739737 and post-merge CI 49264891977 both passed: build, Vitest 14/14 / 109, Node 95/95.
- The one-record note is display-only and keyed by exact (playerId, playerName); it disappears when that identity has at least two retained appearances.
- Protected scoring, persistence, checkpoint, legacy, restore-history, and LAN boundaries remain unchanged.


## Decision — v0.52 controller turn guidance
- A disabled LAN throw button without an explanatory status is ambiguous for a phone player, especially while waiting for slot assignment, another player's turn, or game completion.
- Use a pure display projection of host game state and the controller's assigned slot to explain availability. Keep the host authoritative and leave the existing disabled predicate untouched.
- No protocol, scoring, persistence, checkpoint, legacy, restore-history, or paid-service changes.


## Decision outcome — v0.52 shipped
- PR #58 merged at 5bae6cf75cf8ba70648e4b4b15195f427d995180; reviewed HEAD a9649626327d0397c081fbe2e406dd4a3e813c79.
- Exact PR CI 49268203740 and post-merge CI 49268398859 passed: build, Vitest 14/14 / 113, Node 95/95.
- The LAN controller status is a pure projection of host gameState and playerSlot; it never authorizes a roll. Existing host authority and disabled-button logic remain unchanged.
- No LAN protocol, scoring, checkpoint/schema, legacy, append-only restore-history, or paid-service changes.


## Decision — v0.53 controller pin preview consistency
- Evidence: ControllerScreen displayed resolveControllerPins(...) directly, while the range and send path separately clamped to gameState.pins. With 3 pins remaining and an input of 5, the top preview could say 5 while the transmitted request was reduced to 3.
- Decision: add resolveControllerPinsForLimit as a pure bounded projection and use it for the shared visible/requested value. Clamp touch and motion values to the host-reported remaining pins.
- This is presentation/input consistency only. The host remains authoritative; do not alter scoreRolls, applyRoll, LAN authorization, or persistence formats.
- Outcome: PR #59 merged at c4c3e41ea4952a26f438198a1bcc926afbb8e114. Exact-head CI 49279276338 and post-merge CI 49279423550 passed. The initial CI failure was an unused import and was corrected before merge.

## Decision — Wii-like motion and independent player views (2026-12-14)
- User's intended experience: hold the phone with its right edge toward the face; swing the phone to move the in-game racket/object/fist.
- Shared-TV two-player mode uses independently rendered split-screen perspectives. Remote play gives each participant their own first-person view with match state synchronized over LAN.
- Adopt as a core product acceptance target: neutral calibration, gyro+accelerometer interpretation, tilt-vs-swing separation, per-game motion mapping, impact feedback, independent local cameras, and remote first-person/LAN sync.
- Not verified as implemented at decision time. Existing bowling pin-limit normalization is a narrower foundation. Preserve free/local and LAN security/authority boundaries.

## Decision — v0.54 first motion increment (2026-12-14)
- Implement a small end-to-end motion input foundation before attempting tennis/boxing: capture linear acceleration and angular velocity separately, calibrate neutral sensor bias, classify dynamic motion independent of static tilt, then trigger the existing bowling roll action.
- Calibration collects 12 browser sensor events; pure helper accepts at least 8. Gyroscope deltas use a 180°/s threshold and linear acceleration fallback uses 7.5m/s². These are initial software thresholds, not device-validated tuning.
- Preserve existing host authority: motion classification is client-side input only and the existing roll request/turn validation remains unchanged. Retain the manual touch button and Reduced Motion.
- This is not continuous tool tracking or motion-pose replication. Tennis racket/boxing fist, split-screen cameras, and remote first-person views remain future work.

## v0.54 validation decision — keep failure history, merge only green HEAD (2026-12-14)
- Preserve the first CI failures in the session record: helper scope/type errors in `49298644581`, then floating-point exact equality in `49299001553`.
- Use tolerance comparison for computed calibration means rather than brittle exact binary floating-point equality.
- Green code HEAD `f30a429bb886556cb0dc4b2399c9cc08feb4b2a0` passed CI `49299148912`: build, Vitest 15/15 files / 125/125 tests, Node 95/95. Pages build/upload `49299149033` succeeded; deployment skipped because Pages is disabled.
- Final docs closeout changes the head; merge is permitted only after the new exact-head CI passes.

## Decision — v0.54 calibrated motion increment merged (2026-12-14)
- PR #60 merged by squash at `f7366f0b5b2bcda57f37acfcfe3ac125b326586e`.
- Exact PR-head CI `49299499957` and exact merge-SHA CI `49299711286` passed. The PR-head run passed build, Vitest 15/15 files / 125/125 tests, Node 95/95.
- This delivers a calibrated movement trigger for the existing bowling action, not full Wii-like object tracking. Keep tennis/boxing tools, local split-screen, remote first-person, and motion-pose sync as future work pending code/device evidence.

## Decision — v0.55 game-specific motion action contract (2026-12-15)
- Represent calibrated movement as a game-scoped action with signed 3-axis direction, normalized speed, normalized intensity, and explicit tool identity. Keep adapters independent and reject cross-game/tool input.
- Ship the first renderer response as a local controller bowling-ball preview. It is not a scoring action; the existing bowling roll message, TV score engine, and host authority remain unchanged. Do not transmit motion pose over LAN.
- Add an isolated tennis racket projection and deterministic ball-collision helper as a future-scene foundation; do not claim a playable tennis scene.
- Do not implement combat/fist motion mapping in this increment. TV split-screen and remote participant first-person remain planned/unverified.
- Keep all animation optional under Reduced Motion and preserve touch/keyboard, free/local, checkpoint/schema, legacy payload, append-only restore-history, and LAN security/protocol.

## Decision — v0.55 merged (2026-12-15)
- Merge PR #61 by squash only after final PR-head CI and full diff review.
- Verified PR head 3de6326fc2797fb3200fe5b5aa130ac728347800 with CI 49413145958: build, Vitest 16/16 files / 134/134 tests, Node 95/95 passed.
- Merge SHA 2fa5accd5bd55688b891f83151b92e2891c94d8d passed exact merge-SHA push CI 49413403926 with the same totals.
- Pages artifact build/upload 49413145830 succeeded; deployment skipped because has_pages=false. No live Pages or device-test claim.
- Preserve the non-combat scope and all authority/protocol/data boundaries described in the v0.55 decision above.

## Decision — v0.56 minimum TV split-screen rendering (2026-12-15)
- Implement the first two player perspectives as two separately clipped DOM render viewports with independent CSS perspective/yaw/pan values, using the existing bowling lane primitives. This fits the current DOM/CSS renderer without adding a paid dependency or introducing a second game engine.
- Use deterministic symmetric projections: slot 0 yaw -11deg / pan -4%; slot 1 yaw +11deg / pan +4%; 48deg pitch, 720px perspective. Each viewport independently renders its scene subtree and reads only the existing BowlingState.
- The component is presentation-only. It does not calculate or alter scores, turns, state revisions, checkpoints, LAN messages, authentication, authorization, or protocol.
- Reduced Motion disables decorative ball travel. The split-screen itself and essential status remain visible.
- This is a 2.5D CSS rendering proof, not a full 3D world camera or physical-device evidence. Remote participant-specific first-person remains planned/unverified.

## Decision — v0.56 verified merge (2026-12-15)
- Squash-merge PR #62 at 65eda439051ca9b2c49ed9f75fc757091f54ed99 after final PR head f399e9ccf593ee64014ccaa7be0d80cd14c59f49 passed exact-head CI #613 (17/17 Vitest files, 137/137 tests, Node 95/95).
- Exact merge-SHA CI #614 also passed with the same test totals.
- Pages artifact build/upload succeeded in PR run #329; deploy skipped in pull_request context. No live deployment or device evidence is claimed.
- Keep remote participant-specific first-person planned/unverified and retain all v0.56 authority, data, accessibility and free/local boundaries.

## Decision — v0.57 read-only participant first-person contract (2026-12-15)
- Implement the smallest safe foundation as `projectParticipantFirstPersonView`: a pure projection from the existing BowlingState and participant assignment; do not change the LAN wire contract or add per-participant camera messages.
- Represent unassigned, waiting, and invalid slot states explicitly. For an assigned participant, expose that player's score/turn and the common frame/ball/pins status with a deterministic first-person camera intent.
- Explicitly mark `rendering: 'not-implemented'`. This prevents a data contract from being misreported as a working remote renderer. Actual participant first-person remains planned/unverified.
- No score authority, host permission, LAN protocol, checkpoint/schema, legacy payload, or restore-history change is allowed in this slice.

## Decision — v0.57 verified closeout (2026-12-15)
- Squash merge PR #63 as `9f60c0448f551e080580e601ddab7c63ad6dab76` after reviewed head `7fe63ff46adf3d256fe78f472b6ea39b864e83ec` passed exact-head CI #626.
- Exact merge-SHA CI #627 passed build + Vitest 18/18 files / 141/141 + Node 95/95.
- Full Actions pagination retrieved all 959 runs across CI and Pages workflows; no run remained in progress. PR Pages artifact uploaded, deploy skipped.
- Keep actual participant first-person rendering, live Pages and physical-device testing explicitly unverified.
- Final closeout Actions inventory: 968/968 unique runs retrieved across CI (636) and Deploy GitHub Pages (332); 294 push and 674 pull_request events; 408 success, 428 cancelled, 132 failure; 0 still running.

## Decision — v0.58 participant first-person scene
- Implement the first participant-scoped React renderer inside the existing LAN controller screen, not by changing LAN protocol or adding new messages.
- The source of truth remains the host-synchronized BowlingState and host-assigned playerSlot. Disconnected/reconnecting controllers do not display stale scene state.
- Use a static CSS perspective lane with score/turn HUD; touch throw controls remain independent and keyboard focus remains available.
- Treat automated DOM render evidence as component integration evidence only; do not claim physical-device or live LAN validation.

## Decision — v0.58 verified closeout
- Merge PR #64 at `2e5689fda243edd3f09423a011f328cd5a860ba3` after exact-head CI #642 passed.
- Exact merge-SHA CI #643 passed build + 147 Vitest + 95 Node tests.
- Keep renderer scope as read-only participant UI. No scoring authority, LAN protocol, checkpoint/schema, legacy payload, or restore-history changes.
- Treat automated DOM rendering as component evidence only; physical phone/TV and multi-device behavior remain unverified.


## 2026-12-15 — v0.59 host-accepted participant roll feedback
- The participant first-person ball animation is driven only by a change in the assigned player's roll count observed in connected host-synchronized BowlingState.
- Establish a baseline on first connection and after reconnect/identity or slot changes; never animate historical rolls. Ignore rolls belonging to another player and clear stale feedback on the next host state.
- Keep the feature read-only and presentation-only. No LAN protocol, score authority, checkpoint/schema, legacy payload, append-only restore-history, paid service, or runtime dependency changes.
- Reduced Motion disables movement but preserves the accessible confirmation text.



## 2026-12-15 — v0.59 verified release
- PR #65 merged by squash at `c8f9d65fe29bbe082fd87a38a28423afae719a17`; exact reviewed HEAD was `4da18a7598c13c221999a98b9444ecb9b3fc7c15`.
- Exact PR-head CI #655 and exact merge-SHA CI #656 both passed build, Vitest 19/19 files / 149 tests, and Node 95/95.
- Participant roll feedback is read-only presentation driven by the assigned player's own host-synchronized roll-count increase. Initial/reconnect snapshots do not replay historical rolls; other-player changes clear the transient feedback.
- Pages artifact upload succeeded in PR workflow #339; deployment was skipped. Physical phone/TV, real multi-device LAN, and live Pages remain unverified.



## 2026-12-15 — v0.60 identity-scoped participant roll feedback
- Store accepted-roll feedback as an identity-scoped value containing the stable participant key (`participant.id` + assigned `playerSlot`) and roll count.
- Gate the visual/status feedback during render against the current key and current host-synchronized roll count. An effect-only reset is too late to prevent one render of stale feedback after a slot/identity switch.
- Add regression tests where a replacement identity or slot has the same roll count as the previous participant, where the participant's final accepted roll completes the game, and where Reduced Motion suppresses CSS animation but leaves the accessible announcement.
- This is presentation-only. No LAN, score, persistence, checkpoint/schema, legacy payload, restore-history, touch/keyboard or free/local policy changes.



## 2026-12-15 — v0.60 verified identity-scoped feedback release
- PR #66 squash-merged at `a1604678b081781b30b3c0fcdf88904c6324fb40` from reviewed head `510793034a560e64d25e15156ae771042efafc03`.
- Exact-head CI #671 and exact merge-SHA CI #672 both passed build, Vitest 19/19 / 152 tests, and Node 95/95.
- The accepted-roll presentation state includes participant ID, assigned playerSlot and roll count; rendering requires identity and count to match. This prevents stale feedback from flashing across equal-count participant/slot changes.
- Tests cover identity/slot replacement, final accepted roll completing the game, and accessible status retention under the Reduced Motion presentation. Existing CSS media rule disables animation.
- Pages artifact upload succeeded; deploy skipped because Pages is disabled. Physical phone/TV and real multi-device LAN remain unverified.
- No LAN authority/protocol, scoring, persistence, checkpoint/schema, legacy payload, append-only restore-history, or paid dependency changes.



## 2026-12-15 — v0.60 final documentation verification
- Exact merge-SHA CI #672 passed on `a1604678b081781b30b3c0fcdf88904c6324fb40`.
- Documentation checkpoint `93c8c2c42ec789eb07bec3596d32179ac5b66345` passed main CI #681: production build, Vitest 19/19 files / 152 tests, Node 95/95.
- One final atomic synchronization of the nine operating docs is to be validated by its exact-main CI.


## v0.61 implementation record — single participant announcement region (2026-12-15)
- Accessibility issue: the ready participant scene had two independent role=status / aria-live=polite regions for turn and accepted-roll confirmation. A roll that also changes the turn can queue separate announcements for one scene update.
- Bounded fix: the existing visual footer is now the single atomic polite status region. Turn, remaining-pin/game-complete, and accepted-roll text remain visible; nested live-region semantics are removed.
- Regression test: accepted-roll confirmation asserts one scene status region with aria-live=polite and aria-atomic=true.
- Presentation/accessibility only. Host-synchronized BowlingState and existing playerSlot remain the only state sources. LAN permissions/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, motion, touch/keyboard, dependencies and free/local architecture are unchanged.
- Exact PR-head CI, review, merge, merge-SHA CI and final-main CI are pending. Physical phone/TV and real multi-device LAN remain unverified.
- Baseline: main edc2fe98afb6f40100ff590ae2b2133685aca382; 0 open PRs; Pages disabled; 1,025 Actions records paginated (430 success, 459 cancelled, 136 failure, 0 in progress; CI 683 + Pages 342).


## v0.61 verified implementation closeout — PR #67 (2026-12-15)
- PR #67 merged by squash from exact reviewed HEAD b22cb57c6774229e7b8f63b2ec481856e394a1c8 at merge SHA 441f7a5a80a095d63972f2dc09f5d98d7f79dc9a.
- Exact PR-head CI #685 / run 49443107373 passed production build, Vitest 19/19 files / 152 tests, and Node integration 95/95. Exact merge-SHA CI #686 / run 49443311557 passed the same totals.
- The ready participant scene now exposes one atomic polite status region for turn, remaining pins/game completion, and accepted-roll confirmation. Regression assertion verifies exactly one role=status region with aria-live=polite and aria-atomic=true. All visible text remains.
- PR Pages workflow #344 / run 49443107387 built and uploaded artifact 16833732455; deploy skipped because repository Pages is disabled (has_pages=false). No live Pages deployment is claimed.
- Full Actions inventory snapshot after merge: 1,030/1,030 paginated records; 435 success, 459 cancelled, 136 failure, 0 in progress; CI 686 + Deploy GitHub Pages 344; 332 push and 698 pull_request events.
- PR diff: 11 files (participant scene, regression test, and nine operating/reference documents), +89/-3. Review found no out-of-scope source changes; 0 inline review threads and 0 submitted review objects.
- Reconnect handling, participant ID/playerSlot isolation, local component-state cleanup on unmount, keyboard focus outline, touch-action:pan-y and Reduced Motion CSS were inspected and left unchanged. Only host-synchronized BowlingState and existing playerSlot remain authoritative.
- No LAN permissions/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, motion protocol, touch/keyboard controls, dependencies or paid services changed.
- Final documentation-main CI is pending. Physical phone/TV, actual assistive-technology behavior, and real multi-device LAN remain unverified.


## v0.61 final main CI verification — passed (2026-12-15)
- Final synchronized nine-document main SHA 8e5c3ec71419674d783dab9a8323ff0604cb5a0e passed CI #687 / run 49443562679.
- Exact-head evidence: production build succeeded; Vitest 19/19 files and 152/152 tests passed; Node integration 95/95 passed; zero test failures.
- This run verifies the nine-document closeout commit after PR #67 merge SHA 441f7a5a80a095d63972f2dc09f5d98d7f79dc9a and exact merge-SHA CI #686.
- Repository Pages remains disabled; no live deployment is claimed. Physical phone/TV, actual assistive-technology announcements and real multi-device LAN remain unverified.


## v0.62 participant-screen accessibility audit — bounded fix
- Confirmed a user-impact issue in the integrated LAN controller route: the same turn guidance was exposed by both `.controller-turn-status` and the participant scene's atomic polite footer, creating duplicate screen-reader announcements on host-state updates despite the v0.61 scene-local single-region fix.
- Bounded correction: keep the controller turn guidance visibly readable but remove its live-region semantics; the participant scene's single `role=status`, `aria-live=polite`, `aria-atomic=true` footer remains the announcement source for the participant view. Connection status and waiting/unassigned scene announcements remain distinct.
- Regression test added to the real App LAN integration test for non-live duplicate guidance and the retained atomic scene announcement.
- Inspection retained: host-synchronized `BowlingState` and existing participant ID/`playerSlot` only; reconnect waiting suppresses stale scene rendering; roster assignment updates the existing slot; viewport remains keyboard focusable with visible focus and `touch-action:pan-y`; Reduced Motion disables scene animation.
- No LAN permissions/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard behavior, dependencies, or paid services changed. Automated DOM evidence only; physical phone/TV, assistive-technology output, and real multi-device LAN remain unverified.


## v0.62 merge verification — passed
- PR #68 merged at `1adca6ed2766e5b148922bf34a7f0e62934b6c99` from exact reviewed HEAD `5d53d239bda3458fb6a20eec358ac639ad0bca90`.
- Exact PR-head CI #689 / run 49444748622 passed: production build, Vitest 19/19 files / 152 tests, Node integration 95/95.
- Exact merge-SHA CI #690 / run 49444892194 passed the same production build and full test totals.
- PR Pages workflow #345 / run 49444748781 built and uploaded artifact 16835142597; deploy skipped because repository Pages is disabled. No live deployment is claimed.
- Nine-document closeout is recorded in this commit; its exact-main CI is the next run. Physical phone/TV, actual screen-reader output, and real multi-device LAN remain unverified.


## v0.62 documentation-main CI verification — passed
- Exact documentation-main SHA `e403e8159d5cde78bfc99d9bf3b732a455066085` passed CI #691 / run 49445092192.
- Verified production build, Vitest 19/19 files / 152 tests, and Node integration 95/95; zero failures.
- Full Actions inventory snapshot: 1,036 runs (CI 691, Deploy GitHub Pages 345); 441 success, 459 cancelled, 136 failure, 0 in progress; 336 push and 700 pull_request events.
- Repository Pages is disabled (`has_pages=false`); artifact upload is not a live deployment. The next nine-document verification note will receive its own exact-main CI.
- Physical phone/TV, actual screen-reader output, and real multi-device LAN remain unverified.


## v0.63 participant keyboard-focus recovery — implementation record
- Source audit confirmed LAN join ordering: `RoomRegistry.join` publishes the roster to the newly joined controller before `lan-websocket` sends the `joined` snapshot. `LanClient` keeps the UI in `연결 중` / `재연결 대기` until `joined`, so roster-before-joined does not expose stale participant state; the joined snapshot remains authoritative for participant ID, playerSlot, and host-synchronized BowlingState.
- Confirmed keyboard accessibility gap: reconnect replaces the ready scene with a waiting scene and unmounts its only keyboard-focusable participant viewport. No focus intent was retained or restored when synchronized state returned.
- Bounded fix: remember focus only when the participant viewport had focus; restore it after the connected host-state scene returns, using `preventScroll`. Clear the restoration intent when focus is deliberately moved to another page control.
- Regression test covers ready → reconnect waiting → connecting → ready, restored focus, and no focus theft after the user moves focus elsewhere. Existing Reduced Motion, touch scrolling, participant identity, and host-state rules remain unchanged.
- No LAN permissions/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, or paid services changed. Physical keyboard, mobile touch, TV, screen-reader output, and multi-device LAN remain unverified.


## v0.63 verified implementation closeout — PR #69 (2026-12-15)
- PR #69 merged as `1a02726fb9acbbc7f309cee53f5aa0cc9320087a` from exact reviewed feature HEAD `616c4c79aaaa0b034f443a6af4cf6060ef28dc64`.
- Exact PR-head CI #694 / run 49450499772 passed: production build, Vitest 19/19 files / 153 tests, Node integration 95/95.
- Exact merge-SHA CI #695 / run 49450637862 passed the same full test totals with zero failures.
- PR Pages workflow #347 / run 49450499768 uploaded artifact 16836858949; deploy was skipped because repository Pages is disabled (`has_pages=false`). No live deployment is claimed.
- Reconnect event order is documented: roster publication precedes joined response, while LanClient keeps the scene in connecting/reconnecting presentation until joined. Host-synchronized BowlingState and the joined/roster participant identity remain authoritative.
- Focus recovery is scoped to a previously focused participant viewport; moving focus to another page control cancels restoration. Reduced Motion and touch scrolling remain unchanged.
- No LAN permission/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, motion protocol, dependency, or paid-service changes. Physical keyboard, mobile touch, TV, screen-reader output, and real multi-device LAN remain unverified. Final nine-document main CI follows this closeout commit.


## v0.63 final documentation-main verification and audit closeout (2026-12-15)
- Initial implementation commit `c56faf90ebea803ecb907a119b56096bd2022346` failed CI #693 / run 49450445300: the new reconnect focus regression exposed missing focus capture on the ready scene (152/153 tests). The test was retained; the ready-scene focus handlers were added in amended exact feature HEAD `616c4c79aaaa0b034f443a6af4cf6060ef28dc64`.
- Exact feature-head CI #694 / run 49450499772 passed: build, Vitest 19/19 files / 153 tests, Node integration 95/95.
- PR #69 merged as `1a02726fb9acbbc7f309cee53f5aa0cc9320087a`; exact merge-SHA CI #695 / run 49450637862 passed the same totals.
- Documentation-main SHA `ba01483a4aa11b13a98a0de16c7975184b8e9f4a` passed CI #696 / run 49450885576: build, Vitest 19/19 / 153, Node integration 95/95, zero failures.
- Full Actions inventory at this audit snapshot: 1,043 runs; CI 696 and Deploy GitHub Pages 347; 447 success, 459 cancelled, 137 failure, 0 in progress; 339 push and 704 pull_request events.
- PR Pages artifact `16836858949` uploaded successfully; deployment skipped because `has_pages=false`. No live Pages deployment is claimed.
- No LAN permission/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, motion protocol, touch scrolling, Reduced Motion, dependencies, or paid-service changes. Physical keyboard, mobile touch, TV, screen-reader output, and real multi-device LAN remain unverified.
- This entry records the final implementation and verification snapshot; the subsequent documentation-only closeout commit receives its own exact-main CI.


## v0.64 reconnect focus ownership regression (2026-12-15)
- Baseline main: `568c2a3ea94e7ae06c9e7666cfcdcc93cbc9a5a3`; open PRs at start: 0; baseline exact-main CI #697 / run 49451124959 passed.
- Source audit traced controller event order through `RoomRegistry.join`, `#publishRoster`, `server/lan-websocket.mjs`, `LanClient`, and `src/ui/App.tsx`: roster publication precedes the joining socket's `joined` response; `joined` carries the current participant ID, slot, roster and game-state snapshot. The old socket is ignored after replacement. Slot assignment changes roster identity/slot without mutating the host-owned bowling state; participant scene feedback is already identity-and-slot scoped. No proven event-order, stale-state, or slot-projection defect warranted a protocol change.
- Confirmed one user-visible keyboard defect in `src/ui/ParticipantFirstPersonScene.tsx`: when the viewport held focus, the connection dropped, and the user focused another page control during the waiting interval, the reconnect effect unconditionally reclaimed focus. The existing test covered moving focus only after reconnection and missed this interval.
- Regression-first evidence: test-only PR #70 HEAD `98a1ada03d71216b6a0fe6fe44a6aff2555407df` failed CI #698 / run 49452884618 as expected: 18/19 files, 153/154 tests; the new test failed because focus returned to the viewport instead of the external button.
- Limited fix: before restoring, inspect `document.activeElement`; if focus is already on another non-body element, cancel the pending restoration. Added a regression test for focus moving to an external control while disconnected. Exact implementation HEAD `c8dd299cb016b5e1e34390a7954670e61711edf4` passed CI #699 / run 49452960939: build, Vitest 19/19 files and 154/154 tests, Node integration 95/95.
- Mobile scroll audit: viewport retains `touch-action: pan-y`; no scroll CSS or touch handlers changed. Reduced Motion CSS and accessible status text remain intact. These are source/test observations, not physical-device validation.
- No LAN permission/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, motion protocol, touch scrolling, dependencies, or paid-service changes. Free/local-only operation remains unchanged. Physical keyboard, mobile touch/scroll, TV, screen-reader output, and real multi-device LAN remain unverified.
- PR Pages workflow #349 / run 49452961141 completed successfully for the build/artifact stage; repository Pages remains disabled (`has_pages=false`), so no live deployment is claimed.
- Full Actions inventory snapshot after the feature PR: 1,048 runs (CI 699; Deploy GitHub Pages 349), 450 success, 138 failure, 459 cancelled, 1 in progress; 340 push and 708 pull_request events. These are lifetime workflow totals, not current-main health counts.
- Follow-up: verify final documentation-inclusive PR HEAD CI, review the complete PR diff, merge only with the exact reviewed head, then verify exact merge-SHA and final main CI. Keep physical-device checks explicitly unverified.


## v0.64 merge and verification closeout (2026-12-15)
- PR #70 was fully reviewed (11 files: one implementation file, one regression-test file, and all nine operating documents; 144 additions, zero deletions) and merged after exact documentation-inclusive HEAD `009e47140f3bb3f3abeaf3c35235a97395f3f6e4` passed CI #700 / run 49453274226: production build, Vitest 19/19 files and 154/154 tests, Node integration 95/95. Pages artifact run #350 / 49453273924 succeeded; no deployment occurred because `has_pages=false`.
- Merge commit: `b5c13002a4b79323b2ff6f4c6b391e70b99d982c`. Exact merge-SHA main CI #701 / run 49453394889 passed: production build, Vitest 19/19 files and 154/154 tests, Node integration 95/95.
- Main was rechecked at the merge SHA; open PR count: 0. Repository metadata confirms `has_pages=false`.
- Full Actions inventory after merge CI: 1,051 runs (CI 701; Deploy GitHub Pages 350), 454 success, 138 failure, 459 cancelled, 0 in progress; 341 push and 710 pull_request events. Historical failures/cancellations are lifetime totals and do not indicate current-main CI failure.
- The final nine-document closeout commit follows the successful exact merge-SHA CI. Its own exact-main CI is the final verification gate; report its actual result separately and do not infer success from artifact upload.
- Physical keyboard, mobile touch/scroll, TV, screen-reader output, and real multi-device LAN remain unverified. Free/local-only operation and all protected data/protocol boundaries remain unchanged.


## v0.65 controller reconnect state consistency (2026-12-15)
- Baseline main: `eae85e74cc1429964f29e5705a98a45b0292dd92`; start-of-cycle open PRs: 0; baseline main CI #702 / run 49453660042 passed; repository Pages is disabled (`has_pages=false`). All 1,052 historical Actions runs were enumerated before the cycle.
- Source audit: `RoomRegistry.join` advances the server-owned session generation, restores the existing participant ID/slot, and synchronously publishes `roster` before `lan-websocket.mjs` sends the joining socket's `joined` snapshot. The snapshot includes participantId, playerSlot, roster, gameState, and stateRevision. The old socket is fenced by LanClient's socket identity check and RoomRegistry's session-generation check. Host state sync already rejects revisions other than current+1; this server protocol was not changed.
- Proven browser defect in `src/ui/App.tsx`: the controller applied every `game_state` payload without checking its revision and retained old playerSlot/gameState/roster through reconnect wait. This could render an obsolete turn/slot as current while the phone was disconnected, and an older snapshot delivered to the UI could overwrite a newer view.
- Limited fix: initialize a controller revision fence from each authoritative `joined` snapshot; accept `game_state` only with an integer revision strictly greater than the last accepted revision; ignore pre-`joined` roster events for slot assignment while still displaying the roster; clear slot, game state, and roster whenever transport is not connected, then restore them from the next `joined` snapshot.
- Regression-first browser evidence: test-only PR #71 HEAD `bb0c0256f380b366057a589e67a83c0d8b40b134` failed CI #703 / run 49454831323 as expected: 18/19 Vitest files and 154/155 tests; the stale host revision overwrote the newer controller turn view.
- Actual host integration coverage: `server/lan-host.node.mjs` now checks real OS child-process host join ordering (`roster` before `joined`), participant identity and reassigned slot across host restart/reconnect, authoritative joined state/revision, rejection of stale state_sync without a controller game_state broadcast, and delivery of the next valid revision.
- Fixed exact PR HEAD: `c975c779f9725baad1a0be54c0572823e458dc63`; CI #706 / run 49455133911 passed production build, Vitest 19/19 files and 155/155 tests, Node integration 95/95. Pages artifact run #354 / 49455133920 passed build/upload; no live deployment occurred because Pages is disabled.
- Full PR diff at this revision: 3 files (ControllerScreen implementation, browser regression test, actual OS LAN host integration test), 123 additions and 7 deletions. No LAN permissions/protocol, score logic, checkpoint/schema, legacy payload, append-only restore-history, CSS touch scrolling, Reduced Motion, dependency, or paid-service changes. Free/local operation remains unchanged.
- Still unverified: physical phone/TV/keyboard/touch-scroll/screen-reader tests and actual household Wi-Fi behavior. Automated real OS host tests are not a substitute for physical-device validation.
- PR #71 remains open pending final documentation-inclusive HEAD CI and full diff review. Next: update all nine docs, verify exact-head CI and Pages artifact, merge only the reviewed head, verify exact merge-SHA CI, then final main CI and closeout documentation.


## v0.65 merge and verification closeout (2026-12-15)
- PR #71 merged successfully after full 12-file diff review (3 implementation/test files plus 9 operating documents; 240 additions, 7 deletions). Reviewed documentation-inclusive PR HEAD: `b16b31a56dd05dd273ea17b037f3eb6683cce221`; exact-head CI #707 / run 49455484988 passed production build, Vitest 19/19 files and 155/155 tests, Node integration 95/95. Pages artifact #355 / run 49455485007 passed build/upload; repository Pages is disabled (`has_pages=false`), so no live deployment is claimed.
- Merge commit and main at merge: `1627afa925878f64c9b1b62b8a9c76342588086e`. Exact merge-SHA CI #708 / run 49455650113 passed production build, Vitest 19/19 files and 155/155 tests, Node integration 95/95.
- Final post-merge inspection: main equals the merge SHA; PR #71 is closed/merged; open PR count is 0; Pages remains disabled.
- Complete Actions inventory at merge: 1,063 runs (CI 708; Deploy GitHub Pages 355), 463 success, 141 failure, 459 cancelled, 0 in progress; 343 push and 720 pull_request events. All 1,063 were fetched across 11 pages; these are lifetime totals, not current-main health indicators.
- This nine-document closeout is a documentation-only main commit after successful exact merge-SHA CI. Its own exact-main CI #709 is the final verification gate; do not infer success until its result is checked.
- Physical phone/TV/keyboard/touch-scroll/screen-reader and household Wi-Fi validation remain unverified. Automated OS-host tests do not replace physical-device testing. Free/local-only operation and all protected LAN/data boundaries remain unchanged.


## v0.65 final main CI verification (2026-12-15)
- The prior nine-document closeout commit `49621c537dbda8fe65a209f6620111b110df91b5` passed exact-main CI #709 / run 49455991303: production build, Vitest 19/19 files and 155/155 tests, Node integration 95/95.
- At that verification point main matched `49621c537dbda8fe65a209f6620111b110df91b5`; PR #71 was merged and open PR count was 0; repository Pages remained disabled.
- Full Actions inventory at that point: 1,064 completed runs (CI 709; Deploy GitHub Pages 355), 464 success, 141 failure, 459 cancelled, 0 in progress; 344 push and 720 pull_request events. This is a lifetime inventory snapshot, not a current-main health score.
- This follow-up records the observed #709 result across all nine operating documents. Its documentation-only commit is separately verified by the subsequent exact-main CI; physical-device and household Wi-Fi validation remain unverified.


## 2026-12-15 — v0.66 concurrent reconnect contract
- Multiple controller joins are processed in the host event loop; each socket's `joined` payload is a snapshot taken at that participant's own join time, not a promise that all concurrently joining sockets receive identical rosters.
- The new socket receives `roster` before `joined`; a later concurrent join produces another `roster` update, and clients must converge from the ordered stream.
- Existing participant IDs retain their assigned slots across reconnect. A new identity may claim only a genuinely free slot; disconnected identities continue reserving their persisted slots.
- Host state advances only at the next exact revision; stale or duplicate revisions must not be broadcast to controllers.
- No production defect was proven in this cycle; retain the protocol and improve its integration coverage instead of making an unsupported runtime change.


## v0.66 final documentation-head verification (2026-12-15)
- Nine-document closeout commit `0fdb7315448d8cef42273bdf8ecd1be56c107299` passed exact-main CI run `49506815722`: production build, Vitest 19/19 files / 155/155 tests, Node integration 96/96.
- At this inventory snapshot, all 1,071 Actions runs were enumerated across 11 pages: CI 714, Deploy GitHub Pages 357; 470 success, 142 failure, 459 cancelled, 0 in progress; 347 push and 724 pull_request events. These are lifetime totals, not current-main health metrics.
- Main matched the documentation commit; open PRs: 0. Repository Pages remains disabled (`has_pages=false`). Physical-device verification remains unverified.

## 2026-12-15 — v0.67 browser-profile reconnect contract
- Two browser profiles have independent local storage and therefore distinct persistent controller IDs; reconnect within each profile must retain its own ID.
- Each controller connection receives its own `roster` then `joined` sequence. A `joined` roster is a point-in-time snapshot and may differ between concurrent joiners; subsequent ordered `roster` messages converge the UI.
- Once joined, roster updates are authoritative for the controller's current playerSlot. Reconnect clears stale turn presentation until the new joined state arrives.
- The controller UI accepts only strictly newer game-state revisions and ignores callbacks from superseded WebSocket instances.
- No production defect was reproduced in this cycle. Keep runtime, LAN protocol/permissions, score logic, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local operation unchanged.

## 2026-12-15 — v0.68 product outcome over test volume
- The objective is a playable, coherent game experience. Test count and test-only implementation are not independent success criteria.
- v0.68 expands the controller UI test to three independent browser profiles and three deterministic reconnect rounds. It verifies stable profile identity, distinct joined snapshots, roster convergence, slot reassignment, stale revision rejection, and superseded-socket callback fencing.
- The first PR CI failure was an incorrect assertion that every controller screen displays all roster names. The actual UI shows the participant count and that profile's own name; the assertion was corrected. This did not reproduce a runtime defect.
- No production code change is authorized by this evidence. LAN permissions/protocol, scoring, checkpoint/schema, legacy payloads, append-only restore-history, Reduced Motion, and free/local-only operation remain unchanged.

## 2026-12-15 — v0.68 merge closeout
- PR #74 was merged after full review of 10 files: one test file plus all nine operating/reference documents (262 additions, 8 deletions).
- Reviewed feature HEAD: `3bf4ae6a9a504be44d18bb539d78f1252885d16e`; merge/main SHA: `70bf917c452870ff2568d708039ea37dd329f1fb`.
- Exact PR-head CI #730 / run `49541507689` and exact merge-SHA CI #731 / run `49541719266` both passed production build, Vitest 19/19 files / 157/157 tests, and Node integration 96/96.
- The first CI failure was an inaccurate test assertion about roster name presentation, not a runtime defect. The test was corrected to the actual controller UI contract.
- No production runtime, LAN permission/protocol, score logic, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependency, or paid-service change was made. Pages is disabled; physical-device validation remains unverified.


## 2026-12-16 — v0.69 LAN match roster
- LAN room creation enters a lobby without persisting a placeholder eight-player BowlingState. The TV explicitly starts a match from the connected roster ordered by server-assigned contiguous playerSlot values; the game contains exactly those participants.
- Slot assignment is locked once the match starts so the existing server-authoritative playerSlot-to-activePlayer contract cannot drift. Rematch preserves the current match's participant count and order.
- No LAN permission/protocol, score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependency, or paid/local policy changes.


## 2026-12-16 — v0.69 verified result
- PR #75 merged as `9b87ba7462970612834f7b2fdc2c6e106d99f68f` from exact reviewed HEAD `70d268a9bdd1b9fdf06e6fa4cb8d0a2d4aa58cf8`.
- Exact-head CI `49677264613` and merge-SHA CI `49677471194` passed build, Vitest 19/19 / 158/158, and Node integration 96/96.
- Three-controller lobby creates a match from actual contiguous assigned slots; assignment locks during play; rematch retains the current match roster. The existing BowlingState engine remains the only scoring authority.
- Pages artifact succeeded but deployment was skipped; real browser, physical devices, and household Wi-Fi remain unverified. No LAN protocol/permission, checkpoint/schema, legacy payload, restore-history, Reduced Motion, or free/local boundary changed.


## v0.69 documentation-main CI verified (2026-12-16)
- Documentation closeout commit `667ae7b0108a1f6c9bf68b617060c492d0f51fd7` passed exact-main CI run `49677850046`: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- This confirms the nine-document closeout tree builds and tests successfully. Real browser/physical-device/household Wi-Fi and live Pages deployment remain unverified; PR Pages deploy job was skipped.


## 2026-12-16 — v0.70 all-player TV first-person presentation
- Replace the two-player `SplitScreenCameras` TV block with `TvFirstPersonViews`, which maps all authoritative `game.players` to read-only participant-scoped first-person scenes.
- Derive active emphasis and per-player scores through existing `projectParticipantFirstPersonView` and `BowlingState`; no new scoring or LAN authority. Use three/two/one responsive columns at TV/tablet/mobile widths and retain text/semantics when Reduced Motion is enabled.
- Preserve all LAN permission/protocol, checkpoint/schema, legacy payload, append-only restore-history, and free/local boundaries. Physical devices and Pages remain separate verification gates.


## v0.70 verified closeout (2026-12-16)
- PR #76 merged from reviewed exact feature HEAD `cdb54553635a104832b3b7560e587df0297ee0d7` as merge SHA `be30a3a9bd2a1fc04cbdd78b7d46a845326ac7cf`.
- Exact feature-head CI run `49680880934` and exact merge-SHA CI run `49681044541` both passed: Production build, Vitest 19/19 files / 159/159 tests, Node integration 96/96.
- PR Pages artifact workflow `49680881038` successfully built and uploaded the artifact; its deploy job was skipped. Repository metadata confirms `has_pages=false`. No live Pages deployment is claimed.
- All nine operating/reference documents updated. No actual browser session, physical TV/phone, or household Wi-Fi play was performed; those remain unverified.
- TV now renders one read-only first-person view for every `BowlingState.players` entry, with player-specific score/roll feedback, slightly offset independent viewpoints, and active-turn emphasis from `game.activePlayer`. Responsive 3/2/1 columns and Reduced Motion text/status remain.
- LAN permissions/protocol, score authority, checkpoint/schema, legacy payload, append-only restore-history, dependencies, and free/local-only policy remain unchanged.


## v0.70 final-main CI confirmation (2026-12-16)
- The nine-document closeout commit `2fea597cd238f0d4911d8c519113577bc332f473` passed exact-main CI run `49681226596`: Production build, Vitest 19/19 files / 159/159 tests, Node integration 96/96.
- Full Actions inventory at this checkpoint: 1,120 runs across 12 pages — CI 745 (274 success, 350 cancelled, 120 failure, 1 in progress); Pages 375 (226 success, 116 cancelled, 33 failure). These are lifetime history totals, not a health percentage.
- Repository Pages setting remains `has_pages=false`; PR artifact upload does not imply deployment. Physical TV/phone and household Wi-Fi play remain unverified.


## v0.71 — Active Player Spotlight (2026-12-16)
- TV now places the authoritative active player's read-only first-person lane first and gives it a dominant full-row spotlight; all other players' independent lanes, scores, remaining pins, and turn states remain visible.
- Accepted-roll feedback remains derived from each player's existing host-accepted roll state. The completed TV view links directly to the existing final score/rank section; scoring and final-result projections are unchanged.
- Responsive layout uses a full-width spotlight with companion views in two columns on TV/tablet and stacked views on narrow mobile. Reduced Motion suppresses transitions while retaining all score, turn, and feedback text.
- No LAN permission/protocol/message, score authority, checkpoint/schema, legacy payload, append-only restore-history, dependency, or paid/cloud service changes. Free/local-only operation is preserved.
- Baseline main `12a2452915f67770389ea7a8a0fb5a5c7726c390`; baseline push CI run `49681451158` succeeded; start-of-cycle open PRs: 0. PR-head, merge-SHA, final-main CI and Pages/device verification remain pending.


### v0.71 CI feedback and correction
- First PR CI run `49683229389` completed install and Production build successfully; Vitest reported 18/19 files and 159/160 tests passing.
- The sole failure was an existing `App.test.tsx` title assertion still expecting the pre-spotlight heading. The feature rendered the new heading as intended; the test expectation was updated to the new user-facing label. No test was removed or weakened.
- The PR Pages workflow `49683229366` built and uploaded artifact `16945398801`; deploy job was skipped. This is not a live Pages deployment.
- Re-run on the new exact PR HEAD is required before merge. No merge is authorized by this failed first run.


## v0.71 merge and exact merge-SHA verification (2026-12-16)
- PR #77 full 14-file diff reviewed and merged with expected feature HEAD `9e0353e8410345adc23d6e8ef9aba9d33c94b3dd`; merge commit/main at merge: `2c7222033a5ed746acf73fe2b640b399eb3d8c7d`.
- Exact feature-head CI run `49683460663` passed install, Production build, Vitest, and Node integration (96/96). Exact merge-SHA push CI run `49683634731` also passed the same workflow.
- The first feature CI run `49683229389` caught one stale heading expectation; the assertion was corrected, not removed, and the next exact-head run passed.
- PR Pages workflow `49683229366` built and uploaded artifact `16945398801`; deploy was skipped. A subsequent PR Pages run `49683460658` remained pending with no jobs/artifact visible at closeout. No live Pages deployment is claimed.
- All nine operating/reference documents have this v0.71 record. LAN permission/protocol, score authority, checkpoint/schema, legacy payload, append-only restore-history, and free/local-only constraints remain unchanged.
- Physical TV/phone, household Wi-Fi, and actual browser-session play remain unverified. Final documentation-inclusive main CI is pending.


## v0.72 — LAN bowling roll confirmation (2026-12-16)
- Gameplay issue found after v0.71: a controller's roll button remained available between the host's immediate `ack` and the TV's newer authoritative `game_state`. Repeated taps could create confusing duplicate/rejected attempts while the first accepted roll was still being reflected.
- Controller now has a local presentation-only pending state. A successful socket send disables the roll button and shows “TV 반영 대기 중…”. Host `delivered` / `duplicate` acknowledgements do not falsely claim that the TV display has updated; only a newer authoritative `game_state` clears the pending state. Rejected acknowledgements clear it with actionable feedback.
- On reconnect, the existing `joined.pendingRoll` snapshot restores the waiting indicator only when its `playerId` matches this controller identity. No new LAN message, field, permission, scoring rule, or authority was introduced.
- The guard applies to touch and motion-triggered sends. Preview mode remains same-device BroadcastChannel behavior. Reduced Motion remains unaffected because no new animation was added.
- Preserved TV-owned player assignment, host-authoritative score/game state, revision ordering, existing outbox/checkpoint/schema, legacy payload handling, append-only restore-history, and free/local-only operation. No paid/cloud dependency or service.
- Baseline main `efe334a681af3b96b1755b1b80905c67c18c17a9`; PR #78: `https://github.com/UForPel/wii-party-home/pull/78`; current feature HEAD `eb3115db720f42cfec73e21e7143b4e41abcec49`.
- Added a browser UI test for single-submit behavior, host delivery acknowledgement vs TV state reflection, rejection recovery, and restoring a pending roll from the existing joined snapshot. Exact-head CI, merge-SHA CI, final-main CI, Pages deployment, and physical-device testing are not yet verified.


### v0.72 exact-head verification and test corrections
- The first PR CI attempt `49685006933` passed install and Production build but failed one new UI assertion because it selected the LAN connection status instead of the controller's pending feedback. The assertion now checks the rendered controller text.
- The second attempt `49685252174` passed install and Production build but exposed a test-fixture mistake: the simulated second ball correctly advanced the active player, so the button remained disabled for turn ownership after the pending state cleared. The reconnect-confirmation fixture now keeps the same player's turn while checking pending-state release. Product authorization and score behavior were not changed.
- Exact PR HEAD `4d97f9f20646ec50fc2d9c42486b1cb6e4dbe9d2` passed CI run `49685366975`: Production build, Vitest 19/19 files / 161/161 tests, Node integration 96/96.
- The initial implementation checkpoint was `eb3115db720f42cfec73e21e7143b4e41abcec49`; the nine-document update then produced `cfa5abdc94acbc0d7dc68dc2a5b81fe2a7c49248`; the exact tested feature HEAD is now `4d97f9f20646ec50fc2d9c42486b1cb6e4dbe9d2`.
- PR Pages run `49685366960` is pending with no job or artifact available at this check. The prior repository Pages setting was `has_pages=false`; no live Pages deployment is claimed. Physical TV/phone and household Wi-Fi remain unverified.
- All nine operating/reference documents contain the v0.72 finding, implementation, and verification history. Merge-SHA CI and final documentation-inclusive main CI remain pending.


## v0.72 merge and final verification (2026-12-16)
- PR #78 merged after full 11-file diff review (nine operating/reference documents plus `src/ui/App.tsx` and `src/ui/App.test.tsx`), 307 additions / 3 deletions. Reviewed feature HEAD: `c935b48ff526eea63ce62223e77c2817d7a9673a`.
- Merge commit: `05b0639c9b5ca5793b152b7888e06f60c10c8f73`.
- Exact feature/test HEAD `4d97f9f20646ec50fc2d9c42486b1cb6e4dbe9d2` passed CI `49685366975`; documentation-inclusive exact PR HEAD `c935b48ff526eea63ce62223e77c2817d7a9673a` passed CI `49685630197`; exact merge-SHA push CI `49685811568` passed. Each verified Production build, Vitest 19/19 files / 161/161 tests, Node integration 96/96.
- Initial PR test runs `49685006933` and `49685252174` found test selector/fixture errors. They were diagnosed and corrected without deleting or weakening tests; the full history is retained above.
- PR Pages run `49685630073` successfully built and uploaded artifact `16948086137` (111,708 bytes; SHA-256 `5a9303b1726ea372ffcf0d6f4e18857bd167055a01b25d144eef11dda9a5cf7a`). Deploy job was skipped; this is not a live Pages deployment. The repository's previously confirmed Pages setting is `has_pages=false`.
- All nine operating/reference documents updated on main with this merge and verification record. Final documentation-inclusive main CI is the remaining automated gate.
- Physical TV/phone, household Wi-Fi, and real browser-session play remain unverified. LAN protocol/permissions, TV-owned scoring authority, checkpoint/schema, legacy payload compatibility, append-only restore-history, Reduced Motion, and free/local-only constraints were preserved.


## Decision — v0.73 result feedback follows authoritative state deltas (2026-12-16)
- The TV derives its presentation from the pre-roll and post-roll BowlingState already produced by applyRoll.
- A phone derives the same outcome only from a revision-accepted game_state where exactly one existing player ID gains one roll. Acknowledgements alone are not proof of a score/result update.
- Next action wording is projected from the post-roll state: same player next ball, next player turn, or completed match. This avoids a second turn/scoring authority and requires no LAN schema change.


## v0.73 code-head test result
- Exact code/test head `c47b89643a10600c6b00842c25548da50c031886` passed CI `49688140361`: Production build, 19/19 Vitest files, 162/162 Vitest tests, and 96/96 Node integration tests.
- The two earlier failures were test-only turn-cue expectation mistakes; the accepted roll's next player/frame were aligned with `applyRoll` output. The UI continues to read host-authoritative state and does not calculate or mutate score.



## v0.73 documentation-inclusive PR verification (2026-12-16)
- The exact PR HEAD before this verification note, `f8a7eaad92e80e6710950f0b1d6a57b45ad19ada`, passed CI run `49688395746`: npm install, Production build, Vitest 19/19 files / 162/162 tests, Node integration 96/96.
- Full PR diff reviewed: 12 files (the nine operating/reference documents plus `src/ui/App.tsx`, `src/ui/App.test.tsx`, and `src/ui/styles.css`); 219 additions / 27 deletions. No LAN protocol/permission, scoring engine, checkpoint/schema, legacy payload, or append-only restore-history files changed.
- PR #79 is mergeable. Exact final PR head after this note will require its own CI before merge.
- Pages workflow `49688395899` was pending without a job/artifact at this check. An earlier PR Pages build uploaded artifact `16949926364` for an earlier code head; deployment was skipped. No live Pages deployment is claimed. Physical TV/phone and household Wi-Fi remain unverified.



## v0.73 merge and closeout verification (2026-12-16)
- PR #79 merged successfully after full 12-file diff review (nine operating/reference documents plus `src/ui/App.tsx`, `src/ui/App.test.tsx`, and `src/ui/styles.css`), 291 additions / 27 deletions. Documentation-inclusive exact PR HEAD: `47d0279b6bf92b706dd16f5520433af73b9596ed`.
- Merge commit / main at merge: `ca6c55dced0c28f2c678709cf722b07869c3f2b5`.
- Exact PR-head CI `49688589597` passed: Production build, Vitest 19/19 files / 162/162 tests, Node integration 96/96. Exact merge-SHA push CI `49688732112` passed the same gates.
- Code/test HEAD `c47b89643a10600c6b00842c25548da50c031886` also passed exact CI `49688140361` with the same counts. Earlier test-only expectation failures `49687690754` and `49688031564` were corrected to match the existing `applyRoll` turn sequence; no tests were removed/weakened and no scoring or LAN behavior changed.
- Full Actions inventory at closeout: 1,224 runs across 13 pages — CI 808, Deploy GitHub Pages 416; events push 382 / pull_request 842; conclusions success 521 / cancelled 544 / failure 159. Lifetime history totals only, not a current-main health score. Open PRs: 0 at merge verification.
- PR Pages run `49688395899` remained pending without jobs/artifact at closeout. Earlier PR artifact `16949926364` was uploaded for an earlier code head and is not the final docs-inclusive artifact. Deploy job was skipped in earlier successful PR Pages runs; repository Pages was previously confirmed disabled (`has_pages=false`). No live Pages deployment is claimed.
- Physical TV/phone, household Wi-Fi, and actual browser-session play remain unverified. LAN permissions/protocol, TV-owned score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only constraints remain unchanged.
- This nine-document merge closeout creates a new documentation-inclusive main HEAD; its exact-main CI is the final automated gate and must be reported separately.

## 2026-12-16 — v0.74 phone roll availability is explicit and derived
- Keep existing host-owned turn and score state as the sole authority. Add a read-only phone-side explanation for connection unavailable, state pending, unassigned slot, another player's turn, pending host state reflection, completed match, and actionable own turn.
- Explanation and native button disabled state share existing connection/turn/pending predicates. `aria-describedby` associates the control and explanation; no protocol or persisted schema fields are added.

## v0.74 verified closeout — 2026-12-16
- PR #80 merged: `fae25986bac0f14687a179e5292ad8549048251a`; reviewed PR HEAD `d23306435905f4494f6307610c95cd410a9c5cc2`.
- Exact PR-head CI `49691281508` and exact merge-SHA CI `49691436476` both passed: Production build, Vitest 19/19 files / 163/163, Node integration 96/96.
- Phone availability messaging remains presentation-only. Host-side membership, active turn, revision, pending-action and score authority are unchanged.
- Pages artifact build/upload `49691281480` succeeded; deploy skipped, repository Pages disabled. Physical-device testing remains unverified.

## Final documentation-inclusive main CI — 2026-12-16
- Main SHA `92f45bc4ef64e86acb951064c8b473df19d56bab` passed exact-main CI `49691684093`: Production build, Vitest 19/19 files / 163/163 tests, Node integration 96/96. The subsequent final documentation record will receive its own exact-main CI.

## v0.75 — prevent controller input-mode ambiguity (2026-12-16)
- Gameplay gap: while a phone had an active LAN room/socket, the mode switch still allowed selecting same-device preview. New throws were then routed through `BroadcastChannel` while the phone remained connected to the LAN roster, so the visible connection state disagreed with the input destination.
- Fix: disable preview switching while `lanRoom` is active and explain the next action. The player must use **연결 해제** first; existing `LanClient` cleanup closes the socket before preview can be selected. No protocol, permission, player identity, or score authority changes.
- Regression: joined LAN controller cannot switch to preview; explicit disconnect closes the socket; preview becomes selectable only after LAN ends. Static styling respects Reduced Motion.
- No LAN permission/protocol, scoring authority, checkpoint/schema, legacy payload, append-only restore-history, dependency, or free/local-only changes. Physical-device and Pages verification remain separate.

## v0.75 verified merge closeout — 2026-12-16
- PR #81 merged from exact reviewed HEAD `d386162387f4cf4a36a2e3affcd7b78982d4bd95` as main merge SHA `e51f7e4aa39cee78710b187e439c6c60ac393d49`.
- Exact PR-head CI `49693892576` and exact merge-SHA CI `49694013266` both passed Production build, Vitest 19/19 files / 163/163 tests, and Node integration 96/96.
- Pages PR run `49693892566` built and uploaded the artifact; deploy job skipped. Repository Pages is disabled (`has_pages=false`), so no live deployment is claimed.
- Physical TV/phone and household Wi-Fi play remain unverified. LAN protocol/permissions, scoring authority, checkpoint/schema, legacy payload, append-only restore-history, dependencies, and free/local-only architecture were not changed.
- All nine operating/reference documents were updated. Final documentation-inclusive main CI remains the last automated gate.


## v0.76 — controller reconnect continuity (2026-12-16)
- Runtime PR #82 merged from reviewed HEAD `e1992e53abeeb55f9fbf9c49033a3049b55d3bed` as main merge SHA `c99fd44d63f0148be47d4814f21457331857020f`.
- Exact PR-head CI `49695411450` and exact merge-SHA main CI `49695550638` passed: Production build, Vitest 19/19 files / 163/163 tests, Node integration 96/96.
- v0.76 keeps the last TV-confirmed participant roster, player slot, frame/turn snapshot, and recent roll feedback visible during transient phone LAN reconnects. The UI labels retained information as the last confirmed snapshot; roll input remains disabled until the controller rejoins.
- On same-ID rejoin, the joined host snapshot replaces the retained display state. A roll accepted while disconnected is recovered from the authoritative before/after game states; prior feedback is not carried to a different participant identity. Explicit room disconnect still clears the session.
- Pages PR workflow `49695411372` built and uploaded the artifact successfully; its deploy job was skipped. Repository metadata still reports `has_pages=false`. No live Pages deployment is claimed. The repository owner must enable GitHub Pages in Settings → Pages with GitHub Actions as the deployment source; the connected GitHub actions available here can inspect but cannot change that Pages setting.
- Physical TV/phone and household Wi-Fi play remain unverified. No LAN protocol/permission, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependency, or free/local-only policy changes.
- Earlier exact-head attempts `49695210357` and `49695358059` failed on reconnect UI/test expectations and message precedence. The assertions and UI labels were corrected without removing coverage; final exact PR-head and merge-SHA CI passed.

- Decision: preserve the last confirmed participant/turn/roll presentation across transient transport loss, visibly label it stale, and clear it only on explicit room exit or participant identity replacement. This is presentation-only and does not extend controller authority.


## v0.77 — active-player controller connectivity guidance (2026-12-16)
- Baseline main: `7bf85f6fa416a94983a5feabf962e5c74d52e14e`; runtime PR #83 code HEAD: `bae8b94baffe3ed86afc19623607e88558e939e2`.
- TV and phone show the connection state of the host-authoritative active player's assigned controller: connected, disconnected (wait for reconnect; TV game/score remain), transport reconnecting (last-confirmed state explicitly stale), missing roster entry, and completed game.
- Presentation-only projection of existing BowlingState.activePlayer, participant roster/playerSlot/connected fields, and LanClient status. No permission, turn, score, payload, or input-queue changes.
- Runtime diff limited to `src/ui/App.tsx` and `src/ui/App.test.tsx`. LAN permission/protocol, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and free/local-only architecture unchanged.
- Exact runtime-code HEAD CI `49700005998` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96. First attempt `49699838836` exposed a missing test-only stub for the local TV credential prompt; corrected without changing production credential/security flow.
- Pages run `49700006049` built and uploaded artifact `16954681833`; deploy skipped. Repository metadata `has_pages=false`; no live publication claimed. Physical TV/phone play remains unverified.
- Documentation-inclusive PR HEAD, merge SHA, post-merge CI, and final-main CI are recorded at closeout.

- Decision: show the active assigned controller's connection state beside the current turn on TV and phone. During host transport loss, label retained roster as last confirmed; do not imply live state or alter match flow.


## v0.77 verified merge closeout (2026-12-16)
- PR #83 merged from the documentation-inclusive exact HEAD `5326136d1d5faf5d8f1350ea863ba567535a641b` as merge/main SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`.
- Exact PR-head CI `49700388420` and exact merge-SHA main CI `49700501973` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96.
- PR #83 diff: 12 files, 201 additions / 9 deletions; two runtime/test files, nine operating docs, and README dashboard. No unrelated production files or protected architecture boundaries changed.
- Pages artifact build/upload passed in `49700388537`, artifact `16955057391`; deploy skipped. Repository `has_pages=false`; no live Pages deployment. Physical TV/phone play remains unverified.
- Open PRs after merge: 0. The next main commit is a documentation-only closeout; its exact-main CI is a separate release check.

- Decision retained: a disconnected active player remains the active player; TV/phone show the connection state and wait for reconnection rather than silently changing the match.


## v0.78 — verified handoff and dashboard drift correction (2026-12-16)
- The canonical nine operating documents are stored in `docs/`; repository-tree discovery is authoritative for their paths.
- A development handoff is incomplete unless README dashboard, session/status/roadmap/action docs, and the user-facing next prompt agree on the same verified baseline and next action.
- Do not invent additional gameplay features while physical playthrough evidence is absent; prioritize documented owner-run LAN and Pages release gates until a concrete playthrough issue is reported.


- Keep the product-feature gate: with Pages disabled and real TV/phone play unverified, do not invent further gameplay work. Next code slice must come from an actual owner-observed LAN playthrough issue.
## v0.78 verified merge closeout (2026-12-16)
- PR #84 merged from exact reviewed HEAD `227058696e214633eaf62ff092741244adfb1f9c` as main merge SHA `57aaea41f12c10f615ce90e13f92e05cec24717d`.
- Exact PR-head CI `49704607496` passed; Pages artifact build/upload `49704607629` passed. Exact merge-SHA main CI `49704689850` passed.
- PR #84 changed 10 files (+73/-2): README dashboard plus all nine operating records. A final review caught and corrected a stale CI hyperlink before merge; the corrected exact-head CI passed.
- README links dynamically to the live main branch and separately identifies the v0.78 runtime merge baseline and documentation closeout checkpoint. Open PRs after merge: 0. Repository Pages remains disabled (`has_pages=false`); artifact generation is not live publication. Physical TV/phone LAN play remains unverified.
- No runtime/gameplay code, LAN authority/protocol, score authority, checkpoint/schema, legacy payload, append-only restore history, Reduced Motion, dependencies, paid services, or Pages settings were changed.


## 2026-12-16 — v0.79 main-push Pages deployment
- Decision: add `push: branches: [main]` to the Pages workflow and allow deployment only when `github.ref` is `refs/heads/main` and the event is `push` or `workflow_dispatch`.
- Rationale: the previous workflow built PRs and allowed manual deployment but did not react to ordinary merges/pushes to `main`; enabling Pages alone would therefore not provide automatic publication.
- Preserve PR build-only behavior and deploy-job-scoped Pages permissions. Repository Pages enablement is not performed by this change and remains an owner action. No runtime or LAN/security/persistence behavior is altered.


## 2026-12-16 — v0.79 skip deployment while Pages is disabled
- Evidence: PR #85 main-push run `49707555828` uploaded the Pages artifact successfully, then `actions/deploy-pages@v5` returned `404 Not Found`; the job log explicitly stated to ensure GitHub Pages is enabled. Repository metadata returned `has_pages=false`.
- Decision: add a read-only `pages-status` job that reads the repository's `has_pages` metadata and exposes it as an output. The deploy job depends on it and runs only when the value is `true`, in addition to the existing main-push/manual-main restriction.
- This avoids predictable failure noise while Pages is disabled without pretending to publish. When Pages is enabled, deployment failures remain visible. No setting is changed by automation.


## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Its first main-push Pages deployment failed with 404 because `has_pages=false` (run `49707555828`); artifact upload had succeeded.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall: metadata preflight and build/artifact succeeded, deploy was skipped because `has_pages=false`.
- Current main is `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone LAN play remain unverified.
- All nine operating documents and README record the diagnosis, decision, recovery, and remaining owner gates. No gameplay/LAN authority, scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.80 — release-gate evidence before gameplay changes (2026-12-16)
- Decision: when no physical LAN result or concrete owner-observed player problem is available, do not invent gameplay work. Keep the next development gate on the two owner-controlled release blockers: Pages enablement and LAN-01–LAN-12 evidence.
- Evidence: main `8af9c7151cf330a9dcb3561392e2f0325528c0c9`; exact-main CI 49708389207 passed; Pages workflow 49708389220 passed preflight/build/artifact and skipped deploy; repository `has_pages=false`; open PRs 0; LAN checklist result cells are blank.
- Preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.


## v0.80 verified merge closeout (2026-12-16)
- PR [#87](https://github.com/UForPel/wii-party-home/pull/87) merged from final reviewed HEAD `258b357468c26c464651db7a2056a93b18c32c0e` as `9ca86df368e70bba499b113cc0030f4e0dddbacf`.
- Exact PR-head CI [49709413060](https://github.com/UForPel/wii-party-home/actions/runs/49709413060) passed: production build, Vitest 19 files / 165 tests, Node integration 98/98. PR Pages workflow [49709412966](https://github.com/UForPel/wii-party-home/actions/runs/49709412966) passed build/artifact and skipped deploy as expected for a pull request.
- Exact merge-SHA main CI [49709588652](https://github.com/UForPel/wii-party-home/actions/runs/49709588652) passed. Main-push Pages workflow [49709588585](https://github.com/UForPel/wii-party-home/actions/runs/49709588585) passed preflight/build/artifact; deploy skipped because repository metadata remains `has_pages=false`.
- Open PRs after merge: 0. Pages public URL: not available / not verified. LAN-01–LAN-12 physical play: not run / unverified.
- Documentation-only change across README and nine canonical operating docs. No gameplay/runtime, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependency, Pages setting, local-device access, or external contact change.


## v0.81 live evidence and owner gates (2026-12-16)
- Main `e92b41da7e046760d5953d66ed1cbbdd82fb0530`; exact-main CI [49709909577](https://github.com/UForPel/wii-party-home/actions/runs/49709909577) passed. Pages workflow [49709909535](https://github.com/UForPel/wii-party-home/actions/runs/49709909535) passed preflight/build/artifact and skipped deploy because `has_pages=false`; homepage is unset and no live URL is verified.
- Open PRs: 0. All 1,313 Actions runs were fetched across 14 pages: CI 865 / Pages 448; success 570 / failure 163 / cancelled 580. Historical totals only.
- LAN-01–LAN-12 checklist contains procedures but blank results. Physical TV + two-phone LAN play is unverified; no local device access or external contact.
- No runtime change without a concrete owner-observed defect. Preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.


## v0.81 verified merge closeout (2026-12-16)
- Documentation PR [#88](https://github.com/UForPel/wii-party-home/pull/88) merged from exact reviewed HEAD `e009c38fa3a7fd28eca201192706d29c64ede1fe` as `90f5ca8a445c5bd70b86803738b18416bafc99c2`.
- Exact PR-head CI [49711097967](https://github.com/UForPel/wii-party-home/actions/runs/49711097967) passed. PR Pages workflow [49711097966](https://github.com/UForPel/wii-party-home/actions/runs/49711097966) passed preflight/build/artifact; deploy skipped.
- Exact merge-SHA CI [49711231295](https://github.com/UForPel/wii-party-home/actions/runs/49711231295) passed. Main-push Pages workflow [49711231280](https://github.com/UForPel/wii-party-home/actions/runs/49711231280) passed preflight/build/artifact; deploy skipped because `has_pages=false`.
- Final main `90f5ca8a445c5bd70b86803738b18416bafc99c2`; open PRs 0. Actions inventory 1,321 runs across 14 pages (CI 869, Pages 452; success 575, failure 163, cancelled 583). Historical totals only.
- Pages homepage unset; public URL/live deployment unverified. LAN-01–LAN-12 results blank; physical TV + two-phone play unverified.
- Documentation-only. No runtime, authority, persistence, schema, legacy payload, restore-history, accessibility, dependencies, Pages settings, local-device access, or external contact changes.

## v0.82 decisions — retain owner gates (2026-12-16)
- Decision: do not add or alter gameplay while LAN-01–LAN-12 have no owner-recorded physical results and no concrete play defect is known.
- Decision: GitHub Pages remains owner-controlled. Live metadata says `has_pages=false` and `homepage=null`; successful artifact generation is not deployment and must not be presented as a public URL.
- Decision: preserve LAN authorization and host authority, score authority, checkpoint/schema compatibility, opaque legacy payload handling, append-only restore-history, Reduced Motion, and free/local-only operation.
- Evidence checkpoint: main `21cfc1331ddedb17bdd83bda2c7e8dad963573f8`; CI 49711669323 passed; Pages 49711669456 preflight/build/artifact passed with deploy skipped; open PRs 0; Actions 1,327 total (CI 872 / Pages 455; success 579 / failure 163 / cancelled 585).
- v0.82 change class: documentation-only audit. No Pages settings, device access, external contact, runtime, dependencies, or paid service changes.

## v0.82 merge closeout (2026-12-16)
- Documentation PR [#89](https://github.com/UForPel/wii-party-home/pull/89) merged from exact reviewed HEAD `2a594bc920584091978a6c62c21147a025e1a894` as `fd1bf5b72dd5f542abea1aec9dca15822fc85920`.
- Exact PR-head CI [49743238722](https://github.com/UForPel/wii-party-home/actions/runs/49743238722) passed (dependency install, production build, and `npm test`). PR Pages workflow 49743238733 passed preflight/build/artifact; deploy skipped because Pages is disabled.
- Exact merge-SHA post-merge CI [49743349425](https://github.com/UForPel/wii-party-home/actions/runs/49743349425) passed. Main-push Pages workflow 49743349524 passed preflight/build/artifact; deploy skipped (`has_pages=false`).
- Final main verified equal to merge SHA `fd1bf5b72dd5f542abea1aec9dca15822fc85920`; open PRs after merge: 0.
- Pages remains owner-gated (`has_pages=false`, `homepage=null`); no public URL/live deployment verified. LAN-01–LAN-12 physical results remain blank and unverified.
- Documentation-only. No gameplay/runtime, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, Pages settings, local-device access, external contact, or paid services changed.

## v0.83 live audit and owner gates (2026-12-17)
- Revalidated requested baseline against live `main`: `85a870ec9577a34095d37620f21c157ab5bfdedb` (exact match). Current-main CI [49743738639](https://github.com/UForPel/wii-party-home/actions/runs/49743738639) passed: `npm ci`, production build, and `npm test`.
- Current-main Pages workflow [49743738599](https://github.com/UForPel/wii-party-home/actions/runs/49743738599): `pages-status`, build, and artifact upload passed; deploy was skipped. Live repository metadata remains `has_pages=false`, `homepage=null`; no public URL or deployment is verified. Owner gate retained.
- Open PRs: 0 at audit baseline. Full Actions inventory fetched across 14 populated pages (1,335 total runs): CI 876, Pages 459; success 587, failure 163, cancelled 585; push 453, pull_request 882. These are cumulative historical totals, not current-main health.
- Re-read `LAN_DEVICE_TEST_CHECKLIST.md`: LAN-01–LAN-12 each remains a procedure with an unchecked Pass box; aggregate results and observation fields are blank. No owner-submitted physical TV/phone/LAN evidence or new observed gameplay issue is present. Keep all twelve owner gates; automated CI is not physical-device proof.
- Decision: no gameplay/runtime changes. No specific player/device defect is evidenced, so do not invent a feature or modify behavior. Preserve LAN authorization/host authority, score authority, checkpoint/schema compatibility, legacy payload handling, append-only restore-history, Reduced Motion, and free/local-only operation.
- v0.83 scope: documentation-only audit and continuation of owner gates. No Pages setting change, local-device access, external contact, paid service, dependency, or runtime change.
- Next owner actions: enable GitHub Pages using Actions and verify the actual URL; run LAN-01–LAN-12 on the owner's trusted private LAN and record pass/fail/blocked/not-run plus non-sensitive symptoms. Reopen runtime work only against a concrete observed failure.

## v0.83 merge closeout (2026-12-17)
- Documentation PR [#91](https://github.com/UForPel/wii-party-home/pull/91) merged from exact reviewed HEAD `570557394242b3b281621c3cdd4bc65d0b3c701c` as `ab39b66754867339e69f9f68bb97df4ac6e8af3f`.
- Exact PR-head CI [49929404910](https://github.com/UForPel/wii-party-home/actions/runs/49929404910) passed (`npm ci`, production build, `npm test`). PR Pages workflow [49929404909](https://github.com/UForPel/wii-party-home/actions/runs/49929404909) passed status/build/artifact; deploy skipped.
- Exact merge-SHA post-merge CI [49929555281](https://github.com/UForPel/wii-party-home/actions/runs/49929555281) passed. Main-push Pages workflow [49929555345](https://github.com/UForPel/wii-party-home/actions/runs/49929555345) passed status/build/artifact; deploy skipped because Pages remains disabled.
- Final main verified equal to merge SHA `ab39b66754867339e69f9f68bb97df4ac6e8af3f`; open PRs after merge: 0. Live metadata remains `has_pages=false`, `homepage=null`; no public URL is verified.
- LAN-01–LAN-12 remain owner-run gates with blank physical result fields. No runtime/gameplay issue or owner evidence was supplied; no gameplay code changed. Preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.


## v0.84 live audit and owner gates (2026-12-17)
- Live main baseline confirmed as `5160e78a725e93b3876869b16759eba8656c7fe7`; the latest repository commit search returns this exact SHA. Exact-main CI [49929983772](https://github.com/UForPel/wii-party-home/actions/runs/49929983772) passed: checkout, Node setup, `npm ci --no-audit --no-fund`, production build, and `npm test`.
- Main-SHA Pages workflow [49929983720](https://github.com/UForPel/wii-party-home/actions/runs/49929983720): Pages preflight and build/artifact upload passed; deploy was skipped. Pages remains owner-gated; no actual public URL or deployment is verified.
- Open PRs: 0 at audit. Latest main commit and latest merged PR #92 were checked; no new owner LAN-result submission was found in the checked PR/issue records.
- Re-read root `LAN_DEVICE_TEST_CHECKLIST.md`: LAN-01–LAN-12 each still has an unchecked result box; the aggregate result record and observation fields are blank. Physical TV + phone LAN validation remains owner-run and unverified. Automated CI is not physical-device evidence.
- Actions evidence available in this cycle: exact-main CI and Pages run above, including job/step outcomes. A complete paginated repository-wide Actions inventory could not be re-fetched through the available GitHub integration in this cycle; no cumulative total is asserted or copied forward as current.
- Decision: no gameplay/runtime changes. No concrete physical-device failure is evidenced, so do not invent a feature or alter game behavior. Keep LAN authorization/host authority, score authority, checkpoint/schema compatibility, legacy payload handling, append-only restore-history, Reduced Motion, and free/local-only operation unchanged.
- Scope: documentation-only audit and owner-gate continuation. No Pages settings, local devices, external contacts, dependencies, paid services, runtime behavior, or protected data were changed.
- Next owner actions: enable Pages using GitHub Actions and provide the resulting actual public URL; complete LAN-01–LAN-12 on the trusted private LAN and record pass/fail/blocked/not-run plus non-sensitive symptoms. Reopen runtime work only for a concrete observed failure.
