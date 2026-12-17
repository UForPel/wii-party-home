## v0.43 TV replay and process recovery (2026-12-14)
- If a TV has already applied the exact revision/eventId/payload but its acknowledgement is lost, an identical replay must trigger another acknowledgement without a second state application. The UI reconnect path is covered with a dropped-ack fake socket.
- The five-second TV acknowledgement timeout must leave `pendingDelivery` durable. Graceful SIGTERM shutdown must exit cleanly without clearing it; a later actual host process using the same checkpoint directory retries the same event.
- Only a socket with current TV membership may clear `pendingDelivery`. Controller identity/session generation remains server-owned; a reconnect advances generation, the disconnected old socket is closed, and the new generation is persisted with the accepted action.
- Keep UI fake-socket, in-process protocol, and actual OS child-process tests separate. Preserve schema-v1 bytes, copy-only migration backups, schema-v2 bowling data, opaque unknown-game payloads, and append-only restore-history bytes.
- Room codes remain pairing convenience, not authentication. Keep TV credential, explicit player assignment, server-authoritative state, and free/local-only operation. Pages and physical-device evidence remain separate.

# Project Memory

## Mission
Make a household TV a shared party-game display and smartphones optional motion + touch controllers, using a free-first browser architecture.

## Non-negotiable principles
- No paid APIs, subscriptions, ads, or required paid services.
- No paid upgrade as an automatic response to quotas; degrade gracefully or use local play.
- Touch control must remain available when motion sensors are unsupported or denied.
- Do not claim unlimited participants, universal TV compatibility, or permanent free hosting without measured evidence.
- Minimize data collection; motion samples stay on-device until converted into necessary game input.
- Keep this project independent from Haewon Archive.
- Use original assets and mechanics; no Nintendo proprietary assets or code.

## Product direction
TV host screen + QR/manual room code + phone controller + party-game collection. First game: original bowling prototype.

## LAN host boundary
- Optional existing PC/NAS serves static files and a WebSocket room relay on a trusted private LAN.
- Browser TV/controller screens use the LAN WebSocket relay; TV creates a room and phones join by manual code.
- Anonymous controller IDs/names are random and stored in browser localStorage; one active controller connection per browser profile is supported. Clearing site data loses that browser identity.
- TV stores its active room code in browser localStorage so the same TV browser profile can rejoin after a host restart.
- TV owns player-slot assignment and authoritative game-state synchronization; only the assigned active player can submit a valid roll.
- The relay validates remaining pins, turn ownership, duplicate event IDs, and one pending roll at a time. Roster and game state are broadcast to connected controllers.
- The LAN host stores version-1 checkpoints locally in `.wii-party-home-data/lan-checkpoint.json` by default (or `WII_PARTY_HOME_DATA_DIR`). Atomic temp-file + fsync + rename writes include participant IDs/names/slots, game state/revision, the last 512 event IDs, and a pending-roll outbox.
- A valid checkpoint restores the room after process restart. A pending roll is replayed to the TV and only cleared by a matching revisioned state sync. Corrupt/unsupported checkpoints are quarantined and a clean room registry starts; the TV shows a recovery notice.
- Participant identity survives browser restart only while localStorage remains; player slots and game state survive host restart only while the same local checkpoint directory remains. This is anonymous local state, not an account or authentication.
- BroadcastChannel remains same-device/same-browser-profile only.
- No paid runtime, cloud dependency, secrets, or public unauthenticated exposure.


## LAN participant management status (2026-12-13)
- Participant identity is anonymous and stored in browser localStorage; it is not an account or security credential. One active controller connection per browser profile is supported.
- TV is the authority for assignments and game state. Controllers cannot reset the game or submit out-of-turn rolls.
- Maximum room size remains eight controllers; capacity and reconnect behavior are unit-tested, not physically measured.


## LAN restart recovery boundary (2026-12-13)
- Checkpoint schema version is 1 and is integrity-checked with SHA-256; it is not encrypted.
- Only one LAN host process should own a checkpoint directory at a time. Do not share the file publicly or expose the unauthenticated relay to the internet.
- Explicit **LAN 방 닫기** removes the room from the checkpoint. A browser disconnect or host restart does not intentionally delete it.
- BroadcastChannel remains same-device/same-browser-profile preview only and never participates in LAN recovery.


## LAN backup preview reporting (2026-12-13)
- Preview exposes room-scoped participant IDs and player slots, state revision, concise game state, and pending-roll acknowledgement details without changing the source or live checkpoint.
- Conflict details are explanatory only; import always revalidates checksums and schema before writing. Backup envelope v1-to-v2 migration does not change the nested room schema v1.


## Selective LAN restore (2026-12-13)
- Backup restore can target explicit room codes. Selected room codes are replaced by their backup versions; all unselected live rooms remain unchanged. Unknown/duplicate selections and invalid live checkpoints fail closed.
- A restore plan reports added/replaced/preserved room codes and before/after counts before the explicit import command. Import rechecks the live checkpoint digest to prevent a stale confirmation from overwriting intervening changes.
- A local append-only JSONL restore history uses a SHA-256 hash chain and records prepared, committed, rolled_back, or rollback_failed outcomes. Rollback is verified byte-for-byte; history corruption stops future restore attempts.
- This history is local operational metadata, not encrypted or tamper-proof against an actor who can rewrite the file. Keep it with the local checkpoint directory.


## Restore confirmation binding (2026-12-13)
- The plan command prints the SHA-256 digest of the exact existing checkpoint bytes (or null when no checkpoint exists). CLI import requires that value via --confirm-digest; use the literal missing only when the plan reported no checkpoint.
- Import rejects omitted, malformed, or stale confirmation. The user must rerun plan after any checkpoint change.


## LAN restore history inspection and interrupted-operation recovery (2026-12-13)
- `lan:backup history` and `lan:backup history:verify` read the local JSONL restore ledger, validate strict JSONL framing, contiguous sequence numbers, previousDigest links, and each SHA-256 recordDigest; output includes the latest 100 records and unresolved prepared operations.
- New restore transactions carry a unique transactionId. A restore is blocked while any prepared record remains unresolved; this prevents silently stacking operations after a host/process interruption.
- `lan:backup recover` is read-only and reports whether each pending operation's current checkpoint digest still matches beforeDigest. Only an unchanged checkpoint may be reconciled in the history ledger with an explicit sequence and digest confirmation. A changed/missing checkpoint is never automatically rolled back; preserve the current file, compare against an independent backup, and recover manually before resolving the audit state.
- History corruption fails closed. These commands do not modify checkpoint bytes during inspection.


## Restore history recovery CLI release (2026-12-13)
- PR #12 merged as `de2b3868b35fe72725f06984e3e03c5d35bfef08`; exact feature HEAD `1bab8f83e71d47a16e2bc93a43446f019b960af2`.
- Exact-head CI: 24 Vitest + 40 Node tests (64/64); main merge CI `49046645726` passed. PR Pages artifact `16647467827` built/uploaded; deployment skipped for PR. Repository Pages setting currently reports `has_pages=false`.

## Restore history retention and CLI process verification (2026-12-13)
- The canonical `.restore-history.jsonl` is a permanent append-only operational ledger for the lifetime of its checkpoint lineage. Never truncate, compact, rotate in place, delete, rewrite, or reset sequence numbers/digest links automatically.
- Keep the ledger beside its checkpoint and include it in independent local backups. A copied archive is a read-only point-in-time copy, not a replacement live ledger; retain the original canonical file.
- Retention has no automatic age/count cutoff. Disk pressure must not trigger silent deletion; stop new restores and preserve checkpoint + ledger before planning storage changes.
- CLI corruption diagnostics distinguish an unterminated final JSONL record, blank/invalid JSON line, duplicate or discontinuous sequence, previousDigest link mismatch, and recordDigest SHA-256 mismatch, with line/sequence context. All inspection failures are read-only and fail closed.
- Real child-process tests exercise history, history:verify, recover, digest-confirmed reconciliation, partial writes, duplicate sequences, and broken hash links. Checkpoint bytes remain unchanged during inspection/reconciliation.

## Restore history CLI integration and retention release (2026-12-13)
- PR #13 merged as `22f9fad1040bec59e0683785b001e8cec35615a0`; feature exact HEAD `954116dc68e0ddc824f16681d813175a8d4a1066`.
- Exact-head CI `49048738605` passed (Vitest 24/24 + Node 44/44 = 68/68); Pages artifact build/upload `49048738604` succeeded and deploy was skipped for pull_request.
- Main merge CI `49048805581` passed on the merge commit. Real child-process integration tests cover history/history:verify/recover and digest-confirmed reconciliation.


## Gameplay-first development direction (2026-12-13)
- Infrastructure foundation is substantially implemented; the product is still a prototype, not a finished party-game collection.
- Next implementation priority is a per-player ten-frame bowling score grid, derived only from the existing BowlingState. Add roll marks, cumulative totals, tenth-frame bonus display, active-player emphasis, and responsive TV layout with deterministic tests.
- Follow with reduced-motion-aware bowling feedback, physical-device LAN verification, then original additional game prototypes.
- Do not let networking/infrastructure work displace core bowling playability. Do not add another game before the bowling vertical slice passes its acceptance criteria.
- Keep free/local architecture, same-device BroadcastChannel boundary, trusted-LAN-only relay, and all existing restore-history retention guarantees.


## 2026-12-13 — Autonomous improvement and conversation-record policy
- The owner explicitly authorized broad autonomous development of this public repository on 2026-12-13, including routine code, tests, documentation, CI, PRs, merges, and free static publishing when evidence and repository safeguards permit.
- Hard exclusions remain: no access to the owner's local devices, no external contact, and no collection, exposure, or processing of the owner's personal/private information or weakening of privacy/security protections. Do not interpret broad authorization as permission to cross these boundaries.
- Keep operation free and local-first. Do not add paid services, paid accounts, or paid dependencies. Preserve existing game-state authority, LAN authorization, BroadcastChannel same-device scope, checkpoints, and append-only history.
- Record meaningful operating decisions from conversations in the appropriate repository documents; do not store full chat transcripts or personal information. Every development cycle must append an evidence-based SESSION_LOG entry and refresh STATUS, ROADMAP, and BUTTONS when relevant.
- Recursive improvement means evaluating and improving task methods, test coverage, efficiency, decision quality, and documentation from observed outcomes. It does not mean changing model weights or silently rewriting governance/permissions. Governance boundaries remain fixed unless the owner explicitly changes them.


## v0.26 — LAN readiness checklist and bowling presentation (2026-12-13)
- PR #16 merged as `a2545736528f267ef3d5050ac78d27f86d89e9ac`; feature head `1ff1bd22c1691b4b0ccbd7d1cdde7475ef384b79`.
- Added `LAN_DEVICE_TEST_CHECKLIST.md` for owner-run PC/NAS host + TV browser + two-phone LAN verification. Checklist is preparation only; no physical device was accessed. It excludes personal identifiers and temporary room/network identifiers from records.
- Expanded TV UI tests for multi-player turn progression, scorecard totals, tenth-frame spare bonus deliveries, and completed-game presentation. Final PR CI: `49052145241` (6 Vitest files, 33 tests; Node test runner 44/44), build and install succeeded.
- Added decorative ten-pin fall feedback triggered by accepted roll state; it is presentation-only and respects `prefers-reduced-motion`. `bowling.ts` / `scoreRolls` remains the sole scoring authority.
- PR Pages artifact run `49052145257` succeeded; deploy job was skipped for `pull_request`, so this is not a live Pages deployment. Post-merge main CI `49052191343` succeeded.
- Physical PC/NAS, TV browser, and two-phone LAN compatibility remain unverified until a separately performed owner-run test. No local device access, external contact, personal data handling, paid service, or cloud relay was used.

## v0.27 — Bowling feedback and Actions runtime maintenance (2026-12-13)
- Bowling strike, spare, open-frame, and tenth-frame bonus feedback is presentation-only and derived from the existing `BowlingState`; `applyRoll` remains the only scoring transition.
- Essential outcome text remains available independently of decorative ball/pin animation. `prefers-reduced-motion` disables movement, not game information.
- GitHub-hosted Actions use Node.js 24 for JavaScript actions. Workflow action versions were moved to Node-24-compatible releases; the Node.js toolchain used to build the app remains Node 22.
- No paid service, cloud relay, personal data, or physical-device test was introduced.


## v0.27 verified release (2026-12-13)
- PR #17 merged as 4cae1298af4dd2b055f795b7c591ddf734817350; final feature HEAD 693687165612050efc34328533fc3a48ea2d419e.
- Exact-head CI 49054748862 passed: npm ci, production build, 6 Vitest files / 35 tests, and Node test runner 44/44.
- Pages artifact run 49054748196 uploaded artifact 16651435272 successfully; deployment was skipped for pull_request. Repository metadata reports has_pages=false, so no live Pages deployment is claimed.
- Post-merge main CI 49054813225 passed. Final Actions history contains 215 records and no open PRs at verification time.
- Node 20 runtime warning no longer appears after moving upload-pages-artifact to v5 (nested upload-artifact v7.0.0 / node24). Separate punycode and whatwg-encoding deprecation notices remain unrelated.
- Physical PC/NAS + TV + phone compatibility remains unverified; the LAN checklist is an owner-run procedure only.


## v0.28 — Tenth-frame guidance, accessible scorecard, and progress model
- Presentation-only tenth-frame guidance explains strike/spare bonus opportunities and does not change BowlingState or scoreRolls.
- Scorecard navigation supports keyboard horizontal scrolling and screen-reader descriptions.
- `docs/PROJECT_PROGRESS.json` is the weighted 100-point project progress source; only evidence-backed complete criteria count. Pages and physical devices remain distinct blocked/unverified criteria.


## v0.28 verified result
- PR #19 implements tenth-frame bonus guidance, accurate bonus delivery feedback, keyboard scorecard navigation, and screen-reader labels/caption. Exact-head CI passed 44 Vitest + 44 Node tests on `8b8d33dcf01d1bb38a9513dc987a1d8ff62b0763`.
- Pages artifact `16653098290` was uploaded by PR workflow; deployment was skipped. No live Pages deployment or physical-device compatibility is claimed.
- Weighted project progress is 75/100; planned additional games, Pages deployment, and hardware validation remain incomplete.


## v0.28 merged / v0.29 handoff
- v0.28 merge commit: `966c1e0905e4390890ed0f6c78490c4f7a1b5673`; PR exact-head CI and post-merge main CI passed. Pages artifact uploaded; live deployment not verified.
- Weighted progress 75/100. Remaining: second original game, Pages enablement/deployment, physical device validation.
- Next work: Issue #20 Pattern Recall, starting with a pure separate engine and tests; LAN integration must be separately reviewed against current authorization/recovery boundaries.


## v0.29 — Pattern Recall implementation boundary (2026-12-13)
- Pattern Recall is a separate deterministic engine in `src/game/pattern-recall.ts`; it does not import or mutate bowling state and does not call `scoreRolls`.
- Sequence generation is seeded and deterministic. Default play has two players and five rounds; each correct position is one point and a fully exact sequence earns a two-point bonus. Sequence length grows by round and is capped at eight tiles.
- TV and phone-sized controller routes are available through `?game=pattern-recall` and `?game=pattern-recall&screen=controller`. Tile identity is represented by color plus shape glyph, letter, and spoken text label.
- The controller bridge uses a separate same-device BroadcastChannel preview only. It is not cross-device LAN multiplayer. No LAN client/server protocol, permissions, revisions, deduplication, checkpoints, recovery, or restore history were changed.
- Exact-head CI is pending at implementation time. Do not promote weighted progress until CI verifies engine, UI, route, and regression tests. Pages artifact, live deployment, and physical-device compatibility remain separate evidence gates.


## v0.29 verified handoff
- Pattern Recall exact feature HEAD `eb1fceac8a39210b20076000a6aec54fef76f7a6` passed CI 49077680912 (build + 61 Vitest + 44 Node tests); Pages artifact 16660484409 uploaded, deploy skipped.
- Weighted progress is 90/100. PR #20 merged as `f344e6abd9bffcbe1437d51059ff1068d7976446`; post-merge main CI 49077920107 passed. Latest main documentation HEAD `1e54b821dffd60836acaa456474f3a4579a5e88a` also passed CI 49078019165. Next issue #21 reviews LAN authorization, replay, revision, checkpoint, and recovery before any LAN connection.
- Pattern Recall's controller bridge remains same-device only. No LAN host/client changes, bowling score authority changes, or append-only restore-history changes.


## v0.30 LAN boundary findings
- Existing LAN server/checkpoint is bowling-only: schema v1 validates `BowlingState`, persists a single `pendingRoll`, and clears it only on exact next revision with matching `appliedEventId`. Pattern Recall is not connected and must remain disconnected until a versioned multi-game contract and tests exist.
- Room codes are pairing values, not authentication. TV role is claimed by the first socket while vacant; controller IDs are client-supplied localStorage labels; WebSocket Origin is not checked; plain HTTP LAN mode has no TLS. Existing rate/payload bounds, slot/turn validation, bounded dedupe, pending-roll persistence, and revision checks are described in `docs/PATTERN_RECALL_LAN_BOUNDARY.md`.
- Added a pure Pattern Recall authority reducer with revision/actor/slot/turn validation, event fingerprint dedupe, one pending action, reconnect snapshot, and serialized pending-action recovery. It is not a transport, storage adapter, authentication layer, or real checkpoint integration. Future adapters must derive actor identity from trusted server-side connection membership, never a client payload.
- Preserve bowling `scoreRolls`, schema-v1 checkpoint compatibility, append-only restore history, and free/local-only operation.


## v0.31 — Multi-game checkpoint and LAN trust design
- Issue #23 design/test work is on `feat/v0.31-multigame-lan-contract-mainline`; Pattern Recall remains disconnected from LAN.
- Existing bowling checkpoint schema v1 remains unchanged and readable. Schema v2 is a distinct checksummed per-room/per-game envelope; v1 wrapping is explicit and copy-only, never an in-place migration.
- Legacy v1 `seenEvents` includes pending and completed IDs but lacks fingerprints/revisions; preserve these IDs opaquely rather than inventing metadata.
- TV host ownership requires a short-lived local bootstrap credential in a future adapter; exact WebSocket Origin allowlist; server membership map is the only source of actorId/playerSlot.
- Pending-action durability order: persist intent -> deterministic apply -> persist committed state/revision/event ledger -> broadcast -> ack. Recovery after commit replays notifications without reapplying.
- Append-only restore history, bowling scoreRolls, checkpoint store, LAN host/client, and room registry remain untouched. Free/local-only; no cloud, paid service, persisted secret, local device, or external contact.


## v0.31 verified result
- PR #25 merged as `371b42b059490bf10e807dc3c381f4b3b8623aa8`; exact PR CI `49105358877` passed (11 Vitest files / 71 tests, Node 55/55, production build); post-merge main CI `49105439335` passed.
- Pages artifact `16671744384` uploaded by run `49105358882`; deploy skipped and live Pages remains unverified.
- Pattern Recall LAN is still disabled. The next separate real-host integration gate is Issue #26; pure contract tests do not prove real socket authentication or filesystem crash durability.


## v0.32 — Real LAN host integration gate (Issue #26)
- Working branch: `feat/v0.32-real-lan-host-integration`, based on main `a418b98436f98392343dcdd5bff4c2517824c202`.
- Actual WebSocket upgrade now has exact Origin allowlist enforcement; TV join requires an ephemeral 256-bit host credential generated at startup and expiring after eight hours. The browser prompts for it; it is not written to checkpoint/history.
- Controller actorId, playerSlot, roomCode and sessionGeneration are derived from server-side socket membership. Client-supplied identity/role/slot/room overrides are rejected; reconnect generations prevent stale socket callbacks from changing current membership.
- LAN host acquires an exclusive checkpoint-directory lock before loading state. Existing locks fail closed; stale locks are manual recovery only after confirming no prior host remains.
- CheckpointStore reads v1 and v2. v1->v2 writes require explicit opt-in, checksum/source digest/full registry validation, exact v1 bowling projection, and a byte-preserved digest-named v1 backup. Bowling updates on v2 preserve other game entries. A v1 writer cannot overwrite v2.
- Restore-history JSONL remains append-only and byte-preserved through migration tests. Pattern Recall action messages are explicitly rejected with `pattern_recall_lan_disabled`; no Pattern Recall LAN connection is enabled.
- Real WebSocket, filesystem, outbox crash/replay, process lock, and schema migration tests are added. Exact feature-head CI and Pages artifact/deployment checks remain pending until PR creation.


### v0.32 follow-up invariants
- The ephemeral TV credential is bound to one active room until explicit room close; a second room cannot claim the same credential.
- If a checkpoint write fails during player reassignment or pending-roll staging, restore the in-memory membership slot and the complete previous seen-event cache, not just the newest event.
- Copy-only v1 migration rejects unknown envelope/room/pending-roll fields that the v2 wrapper cannot preserve.


### Pattern Recall outbox transport gate
- Added a real WebSocket/RoomRegistry-bound `PatternRecallOutbox` adapter. It derives actor/slot/session from `RoomRegistry.getActor`, persists pending and committed v2 checkpoints, broadcasts only after commit, and replays without reapplying after reconnect.
- Production host explicitly instantiates it with `enabled: false` and no reducer. Integration tests use an injected deterministic reducer to exercise crash boundaries; this does not enable Pattern Recall LAN or claim game-engine parity.


### Final verification corrections
- Exact Origin parsing rejects wildcard host patterns explicitly.
- WebSocket integration tests consume protocol frames by type rather than assuming client/server message ordering; reconnect generation is verified from server-forwarded actions, not by passing a client socket into the server registry.
- Pattern Recall crash/reconnect tests await socket teardown before deleting the on-disk fixture. Fresh exact-head CI is required after these corrections.


### WebSocket test harness race correction
- Real WebSocket tests use a per-socket buffered message queue. Sequential one-shot listeners could miss a second frame emitted between awaits; the queue preserves all frames and allows typed assertions without timing races.


## v0.32 verified merge — Issue #26
- PR #31 merged as `ae5f561e77980829c62f9c905d89e5854fc12f93`; exact feature HEAD `59594a8cb6f3165ea4db8eafcec4ff8fbd4b9a7e`.
- Exact-head CI `49110048038` passed: production build, 11 Vitest files, Node 72/72. Post-merge main CI `49110196161` passed.
- Pages artifact `16674188840` uploaded by run `49110048129` (86,501 bytes; SHA-256 `acb1d764410aa65ab92dc391fffd9f7a0440ae99bf52b9192d29a3454f5c3293`). Deploy job skipped; live Pages deployment is unverified.
- Host auth/Origin/session membership/process lock and v1/v2 checkpoint integration are merged. PatternRecallOutbox is wired and crash/reconnect tested with an injected reducer, but production remains `enabled: false` with no reducer.
- Issue #26 remains open for the real Pattern Recall game-engine reducer/client protocol. Free/local only; no local-device or external-contact operations.


## v0.33 — Real Pattern Recall reducer and LAN protocol (PR #32)
- The LAN outbox no longer accepts an injected reducer. server/pattern-recall-engine.mjs imports and applies the shipped src/game/pattern-recall.ts reducer, with server-derived actor/player-slot authorization.
- isPatternGameState validates seed, round bounds, deterministic sequence shape, phases/input, player results, and score totals. Schema-v2 checkpoint validation applies this guard to Pattern Recall state and validates pending action type, expected revision, and active player slot.
- Shared src/game/pattern-recall-protocol.ts defines action/state/ack message contracts, validates incoming state messages, and rejects stale revisions. The host broadcasts committed state/revision/eventId to TV and room controllers.
- Real WebSocket + RoomRegistry tests inject crashes after pending persistence, reducer apply, committed persistence, broadcast, and acknowledgement; reconnect recovery either resumes the durable pending action or replays the committed snapshot without duplicate scoring.
- Integration fixtures preserve the bowling game entry and compare append-only restore-history bytes before/after Pattern Recall actions. Existing schema-v1 immutable and schema-v2 migration/rollback tests remain required.
- PR #32 is still under exact-head CI. Production Pattern Recall LAN remains enabled: false. The controller UI currently retains same-device BroadcastChannel preview; a complete LAN UI connection flow and physical PC/NAS/TV/phone validation remain separate gates.
- Free/local only. No paid services, cloud relay, local-device access, or external contact.


### v0.33 verification update — code HEAD 71952158
- Exact code HEAD 719521582eba750b38dffaaaed5299aa5deec461 passed CI run 49112795651: npm ci, production build, 12 Vitest files / 73 tests, and Node 77/77.
- Pages workflow 49112795647 uploaded artifact 16674929226 (86,506 bytes; SHA-256 7add337bd06de7a91b7f2eb8576b8cac952acf5d502f55613e17de8c351c3d7a). Deploy job was skipped; this is artifact evidence only.
- The subsequent docs-only updates require their own final PR-head CI check. Production Pattern Recall LAN remains disabled; live Pages and physical-device validation are unverified.


## v0.33 merge result
- PR #32 merged to main as 63353f7e202df045d7b3b656cae31edbd69bc4ad.
- Exact PR-head CI 49112974017 and post-merge main CI 49113093224 passed. Pages artifact 16675867182 uploaded; deploy skipped.
- Issue #26 remains open for the real LAN TV/controller UI and browser integration. Production Pattern Recall LAN stays disabled; live Pages deployment and physical devices are unverified.


## v0.34 — Pattern Recall LAN UI implementation
- PR #33: https://github.com/UForPel/wii-party-home/pull/33
- TV/controller screens now use the typed WebSocket protocol. The client sends actions with `expectedRevision`; the host checks the exact current revision, actor membership, and event identity. Only host reducer state is rendered in LAN mode.
- TV room initialization is host-only and persists a new schema-v2 room before revealing its room code. Existing schema-v1 checkpoint files are rejected for implicit migration and kept byte-for-byte unchanged. Existing schema-v2 bowling data and restore history remain preserved by integration regression tests.
- Controller keeps one pending event ID and its original expected revision across socket reconnect; retry uses the same ID and revision. UI accepts only strictly newer server state revisions and processes committed/replayed/rejected acknowledgements.
- Code HEAD 972bdd8afa88f7d2e2e43e757f108903383a87a7 passed CI 49114977018: build, Vitest 12 files / 77 tests, Node 80/80. Pages artifact 16676985744 uploaded (88,445 bytes; SHA-256 1b2a3a270a98e8937ed8cc87328da4824225c2e27fe303c1d40dd6fe8295c319); deploy skipped.
- After that pass, host config was changed to enabled true in the PR branch. Main remains unchanged; final exact-head CI for the enablement and docs changes is pending. Do not merge until it passes.
- Physical-device checks (PC/NAS/TV/phone) remain unperformed. Artifact upload is not a live Pages deployment. Free/local only.


## v0.34 final merge and verification
- PR #33 merged as main commit 1f08835cef64ab1edda2a5c57b828157013baa12.
- Final PR HEAD 54265dd072426eb3ac63fe58361668c5cdf23b3d passed exact-head CI 49115192115: production build, Vitest 12 files / 77 tests, Node 80/80.
- Post-merge main CI 49115281405 passed: build, Vitest 12/12 files and 77/77 tests, Node 80/80.
- Pages artifact 16676990966 uploaded (88,445 bytes; SHA-256 408ac85157636e556a409e473c7f07547b01e7e2cba19b8f4c330e72c24d5686); deploy job skipped. No live Pages deployment is claimed.
- PatternRecallOutbox is enabled in main after final exact-head CI. It is local-host only; use same local LAN host origin. Existing schema-v1 checkpoint initialization fails closed and requires a separate explicit migration workflow.
- Issue #26 implementation gates are complete and can be closed after final documentation CI. Physical PC/NAS/TV/phone validation remains unperformed. Free/local only.

## v0.35 — explicit Pattern Recall player identity assignments
- LAN controller identity and Pattern Recall playerSlot are separate namespaces. The TV host explicitly assigns each currently connected controller identity to one Pattern Recall player slot; the generic LAN slot is never treated as game authorization.
- The durable schema-v2 Pattern Recall game record stores playerAssignments as { participantId, playerSlot } pairs. Missing assignment metadata in older schema-v2 records is interpreted as an empty assignment list; no identity or slot is inferred during restore.
- Only the authenticated TV host membership can assign. The target controller must be connected, each Pattern Recall slot is unique, and each identity can own at most one Pattern Recall slot.
- Controller actions derive identity and current session generation from live server socket membership. Unassigned identities, forged identity/slot fields, wrong turns, stale revisions, and stale socket sessions fail closed.
- A reconnecting current session may replay its original pending event ID and revision; the old session cannot submit new actions. Host restart recovers the durable pending outbox without recalculating score on the client.
- Pattern Recall scoring remains exclusively in the server-side game engine. Bowling schema-v2 entries and the append-only restore-history file remain untouched by Pattern Recall assignment or replay operations.
- LAN remains optional, free, and private-network-only. Pages artifacts, an actual Pages deployment, and physical PC/NAS/TV/phone verification are separate evidence gates.


## v0.36 — Pattern Recall assignment lifecycle (2026-12-14)
- TV host can explicitly move a connected controller identity to an unoccupied Pattern Recall player slot and explicitly release an existing assignment.
- A disconnected known identity may be released by the TV; a newly reset browser identity is shown as a distinct unassigned controller and must be assigned deliberately. Never silently inherit another identity's slot.
- Assignment changes are durable metadata updates only: they do not increment game revision, replay actions, modify scoring, or alter bowling/checkpoint restore history.
- Keep server-side identity derivation, session generation, event IDs, revision checks, and host-authoritative scoring unchanged.


## v0.38 — local LAN address discovery and QR pairing (2026-12-14)
- The v0.37 invite link flow now has local QR support. The QR encodes only a server-allowlisted local origin, Pattern Recall controller route, and validated room code.
- The optional LAN host discovers its own non-internal RFC1918 IPv4 interface addresses and includes exact origins in its default WebSocket Origin allowlist. Console output includes interface names because multiple/virtual adapters may exist; the owner must choose the correct same-Wi-Fi address.
- Read-only `/api/lan-info` returns allowed origin metadata only, never host credential or checkpoint contents. Explicit environment configuration replaces automatic discovery.
- Explicit room close invalidates stale invite links; controller-only joins cannot create an empty room. Existing restored room reconnection is preserved.
- The QR generator is bundled and local; no third-party QR service, CDN, API, or paid dependency is required.
- v0.38 PR #38 merged as `152f08522548ac1690f1c3087e03dd3b9073b48a`; exact PR CI `49178101931` and post-merge CI `49178179659` passed (Vitest 83/83, Node 87/87).
- Live Pages deployment and physical PC/NAS/TV/two-phone verification remain unverified.


## v0.39 — read-only local LAN diagnostics (2026-12-14)
- PR #40 merged as `208ee4c6cd8b08b2369293fb1e2ad630dbe24b48`; exact PR CI `49181008405`, post-merge main CI `49181091776`, both passed (Vitest 94/94, Node 88/88).
- Controller diagnostics read only same-origin `/api/lan-info` and use exact host-reported origin/interface metadata. No address guessing, scanning, external endpoint, cloud relay, or paid dependency.
- Diagnostics distinguish invalid/stale room, duplicate controller, room full, HTTP probe unavailable, unlisted origin, WebSocket reconnect/upgrade trouble, and restored-room reconnect.
- Only coarse `recoveryStatus` is exposed on join acknowledgement; TV credential, checkpoint contents, roster, seen event IDs, and session secrets are not exposed.
- TV host credential, explicit player assignment, server authority, identity/session generation, revision/event ID/outbox, schema-v1 bytes, schema-v2 bowling data, and append-only restore history remain preserved.
- Pages artifact uploaded but deploy skipped (`has_pages=false`); physical-device validation remains unverified.


## v0.44 — bounded pendingDelivery retry and shutdown observability (2026-12-14)
- Pending TV delivery now has a bounded exponential retry schedule (250/500/1000/2000 ms by default); retries target only the currently joined TV socket and never treat controller delivery as TV acknowledgement.
- A retry is bound to the existing pending event ID and revision. Acknowledgement cancels the scheduled retry; exhaustion leaves the durable pendingDelivery untouched for a later reconnect/recovery cycle.
- Concurrent recovery shares one in-flight delivery attempt. Repeated exact acknowledgements are idempotent (already_cleared after the durable marker is cleared).
- Host SIGINT/SIGTERM shutdown emits structured start/completion summaries with pending-delivery counts, retry/waiter counts, closed socket count, duration, and exit status. It never logs room codes, TV credentials, participant identities, or checkpoint payloads.
- Retry/backoff and shutdown observability do not change checkpoint schemas, v1 legacy bytes, copy-only migration backups, schema-v2 bowling/unknown-game payloads, or append-only restore-history.
- Exact-head CI, merge, post-merge CI, Pages, and physical-device outcomes must be recorded separately; Pages and physical devices remain unverified absent direct evidence.

- Graceful shutdown cancels only in-memory retry timers/waiters before closing sockets; the durable pendingDelivery checkpoint remains intact for the next host process.

- The final bounded TV retry has an additional acknowledgement grace window so an asynchronous WebSocket acknowledgement after the last send is accepted before retry exhaustion is reported.

- CI follow-up on PR #50 HEAD d76aac2dd5f29c2d18e8f0153ddd9f0730f6a72a: real host reconnect integration test failed at server/lan-host.node.mjs:457 because the test sent a Pattern Recall action before the TV explicitly assigned playerSlot 0. Exact log: expected revision 1, observed revision 0. The failing test also lacked client-WebSocket cleanup on assertion failure, allowing the runner to remain alive until the 15-minute CI job timeout. Fix on d5c8d6a73025f201361e0d7195c49275e4b4ebfb adds explicit TV assignment after reconnect and unconditional socket cleanup. Re-run exact-head CI before review/merge.

- Correction to the initial PR #50 CI diagnosis: the original reconnect test already assigned playerSlot 0 through the TV before disconnect. The failure at `server/lan-host.node.mjs:457` was caused by the TV inbox retaining the `revision: 0` replay from the first controller join; the later reconnect assertion consumed that stale message. Commit `a3589da80724d8c7605087c42102f3575d96fb0b` consumes and verifies the first replay before disconnect, then checks the reconnect replay independently. The earlier hypothesis that player assignment was missing was incorrect.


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


## 2026-12-14 — v0.45 process-boundary recovery observability (implementation in CI)
- Starting main: `2dd3d8b294233b99fc5f58032b492b346c98b1c9`; PR #50 merge SHA `bca6cc1d298f2b9123004c44028000e9e881982b` CI `49216543720` and documentation main CI `49216747516` were rechecked as successful. PR #50 is merged. No open PRs at cycle start. Repository Pages metadata still reports `has_pages=false`.
- Added privacy-safe aggregate delivery diagnostics to PatternRecallOutbox: retry attempts, send-unavailable/errors, retry exhaustion, exact acknowledgements, mismatches, duplicate acknowledgements, pending-delivery replay starts/completions. Diagnostic records intentionally omit room codes, event IDs, participant IDs, credentials, checkpoint contents, and player slots; callback failures cannot affect protocol outcomes.
- Wired structured diagnostics and aggregate metrics into real LAN host stdout and graceful shutdown summaries. No new endpoint, cloud service, paid API, secret, or remote telemetry destination was introduced.
- Strengthened actual OS child-process integration coverage: deliberately withhold the TV acknowledgement, observe all four bounded retry sends and retry exhaustion, verify each resend keeps the same event/revision, preserve the durable pending marker through graceful shutdown, restart a second host process with the same data directory, reject controller/wrong-revision/wrong-event acknowledgements, accept exact TV acknowledgement, verify duplicate exact acknowledgement is idempotent, and inspect safe diagnostics for private-data leakage.
- Expanded unit diagnostics assertions for reconnect recovery and retry exhaustion. Code changes currently on branch `feat/v0.45-process-recovery-observability`; local container network is unavailable, so local execution is not claimed. Exact-head GitHub CI and diff review are pending.
- Protected checkpoint schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, and append-only restore-history are not intentionally edited. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative acknowledgement remain unchanged.
- Pages and physical-device validation remain unverified.


## 2026-12-14 — v0.45 verified closeout
- PR #51 merged by squash. Final reviewed PR HEAD: `b32c2bcfec4df1f4749ff03c043915936403576a`; merge SHA and post-merge main at feature closeout: `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`.
- Exact-head PR CI `49218264975` passed: production build succeeded, Vitest 14/14 files and 101/101 tests passed, Node integration suite 95/95 passed. Exact merge-SHA post-merge CI `49218428066` also passed with the same build/test totals.
- PR Pages artifact workflow `49218264965` passed build/upload; deploy was skipped because this was a pull_request. Repository metadata still reports `has_pages=false`; live Pages deployment and physical-device validation remain unverified.
- Two intermediate exact-head failures were diagnosed from full logs and corrected: `49218072418` exposed a test parser using a literal backslash-n separator instead of newline; `49218146355` exposed a privacy assertion that scanned ordinary startup output containing the local checkpoint path rather than structured diagnostic JSON. Neither was a server authorization or persistence failure.
- Actual OS child-process coverage now withholds TV acknowledgement, observes four bounded retry sends with the same committed revision/event, verifies retry exhaustion and durable pendingDelivery retention, gracefully stops the process, restarts a second process against the same data directory, rejects Controller/wrong-revision/wrong-event acknowledgements, accepts exact TV acknowledgement, and verifies duplicate acknowledgement idempotency. Aggregate diagnostics cover retries, send failures/errors, exhaustion, ACK mismatch/acceptance/duplicate, and recovery replay.
- Final PR diff: 13 files (nine operating/reference documents and four host/outbox source/test files). No checkpoint store/schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, or append-only restore-history file was modified. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative state/ACK boundaries remain intact.
- Full Actions history was reviewed across 8 pages (788 runs at that snapshot); PR #51 and its artifact were the two active entries then. The exact feature CI and post-merge CI are now successful. No live Pages or physical-device claim is made.


## 2026-12-14 — v0.46 verified closeout
- PR #52 merged by squash. Feature HEAD `93a1b3b96fa707b4bf4a631d84fc22264d166e00`; merge SHA and current main `c648149187e330890b8bb01d5381bac164e2e33b`.
- Exact-head PR CI `49220005023` passed: TypeScript/production build, Vitest 14/14 files and 103/103 tests, Node integration 95/95. Exact merge-SHA post-merge CI `49220127315` passed the same checks.
- PR Pages artifact workflow `49220005115` passed build/upload; deploy was skipped for pull_request. Repository Pages remains disabled (`has_pages=false`); live Pages and physical-device validation remain unverified.
- Scorecard projection adds display-only `pendingBonus`, derived from completed frames with unresolved cumulative values. The displayed total continues to come from `BowlingState.players[].score`; no second scoring algorithm or change to `scoreRolls` / `applyRoll` was introduced. UI announces provisional totals until bonus deliveries settle.
- Mobile scorecard pins the player identity column during horizontal touch scrolling. Existing keyboard navigation, semantic table labels, active-player/frame indicators, and Reduced Motion behavior remain intact.
- Initial exact-head CI `49219902951` failed one newly added test because its expected provisional total was 13 while the unchanged authoritative `scoreRolls` returned 16 for the two-roll strike sequence. Logs proved this was a test expectation error; only the assertion was corrected. Final CI passed.
- Diff is limited to `src/game/scoreboard.ts`, its test, `src/ui/App.tsx`, its test, and `src/ui/styles.css`. No checkpoint schema/bytes, schema-v1 legacy bytes, migration backup, schema-v2 bowling payload, unknown-game payload, append-only restore-history, LAN transport, authentication, or authorization files changed.
- Free/local operation retained. No paid dependency, cloud service, secret, or remote telemetry added.

## v0.47 — final bowling results
- The final results screen is presentation-only and appears only when authoritative `BowlingState.complete` is true.
- Reuse `projectBowlingScorecards` and each player's existing `Player.score`; do not introduce another scoring path or alter `scoreRolls`.
- Sort players by descending final score and use competition ranking for ties (1, 1, 3). Preserve every player's identity and final score.
- Keep the final list semantic and readable without animation; preserve keyboard access, touch layout, and `prefers-reduced-motion`.
- Checkpoint/schema, legacy bytes, schema-v2/unknown-game payloads, append-only restore-history, and LAN authorization remain outside this presentation task.

## v0.47 verified closeout — 2026-12-14
- PR #53 merged by squash. Final reviewed PR HEAD `0b302c9629ded252063d39e38fe09bec103e2396`; merge SHA `89750cad0b4210dd82141d05da024ba0e96dc5e2`.
- Exact final PR-head CI `49227521655` passed: build, Vitest 14/14 files / 106/106 tests, Node 95/95. Exact merge-SHA post-merge CI `49227644133` passed the same totals.
- PR Pages artifact workflow `49227521658` uploaded artifact `16723627728`; repository Pages setting remains `has_pages=false`. Live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- The final diff contains five feature/test/style files and these nine operating/reference documents. No scoring engine, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, or authorization files changed.

## v0.48 — Bowling end-screen rematch
- Add a clear end-screen rematch action that reuses the existing TV `resetGame` path; no new game rules or score calculation.
- For local games, retain current player names and reset the touch pin slider to its default. LAN keeps its existing fixed eight-slot roster and same existing revision/state-sync path.
- The action is shown only while authoritative `BowlingState.complete` is true. Preserve native keyboard button behavior, 48px touch target, responsive layout, and Reduced Motion.
- Do not edit `bowling.ts`, checkpoint/schema, legacy or unknown-game payloads, append-only restore-history, LAN protocol/authentication/authorization.

## v0.48 verified closeout — 2026-12-14
- PR #54 [feat(v0.48): add end-screen bowling rematch](https://github.com/UForPel/wii-party-home/pull/54) merged by squash. Reviewed PR HEAD `98a1236ec5c24bd768c98a6caade547420d83ffc`; exact merge SHA `c814a9c739076f380f063b4cafdfb380d8e7db2b`.
- Exact PR-head CI [49246018396](https://github.com/UForPel/wii-party-home/actions/runs/49246018396) passed: production build, Vitest 14/14 files / 107/107 tests, Node integration 95/95. Exact merge-SHA post-merge CI [49246169086](https://github.com/UForPel/wii-party-home/actions/runs/49246169086) passed the same totals.
- PR Pages build/artifact workflow [49246018435](https://github.com/UForPel/wii-party-home/actions/runs/49246018435) succeeded and uploaded artifact `16731293265`. Repository Pages remains disabled (`has_pages=false`); live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- Final PR diff: 12 files (three UI source/test/style files and nine operating/reference documents). No `src/game/bowling.ts`, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.

## v0.49 — session-local match history
- Completed bowling matches are captured as read-only result projections from projectBowlingResults(BowlingState); totals remain existing Player.score values produced by scoreRolls.
- The TV UI keeps at most 20 entries in React memory for the current screen session. Reloading clears the list; no localStorage, IndexedDB, checkpoint, LAN message, or restore-history write.
- Compare only a player whose slot ID and displayed name both match between the latest two matches. Delta is latest score minus previous score.
- History does not participate in game state, scoring, rematch, LAN authorization, or persistence/recovery.

## v0.49 initial verification evidence
- PR #55 code HEAD e8b0c8dd39134f8f7cfbf600d4dd84f74cc3acd3 passed exact-head CI 49249893252: production build, Vitest 14/14 files and 108/108 tests, Node integration 95/95.
- Keep live Pages deployment and physical-device validation unverified; the Pages workflow builds an artifact but does not prove a live deployment.

## v0.49 verified closeout — 2026-12-14
- PR #55 merged by squash; reviewed final PR HEAD e8f56ee8078fcc16dad37d3ce0fbaf8d9d65d3c1; exact merge SHA c57124cd2d6f2079435e6a488cc3d6706d85e74c.
- Exact PR-head CI 49250247167 and exact merge-SHA post-merge CI 49250393169 passed: production build, Vitest 14/14 files / 108 tests, Node integration 95/95.
- The history remains session-only React state with a 20-match cap; no scoring, storage, checkpoint, legacy, restore-history, or LAN authority changes.
- PR Pages artifact 16733233262 built/uploaded; deploy was skipped for pull_request. Last verified Pages setting was disabled; current Pages endpoint could not be queried. Live Pages and physical-device validation remain unverified.


## v0.50 — per-player match trends
- Build on the v0.49 TV-session-only history (maximum 20 completed matches); history remains React memory and is cleared on reload.
- Derive per-player trend rows from existing projectBowlingResults snapshots only. Group records only when both playerId (slot identity) and playerName match exactly.
- Show chronological per-match score, rank, score delta, and rank movement in a semantic, keyboard-scrollable table. Do not introduce scoring calculations or persistence.


## v0.50 verified closeout — 2026-12-14
- PR #56 was squash-merged to main at f15718388a25997948e2e2b68785c2409ad8ade3. Reviewed PR head: 342aa6c9f4ed02df3fd79dc83c9915c7014da8e1.
- Exact PR-head CI 49262359435 and exact merge-SHA post-merge CI 49262544318 both passed: production build, Vitest 14/14 files / 109 tests, and Node integration 95/95.
- The trend view uses only existing projectBowlingResults snapshots from the 20-entry session-local history. Identity is exact playerId + playerName; only existing total/rank values and their deltas are presented.
- Final PR scope: 12 files (three TV UI files plus nine operating documents). BowlingState/score calculation, checkpoint, legacy data, append-only restore-history, and LAN authentication/authorization/protocol paths were not changed.
- PR Pages artifact 16739625528 was uploaded by run 49262359426; its build succeeded but deploy was skipped. Live Pages status and physical-device behavior remain unverified.


## v0.51 — first-appearance trend clarity
- Keep the v0.50 trend projection keyed by exact (playerId, playerName) and derived only from the existing session-local recent-20 history.
- For each player with exactly one matching appearance, show an explicit explanation that there is no prior matching match to compare. Do not imply a score/rank change.
- Hide that explanation once the same identity has at least two appearances. No persistence, scoring, checkpoint, legacy, restore-history, or LAN changes.



## v0.51 verified closeout — 2026-12-14
- PR #57 merged by squash at 40a95cd228a8577d5f615658c912897e59a16819.
- Exact PR-head CI 49264739737 and exact merge-SHA post-merge CI 49264891977 both passed: production build, Vitest 14/14 files / 109 tests, Node integration 95/95.
- First-appearance explanation appears only for a trend with one exact (playerId, playerName) appearance and disappears after the second matching appearance.
- Final scope: TV UI, UI test, CSS, and nine operating/reference documents. No score engine, checkpoint/schema, legacy data, append-only restore-history, or LAN protocol/authorization changes.
- Pages artifact build 49264739953 succeeded; deploy job was skipped. Live Pages and physical-device validation remain unverified.


## v0.52 — controller turn guidance
- The phone controller's LAN screen must explain why its throw action is unavailable: waiting for TV game state, no player-slot assignment, another player's turn, or completed game.
- Derive this message only from the host-supplied gameState.activePlayer / gameState.complete and the controller's current playerSlot. The host remains authoritative.
- This is presentation-only. Do not change LAN message types, host authorization, assignment semantics, score calculation, checkpoint/schema, legacy bytes, or append-only restore-history.


## v0.52 verified closeout — 2026-12-14
- PR #58 merged at squash commit 5bae6cf75cf8ba70648e4b4b15195f427d995180; reviewed feature HEAD a9649626327d0397c081fbe2e406dd4a3e813c79.
- Exact PR-head CI 49268203740 and exact merge-SHA post-merge CI 49268398859 passed: production build, Vitest 14/14 files / 113 tests, Node integration 95/95.
- Controller LAN status now explains missing game state, missing player assignment, own turn, another player's turn, and completed game. Status is display-only and accessible.
- Final diff: 12 files (three UI/test/style files and nine operating/reference docs); no LAN protocol/authorization, scoring, checkpoint/schema, legacy, append-only restore-history, or paid-service changes.
- Pages artifact 16740869382 was uploaded; deploy job skipped because Pages is disabled (has_pages=false). Live Pages and physical-device behavior remain unverified.


## v0.53 — controller remaining-pin display consistency
- The phone controller derives its visible/requested pin count from the existing input resolver, capped by the latest host-reported BowlingState.pins. The top preview and transmitted request now share that same value.
- Touch remains the fallback; motion is capped by the same remaining-rack limit. This is client-side display/input normalization only, not an authority or scoring rule.
- PR #59 merged at c4c3e41ea4952a26f438198a1bcc926afbb8e114. Exact PR-head CI 49279276338 and exact merge-SHA CI 49279423550 passed. First CI 49279144858 failed build because the replaced import remained unused; it was removed and the final head passed.
- No score engine, checkpoint/schema, legacy data, append-only restore-history, LAN message/auth/authorization/protocol, paid service, or remote runtime changed. Pages is disabled (has_pages=false); live Pages and physical devices remain unverified.

## Product vision — Wii-like motion play (2026-12-14)
- Hold the phone with its right edge toward the player's face; phone movement should drive a game-specific racket/fist/tool so the player's own swing produces the in-game action, not merely a button press.
- Two players sharing one TV require independent perspectives in split screen. Remote players each require their own first-person view while authoritative match state synchronizes over LAN.
- Engineering requirements: neutral-pose calibration; gyroscope + accelerometer sampling; distinguish static tilt from dynamic swing direction/speed/trajectory; game-specific tool mapping and impact feedback; independent local cameras; remote first-person rendering and LAN sync; touch/keyboard fallback and Reduced Motion.
- This is a product target, NOT a claim of current implementation. v0.53 pin-input normalization is not full swing recognition. Require source/test and physical-device evidence before claiming delivery.

## v0.54 — calibrated motion swing foundation (2026-12-14)
- Rechecked requested baseline main `4c18016d0d8ce46e31f9faf5e1ff7af5657e931c`; it matched live main. Open PRs: 0. Baseline CI `49296520100` passed. Repository Pages metadata: `has_pages=false`.
- Source audit: `src/controller/motion.ts` previously exposed gravity-derived tilt and linear-acceleration magnitude only. No neutral calibration, angular velocity sampling, swing classifier, per-game tool mapping, local split-screen, or participant-specific first-person renderer was found in the audited source.
- Implemented in this cycle: preserve tilt/touch fallback while exposing normalized linear acceleration and DeviceMotion rotationRate; add 12-sample neutral-pose calibration and deterministic calibrated swing classification using acceleration/gyro deltas; controller reports calibration state and sends the existing host-authoritative bowling roll action after a detected swing, with a 700ms local cooldown. Manual touch throw remains available.
- Capability matrix at v0.54: sensor sample extraction = partial (browser API/physical availability varies); neutral calibration = implemented in code, not device-validated; dynamic swing classification = implemented in pure code/tests, thresholds not device-tuned; bowling action trigger = partial (existing roll event triggered, no continuous ball/tool tracking); tennis racket/boxing fist mapping = planned; TV split-screen independent cameras = unverified/not implemented in audited UI; remote per-player first-person = unverified/not implemented in audited UI; LAN authoritative game-state transport = existing foundation, not motion/pose sync.
- Deterministic tests cover calibration minimum/window bias, quiet/static-tilt rejection, gyro direction, acceleration-only fallback, baseline subtraction, and safe sensor sample normalization. Exact PR-head CI must provide the build/test result before merging.
- No checkpoint/schema, legacy payload, append-only restore-history, LAN auth/authorization/protocol, paid service, or deployment configuration was intentionally changed. Reduced Motion and touch fallback remain. Physical phone/TV testing remains unverified.

## v0.54 exact-head verification addendum (2026-12-14)
- PR #60 final code HEAD at first green run: `f30a429bb886556cb0dc4b2399c9cc08feb4b2a0`.
- CI run `49299148912` passed: `npm run build`, Vitest 15/15 files and 125/125 tests, Node 95/95.
- Earlier failures were retained as evidence: `49298644581` caught a test-helper scope/type error; `49299001553` caught an exact floating-point equality assertion. Both were corrected, not suppressed.
- Pages workflow `49299149033` passed build/artifact upload; deploy was skipped because `has_pages=false`.
- All Actions history pagination at this check: 891 runs / 9 pages — CI 205 success, 99 failure, 275 cancelled; Pages 179 success, 28 failure, 105 cancelled.
- This green run is for `f30a429...`; documentation closeout updates will produce a new PR HEAD and require a fresh exact-head CI before merge.

## v0.54 merged closeout (2026-12-14)
- PR #60 merged by squash: `https://github.com/UForPel/wii-party-home/pull/60`.
- Final PR HEAD: `58076d479d8f76288375b74d2fceddd31a022f83`; exact-head CI `49299499957` passed (build, Vitest 15/15 files / 125/125 tests, Node 95/95).
- Merge SHA: `f7366f0b5b2bcda57f37acfcfe3ac125b326586e`; exact merge-SHA push CI `49299711286` passed.
- Pages PR artifact `49299500019` passed build/upload; deployment skipped because `has_pages=false`. Live Pages and physical phone/TV validation remain unverified.
- v0.54 implemented calibrated software swing detection and host-authoritative bowling roll dispatch only. Tennis/boxing tool tracking, split-screen independent cameras, remote first-person, and motion-pose LAN sync remain planned/unverified.

## v0.55 — game-specific motion action contract (2026-12-15)
- Introduce a deterministic MotionActionContract carrying gameId, toolId, signed 3-axis direction, normalized speed, and normalized intensity. Adapters are isolated by game/tool identity and reject mismatched contracts.
- Bowling now has a controller-local tool preview: calibrated swing direction, speed, and intensity determine the rendered ball offset, scale, opacity, and transition duration. This preview is presentation-only; the existing roll request and TV/LAN host authority remain unchanged. Sensor pose/action metadata is not added to LAN messages or checkpoints.
- Tennis receives an independent racket projection adapter and a pure ball-contact/collision helper with deterministic velocity output. This is an adapter foundation, not a playable tennis scene or physical racket simulation.
- Combat/fist motion mapping is excluded from this increment. Independent TV split-screen cameras and participant-specific remote first-person views remain planned/unverified.
- Preserve free/local operation, touch/keyboard fallback, Reduced Motion, checkpoint/schema, legacy payloads, append-only restore-history, LAN authentication/authorization/protocol. Physical phone/TV validation remains unverified.

## v0.55 merged and verified (2026-12-15)
- PR #61 squash-merged: https://github.com/UForPel/wii-party-home/pull/61.
- Final PR head: 3de6326fc2797fb3200fe5b5aa130ac728347800. Exact-head CI run 49413145958 passed: production build, Vitest 16/16 files and 134/134 tests, Node 95/95.
- Merge SHA / main at verification: 2fa5accd5bd55688b891f83151b92e2891c94d8d. Exact merge-SHA push CI run 49413403926 passed: production build, Vitest 16/16 files and 134/134 tests, Node 95/95.
- Pages PR artifact build/upload run 49413145830 passed; deploy skipped because has_pages=false. Live Pages remains disabled/unavailable.
- Open PR search after merge returned 0. The current connector allowed SHA-targeted workflow checks but not a complete historical Actions pagination in this cycle; full Actions history is therefore not claimed as re-audited.
- v0.55 delivers the game-scoped direction/speed/intensity contract, local bowling tool preview, and isolated tennis racket/collision foundation. Tennis is not yet a playable scene. Existing bowling scoring authority and LAN host authority/protocol remain unchanged.
- Combat/fist mapping is excluded. TV independent split-screen and remote participant-specific first-person rendering remain planned/unverified. Physical phone/TV testing remains unverified.
- Touch/keyboard fallback, Reduced Motion, free/local operation, checkpoint/schema, legacy payloads, append-only restore-history, and LAN authentication/authorization/protocol remain protected.

## v0.56 — TV two-player independent camera viewports (2026-12-15)
- Add a two-column TV split-screen for the first two player slots. Each viewport owns its own clipped scene DOM and deterministic camera projection: PLAYER 1 yaw/pan -11deg/-4%; PLAYER 2 +11deg/+4%; both use a defined 48deg pitch and 720px perspective.
- Each camera reads the same existing authoritative BowlingState for player name/score, active turn, frame and ball. It does not create or mutate gameplay state, score, checkpoint data, LAN payloads, host authorization, or protocol.
- Each viewport independently renders the lane, pins, ball travel feedback and active-player emphasis. CSS Reduced Motion disables the ball animation while retaining both views and all status information.
- This is a real DOM/CSS 2.5D split-screen rendering proof using the current renderer, not a full 3D engine camera, true perspective-correct 3D scene, physical camera tracking, or proof of TV hardware performance.
- Only the first two player slots are displayed in this minimum 2-player view. Remote participant-specific first-person rendering remains a separate planned/unverified feature.
- Preserve touch/keyboard fallback, Reduced Motion, free/local operation, checkpoint/schema, legacy payloads, append-only restore-history, LAN authentication/authorization/protocol. Physical TV/device testing remains unverified.

## v0.56 verified closeout (2026-12-15)
- PR #62 merged successfully: https://github.com/UForPel/wii-party-home/pull/62.
- Final PR HEAD: f399e9ccf593ee64014ccaa7be0d80cd14c59f49. Exact-head CI #613 / run 49414945107 passed: production build, Vitest 17/17 files and 137/137 tests, Node 95/95.
- Merge SHA: 65eda439051ca9b2c49ed9f75fc757091f54ed99. Exact merge-SHA push CI #614 / run 49415112216 passed: production build, Vitest 17/17 files and 137/137 tests, Node 95/95.
- PR Pages artifact build/upload #329 / run 49414945234 succeeded; deploy job was skipped for pull_request. No live Pages deployment is claimed. Last recorded Pages setting remains has_pages=false; current repo metadata connector did not expose that setting.
- Open PR search after merge returned 0. Main at merge verification was 65eda439051ca9b2c49ed9f75fc757091f54ed99.
- Two independent DOM/CSS 2.5D player viewports are now rendered on TV for the first two player slots. This is not a full 3D engine camera or proof of physical TV compatibility.
- Remote participant-specific first-person remains planned/unverified. Physical phone/TV testing remains unverified.
- Preserved presentation-only scope: no scoring reducer, LAN host authority, authentication/authorization/protocol, checkpoint/schema, legacy payload, append-only restore-history, or persistence code changed. Touch/keyboard fallback, Reduced Motion, and free/local operation remain.
- Full repository-wide historical Actions pagination is not exposed by the current connector. SHA-targeted checks for push/pull_request/schedule/workflow_dispatch were used; do not claim a complete historical Actions inventory audit.
- Final documentation commit CI is a separate last gate and must be checked on its exact main SHA.

## v0.57 — remote participant first-person view-model contract (2026-12-15)
- Added `src/ui/participant-first-person-view.ts` as a pure, read-only projection from the existing host-synchronized `BowlingState` plus the participant's already-assigned player slot.
- The projection reports waiting-for-state, unassigned, invalid-slot, or a participant-scoped view model containing only the assigned player's score/turn and shared frame/ball/pin status. Camera intent is described as a first-person projection contract.
- The model explicitly returns `rendering: 'not-implemented'`. No participant first-person scene was mounted or verified, so remote first-person remains planned/unverified.
- No LAN messages, server authority, client identity, host credentials, checkpoint/schema, legacy payload, or append-only restore-history were changed. No paid dependency or external service was added.

## v0.57 verified closeout
- PR #63 merged by squash as `9f60c0448f551e080580e601ddab7c63ad6dab76`; reviewed feature HEAD `7fe63ff46adf3d256fe78f472b6ea39b864e83ec`.
- Exact PR-head CI #626 / run `49416933477` passed: production build, Vitest 18/18 files and 141/141 tests, Node integration 95/95. Exact merge-SHA main CI #627 / run `49417095198` passed the same totals.
- Pages artifact workflow #332 / run `49416933476` built and uploaded artifact `16819907895`; deploy job skipped. No live Pages deployment is claimed.
- Full Actions inventory paginated: 968/968 run records retrieved (CI 627, Deploy GitHub Pages 332); all were completed. Historical conclusions: 408 success, 428 cancelled, 132 failure. The PR's first test failure was corrected and final exact-head CI passed.
- Actual remote first-person rendering and physical phone/TV testing remain unverified. The code is a read-only view-model contract only.
- Final closeout Actions inventory: 968/968 unique runs retrieved across CI (636) and Deploy GitHub Pages (332); 294 push and 674 pull_request events; 408 success, 428 cancelled, 132 failure; 0 still running.

## v0.58 participant first-person renderer
- Add a React participant scene component to the LAN controller screen, consuming only the existing host-synchronized `BowlingState`, participant identity, and already-assigned `playerSlot`.
- The component renders a static first-person lane, remaining pins, ball, frame/ball HUD, participant score, and host-derived turn/completion status. It suppresses stale game state while LAN is disconnected/reconnecting.
- It is presentation-only: no scoring, host authority, LAN protocol, persistence, checkpoint/schema, legacy payload, or restore-history changes.
- Touch controls remain separate and usable; the viewport is keyboard-focusable and vertically scrollable. Reduced Motion is covered by an explicit CSS override; scene itself has no required animation.
- Automated DOM-render tests are evidence of component integration, not physical remote-device verification. Phone/TV behavior remains unverified.

## v0.58 verified closeout
- PR #64 merged by squash from reviewed feature HEAD `11e92ae680c7b2502579b12de8c94cf0d1bef288`; merge SHA `2e5689fda243edd3f09423a011f328cd5a860ba3`.
- Exact PR-head CI #642 / run `49420541000` passed production build, Vitest 19/19 files / 147/147 tests, and Node 95/95. Exact merge-SHA CI #643 / run `49420732517` passed the same totals.
- Pages artifact workflow #336 / run `49420541060` built and uploaded artifact `16822577609`; deploy was skipped. Repository Pages is disabled (`has_pages=false`); no live deployment claim.
- The React scene is integrated and DOM-tested. Real phone/TV rendering and multi-device LAN validation remain unverified.


## v0.59 — host-accepted participant roll feedback (2026-12-15)
- The participant first-person scene may animate the bowling ball only after the existing host-synchronized state shows an increase in that participant's own roll count.
- First connection, reconnect, slot/identity changes, and state rollback establish a fresh baseline; they must not replay historical rolls. Other participants' rolls must not trigger this participant's feedback.
- The feedback is presentation-only. No client action, score calculation, LAN message, checkpoint, schema, legacy payload, or restore-history mutation is introduced.
- Reduced Motion suppresses the ball animation while preserving the accessible text confirmation. Touch/keyboard and free/local boundaries remain unchanged.
- Automated tests are the evidence boundary; physical phone/TV and real multi-device LAN behavior remain unverified.



## v0.59 verified closeout (2026-12-15)
- PR #65 merged at `c8f9d65fe29bbe082fd87a38a28423afae719a17` from reviewed feature HEAD `4da18a7598c13c221999a98b9444ecb9b3fc7c15`.
- Exact PR-head CI #655 / run `49438532111` passed build, Vitest 19 files / 149 tests, and Node 95/95. Exact merge-SHA CI #656 / run `49438654942` passed the same totals.
- Pages PR build #339 / run `49438532159` uploaded the artifact successfully; deploy was skipped for pull_request. Last recorded repository setting was `has_pages=false`; current setting/live deployment not re-verified.
- The participant-only feedback is derived from the assigned player's newly synchronized roll count; no LAN, score, checkpoint/schema, legacy payload, or append-only restore-history behavior changed.
- Physical phone/TV and real multi-device LAN validation remain unverified.



## v0.60 — participant feedback identity isolation (2026-12-15)
- Fixed a first-render identity leak in the participant roll-feedback presentation: feedback state now carries both the participant key (`id:playerSlot`) and the accepted roll count, and rendering requires both to match the current assignment.
- A participant ID or assigned-slot change cannot briefly display another participant's previous accepted-roll animation/status even when both roll counts are equal.
- Added regression coverage for participant ID replacement and slot reassignment with matching roll counts, a final accepted roll that completes the game, and Reduced Motion CSS suppression while preserving the accessible status.
- Corrected the projection API comment to say `component-renderer` is integrated while keeping real-device and multi-device LAN validation separate.
- No LAN authority/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard, or free/local boundary changes.
- At branch creation, main was `68b99015f91cd282da57abcd87de768c3c6be7b8`; PR and exact-head CI are pending. Phone/TV validation remains unverified.



## v0.60 verified closeout (2026-12-15)
- PR #66 merged at `a1604678b081781b30b3c0fcdf88904c6324fb40` from reviewed feature HEAD `510793034a560e64d25e15156ae771042efafc03`.
- Exact PR-head CI #671 / run `49440194783` passed: production build, Vitest 19/19 files / 152/152 tests, Node 95/95. Exact merge-SHA CI #672 / run `49440321456` passed the same totals.
- Earlier attempts were not counted as passes: CI #669 failed because the test imported unavailable `node:fs` typings; CI #670 then exposed an invalid tenth-frame test fixture. Both were corrected before the passing final head.
- Pages PR workflow #342 / run `49440194739` built and uploaded artifact `16831904431`; deploy skipped. Repository Pages remains disabled (`has_pages=false`).
- All 1,007 Actions run records were paginated at baseline: 423 success, 451 cancelled, 133 failure, 0 in progress at audit time.
- Feedback state now includes participant identity + assigned slot + accepted roll count and is gated synchronously during render. No LAN, scoring, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard, or free/local boundary changed.
- Physical phone/TV and real multi-device LAN validation remain unverified. Final documentation-main CI is pending.



## v0.60 final documentation CI checkpoint
- The merged implementation and all nine operating-document closeout entries are on main. Main code merge CI #672 passed (152 Vitest + 95 Node tests).
- The first post-closeout documentation checkpoint `93c8c2c42ec789eb07bec3596d32179ac5b66345` passed final-main CI #681 / run `49440630760`: build, Vitest 19/19 / 152, Node 95/95.
- A final single-commit synchronization of all nine operating documents is now being prepared; its exact-main CI is the last verification gate.
- Current repository Actions count after this cycle: 1,023. Open PRs: 0. Pages disabled (`has_pages=false`).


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


## v0.66 multi-controller reconnect evidence
- Real OS host test verifies concurrent reconnect of two existing controller identities while a replacement identity takes only the remaining free slot.
- Existing participant slots and session generations are retained; later roster messages converge after per-connection joined snapshots.
- The host broadcasts the next valid game revision to all connected controllers and rejects a stale revision without rebroadcast.
- No production defect was demonstrated; test coverage expanded without changing the protocol or checkpoint format.


## v0.66 final documentation-head verification (2026-12-15)
- Nine-document closeout commit `0fdb7315448d8cef42273bdf8ecd1be56c107299` passed exact-main CI run `49506815722`: production build, Vitest 19/19 files / 155/155 tests, Node integration 96/96.
- At this inventory snapshot, all 1,071 Actions runs were enumerated across 11 pages: CI 714, Deploy GitHub Pages 357; 470 success, 142 failure, 459 cancelled, 0 in progress; 347 push and 724 pull_request events. These are lifetime totals, not current-main health metrics.
- Main matched the documentation commit; open PRs: 0. Repository Pages remains disabled (`has_pages=false`). Physical-device verification remains unverified.

## v0.67 browser-profile reconnect evidence (2026-12-15)
- The controller UI was exercised with two independent profile-storage contexts and two React roots in jsdom using the shipped `LanClient`.
- The test verifies different stable IDs, per-connection roster/joined snapshots, convergence after a concurrent join, slot reassignment, simultaneous reconnect, stale-state clearing, monotonic game revision handling, and ignoring old-socket callbacks.
- The test is UI-level simulated WebSocket evidence. Real OS LAN-host concurrency remains covered by the separate Node child-process suite; physical devices and household Wi-Fi remain unverified.
- PR #73 merged as `6e2d955785d15bf6b1d906f8ae969b7dd5500006`. Exact PR-head CI `49510035155` and exact merge-SHA CI `49510182366` passed build, Vitest 19/19 files / 156/156 tests, and Node 96/96.
- No production runtime defect was reproduced; no LAN protocol, permissions, scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changes were made.

## v0.68 three-profile reconnect result (2026-12-15)
- Three independent browser-profile storage contexts are now covered in a deterministic UI test through three repeated reconnect rounds with differing close/open/join orders and slot assignments.
- Each profile retains its participant ID; each connection receives its own point-in-time `joined` snapshot; later `roster` events converge; old-socket callbacks and non-increasing revisions do not replace current controller state.
- The controller's participant summary displays the total count and the current profile's own name, not every roster name. Tests assert the actual product contract rather than an invented presentation requirement.
- No user-visible runtime defect was reproduced. Keep production UI, LAN client, server protocol, scoring, checkpoint/schema, legacy payloads, append-only restore-history, Reduced Motion, and free/local-only operation unchanged.

## v0.68 merge and verification closeout (2026-12-15)
- PR #74 merged; final documentation-inclusive feature HEAD `3bf4ae6a9a504be44d18bb539d78f1252885d16e`; main merge SHA `70bf917c452870ff2568d708039ea37dd329f1fb`.
- Exact PR-head CI #730 / run `49541507689` passed build, Vitest 19/19 files / 157/157 tests, Node 96/96. Exact merge-SHA CI #731 / run `49541719266` passed the same gates.
- Pages artifact run `49541507801` passed build/upload; deploy skipped because `has_pages=false`. No live Pages deployment is claimed.
- At closeout, all 1,101 Actions runs were enumerated across 12 pages: CI 731, Pages 370; 487 success, 152 failure, 462 cancelled; 351 push and 750 pull_request events. Lifetime totals only.
- Open PRs: 0. Physical devices and household Wi-Fi remain unverified. No production runtime or LAN protocol changes were made.


## v0.69 — LAN match roster is player-driven (2026-12-16)
- LAN rooms now have an explicit lobby state. The TV starts a bowling match from the actual connected participant roster, ordered by the existing TV-assigned contiguous player slots; a three-controller room creates exactly three bowling players rather than eight placeholders.
- The active match locks slot reassignment. Rematch recreates the same match-sized roster from persisted participant slots. The existing bowling engine remains the sole scoring authority; LAN permissions/protocol, checkpoint/schema, legacy payloads, append-only restore-history, Reduced Motion, and free/local-only operation are unchanged.


## v0.69 verified closeout (2026-12-16)
- PR #75 merged as `9b87ba7462970612834f7b2fdc2c6e106d99f68f` from final reviewed feature HEAD `70d268a9bdd1b9fdf06e6fa4cb8d0a2d4aa58cf8`.
- Exact feature-head CI run `49677264613` and exact merge-SHA CI run `49677471194` both passed: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- PR Pages run `49677264606` built and uploaded its artifact successfully; the deploy job was skipped. Live Pages, real browser, physical phone/TV, and household Wi-Fi remain unverified.
- All 1,110 Actions runs were enumerated across 12 pages at the pre-documentation closeout snapshot: CI 737 and Deploy GitHub Pages 373; 493 success, 464 cancelled, 153 failure. These are lifetime totals, not current-main health. Open PRs: 0.
- The first PR CI run `49676967802` exposed two old UI text assertions after the waiting message changed; the established wording was retained and the final feature-head CI passed. No test was removed or weakened.
- No LAN permission/protocol, score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependency, or paid/local policy changes.


## v0.69 documentation-main CI verified (2026-12-16)
- Documentation closeout commit `667ae7b0108a1f6c9bf68b617060c492d0f51fd7` passed exact-main CI run `49677850046`: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- This confirms the nine-document closeout tree builds and tests successfully. Real browser/physical-device/household Wi-Fi and live Pages deployment remain unverified; PR Pages deploy job was skipped.


## v0.70 — TV renders every player's first-person view (2026-12-16, implementation pending CI)
- The TV game display now uses `TvFirstPersonViews` to render one read-only `ParticipantFirstPersonScene` for every player in the existing authoritative `BowlingState`; the former `game.players.slice(0, 2)` camera truncation is removed.
- Each view is keyed to its player/slot, shows that player's projected score and lane, and marks only `game.activePlayer` as the current turn. TV presentation has unique accessible heading IDs and avoids duplicating polite live announcements across all three panels.
- Responsive TV layout: three columns on wide displays, two on medium widths, one on narrow phones. Reduced Motion disables scene animation/transitions; text and active-turn emphasis remain.
- No LAN message/permission, score authority, checkpoint/schema, legacy payload, append-only restore-history, dependency, or free/local policy changes. CI and live/device evidence pending.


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


## v0.73 — authoritative roll outcome and next-turn feedback (2026-12-16)
- TV and LAN controllers now present the accepted pin count and bowling outcome together with the next action: the same player's next ball, the next player's turn, or match completion.
- Phone feedback is derived only when a newer host-authoritative game_state contains exactly one player's one-roll delta with the same player identity. Initial, stale, reset, or ambiguous snapshots do not invent a result.
- This is presentation-only. TV-owned player assignment/state, applyRoll scoring authority, LAN protocol/permissions, checkpoint/schema, legacy payloads, append-only restore-history, Reduced Motion, and free/local-only operation remain unchanged.


## v0.73 code-head verification (2026-12-16)
- Exact code/test HEAD `c47b89643a10600c6b00842c25548da50c031886` passed CI run `49688140361`: Production build, Vitest 19/19 files / 162/162 tests, Node integration 96/96.
- Two earlier UI-test iterations exposed incorrect expectations about the existing bowling turn rotation; assertions were corrected to match the unchanged engine. No product/scoring logic was weakened.
- Nine-document-inclusive PR CI, merge-SHA CI, final main CI, live Pages, and physical TV/phone remain separate pending gates.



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

## v0.74 continuity note — 2026-12-16
- Smartphone controller now explains why LAN roll is unavailable and what to do next: connect to TV, wait for authoritative state, request TV slot assignment, wait for active player, wait for prior roll reflection, or restart after completion. Own-turn state explicitly says to check pins and throw.
- Message derives from existing LAN/UI state and is linked to the button; it does not grant permission or alter scoring.

## v0.74 continuity — verified merge
- PR #80 merged at `fae25986bac0f14687a179e5292ad8549048251a` from reviewed HEAD `d23306435905f4494f6307610c95cd410a9c5cc2`.
- Exact PR-head CI `49691281508` and exact merge-SHA CI `49691436476` passed: build, Vitest 19/19 files / 163/163, Node 96/96.
- Pages build/artifact upload passed (`49691281480`); deploy skipped; `has_pages=false`. No physical device access occurred, so real TV/phone and household Wi-Fi behavior remains unverified.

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

- Product continuity rule: a transient socket loss is not a new participant session. Preserve display context by stable participant identity, but never permit input until the current socket is joined and host state is current.


## v0.77 — active-player controller connectivity guidance (2026-12-16)
- Baseline main: `7bf85f6fa416a94983a5feabf962e5c74d52e14e`; runtime PR #83 code HEAD: `bae8b94baffe3ed86afc19623607e88558e939e2`.
- TV and phone show the connection state of the host-authoritative active player's assigned controller: connected, disconnected (wait for reconnect; TV game/score remain), transport reconnecting (last-confirmed state explicitly stale), missing roster entry, and completed game.
- Presentation-only projection of existing BowlingState.activePlayer, participant roster/playerSlot/connected fields, and LanClient status. No permission, turn, score, payload, or input-queue changes.
- Runtime diff limited to `src/ui/App.tsx` and `src/ui/App.test.tsx`. LAN permission/protocol, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and free/local-only architecture unchanged.
- Exact runtime-code HEAD CI `49700005998` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96. First attempt `49699838836` exposed a missing test-only stub for the local TV credential prompt; corrected without changing production credential/security flow.
- Pages run `49700006049` built and uploaded artifact `16954681833`; deploy skipped. Repository metadata `has_pages=false`; no live publication claimed. Physical TV/phone play remains unverified.
- Documentation-inclusive PR HEAD, merge SHA, post-merge CI, and final-main CI are recorded at closeout.

- Gameplay UX rule: TV and phones should make the active player's connection state obvious without treating a roster/status message as authorization.


## v0.77 verified merge closeout (2026-12-16)
- PR #83 merged from the documentation-inclusive exact HEAD `5326136d1d5faf5d8f1350ea863ba567535a641b` as merge/main SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`.
- Exact PR-head CI `49700388420` and exact merge-SHA main CI `49700501973` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96.
- PR #83 diff: 12 files, 201 additions / 9 deletions; two runtime/test files, nine operating docs, and README dashboard. No unrelated production files or protected architecture boundaries changed.
- Pages artifact build/upload passed in `49700388537`, artifact `16955057391`; deploy skipped. Repository `has_pages=false`; no live Pages deployment. Physical TV/phone play remains unverified.
- Open PRs after merge: 0. The next main commit is a documentation-only closeout; its exact-main CI is a separate release check.

- v0.77 active-turn connection cue is display-only; preserve host-owned turn and score authority.


## v0.78 — verified handoff and dashboard drift correction (2026-12-16)
- Current verified baseline at audit: main `0a8a9c39772db4373e41da2f38c25025a055ebf4`; latest exact-main CI `49700765480` passed; open PRs 0; Pages disabled. Keep this distinct from the earlier v0.77 merge SHA.
- The nine canonical operating documents live under `docs/`, not the repository root. Resolve paths from the live tree before fetching; root-level 404 is not evidence that memory is missing.
- Durable memory is repository evidence, not model self-training. Each handoff must include current main SHA, exact CI, open PR count, Pages/device verification boundaries, and one actionable next task.


## v0.78 verified merge closeout (2026-12-16)
- PR #84 merged from exact reviewed HEAD `227058696e214633eaf62ff092741244adfb1f9c` as main merge SHA `57aaea41f12c10f615ce90e13f92e05cec24717d`.
- Exact PR-head CI `49704607496` passed; Pages artifact build/upload `49704607629` passed. Exact merge-SHA main CI `49704689850` passed.
- PR #84 changed 10 files (+73/-2): README dashboard plus all nine operating records. A final review caught and corrected a stale CI hyperlink before merge; the corrected exact-head CI passed.
- README links dynamically to the live main branch and separately identifies the v0.78 runtime merge baseline and documentation closeout checkpoint. Open PRs after merge: 0. Repository Pages remains disabled (`has_pages=false`); artifact generation is not live publication. Physical TV/phone LAN play remains unverified.
- No runtime/gameplay code, LAN authority/protocol, score authority, checkpoint/schema, legacy payload, append-only restore history, Reduced Motion, dependencies, paid services, or Pages settings were changed.


## v0.79 Pages deployment gate (2026-12-16)
- The Pages workflow must build on pull requests and deploy on every push to `main`; a manual main-branch dispatch remains a recovery path. The deploy job is gated to `main` and requires the GitHub Pages environment/permissions.
- Artifact upload is not publication. Repository Pages must still be enabled by the owner with GitHub Actions as the source before a real deployment can succeed. Do not claim a public URL until the deploy job and URL are verified.
- `server/pages-workflow.node.mjs` protects the main-push trigger, main-only deploy condition, and Pages permissions/actions. This is release automation only; no gameplay, LAN authority, scoring, checkpoint/schema, legacy payload, restore-history, or Reduced Motion behavior changes.


## v0.79 disabled-Pages deployment recovery (2026-12-16)
- After PR #85 enabled main-push deployment, the first main push produced a successful build/artifact but `actions/deploy-pages@v5` failed with `404 Not Found`; its log explicitly requested that GitHub Pages be enabled. Repository metadata confirmed `has_pages=false`.
- Add a read-only `pages-status` preflight using the GitHub CLI and repository metadata. The deploy job depends on this result and runs only when `has_pages` is `true`; with Pages disabled, build/artifact validation continues and deploy is skipped instead of generating a predictable failure.
- This is a safe disabled-state guard, not Pages enablement. Once enabled, deployment errors must remain visible and must not be masked. No gameplay or LAN/persistence authority is changed.


## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Its first main-push Pages deployment failed with 404 because `has_pages=false` (run `49707555828`); artifact upload had succeeded.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall: metadata preflight and build/artifact succeeded, deploy was skipped because `has_pages=false`.
- Current main is `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone LAN play remain unverified.
- All nine operating documents and README record the diagnosis, decision, recovery, and remaining owner gates. No gameplay/LAN authority, scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.80 verified release-gate snapshot (2026-12-16)
- Baseline main `8af9c7151cf330a9dcb3561392e2f0325528c0c9`; exact-main CI 49708389207 passed; open PRs 0.
- Actions inventory: 1,303/1,303 unique runs, CI 860 / Pages 443; success 562 / failure 163 / cancelled 578. Cumulative history only.
- Pages metadata `has_pages=false`; main Pages run 49708389220 passed preflight/build/artifact and skipped deploy. Owner enablement and public URL remain unverified.
- LAN-01–LAN-12 checklist is blank; physical TV/phone play remains unverified. No gameplay change is justified by the available evidence.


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

## v0.82 durable project memory (2026-12-16)
- Current audit baseline: `21cfc1331ddedb17bdd83bda2c7e8dad963573f8`; exact-main CI 49711669323 passed.
- v0.81 PR #88 merged as `90f5ca8a445c5bd70b86803738b18416bafc99c2`; exact PR-head CI 49711097967, merge-SHA CI 49711231295, and final docs checkpoint CI 49711502992 passed.
- Pages remains disabled (`has_pages=false`, `homepage=null`); Pages workflow 49711669456 passed status/build/artifact and skipped deploy. There is no verified public URL.
- All 1,327 Actions runs were fetched: CI 872, Pages 455; success 579, failure 163, cancelled 585; 449 push and 878 pull_request events. Historical counts only.
- LAN-01–LAN-12 results are still blank. No physical TV + two-phone play evidence exists in the owner checklist. Keep this as a hard owner gate.
- No runtime change absent concrete owner-observed friction. Preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local principle.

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
