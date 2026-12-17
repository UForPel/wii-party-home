## v0.43 acknowledgement and reconnect test rules
- A lost TV acknowledgement is recoverable only by replaying the exact same revision, event ID, and state payload. A TV that already has that exact state must acknowledge again without applying a second transition.
- A timeout is not delivery completion: retain the durable `pendingDelivery` marker through timeout and graceful host shutdown. Verify a later real process retries it against the same checkpoint directory.
- `pattern_recall_state_applied` is TV-only. Controller sockets must fail the TV-membership check even when their participant identity is current.
- Verify reconnect generations using host-issued membership state; a disconnected prior socket must not submit actions, and accepted actions must record the new generation.
- UI fake-socket, in-process protocol, and OS-process integration are distinct evidence layers. Do not substitute one for another.

# Operating Rules

1. At each substantial session, inspect GitHub main HEAD, open PRs, recent Actions, deployment status, and the seven operating documents.
2. Treat this repository as the durable project ledger; record decisions, changes, failures, unknowns, and next steps in Markdown.
3. Before changes, identify protected files, user constraints, and the exact base SHA.
4. Implement the smallest independently testable improvement; never claim work that was not performed.
5. Run tests and production build; inspect exact-head CI before declaring success.
6. Use pull requests for reviewable changes. Merge only when checks pass and scope is authorized.
7. Do not access the user's local device or contact external people.
8. Do not add paid services, API keys, secrets, telemetry vendors, or accounts.
9. Keep runtime secrets out of source and logs. Do not collect phone motion streams beyond transient input.
10. Report completed, failed, and unverified items separately.

## Bounded improvement loop
Observe repository evidence -> identify one concrete defect/opportunity -> propose a small change -> implement -> test -> review CI -> record result -> select next task. The loop is finite and human-auditable; it does not recursively rewrite its own rules or deploy unreviewed changes.


## Restore safety
- Require an explicit room selection plan before selective restore; replace only selected room codes and preserve all others.
- Bind confirmation to the exact pre-restore checkpoint digest; abort if the live checkpoint changed after planning.
- Keep append-only, hash-chained local restore history. Verify rollback bytes after any write/verification failure; report rollback failure distinctly and never claim recovery.


## Restore audit recovery
- Verify the append-only restore history before any new restore. Unresolved `prepared` records block further imports.
- Recovery inspection is read-only. Reconcile a prepared record only when the current checkpoint bytes still match its recorded beforeDigest and the operator supplies that exact digest; never infer success from a prepared record alone.
- If checkpoint bytes differ, do not automatically roll back or clear the record. Preserve the file, compare it with an independent backup, and perform a deliberate manual recovery before any further restore.

## Restore history retention and CLI verification
- Treat the canonical restore-history JSONL as append-only for the entire checkpoint lineage. Do not automatically prune, compact, rotate in place, truncate, delete, or reset sequence/digest links.
- Keep the history beside the checkpoint and include both in independent backups. Any archive is a separate read-only copy; it never replaces or clears the canonical ledger.
- If storage pressure occurs, block new restores and preserve both files; do not trade audit continuity for automatic cleanup.
- Diagnose partial final lines, blank/invalid JSON, duplicate/discontinuous sequences, previousDigest mismatches, and recordDigest mismatches with line context. Inspection and recovery diagnosis must remain read-only.


## Product completion discipline
- Prefer player-visible gameplay completeness over repeated infrastructure expansion once the local multiplayer foundation is stable.
- Every UI feature must derive from the authoritative game state; never fork scoring or turn rules into presentation code.
- Animation is decorative only, honors `prefers-reduced-motion`, and cannot alter gameplay outcomes.
- Outcome, score, and turn information must remain available as visible text and semantic status when reduced motion is requested; never make essential game information depend on animation.
- Keep a stable reference guide for browser APIs, accessibility, WebSocket safety, and test tooling; link references to the requirement they support.
- Separate automated CI evidence from physical-device evidence. Never promote mocked tests into hardware-compatibility claims.


## 2026-12-13 — Autonomous improvement and conversation-record policy
- At the start of each cycle, verify the live default-branch SHA, open PRs, recent/full available Actions history, and the relevant operating/reference documents before acting.
- Treat each conversation that changes project direction, authorization, constraints, or a material technical decision as a durable decision: append a concise record to DECISIONS and SESSION_LOG; update PROJECT_MEMORY/OPERATING_RULES when it changes standing policy; update STATUS/ROADMAP/BUTTONS to keep the operational handoff current.
- Broad owner authorization covers routine public-repository development, tests, docs, CI, PRs, merges, and free static publishing within the existing safeguards. It does not authorize local-device access, external contact, or handling/exposure of personal/private information.
- Never spend money, create paid dependencies/accounts, reveal secrets, weaken privacy/security, or alter protected data/history. Stop and report if an action would cross an exclusion or cause irreversible/destructive effects outside the approved project workflow.
- Improve the work process recursively using evidence: identify repeated effort, failure causes, missing tests, slow or noisy steps, and unclear handoffs; change the smallest relevant method; compare outcomes; record what improved and what remains unverified.
- Do not claim model self-training, permanent weight changes, or autonomous capability growth. Improvements are to project artifacts and the repeatable work procedure. Do not unilaterally rewrite these boundaries or broaden permissions.


## Progress dashboard rules
- Derive numeric project progress from a versioned weighted acceptance-criteria list totaling 100; count only verified complete criteria.
- Planned, blocked, and unverified work contributes zero to the completed numerator. Publish evidence and denominator alongside the percentage.
- ETA is a range with confidence and explicit dependencies; never mix code/CI completion with Pages enablement or physical-device checks.
- Keyboard and screen-reader access are first-class scorecard acceptance criteria. Roll/bonus explanation remains presentation-only and cannot duplicate scoring rules.


## Verified progress updates
- A weighted criterion may move from in-progress to complete only after its exact feature-head CI passes and the required regression tests are present.
- A Pages artifact run does not establish a live deployment; PR workflows intentionally skip deployment. Physical device checks require separate owner-run evidence.
- Keep the progress denominator stable and version changes to weights/criteria in DECISIONS and PROJECT_PROGRESS.json.


## v0.29 additional-game boundary
- Implement each additional game in an independent deterministic module; never reuse or mutate the bowling scoring authority.
- UI must display non-color cues (shape and text/letter), support keyboard and touch, and preserve essential status text when reduced motion is requested.
- A same-device preview bridge is not LAN multiplayer. Do not route Pattern Recall through the existing LAN client or host until authorization, turn ownership, duplicate event IDs, monotonic revision/state sync, checkpoint/outbox, and recovery behavior have dedicated review and replay/regression tests.
- Weighted game-collection progress remains in-progress until exact-head CI passes; Pages artifact, live Pages deployment, and owner-run physical-device evidence are separate.


## v0.29 verified evidence
- Pattern Recall acceptance was verified on exact feature HEAD `eb1fceac8a39210b20076000a6aec54fef76f7a6` by CI 49077680912 (61 Vitest + 44 Node tests; production build passed).
- Pages artifact 16660484409 is build evidence only. PR deploy was skipped; do not claim a live Pages URL or hardware compatibility.
- The second-game weighted criterion may count complete at 15 points; total progress is 90/100. Keep Pages and physical-device criteria separate.


## Pattern Recall LAN boundary
- Never route Pattern Recall through the current bowling-only LAN `validBowlingState` / `pendingRoll` protocol.
- Room code and localStorage participant ID are not authentication credentials; first TV join is not authenticated, and WebSocket Origin is currently unchecked. Keep host on trusted private LAN only; do not claim internet-safe authentication.
- Any future Pattern Recall LAN work requires versioned multi-game checkpoint compatibility, explicit durable outbox ordering, replay/ack/reconnect crash tests, and host integration tests before enabling transport.
- Pure reducer tests are not proof of actual file durability, socket security, power-loss recovery, or device compatibility. Preserve append-only restore history and bowling scoring authority.


## v0.31 multi-game persistence and LAN boundary
- Preserve existing bowling checkpoint schema v1 and its bytes/validator/checksum/recovery semantics. Never silently migrate or overwrite it; schema v2 must be an explicit dual-format design with opt-in writer and rollback path.
- Treat room codes and localStorage IDs as routing/pairing labels, not credentials. TV role claims require separate host proof. Browser WebSocket upgrades must use exact bounded Origin allowlists and reject absent/null/malformed/unlisted origins.
- Resolve actorId, playerSlot, and room from the host's private socket membership map only. Ignore client-provided identity/role/slot overrides.
- Await durable pending-action persistence before apply/forward; await committed state/revision/event-ledger persistence before broadcast or acknowledgement. Reconnect after commit resends state/ack without applying again.
- Never connect Pattern Recall to LAN until design contracts, crash/replay tests, and real host/RoomRegistry integration tests pass. Preserve append-only restore history and free/local-only operation.


## v0.31 verified boundary
- The multi-game checkpoint/auth/origin/actor/outbox contract passed exact-head CI and post-merge main CI. This proves the isolated contract tests only, not actual LAN host enforcement or physical-device safety.
- Keep Pattern Recall same-device-only until Issue #26's real RoomRegistry/host integration, checkpoint migration, credential/origin, actor membership, crash recovery, and process-lock gates pass.
- Pages artifact upload remains separate from live deployment; PR artifact success never proves a public site is active.


## v0.32 LAN host security and persistence rules
- LAN host startup must parse exact configured browser Origins and acquire the exclusive checkpoint-directory lock before reading checkpoint data. Missing/unlisted Origin and lock contention fail closed.
- TV host credentials are ephemeral, high-entropy, short-lived, memory-only, and never written to checkpoints or restore history. Room codes and browser IDs are not credentials.
- Every controller action resolves actorId, playerSlot, room, and session generation from private server membership. Reject identity/role/slot/room overrides and stale sessions.
- Keep schema-v1 read/write compatibility. Schema-v2 writes require explicit opt-in, full v1 validation, source digest match, exact bowling projection, and immutable source backup. A v1 writer must never downgrade an existing v2 checkpoint.
- Bowling writes to a loaded v2 checkpoint must preserve all non-bowling game entries. Do not enable Pattern Recall LAN until a real host protocol and exact-head tests prove durable pending/apply/commit/broadcast/ack recovery.
- Restore-history JSONL remains append-only; no rewrite, truncate, rotation, compaction, or deletion. Stale host lock recovery is manual after verifying the previous process is stopped.
- Free/local only; no paid APIs, cloud relay, persistent credentials, local-device access, or external contact.


- Bind each ephemeral TV credential to one active room; retain the binding across socket reconnect and clear it only when that room is explicitly closed. Do not let one token silently claim another room.
- On failed checkpoint writes, roll back all related in-memory membership and dedupe-cache changes. Never leave a partially updated actor slot or silently evict a previous event ID.
- Refuse schema migration if unknown legacy fields would be dropped.


- Pattern Recall outbox may be wired into the host only behind a default-off gate. Production must not enable it until the real game-engine reducer, client protocol, state validation, and exact-head CI are independently verified. A test-only injected reducer is not production readiness.


- WebSocket tests must verify identity through server-observed forwarded messages or server-side peer fixtures. A browser/client WebSocket object is never the same object as the server's socket membership key.
- Test protocol frames by message type where roster/ack/join ordering can vary; do not encode an accidental frame order as a product contract.


- WebSocket integration tests must buffer incoming frames per socket. Do not attach sequential one-shot listeners that can miss frames emitted between awaits; verify message types from a persistent queue.


## v0.32 merged host integration boundary
- The v0.32 host security, dual-schema checkpoint, process lock, and PatternRecallOutbox transport passed exact-head CI and post-merge main CI. Pages artifact upload succeeded, but deployment was skipped.
- Production Pattern Recall outbox remains disabled and has no real game reducer. Do not enable Pattern Recall LAN until actual engine/client protocol parity, state validation, reconnect recovery, and fresh exact-head CI pass.
- Continue preserving bowling schema v1, all v2 non-bowling game entries, and append-only restore history. Keep operation free/local only.


## v0.33 Pattern Recall engine/protocol gate
- The LAN host must call the shipped Pattern Recall game-engine reducer; test-injected scoring functions are not acceptance evidence.
- Validate complete Pattern Recall state and action schemas at the host/checkpoint boundary. Authorize actions from the server membership actor and require its player slot to match the engine's active player. Reject client identity overrides and event-ID reuse with a different fingerprint.
- Persist pending intent before reducer application; persist committed state/revision/event ledger before broadcasting state to the TV/controllers or acknowledging the sender. Recovery of a committed event may replay state/ack only; it must not apply the reducer again.
- Keep PatternRecallOutbox.enabled false until exact-head CI passes and the client LAN connection path is implemented and reviewed. Same-device BroadcastChannel preview is not LAN validation.
- Preserve bowling schema v1, all other schema-v2 game entries, and append-only restore-history bytes. Pages artifact, live Pages deployment, and physical-device tests are independent evidence.


### v0.33 code-head evidence
- Code HEAD 719521582eba750b38dffaaaed5299aa5deec461 passed exact-head CI 49112795651 (build + 12 Vitest files / 73 tests + Node 77/77).
- Pages artifact 16674929226 was uploaded by 49112795647; deploy was skipped. Never label the artifact as a live deployment.
- Re-run and verify checks after the documentation-only commits on this PR. Keep Pattern Recall LAN disabled while the client connection UI is incomplete.


## v0.34 Pattern Recall LAN rollout
- LAN client sends typed actions with expectedRevision; server rejects stale revisions and derives actor/slot from socket membership. Browser applies only newer server state; scoring and game transitions remain server-side.
- A TV host initializes a fresh schema-v2 Pattern Recall game and persists it before the room code is shown. Existing schema-v1 checkpoints are not auto-migrated; initialization fails closed without changing their bytes. Existing schema-v2 game entries are preserved.
- Controller reconnect retries the same event ID and original expected revision. Pending UI input is serialized until a terminal acknowledgement.
- Prior code HEAD 972bdd8afa88f7d2e2e43e757f108903383a87a7 passed CI 49114977018 (Vitest 77/77, Node 80/80). Pages artifact 16676985744 uploaded; deploy skipped.
- PR branch subsequently sets the host outbox enabled. Exact final-head CI after this change and documentation is mandatory before merge. Physical devices and live Pages deployment remain unverified.


## v0.34 merge gate passed
- PR #33 merged at 1f08835cef64ab1edda2a5c57b828157013baa12.
- Final PR HEAD 54265dd072426eb3ac63fe58361668c5cdf23b3d passed exact-head CI 49115192115; post-merge main CI 49115281405 passed. Both include build, Vitest 77/77 across 12 files, and Node 80/80.
- PatternRecallOutbox is enabled in main only after exact-head CI passed. Host initializes durable schema-v2 state before showing room code; schema-v1 auto-migration is refused without changing source bytes.
- Pages artifact 16676990966 uploaded; deploy skipped. Live Pages deployment and physical-device validation are separate and unverified.

## v0.35 multiplayer authorization gate
- Never equate the generic LAN participant slot with a Pattern Recall playerSlot. TV host assignment is explicit and persisted separately.
- Reject actions until the live controller identity is assigned. Reject duplicate slot ownership, wrong-turn actions, stale revisions, client-supplied actor/session/slot fields, and sockets whose membership/session is no longer current.
- A reconnect may replay the same durable pending event ID with its original expected revision; it may not change the actor, slot, action, or revision.
- Do not calculate or predict Pattern Recall score in browser controller code. Only the host-side deterministic reducer may commit scores and turn transitions.
- Host-restart tests must use a real WebSocket server and filesystem-backed checkpoint. Keep schema-v1 source bytes, schema-v2 bowling game data, and append-only restore history unchanged.


## User-facing development handoff
- Every development report includes a compact situation table: current main SHA, open PR count, Actions history coverage and latest exact-main CI, Pages state, weighted progress source, and completed/in-progress/blocked/unverified items.
- Distinguish GitHub navigation links from in-chat actions. A GitHub issue/PR link is not a game launch button; a next-development action must be visibly labeled as development.
- Include one in-chat copy action for the complete next-cycle prompt, plus one interactive action that starts the next development turn. Keep the prompt synchronized with BUTTONS_AND_ACTIONS.md.
- The seven operational documents are PROJECT_MEMORY.md, OPERATING_RULES.md, DECISIONS.md, SESSION_LOG.md, PROJECT_STATUS.md, ROADMAP.md, and BUTTONS_AND_ACTIONS.md. REFERENCE_GUIDE.md and IMPROVEMENT_LOOP.md are additional required references. Do not invent an absent CHATGPT_OPERATING_RULES.md path.


## v0.39 operating note — local LAN diagnostics
- Read-only diagnostics must consume only same-origin `/api/lan-info` and exact host-reported shareable origins/interface labels. Never guess, scan, or infer LAN addresses.
- Do not expose TV credential, checkpoint content, room roster, event IDs, or controller identity/session secrets. Room code is not authentication; TV credential and explicit TV assignment remain required.
- Keep Pages live deployment and physical-device validation marked unverified until direct evidence exists.


## v0.44 operational addendum — delivery retries and shutdown
- Treat pendingDelivery as durable work, not an in-memory queue. Retry delivery only to the current TV membership with a finite backoff; never acknowledge on behalf of the TV.
- Retry exhaustion is a recoverable unverified delivery, not success. Preserve the pending marker for reconnect/restart.
- Concurrent retries for the same room/event share one in-flight operation. Repeated exact acknowledgements are idempotent; controller acknowledgements are never authoritative.
- Graceful shutdown must report aggregate lifecycle evidence while keeping TV credentials, room codes, participant IDs, and checkpoint payloads out of logs.
- Preserve free/local operation, room-code non-authentication, TV credential, explicit player assignment, server authority, all checkpoint compatibility fixtures, and append-only restore-history.

- On graceful host shutdown, cancel in-memory retry timers and release waiters before closing sockets; never clear the durable pendingDelivery marker as part of shutdown.

- After the final retry send, retain one bounded acknowledgement window for the TV response; do not report exhaustion synchronously before the WebSocket acknowledgement can be processed.

- The CI verify job must have a finite timeout. A timeout is a failed verification gate, not a pass; record the exact SHA and investigate stalled test execution rather than merging.

- Real host reconnect integration tests must explicitly assign the controller's player slot from the TV after reconnect; reconnection must never imply player assignment. Register cleanup for every client WebSocket before assertions so failures cannot leave the test process hanging. Exact-head CI must complete successfully before merge.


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


## v0.45 recovery diagnostics boundary
- Runtime delivery observability may emit only aggregate counters and bounded attempt numbers. Never log room codes, event IDs, participant IDs, player slots, credentials, checkpoint bytes, or action payloads.
- Diagnostics callbacks must be fail-safe and must never alter persistence, acknowledgement, retry, authorization, or shutdown outcomes.
- Retry exhaustion is not delivery completion: preserve the durable pendingDelivery marker and prove same-directory restart replay with an actual OS child process.


## 2026-12-14 — v0.45 process-boundary recovery observability (implementation in CI)
- Starting main: `2dd3d8b294233b99fc5f58032b492b346c98b1c9`; PR #50 merge SHA `bca6cc1d298f2b9123004c44028000e9e881982b` CI `49216543720` and documentation main CI `49216747516` were rechecked as successful. PR #50 is merged. No open PRs at cycle start. Repository Pages metadata still reports `has_pages=false`.
- Added privacy-safe aggregate delivery diagnostics to PatternRecallOutbox: retry attempts, send-unavailable/errors, retry exhaustion, exact acknowledgements, mismatches, duplicate acknowledgements, pending-delivery replay starts/completions. Diagnostic records intentionally omit room codes, event IDs, participant IDs, credentials, checkpoint contents, and player slots; callback failures cannot affect protocol outcomes.
- Wired structured diagnostics and aggregate metrics into real LAN host stdout and graceful shutdown summaries. No new endpoint, cloud service, paid API, secret, or remote telemetry destination was introduced.
- Strengthened actual OS child-process integration coverage: deliberately withhold the TV acknowledgement, observe all four bounded retry sends and retry exhaustion, verify each resend keeps the same event/revision, preserve the durable pending marker through graceful shutdown, restart a second host process with the same data directory, reject controller/wrong-revision/wrong-event acknowledgements, accept exact TV acknowledgement, verify duplicate exact acknowledgement is idempotent, and inspect safe diagnostics for private-data leakage.
- Expanded unit diagnostics assertions for reconnect recovery and retry exhaustion. Code changes currently on branch `feat/v0.45-process-recovery-observability`; local container network is unavailable, so local execution is not claimed. Exact-head GitHub CI and diff review are pending.
- Protected checkpoint schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, and append-only restore-history are not intentionally edited. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative acknowledgement remain unchanged.
- Pages and physical-device validation remain unverified.


## v0.45 verified recovery diagnostic policy
- Recovery metrics remain aggregate and local-only. A diagnostic callback failure is isolated and cannot affect retry, persistence, ACK, authorization, or shutdown behavior.
- Retry exhaustion never clears pendingDelivery. Only the exact TV revision/event acknowledgement clears it; duplicate exact ACK after clear is idempotent.
- A PR Pages artifact is not a live deployment. Physical device validation requires separate direct evidence.


## 2026-12-14 — v0.45 verified closeout
- PR #51 merged by squash. Final reviewed PR HEAD: `b32c2bcfec4df1f4749ff03c043915936403576a`; merge SHA and post-merge main at feature closeout: `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`.
- Exact-head PR CI `49218264975` passed: production build succeeded, Vitest 14/14 files and 101/101 tests passed, Node integration suite 95/95 passed. Exact merge-SHA post-merge CI `49218428066` also passed with the same build/test totals.
- PR Pages artifact workflow `49218264965` passed build/upload; deploy was skipped because this was a pull_request. Repository metadata still reports `has_pages=false`; live Pages deployment and physical-device validation remain unverified.
- Two intermediate exact-head failures were diagnosed from full logs and corrected: `49218072418` exposed a test parser using a literal backslash-n separator instead of newline; `49218146355` exposed a privacy assertion that scanned ordinary startup output containing the local checkpoint path rather than structured diagnostic JSON. Neither was a server authorization or persistence failure.
- Actual OS child-process coverage now withholds TV acknowledgement, observes four bounded retry sends with the same committed revision/event, verifies retry exhaustion and durable pendingDelivery retention, gracefully stops the process, restarts a second process against the same data directory, rejects Controller/wrong-revision/wrong-event acknowledgements, accepts exact TV acknowledgement, and verifies duplicate acknowledgement idempotency. Aggregate diagnostics cover retries, send failures/errors, exhaustion, ACK mismatch/acceptance/duplicate, and recovery replay.
- Final PR diff: 13 files (nine operating/reference documents and four host/outbox source/test files). No checkpoint store/schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, or append-only restore-history file was modified. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative state/ACK boundaries remain intact.
- Full Actions history was reviewed across 8 pages (788 runs at that snapshot); PR #51 and its artifact were the two active entries then. The exact feature CI and post-merge CI are now successful. No live Pages or physical-device claim is made.


## v0.46 scorecard presentation rules
- `BowlingState` and `scoreRolls` remain the sole scoring authority. Display-only projections may classify presentation state but must not recompute numeric score rules.
- A completed strike/spare frame whose cumulative value is unresolved must be labeled as awaiting bonus deliveries. The engine's current running total remains visible but is explicitly described as provisional until the bonus resolves.
- Keep the player identity column visible during narrow-screen horizontal scrolling. Preserve touch pan, keyboard navigation, table semantics, and Reduced Motion behavior.
- No scorecard presentation task may alter checkpoint formats, LAN authority, TV credentials, player assignment, or restore-history bytes.


## v0.46 verified evidence cross-reference
- Feature PR #52 merged; feature HEAD `93a1b3b96fa707b4bf4a631d84fc22264d166e00`, merge SHA `c648149187e330890b8bb01d5381bac164e2e33b`.
- Exact-head CI `49220005023` and exact merge-SHA post-merge CI `49220127315` both passed: build, Vitest 14/14 files / 103/103 tests, Node 95/95.
- Pages artifact build/upload `49220005115` passed; deployment skipped for pull_request. Pages disabled and physical-device validation unverified.
- Presentation-only bonus-pending state is derived from frame projection; score remains owned by BowlingState / scoreRolls. No protected checkpoint, legacy, migration, bowling payload, unknown-game, restore-history, or LAN authority files changed.

## v0.47 final-results acceptance rules
- Render standings only when `BowlingState.complete === true`; incomplete games must produce no final ranking.
- Every displayed total must come from the existing scorecard projection / `Player.score`. Never duplicate strike, spare, frame, or bonus calculations.
- Use competition ranking for ties (1, 1, 3), retain all players, and provide a stable player identity key.
- Keep results understandable with keyboard and screen readers, usable on narrow touch screens, and complete when Reduced Motion is enabled.
- Do not modify bowling score rules, checkpoint formats/data, migration backups, restore-history, LAN protocol, credentials, or authorization to ship a presentation-only result screen.

## v0.47 verified closeout — 2026-12-14
- PR #53 merged by squash. Final reviewed PR HEAD `0b302c9629ded252063d39e38fe09bec103e2396`; merge SHA `89750cad0b4210dd82141d05da024ba0e96dc5e2`.
- Exact final PR-head CI `49227521655` passed: build, Vitest 14/14 files / 106/106 tests, Node 95/95. Exact merge-SHA post-merge CI `49227644133` passed the same totals.
- PR Pages artifact workflow `49227521658` uploaded artifact `16723627728`; repository Pages setting remains `has_pages=false`. Live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- The final diff contains five feature/test/style files and these nine operating/reference documents. No scoring engine, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, or authorization files changed.

## v0.48 rematch acceptance rules
- Make a rematch action immediately discoverable on the completed-game results screen; hide it before `BowlingState.complete`.
- Reuse existing TV `resetGame` handler and `createGame`; keep the scoring engine and score authority unchanged.
- Local rematches preserve the same player names and reset the local touch pin slider. LAN rematches use the existing fixed roster and revision/state-sync behavior without changing permissions or protocol.
- Use a native button with keyboard access, visible focus, comfortable touch target, responsive mobile layout, and Reduced Motion support.
- Do not modify bowling rules, checkpoint/schema/bytes, legacy/unknown-game data, append-only restore-history, LAN authentication or authorization.

- After a rematch button activation, move keyboard focus to the primary roll control in the new game so focus does not fall to the document when the completed-results section unmounts.

## v0.48 verified closeout — 2026-12-14
- PR #54 [feat(v0.48): add end-screen bowling rematch](https://github.com/UForPel/wii-party-home/pull/54) merged by squash. Reviewed PR HEAD `98a1236ec5c24bd768c98a6caade547420d83ffc`; exact merge SHA `c814a9c739076f380f063b4cafdfb380d8e7db2b`.
- Exact PR-head CI [49246018396](https://github.com/UForPel/wii-party-home/actions/runs/49246018396) passed: production build, Vitest 14/14 files / 107/107 tests, Node integration 95/95. Exact merge-SHA post-merge CI [49246169086](https://github.com/UForPel/wii-party-home/actions/runs/49246169086) passed the same totals.
- PR Pages build/artifact workflow [49246018435](https://github.com/UForPel/wii-party-home/actions/runs/49246018435) succeeded and uploaded artifact `16731293265`. Repository Pages remains disabled (`has_pages=false`); live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- Final PR diff: 12 files (three UI source/test/style files and nine operating/reference documents). No `src/game/bowling.ts`, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.

## v0.49 — match history safety and UI rules
- Match history is ephemeral presentation state owned by the TV React component. Do not persist it or add it to checkpoint, backup, LAN, or restore-history formats.
- Record one result only on the incomplete-to-complete transition; ignore repeated renders/reconnect updates while the same game remains complete. Reset the capture guard when a new game begins.
- Use projectBowlingResults only. Never recalculate scores or infer totals from frame marks; BowlingState / scoreRolls remain authoritative.
- Keep the most recent 20 completed matches in memory. Comparison requires both player slot ID and player name to match; otherwise show no comparison.
- Keep semantic table/list markup, keyboard focus, horizontal-scroll access, touch-friendly spacing, and Reduced Motion behavior.

## v0.49 verification evidence
- PR #55 initial code HEAD e8b0c8dd39134f8f7cfbf600d4dd84f74cc3acd3 passed exact-head CI 49249893252 (build, Vitest 14/14 files / 108/108 tests, Node 95/95).
- Review confirmed only the TV UI, its test/style, and nine operating/reference documents changed; scoring, checkpoint, legacy, restore-history, and LAN authorization files are outside the diff.
- A Pages artifact is not a deployment. Keep Pages and physical-device evidence unverified.

## v0.49 verified closeout
- PR #55 merged by squash at c57124cd2d6f2079435e6a488cc3d6706d85e74c after exact PR-head CI 49250247167 passed.
- Exact merge-SHA post-merge CI 49250393169 passed production build, Vitest 14/14 files / 108 tests, and Node integration 95/95.
- Final diff: three UI files plus nine operating/reference documents. No scoring engine, checkpoint/schema, legacy bytes, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.
- Pages artifact upload is not deployment evidence. Current Pages setting and physical-device compatibility remain unverified.


## v0.50 trend acceptance rules
- Reuse the existing maximum-20 session history and projectBowlingResults result snapshots. No localStorage, IndexedDB, checkpoint, backup, LAN, or restore-history writes.
- A trend identity is the exact pair of player slot ID and player name. A changed slot or changed name starts a separate trend; absent-player matches are skipped for that player's sequence.
- Every trend row displays the recorded score and rank plus score/rank movement from that player's previous matching appearance. These are differences between existing result fields, not new score calculations.
- Use semantic table headers/caption, a keyboard-focusable horizontal scroll region, touch-friendly spacing, and Reduced Motion overrides.


## v0.50 verified outcome — 2026-12-14
- PR #56 merged at f15718388a25997948e2e2b68785c2409ad8ade3 after final diff review; PR head was 342aa6c9f4ed02df3fd79dc83c9915c7014da8e1.
- Exact PR-head CI 49262359435 and exact merge-SHA post-merge CI 49262544318 both passed build, Vitest 14/14 files / 109 tests, and Node 95/95.
- All comparisons require exact player slot ID and name. Only recorded projectBowlingResults total/rank values are shown; score deltas and rank movement are presentation differences, not a new scoring system.
- Diff touched only src/ui/App.tsx, src/ui/App.test.tsx, src/ui/styles.css, and the nine operating documents. No checkpoint, legacy, restore-history, score engine, or LAN auth/protocol changes.
- Pages artifact 16739625528 exists, but deployment was skipped; live Pages and physical-device verification are unverified.


## v0.51 first-appearance trend acceptance
- Keep exact player slot ID + name identity; do not merge records when either changes.
- For a trend with one matching appearance, show the player name and the explicit message that no previous matching match exists yet.
- Remove the first-appearance message when the identity has two or more matching appearances; keep the trend table and existing deltas authoritative.
- Keep the status readable on mobile and screen readers; do not alter session-only history or any score/persistence/LAN authority path.



## v0.51 verified closeout
- PR #57 merged at 40a95cd228a8577d5f615658c912897e59a16819 only after exact PR-head CI passed.
- Exact PR-head CI 49264739737 and merge-SHA CI 49264891977 passed build, Vitest 14/14 files / 109 tests, and Node 95/95.
- First-appearance notes are shown only for one exact slot/name appearance and are removed once a second matching appearance exists.
- Pages artifact build succeeded but deployment was skipped; live Pages and physical-device validation remain unverified.


## v0.52 controller status acceptance
- The controller LAN status must explicitly distinguish: no game state yet, unassigned controller, own turn, another player's turn, and completed game.
- Status text must be exposed through an accessible polite status region; the existing throw-button disabled rule remains unchanged.
- The displayed state is derived from host-supplied gameState and playerSlot only. Do not add client authority or modify LAN protocol/authorization.
- Test every status branch deterministically and preserve touch fallback, free/local operation, and protected persistence/score boundaries.


## v0.52 verified closeout
- PR #58 merged at 5bae6cf75cf8ba70648e4b4b15195f427d995180 after full diff review and exact-head CI success.
- Exact PR-head CI 49268203740 and exact merge-SHA CI 49268398859 passed build, Vitest 14/14 files / 113 tests, and Node 95/95.
- Controller turn guidance covers no game state, unassigned slot, own turn, another player's turn, and completed game; the existing disabled predicate remains unchanged.
- Pages artifact was uploaded but deployment skipped because Pages is disabled; live Pages and physical-device validation remain unverified.


## v0.53 controller remaining-pin display acceptance
- The phone controller's visible expected pin count must never exceed the host-reported remaining BowlingState.pins.
- The same bounded projection must feed the top preview and roll request; keep the existing explicit send-side bound as defense in depth.
- Apply the same limit to touch and motion input. Normalize invalid limits safely and retain the 0–10 bowling bounds.
- This client projection must not become authorization. Host turn validation, LAN protocol, scoring, checkpoint/schema, legacy payloads, and append-only restore-history remain unchanged.
- Verified: PR #59 exact-head CI 49279276338 and exact merge-SHA CI 49279423550 succeeded. Pages disabled and physical-device behavior unverified.

## Product acceptance boundary — Wii-like motion (2026-12-14)
- Treat phone-as-motion-remote as a core requirement: right edge toward face, swing moves the racket/fist/tool and produces impact feedback.
- Separate neutral calibration, static orientation/tilt, and dynamic swing trajectory/speed. A tilt value is not proof of swing tracking.
- Shared-TV local two-player mode requires independent split-screen perspectives; remote play requires individual first-person views and LAN-synchronized state.
- Preserve touch/keyboard, accessibility, free/local operation, and LAN authority/security. Label capabilities implemented/partial/planned/unverified; physical behavior stays unverified until tested.

## v0.54 motion implementation boundary (2026-12-14)
- Normalize browser linear acceleration and rotationRate separately from gravity-derived tilt. Do not infer dynamic swing from tilt.
- Require a 12-event ready-pose sample window (classifier minimum 8) and subtract the calibrated sensor bias before detecting movement. Use deterministic pure helpers; missing gyroscope falls back to linear acceleration.
- A detected movement may trigger only the existing bowling roll request, which remains subject to current client turn checks and server-authoritative host validation. Keep a 700ms client cooldown; do not treat client detection as authority.
- The current increment does not implement continuous racket/fist tracking, trajectory/impact physics, local split-screen, remote first-person rendering, or motion-pose LAN synchronization. Never label those shipped.
- Keep manual touch input, Reduced Motion, free/local operation, LAN authentication/authorization/protocol, checkpoints, legacy payloads, and append-only restore-history unchanged. Physical sensor thresholds require real-device validation before tuning claims.

## v0.54 CI correction record (2026-12-14)
- Do not discard failed validation attempts. PR #60 run `49298644581` exposed test-helper scope/type errors; run `49299001553` exposed floating-point exact-equality in a synthetic bias assertion. Both defects were fixed.
- Green evidence for code HEAD `f30a429bb886556cb0dc4b2399c9cc08feb4b2a0`: CI `49299148912` passed build, Vitest 15/15 files / 125/125 tests, and Node 95/95. Pages artifact run `49299149033` passed build/upload; deployment skipped because Pages is disabled.
- Any later documentation commit changes the PR HEAD and requires another exact-head CI before merge.

## v0.54 merged verification
- PR #60 squash-merged as `f7366f0b5b2bcda57f37acfcfe3ac125b326586e`.
- Exact PR-head CI `49299499957` passed build, 15/15 Vitest files / 125/125 tests, Node 95/95. Exact merge-SHA CI `49299711286` also passed.
- Pages artifact build/upload `49299500019` passed; deploy skipped (`has_pages=false`). Do not claim live deployment or device validation.
- Preserve capability boundary: current motion input triggers existing bowling roll; continuous racket/fist tracking and split/first-person views are not shipped.

## v0.55 game-specific motion contract boundary (2026-12-15)
- A calibrated SwingResult may be projected into a deterministic, game-scoped action contract: direction vector, normalized speed, normalized intensity, and explicit tool identity.
- Each game adapter must reject mismatched gameId/toolId; adapters are pure projections and may not mutate scoring, checkpoints, LAN state, or restore history.
- The first visible response is a local controller-only bowling tool preview. The existing bowling roll request remains the only gameplay input dispatched; no motion pose or new protocol message is sent to the TV.
- Tennis racket projection and ball-contact calculation are isolated pure helpers; they are not evidence of a complete tennis renderer or real-world tracking.
- Combat/fist motion mapping is outside scope. Split-screen and remote first-person rendering remain planned/unverified.
- Reduced Motion removes the decorative tool transition while preserving text status and touch/keyboard fallback. Free/local, schema/legacy/history, and LAN auth/authorization/protocol boundaries remain fixed.

## v0.56 TV split-screen camera boundary (2026-12-15)
- The TV renderer may show two independent player camera viewports without changing gameplay authority. Each viewport must have a separate clipped render subtree and distinct deterministic camera parameters, not one image duplicated or merely split into two boxes.
- Current implementation: two independently transformed CSS 2.5D views of the existing bowling lane. Camera 1 uses yaw/pan -11deg/-4%; camera 2 uses +11deg/+4%; each has its own perspective stage and player label.
- View data is read-only from existing BowlingState: first two player identities/scores, activePlayer, frame, ball, and host-accepted rollSequence. The view must never call applyRoll, write checkpoints, or send LAN messages.
- Reduced Motion suppresses the ball animation but leaves both camera views and textual state available. Touch/keyboard fallback is unchanged.
- The implementation is not a full 3D renderer, real camera tracking, or remote participant-specific first-person. Those remain separate future work and must not be claimed as shipped.
- Protect checkpoint/schema, legacy payload, append-only restore-history, LAN auth/authorization/protocol, free/local operation. Physical TV/mobile testing is unverified.

## v0.56 merged boundary confirmation (2026-12-15)
- PR #62 merged at 65eda439051ca9b2c49ed9f75fc757091f54ed99 after exact PR-head CI #613 and exact merge-SHA CI #614 both passed (17 Vitest files / 137 tests; Node 95/95).
- The two TV player viewports remain read-only DOM/CSS 2.5D projections over the existing BowlingState. Do not describe them as a full 3D engine camera or hardware-validated feature.
- Remote participant-specific first-person and physical TV/mobile compatibility remain planned/unverified. No LAN, score, checkpoint, schema, legacy payload, restore-history, touch fallback, Reduced Motion, or free/local policy boundary was changed.

## v0.57 remote first-person view-model boundary (2026-12-15)
- Begin remote participant perspective work with a pure read-only projection over the existing host-synchronized `BowlingState` and the already-assigned participant slot.
- Never treat client-supplied slot/identity as authority. This projection only consumes the slot already surfaced by the existing join/roster flow; the TV/host remains authoritative.
- The projection may expose only the assigned player's score/turn plus shared frame, ball, remaining pins and completion status. It must not calculate score, submit actions, persist, or emit LAN messages.
- A view model or unit test is not evidence of a rendered remote first-person scene. Keep the renderer planned/unverified until an actual participant-scoped scene exists and is verified; physical phone/TV testing remains separate.
- Preserve LAN authentication/authorization/protocol, checkpoint/schema, legacy payloads, append-only restore-history, touch/keyboard fallback, Reduced Motion, and free/local operation.

## v0.57 verified merge and Actions audit (2026-12-15)
- PR #63 squash-merged at `9f60c0448f551e080580e601ddab7c63ad6dab76` from exact feature HEAD `7fe63ff46adf3d256fe78f472b6ea39b864e83ec`.
- Exact feature-head CI #626 and exact merge-SHA CI #627 passed build, Vitest 18 files / 141 tests, and Node 95/95.
- Full paginated Actions audit retrieved 968/968 runs across both repository workflows: CI 627 and Pages 332. All records completed; historical totals were 408 success, 428 cancelled, 132 failure. Do not confuse historical failures with the final exact-head result.
- PR Pages artifact #332 uploaded successfully; deploy skipped. Live Pages setting/deployment remains unverified. Physical phone/TV and remote first-person rendering remain unverified.
- Final closeout Actions inventory: 968/968 unique runs retrieved across CI (636) and Deploy GitHub Pages (332); 294 push and 674 pull_request events; 408 success, 428 cancelled, 132 failure; 0 still running.

## v0.58 participant renderer guardrails
- The participant first-person component must consume the existing host game state and the participant's already-assigned slot only. Never infer or assign a slot locally.
- Hide stale state whenever LAN is not connected. Waiting, unassigned, invalid-slot, active-turn, other-player-turn, and completed states must be distinct and accessible.
- Keep the scene read-only, static by default, responsive, keyboard focusable, touch-scroll friendly, and safe under `prefers-reduced-motion`.
- Automated DOM tests do not establish physical phone/TV compatibility. Keep hardware validation unverified until independently performed.

## v0.58 verified merge
- PR #64 merged at `2e5689fda243edd3f09423a011f328cd5a860ba3`, reviewed feature HEAD `11e92ae680c7b2502579b12de8c94cf0d1bef288`.
- Exact-head CI #642 and exact merge-SHA CI #643 passed build, Vitest 19/19 files / 147/147 tests, Node 95/95.
- Pages artifact #336 uploaded; deploy skipped and Pages remains disabled. Physical phone/TV and multi-device LAN rendering remain unverified.


## v0.59 participant roll-feedback acceptance
- A participant scene may animate only when the host-synchronized BowlingState shows that exact assigned participant's roll count increasing after an already-established connected baseline.
- Initial state, reconnect, identity/slot change, or roll-count rollback must not replay old roll feedback. A different participant's roll must clear/avoid the current participant's feedback.
- The animation is presentation-only and must not create client authority, submit actions, calculate score, or modify LAN protocol, checkpoint/schema, legacy payloads, or append-only restore-history.
- Under prefers-reduced-motion, remove the animation but retain the text status. Keep touch/keyboard fallback and free/local operation.
- CI/JSDOM evidence does not prove physical phone/TV or multi-device LAN behavior.



## v0.59 verified closeout
- PR #65 merged at `c8f9d65fe29bbe082fd87a38a28423afae719a17`; reviewed feature HEAD `4da18a7598c13c221999a98b9444ecb9b3fc7c15`.
- Exact-head CI #655 and exact merge-SHA CI #656 passed: production build, Vitest 19/19 files / 149/149 tests, Node 95/95.
- Pages PR workflow #339 built and uploaded its artifact; deployment was skipped. Live Pages remains unverified.
- No host authority, LAN auth/authorization/protocol, score engine, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard fallback, or free/local boundary changed.
- Physical phone/TV and multi-device LAN validation remain unverified.



## v0.60 participant feedback identity guard
- Accepted-roll presentation state must include both the participant identity/assigned-slot key and roll count. Do not compare roll count alone: two assigned slots can have equal counts.
- Render the feedback only when its identity key and count both match the current host-synchronized assigned player. This check must happen during render, before effects run, so identity/slot changes cannot flash stale feedback.
- Preserve initial/reconnect baselines, own consecutive rolls, other-player turn isolation, final-roll/game-complete status, and Reduced Motion's no-animation + accessible-status behavior.
- The view remains read-only over host-synchronized BowlingState and the existing playerSlot. Never modify LAN authority/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard fallback, or free/local operation.
- DOM/CSS tests do not establish physical phone/TV or real multi-device LAN compatibility.



## v0.60 verified closeout
- PR #66 merged at `a1604678b081781b30b3c0fcdf88904c6324fb40`; exact reviewed feature HEAD `510793034a560e64d25e15156ae771042efafc03`.
- Exact PR-head CI #671 and exact merge-SHA CI #672 passed: build, Vitest 19/19 files / 152/152 tests, Node 95/95.
- CI #669 and #670 failed on test-only issues (unsupported `node:fs` type import; invalid tenth-frame fixture) and are recorded as failures, not passes. The corrected exact head passed.
- Pages artifact #342 uploaded successfully; deploy skipped. Pages is disabled (`has_pages=false`).
- Preserve identity-scoped feedback checks during render, host-only state, LAN authority/protocol, scoring, checkpoint/schema, legacy payloads, append-only restore-history, touch/keyboard, Reduced Motion and free/local operation.
- Physical phone/TV and multi-device LAN validation remain unverified; automated DOM/CSS tests are not hardware evidence.



## v0.60 final documentation CI checkpoint
- Merge SHA `a1604678b081781b30b3c0fcdf88904c6324fb40` passed exact merge-SHA CI #672.
- Documentation checkpoint `93c8c2c42ec789eb07bec3596d32179ac5b66345` passed final-main CI #681: build, Vitest 19/19 / 152, Node 95/95.
- Final synchronized documentation commit must receive its own exact-main CI before closeout.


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


## v0.66 concurrent reconnect verification
- For simultaneous controller joins, assert each socket's own `roster` then `joined` snapshot; do not require every `joined` snapshot to contain participants whose join is processed later.
- Verify eventual roster convergence through subsequent ordered `roster` messages, stable identity/slot ownership, and session-generation fencing.
- Test stale revision rejection at the real OS LAN host and browser UI separately; neither test layer substitutes for physical-device testing.


## v0.66 final documentation-head verification (2026-12-15)
- Nine-document closeout commit `0fdb7315448d8cef42273bdf8ecd1be56c107299` passed exact-main CI run `49506815722`: production build, Vitest 19/19 files / 155/155 tests, Node integration 96/96.
- At this inventory snapshot, all 1,071 Actions runs were enumerated across 11 pages: CI 714, Deploy GitHub Pages 357; 470 success, 142 failure, 459 cancelled, 0 in progress; 347 push and 724 pull_request events. These are lifetime totals, not current-main health metrics.
- Main matched the documentation commit; open PRs: 0. Repository Pages remains disabled (`has_pages=false`). Physical-device verification remains unverified.

## v0.67 browser-profile test rules
- Use separate profile-scoped storage instances when testing more than one controller; a shared storage instance intentionally represents one browser profile and reuses its participant ID.
- Assert each connection's own `roster` then `joined` event sequence. Do not assume concurrent `joined` snapshots are identical; require later roster convergence.
- Test UI slot ownership from subsequent roster events, clear turn guidance while reconnecting, and reject both older revisions and messages from superseded sockets.
- Keep React/jsdom UI evidence separate from real OS LAN-host integration and physical-device evidence. Do not claim household Wi-Fi or physical-device validation from simulated sockets.

## v0.68 product-first verification rule (2026-12-15)
- Tests are evidence for player-facing behavior, not a deliverable measured by test count. Do not add tests merely to inflate coverage or activity.
- For reconnect behavior, use independent profile-scoped storage and controlled event order. Assert the real UI contract: participant count and own identity, slot/turn presentation, per-connection joined snapshot, later roster convergence, strictly newer revision acceptance, and superseded-socket fencing.
- A test-only failure caused by an inaccurate UI expectation is not a product defect. Correct the expectation to the observed intended product contract; change production code only when a user-visible defect is reproduced.
- Keep simulated browser UI, actual OS LAN-host integration, and physical-device/household-Wi-Fi evidence separate.

## v0.68 closeout evidence (2026-12-15)
- PR #74 merged as `70bf917c452870ff2568d708039ea37dd329f1fb` from reviewed HEAD `3bf4ae6a9a504be44d18bb539d78f1252885d16e`.
- Exact documentation-inclusive PR CI #730 / run `49541507689` passed: production build, Vitest 19/19 / 157/157, Node 96/96. Exact merge-SHA CI #731 / run `49541719266` passed the same checks.
- Pages artifact build/upload passed; deployment was skipped because repository Pages is disabled. Do not report artifact upload as a live deployment.
- Enumerated all 1,101 Actions runs across 12 pages at closeout; lifetime counts are not current-main health indicators. Open PRs: 0.
- Physical-device and household Wi-Fi validation remain unverified. Preserve the separation between simulated browser UI, OS child-process LAN tests, and physical-device evidence.


## v0.69 product behavior rule (2026-12-16)
- A LAN lobby is not a match. Do not initialize phantom bowling players before the TV explicitly starts a match from connected participants with contiguous assigned slots. During a match, keep player-slot mapping fixed; rematch preserves the same match roster.
- Tests are acceptance evidence for this player journey, not a volume target. Distinguish source/UI integration evidence from real browser, physical-device, and Pages deployment evidence.


## v0.69 verified closeout (2026-12-16)
- Merge only the reviewed exact PR head after its full CI passes; then verify CI against the exact merge SHA. v0.69 satisfied both gates: PR-head run `49677264613`, merge-SHA run `49677471194`.
- Keep Pages artifact upload distinct from deployment. Run `49677264606` uploaded the PR artifact, but its deploy job was skipped; do not claim a live Pages site.
- Browser/jsdom tests, OS-process LAN integration, real browser use, physical devices, and household Wi-Fi are separate evidence levels. The latter three remain unverified for v0.69.


## v0.69 documentation-main CI verified (2026-12-16)
- Documentation closeout commit `667ae7b0108a1f6c9bf68b617060c492d0f51fd7` passed exact-main CI run `49677850046`: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- This confirms the nine-document closeout tree builds and tests successfully. Real browser/physical-device/household Wi-Fi and live Pages deployment remain unverified; PR Pages deploy job was skipped.


## v0.70 TV presentation rule (2026-12-16)
- TV player views must be derived from every entry in the current authoritative `BowlingState.players`; do not slice to a fixed number or create a second score/turn source.
- A view may project only its assigned player slot. Current-turn emphasis comes from `game.activePlayer`, never from local UI state or controller input. Keep all essential turn/score text visible under Reduced Motion.
- A TV presentation with multiple player panels must use unique accessible labels and avoid three simultaneous duplicate live-region announcements for one state update.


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


## v0.73 feedback implementation boundary (2026-12-16)
- Add user-facing roll-result and next-action text on TV and LAN phone screens. Never derive or mutate score from UI feedback; use the existing BowlingState transition as source.
- Controller result projection requires a strictly newer revision and exactly one player roll-count increment under the same player ID. Clear transient feedback on reconnect, disconnect, and authoritative match reset.
- Do not add protocol fields, messages, permissions, storage, dependencies, cloud services, or motion requirements. Keep result and next-turn text readable with Reduced Motion enabled.


## v0.73 exact code-head verification
- Code/test HEAD `c47b89643a10600c6b00842c25548da50c031886` passed exact PR CI `49688140361`: install, Production build, Vitest 19/19 / 162/162, Node 96/96.
- Earlier failures `49687690754` and `49688031564` were incorrect next-turn assertions about the established bowling engine's player rotation; tests were corrected and the full suite rerun. No scoring, authority, or protocol behavior was altered.
- Do not merge until the exact documentation-inclusive PR head also passes CI and full diff review is complete.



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

## v0.74 operating note — 2026-12-16
- Phone turn guidance is a presentation projection only. Never use it as host authorization or scoring input. TV/LAN host continues to own accepted player identity, active turn, revisions, pending delivery, and score.
- Keep LAN permissions/protocol, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation unchanged. Report browser CI, Pages artifact/deployment, and physical-device play as separate evidence categories.

## v0.74 closeout — 2026-12-16
- PR #80 merged at `fae25986bac0f14687a179e5292ad8549048251a`. Exact PR and merge-SHA CI passed build, Vitest 163/163 across 19 files, and Node integration 96/96 (`49691281508`, `49691436476`).
- PR Pages artifact build/upload passed (`49691281480`); deploy skipped because the repository Pages setting is disabled. Physical TV/phone and household Wi-Fi remain unverified.
- Protected LAN authority/protocol, score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only constraints remain intact.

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

- During reconnect, distinguish retained display state from live authority. Disable all LAN input while disconnected; only a new host `joined` snapshot and subsequent increasing revisions may refresh actionable state.


## v0.77 — active-player controller connectivity guidance (2026-12-16)
- Baseline main: `7bf85f6fa416a94983a5feabf962e5c74d52e14e`; runtime PR #83 code HEAD: `bae8b94baffe3ed86afc19623607e88558e939e2`.
- TV and phone show the connection state of the host-authoritative active player's assigned controller: connected, disconnected (wait for reconnect; TV game/score remain), transport reconnecting (last-confirmed state explicitly stale), missing roster entry, and completed game.
- Presentation-only projection of existing BowlingState.activePlayer, participant roster/playerSlot/connected fields, and LanClient status. No permission, turn, score, payload, or input-queue changes.
- Runtime diff limited to `src/ui/App.tsx` and `src/ui/App.test.tsx`. LAN permission/protocol, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and free/local-only architecture unchanged.
- Exact runtime-code HEAD CI `49700005998` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96. First attempt `49699838836` exposed a missing test-only stub for the local TV credential prompt; corrected without changing production credential/security flow.
- Pages run `49700006049` built and uploaded artifact `16954681833`; deploy skipped. Repository metadata `has_pages=false`; no live publication claimed. Physical TV/phone play remains unverified.
- Documentation-inclusive PR HEAD, merge SHA, post-merge CI, and final-main CI are recorded at closeout.

- Connectivity status is advisory only. Existing host-authoritative state controls active player and score; existing server checks accept rolls. A disconnected active player is never silently skipped or replaced.


## v0.77 verified merge closeout (2026-12-16)
- PR #83 merged from the documentation-inclusive exact HEAD `5326136d1d5faf5d8f1350ea863ba567535a641b` as merge/main SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`.
- Exact PR-head CI `49700388420` and exact merge-SHA main CI `49700501973` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96.
- PR #83 diff: 12 files, 201 additions / 9 deletions; two runtime/test files, nine operating docs, and README dashboard. No unrelated production files or protected architecture boundaries changed.
- Pages artifact build/upload passed in `49700388537`, artifact `16955057391`; deploy skipped. Repository `has_pages=false`; no live Pages deployment. Physical TV/phone play remains unverified.
- Open PRs after merge: 0. The next main commit is a documentation-only closeout; its exact-main CI is a separate release check.

- Keep the v0.77 connectivity message advisory. Do not auto-advance, reassign, or skip a disconnected active player.


## v0.78 — verified handoff and dashboard drift correction (2026-12-16)
- Resolve the nine operating-document paths from the live repository tree (currently under `docs/`) before reading. Never interpret root-path 404s as missing records.
- Reconcile README's first-screen dashboard with live GitHub state at every closeout; a stale SHA is a handoff defect.
- Every user-facing closeout must include a concise progress summary and a copy-ready next-cycle prompt with a working copy action when the interface supports it. Do not claim a copy action occurred unless invoked.
- For cumulative Actions inventory, paginate until all records are fetched; distinguish inventory counts from latest exact-head CI health.


- After PR merge, record the exact reviewed PR HEAD, merge SHA, PR CI, Pages artifact result, and exact merge-SHA main CI in the session/status/roadmap/action records. Reconcile the README dashboard with the resulting main SHA and CI before closeout.
## v0.78 verified merge closeout (2026-12-16)
- PR #84 merged from exact reviewed HEAD `227058696e214633eaf62ff092741244adfb1f9c` as main merge SHA `57aaea41f12c10f615ce90e13f92e05cec24717d`.
- Exact PR-head CI `49704607496` passed; Pages artifact build/upload `49704607629` passed. Exact merge-SHA main CI `49704689850` passed.
- PR #84 changed 10 files (+73/-2): README dashboard plus all nine operating records. A final review caught and corrected a stale CI hyperlink before merge; the corrected exact-head CI passed.
- README links dynamically to the live main branch and separately identifies the v0.78 runtime merge baseline and documentation closeout checkpoint. Open PRs after merge: 0. Repository Pages remains disabled (`has_pages=false`); artifact generation is not live publication. Physical TV/phone LAN play remains unverified.
- No runtime/gameplay code, LAN authority/protocol, score authority, checkpoint/schema, legacy payload, append-only restore history, Reduced Motion, dependencies, paid services, or Pages settings were changed.


## v0.79 Pages release automation rule (2026-12-16)
- The Pages workflow must run its build for pull requests and `main` pushes; only a `main` push or explicit `workflow_dispatch` on `main` may deploy. Pull requests must never deploy.
- Keep `pages: write` and `id-token: write` scoped to the deploy job. Verify the exact PR-head CI and workflow contract test before merge, then verify the exact merge-SHA CI and the Pages workflow result.
- A successful artifact upload is not a public deployment. Pages enablement/source selection and public URL verification remain owner-controlled release gates; do not access local devices or contact anyone.


## v0.79 Pages disabled-state handling (2026-12-16)
- Read repository `has_pages` before attempting deployment. If false, keep PR/main build and artifact verification green and skip the deploy job; do not call `actions/deploy-pages` against a disabled Pages configuration.
- If true, deploy only from `main` push or manual dispatch on `main`. Do not turn off deployment errors or convert a real enabled-Pages failure into a success.
- Record the preflight result, artifact result, deploy result, and public URL as separate facts. Owner must still enable Pages with GitHub Actions as source.


## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Its first main-push Pages deployment failed with 404 because `has_pages=false` (run `49707555828`); artifact upload had succeeded.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall: metadata preflight and build/artifact succeeded, deploy was skipped because `has_pages=false`.
- Current main is `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone LAN play remain unverified.
- All nine operating documents and README record the diagnosis, decision, recovery, and remaining owner gates. No gameplay/LAN authority, scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.80 operating checkpoint (2026-12-16)
- At each cycle start, resolve the live main SHA, open PRs, all paginated Actions runs, Pages metadata/workflow jobs, README, and all nine canonical operating docs under `docs/`.
- Report Pages preflight, build, artifact upload, deploy, and public URL as separate facts. `has_pages=false` means owner enablement is required; do not claim a public site.
- LAN-01–LAN-12 are owner-run physical tests. Never access local devices or contact anyone. Blank checklist results mean unverified, not passed.
- Do not implement gameplay without an observed user problem. Preserve authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local boundaries.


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

## v0.82 operating rules reaffirmed (2026-12-16)
- Begin from verified main `21cfc1331ddedb17bdd83bda2c7e8dad963573f8`; exact-main CI 49711669323 passed.
- Read all nine operating docs, README, full Actions inventory, open PR list, Pages metadata, and LAN owner checklist before selecting scope.
- Never infer owner real-device success from automated CI. LAN-01–LAN-12 remain owner-run gates until actual results are recorded.
- Never infer a Pages URL from repository naming or artifact output. `has_pages=false` and `homepage=null`; deploy skipped.
- No speculative gameplay work without a concrete observed issue. Maintain LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.
- Record completion, failure, and unknown separately. No local-device access or external contact.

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
