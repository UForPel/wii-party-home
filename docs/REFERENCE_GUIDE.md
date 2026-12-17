# Reference Guide

This guide collects stable primary references for the browser-first, free/local Wii Party Home architecture. Links are references, not claims that every target browser implements every feature.

## Browser input and LAN transport
- [MDN: WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket) — browser client lifecycle, messages, and connection state.
- [MDN: DeviceMotionEvent](https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent) — motion event availability and permission-sensitive behavior.
- [MDN: Secure Contexts](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts) — secure-context requirements that can affect motion and browser APIs.
- [MDN: Broadcast Channel API](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API) — same-origin contexts; project usage remains same-device/same-browser-profile preview only.
- [OWASP: WebSocket Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html) — origin validation, message validation, resource limits, and operational security. The current unauthenticated LAN prototype must remain on a trusted private network.

## Accessibility and presentation
- [W3C: Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — keyboard, contrast, focus, target-size, and accessible interaction criteria.
- [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) — reduce or remove nonessential movement for users who request reduced motion.
- [MDN: ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions) — announce meaningful score/turn/status changes without excessive announcements.

## Testing and delivery
- [Node.js Test Runner](https://nodejs.org/api/test.html) — process-level integration tests for CLI and local host behavior.
- [Vitest Guide](https://vitest.dev/guide/) — deterministic unit and component-level tests.
- [GitHub Actions: Security Hardening](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions) — least privilege, trusted workflow inputs, and dependency/action pinning considerations.
- [GitHub Pages: GitHub Actions deployment](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) — static artifact deployment only; Pages does not host the project's WebSocket relay.

## How references are used
- Prefer standards and official platform documentation over tutorials or unverified compatibility claims.
- Pin implementation decisions to browser support checks and automated tests; record device/browser/version when physical tests occur.
- Recheck links when a relevant platform behavior changes. No reference overrides the project's free/local, privacy, or no-device-access constraints.

## GitHub Actions runtime maintenance
- [GitHub Changelog: Node 20 is no longer available in GitHub Actions](https://github.blog/changelog/2026-09-23-node-20-is-no-longer-available-in-github-actions/) — Node 20 was removed on 2026-09-23; JavaScript actions use Node 24.
- [GitHub Docs: Metadata syntax for JavaScript actions](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax) — `runs.using: node24` is the current JavaScript Action runtime declaration.
- Project workflow baseline: `actions/checkout@v5`, `actions/setup-node@v5`, `actions/upload-pages-artifact@v5` (composite), and `actions/deploy-pages@v5`. The Node version installed for project builds is separately configured as Node 22.


## v0.28 scorecard accessibility
- The scorecard's focusable region exposes a name and keyboard shortcuts; visible instructions describe ArrowLeft/ArrowRight and Home/End navigation.
- Table caption and spoken roll-mark labels supplement native table headers and row/column semantics.
- Tenth-frame bonus guidance is derived from the projected BowlingState and must not be used to calculate or mutate score.


## v0.28 validation references
- Exact-head CI run `49060627397` passed build and automated tests: 7 Vitest files / 44 tests plus Node test runner 44/44.
- Pages artifact workflow `49060627362` uploaded `github-pages` artifact `16653098290`; deploy job was skipped for pull_request. This does not prove Pages is enabled or live.
- Keep physical TV, host, and multi-phone testing separate from browser-based CI evidence.


## v0.29 deterministic game and accessibility references
- The Pattern Recall engine uses an explicit numeric seed and a local deterministic PRNG; do not use ambient randomness, timers, browser APIs, or network state inside the rules module.
- Each tile has a color, distinct shape glyph, letter, and visible text name. Color is never the sole identifier; interactive controls use native buttons and descriptive accessible names.
- Essential phase, turn, score, and result information is exposed as text/status. Reduced-motion preferences disable decorative movement and transitions, not information or interaction.
- BroadcastChannel is used only for same-device/same-browser-profile preview. It does not establish a trusted cross-device session or replace the LAN host's authorization and recovery rules.


## v0.29 verified CI evidence
- Exact feature HEAD `eb1fceac8a39210b20076000a6aec54fef76f7a6`: CI 49077680912 passed production build, 10 Vitest files / 61 tests, and Node 44/44.
- Pages build run 49077680940 uploaded artifact 16660484409 (86,383 bytes; SHA-256 `5479d777b139a3cab6dcebdbffe18a2d2588605507cb7f9a3842cf4e2c6adb17`). The deploy job is skipped on pull_request; artifact existence is not live deployment evidence.


## v0.30 LAN trust-boundary notes
- The current LAN room code is pairing convenience, not authentication. The TV role is first-join ownership while vacant; controller localStorage IDs are client-supplied identity labels. The current WebSocket upgrade path does not check Origin, and plain HTTP LAN mode has no TLS.
- The server enforces a 1 KiB message limit and 20 messages/second/socket, checks assigned player slot against active bowling player, stores one pending roll before forwarding, and requires the next revision plus matching event ID for acknowledgement. Dedupe is bounded to the latest 512 IDs.
- Checkpoint schema v1 and `validBowlingState` are bowling-specific. Do not infer multi-game compatibility from the shared room/revision wrapper. See [PATTERN_RECALL_LAN_BOUNDARY.md](PATTERN_RECALL_LAN_BOUNDARY.md).


## v0.44 delivery retry and shutdown references
- Pending delivery retry is bounded and exponential; retries target the current TV socket, not controller peers. A durable pending marker remains the recovery source of truth after retry exhaustion.
- Duplicate recovery for the same room/event must share one in-flight delivery. TV acknowledgement remains revision + event ID bound and controller sockets are not acknowledgement authorities.
- Shutdown telemetry is aggregate-only. It must not expose credentials, room codes, participant IDs, or checkpoint data.
- Deterministic fake/in-process tests and real OS child-process tests are separate evidence layers. Neither proves physical TV/browser/Wi-Fi compatibility.

- A real controller reconnect does not restore player assignment implicitly. The TV must explicitly assign the participant's slot after reconnect before Pattern Recall actions are accepted. Reconnect tests must clean up every client socket on assertion failure.

- Reconnect test sequencing: a controller join triggers a room replay to the TV. Consume and assert that first-join replay before disconnecting and testing the reconnect replay, or the TV inbox may return a stale revision-0 frame. Player assignment remains explicitly TV-authorized and survives reconnect.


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
- Baseline CI `49198955683` on `5262cb2c5db9b4ae8af9c7052353a3c48a60300e9` ended cancelled after remaining active for about 2.5 hours. Its available job log proves Node test 41 failed teardown with `ENOTEMPTY` before cancellation; cancellation logs show npm/node processes were terminated. Why the old run remained active for that duration is not fully established; retain that broader cause as unverified. Do not count it as a pass.
- The correction stopped the second host and closed its sockets before temporary-directory teardown, sent the exact TV revision/event acknowledgement before expecting controller completion, and separated normal replay broadcasts from actual `requiresApplyAck` pending-delivery sends in the test counter.
- Final review changed 15 files. No checkpoint-store/schema, legacy bytes, migration backup, bowling fixture, opaque unknown-game payload, or append-only restore-history file was modified. Free/local operation, TV credential, explicit TV assignment, room-code pairing-only semantics, and server-authoritative acknowledgements remain intact.
- Repository Pages remains disabled (`has_pages=false`); live Pages deployment and physical-device validation remain unverified. PR #50 is closed/merged; no open PRs were present at final verification.


## v0.45 — privacy-safe LAN recovery diagnostics
- Structured stdout events may report retry attempt number, send-unavailable/error counts, exhaustion, exact acknowledgement acceptance/rejection category, duplicate acknowledgement, and recovery replay counts.
- Do not include room code, event ID, participant identity, player slot, TV credential, checkpoint state, or raw WebSocket frames. Diagnostics are local process output only; no cloud telemetry or external service.
- Tests must prove bounded retry count, durable pendingDelivery preservation, graceful shutdown, same-directory second-process replay, exact TV acknowledgement, and idempotent duplicate acknowledgement. CI evidence does not replace physical-device evidence.


## 2026-12-14 — v0.45 process-boundary recovery observability (implementation in CI)
- Starting main: `2dd3d8b294233b99fc5f58032b492b346c98b1c9`; PR #50 merge SHA `bca6cc1d298f2b9123004c44028000e9e881982b` CI `49216543720` and documentation main CI `49216747516` were rechecked as successful. PR #50 is merged. No open PRs at cycle start. Repository Pages metadata still reports `has_pages=false`.
- Added privacy-safe aggregate delivery diagnostics to PatternRecallOutbox: retry attempts, send-unavailable/errors, retry exhaustion, exact acknowledgements, mismatches, duplicate acknowledgements, pending-delivery replay starts/completions. Diagnostic records intentionally omit room codes, event IDs, participant IDs, credentials, checkpoint contents, and player slots; callback failures cannot affect protocol outcomes.
- Wired structured diagnostics and aggregate metrics into real LAN host stdout and graceful shutdown summaries. No new endpoint, cloud service, paid API, secret, or remote telemetry destination was introduced.
- Strengthened actual OS child-process integration coverage: deliberately withhold the TV acknowledgement, observe all four bounded retry sends and retry exhaustion, verify each resend keeps the same event/revision, preserve the durable pending marker through graceful shutdown, restart a second host process with the same data directory, reject controller/wrong-revision/wrong-event acknowledgements, accept exact TV acknowledgement, verify duplicate exact acknowledgement is idempotent, and inspect safe diagnostics for private-data leakage.
- Expanded unit diagnostics assertions for reconnect recovery and retry exhaustion. Code changes currently on branch `feat/v0.45-process-recovery-observability`; local container network is unavailable, so local execution is not claimed. Exact-head GitHub CI and diff review are pending.
- Protected checkpoint schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, and append-only restore-history are not intentionally edited. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative acknowledgement remain unchanged.
- Pages and physical-device validation remain unverified.


## v0.45 verified process-boundary recovery
- CI evidence: PR exact HEAD `b32c2bcfec4df1f4749ff03c043915936403576a` run `49218264975` and merge SHA `f4bd887f899bfd7140f38eb098ad1a70f9d974b3` run `49218428066` both passed build, Vitest 101/101, Node 95/95.
- OS-process test covers lost TV ACK, four bounded retries, exhaustion, shutdown, same-directory restart, exact TV ACK and duplicate ACK. Local structured diagnostics contain aggregate counters only.


## 2026-12-14 — v0.45 verified closeout
- PR #51 merged by squash. Final reviewed PR HEAD: `b32c2bcfec4df1f4749ff03c043915936403576a`; merge SHA and post-merge main at feature closeout: `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`.
- Exact-head PR CI `49218264975` passed: production build succeeded, Vitest 14/14 files and 101/101 tests passed, Node integration suite 95/95 passed. Exact merge-SHA post-merge CI `49218428066` also passed with the same build/test totals.
- PR Pages artifact workflow `49218264965` passed build/upload; deploy was skipped because this was a pull_request. Repository metadata still reports `has_pages=false`; live Pages deployment and physical-device validation remain unverified.
- Two intermediate exact-head failures were diagnosed from full logs and corrected: `49218072418` exposed a test parser using a literal backslash-n separator instead of newline; `49218146355` exposed a privacy assertion that scanned ordinary startup output containing the local checkpoint path rather than structured diagnostic JSON. Neither was a server authorization or persistence failure.
- Actual OS child-process coverage now withholds TV acknowledgement, observes four bounded retry sends with the same committed revision/event, verifies retry exhaustion and durable pendingDelivery retention, gracefully stops the process, restarts a second process against the same data directory, rejects Controller/wrong-revision/wrong-event acknowledgements, accepts exact TV acknowledgement, and verifies duplicate acknowledgement idempotency. Aggregate diagnostics cover retries, send failures/errors, exhaustion, ACK mismatch/acceptance/duplicate, and recovery replay.
- Final PR diff: 13 files (nine operating/reference documents and four host/outbox source/test files). No checkpoint store/schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, or append-only restore-history file was modified. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative state/ACK boundaries remain intact.
- Full Actions history was reviewed across 8 pages (788 runs at that snapshot); PR #51 and its artifact were the two active entries then. The exact feature CI and post-merge CI are now successful. No live Pages or physical-device claim is made.


## v0.46 scorecard implementation reference
- `src/game/bowling.ts`: authoritative `BowlingState`, `applyRoll`, and `scoreRolls`.
- `src/game/scoreboard.ts`: display-only ten-frame projection; `pendingBonus` means a completed frame's cumulative score remains unresolved. It does not calculate an alternate score.
- `src/ui/App.tsx`: TV scorecard, active-player/frame semantics, accessible provisional-total announcement.
- `src/ui/styles.css`: sticky player identity column within the touch-scrollable score grid. Keyboard scrolling and Reduced Motion remain supported.
- Verification: PR-head CI `49220005023`, merge-SHA CI `49220127315`; both passed build, 103 Vitest, and 95 Node tests.


## v0.46 verified evidence cross-reference
- Feature PR #52 merged; feature HEAD `93a1b3b96fa707b4bf4a631d84fc22264d166e00`, merge SHA `c648149187e330890b8bb01d5381bac164e2e33b`.
- Exact-head CI `49220005023` and exact merge-SHA post-merge CI `49220127315` both passed: build, Vitest 14/14 files / 103/103 tests, Node 95/95.
- Pages artifact build/upload `49220005115` passed; deployment skipped for pull_request. Pages disabled and physical-device validation unverified.
- Presentation-only bonus-pending state is derived from frame projection; score remains owned by BowlingState / scoreRolls. No protected checkpoint, legacy, migration, bowling payload, unknown-game, restore-history, or LAN authority files changed.

## v0.47 final standings reference
- `src/game/scoreboard.ts`: `projectBowlingResults` is a read-only projection gated by `BowlingState.complete`; it reuses `projectBowlingScorecards` and `Player.score`.
- `src/game/scoreboard.test.ts`: verifies incomplete state, one-player completion, three-player ordering, tie rank (1, 1, 3), and equal-score flags.
- `src/ui/App.tsx`: renders final results only after game completion using a semantic ordered list.
- `src/ui/App.test.tsx`: verifies completed TV game results and tie labels.
- `src/ui/styles.css`: responsive result rows and Reduced Motion override; no result information relies on animation.
- CI evidence for feature HEAD `f334429a94c4f6ba05f3922c7070427ffd343dc6`: run `49227160755`, build passed, Vitest 14/14 files / 106/106 tests, Node 95/95.

## v0.47 verified closeout — 2026-12-14
- PR #53 merged by squash. Final reviewed PR HEAD `0b302c9629ded252063d39e38fe09bec103e2396`; merge SHA `89750cad0b4210dd82141d05da024ba0e96dc5e2`.
- Exact final PR-head CI `49227521655` passed: build, Vitest 14/14 files / 106/106 tests, Node 95/95. Exact merge-SHA post-merge CI `49227644133` passed the same totals.
- PR Pages artifact workflow `49227521658` uploaded artifact `16723627728`; repository Pages setting remains `has_pages=false`. Live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- The final diff contains five feature/test/style files and these nine operating/reference documents. No scoring engine, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, or authorization files changed.

## v0.48 rematch reference
- `src/ui/App.tsx`: completed-results section exposes a native rematch button that calls existing `resetGame`. Local names are retained; LAN keeps fixed eight-slot reset and existing revision/state-sync path.
- `src/ui/App.test.tsx`: verifies completed-only visibility, keyboard-operable native button, two-player roster retention, frame-one restart, and touch slider reset.
- `src/ui/styles.css`: 48px minimum touch target, responsive full-width mobile action, and Reduced Motion support.
- No changes to `src/game/bowling.ts`, checkpoint, legacy data, restore-history, or LAN protocol/authorization.

- v0.48 rematch focus management: `src/ui/App.tsx` returns focus to the new game's primary roll button after the results panel is removed; `src/ui/App.test.tsx` asserts the focus target.

## v0.48 verified closeout — 2026-12-14
- PR #54 [feat(v0.48): add end-screen bowling rematch](https://github.com/UForPel/wii-party-home/pull/54) merged by squash. Reviewed PR HEAD `98a1236ec5c24bd768c98a6caade547420d83ffc`; exact merge SHA `c814a9c739076f380f063b4cafdfb380d8e7db2b`.
- Exact PR-head CI [49246018396](https://github.com/UForPel/wii-party-home/actions/runs/49246018396) passed: production build, Vitest 14/14 files / 107/107 tests, Node integration 95/95. Exact merge-SHA post-merge CI [49246169086](https://github.com/UForPel/wii-party-home/actions/runs/49246169086) passed the same totals.
- PR Pages build/artifact workflow [49246018435](https://github.com/UForPel/wii-party-home/actions/runs/49246018435) succeeded and uploaded artifact `16731293265`. Repository Pages remains disabled (`has_pages=false`); live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- Final PR diff: 12 files (three UI source/test/style files and nine operating/reference documents). No `src/game/bowling.ts`, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.

## v0.49 — session-only UI state reference
- React component state holds the temporary TV match-history list; a ref guards the incomplete-to-complete transition and increments display-only match IDs.
- projectBowlingResults supplies all result fields; its values originate from the existing scorecard projection and authoritative player totals.
- History is intentionally not serialized. Do not add localStorage, IndexedDB, checkpoint, LAN, or restore-history integration.
- The comparison region uses native table semantics and tabIndex=0 for horizontal keyboard scrolling; history entries use ordered lists.

## v0.49 verification cross-reference
- PR #55 initial exact-head CI 49249893252 passed on e8b0c8dd39134f8f7cfbf600d4dd84f74cc3acd3: production build, Vitest 14/14 files / 108/108 tests, Node integration 95/95.
- The Pages artifact workflow does not establish a deployment; physical-device compatibility is a separate manual evidence layer and remains unverified.

## v0.49 verified evidence cross-reference
- PR #55 final exact-head CI 49250247167 passed on e8f56ee8078fcc16dad37d3ce0fbaf8d9d65d3c1; post-merge CI 49250393169 passed on c57124cd2d6f2079435e6a488cc3d6706d85e74c.
- Both runs passed production build, Vitest 14/14 files / 108 tests, and Node integration 95/95.
- PR Pages artifact 16733233262 is build evidence only. Live Pages and physical-device evidence remain separate and unverified.


## v0.50 implementation reference
- src/ui/App.tsx: projectPlayerMatchTrends derives a chronological sequence per exact (playerId, playerName) pair from the existing session history. The UI uses existing result total and rank fields only.
- src/ui/App.test.tsx: tests trend rendering across the two-match rematch flow, score/rank output, accessible table region, and synthetic multi-entry separation when either slot ID or player name changes.
- src/ui/styles.css: narrow-screen table width/spacing and Reduced Motion override.
- src/game/bowling.ts, src/game/scoreboard.ts, checkpoint/schema, legacy data, append-only restore-history, and LAN authority/protocol are unchanged.


## v0.50 verified implementation
- src/ui/App.tsx: projectPlayerMatchTrends derives chronological rows per exact (playerId, playerName) pair from the existing session history. Display uses only existing result total/rank fields and their deltas.
- src/ui/App.test.tsx: verifies accessible trend-table rendering across the two completed matches in the rematch flow and exact separation when either slot ID or player name changes.
- src/ui/styles.css: narrow-screen table width/spacing and Reduced Motion override.
- Exact PR-head CI 49262359435 and exact merge-SHA CI 49262544318 passed: build, Vitest 14/14 files / 109 tests, Node 95/95.
- PR Pages artifact 16739625528 uploaded; deployment skipped. Live Pages and physical-device behavior remain unverified.


## v0.51 trend empty-state reference
- The TV trend table continues to derive values from existing projectBowlingResults snapshots held in React memory.
- A single exact playerId + playerName appearance is presented as a first appearance with no previous matching result; it is not treated as zero score movement.
- UI status text is explanatory only and must never affect scoring, checkpoints, LAN messages, or restore-history.


## v0.51 verified evidence cross-reference
- PR #57 exact feature HEAD e67ca26751609a32eb2cb80d2f9d40750519d375 passed CI 49264739737; merge SHA 40a95cd228a8577d5f615658c912897e59a16819 passed post-merge CI 49264891977.
- Both runs passed production build, Vitest 14/14 files / 109 tests, and Node integration 95/95.
- The UI empty-state is display-only; no score, persistence, checkpoint, legacy, restore-history, or LAN authority code changed. Pages artifact success is not live deployment evidence.


## v0.52 controller status projection
- src/ui/App.tsx exports describeControllerTurnStatus as a pure display projection.
- Inputs are only the host-supplied gameState.activePlayer / complete fields and controller playerSlot.
- Controller LAN UI announces the result in a role=status, aria-live=polite region. The existing myTurn predicate and throw-button disabled behavior remain authoritative.
- Tests cover missing state, missing assignment, own turn, other player's turn, and completed game. This must not be reused as a server authorization decision.


## v0.52 verified implementation
- src/ui/App.tsx exports describeControllerTurnStatus, a pure display projection from host gameState.activePlayer / complete and controller playerSlot.
- The LAN controller always renders the polite status region, including while awaiting the first game-state message. It distinguishes unassigned, own turn, another player's turn, and completed game.
- The existing myTurn predicate and throw-button disabled behavior remain unchanged; the helper is not a server authorization decision.
- Exact PR-head CI 49268203740 and merge-SHA CI 49268398859 passed build, Vitest 14/14 / 113, Node 95/95. No protocol, scoring, checkpoint, legacy, or restore-history files changed.


## v0.53 controller pin projection reference
- src/controller/input.ts exports resolveControllerPinsForLimit(motionEnabled, tilt, touchPins, availablePins). It safely normalizes the remaining-pin limit to 0–10 and returns the lower of the normal resolved input and that limit.
- ControllerScreen passes gameState?.pins ?? 10 and uses the returned value for its visible estimate and roll request. The existing send-side min remains as defense in depth.
- Tests cover touch values above/below the limit, motion input, negative/oversized/NaN limits. This function is not server authorization and must not replace host validation.
- PR #59 final head d22b2f19948d01d3f472e41fc973768e313983e2; exact-head CI 49279276338 and merge-SHA CI 49279423550 passed.

## Product requirement reference — motion controller and player views (2026-12-14)
- Phone contract: right edge faces the player; dynamic phone swing, not just button press, controls in-game racket/fist/tool and impact.
- Sensor target: neutral/ready calibration + gyroscope and accelerometer; classify static pose separately from dynamic movement and derive direction/speed/trajectory with bounded confidence.
- View target: independent local-player cameras and split-screen on a shared TV; remote participants each render first-person while LAN synchronizes authoritative match state.
- v0.53 controller pin normalization is only a bounded bowling input projection, not swing classification or racket tracking. Shipped status requires source + deterministic tests; real compatibility requires device evidence.

## v0.54 calibrated motion implementation notes (2026-12-14)
- `MotionSample` keeps gravity-derived `tilt` separate from linear `acceleration` and optional `rotationRate`.
- `calibrateSwing` builds acceleration/gyro bias from a stable sample window (minimum 8); the controller gathers 12 samples in ready pose.
- `detectSwing` compares movement deltas against initial software thresholds (7.5m/s² linear acceleration; 180°/s angular velocity). It returns dominant axis, sign, intensity and magnitudes; it never uses static tilt as a swing signal.
- Current controller uses the detection to dispatch the existing bowling roll request with existing pin projection; host-side turn/authorization remains authoritative. This is not continuous 3D racket/fist tracking.
- Tests are synthetic and deterministic. Device support, thresholds, TV rendering and physical compatibility require separate real-device evidence.

## v0.54 test precision note
- Calibration means use floating-point arithmetic; deterministic tests must compare decimal averages with a tolerance (`toBeCloseTo`), not strict binary equality.
- CI evidence: code HEAD `f30a429bb886556cb0dc4b2399c9cc08feb4b2a0`, run `49299148912`, build + Vitest 15/15 files / 125/125 tests + Node 95/95 passed.

## v0.54 merged source and CI reference
- Merged implementation is PR #60 at main SHA `f7366f0b5b2bcda57f37acfcfe3ac125b326586e`.
- Exact PR-head CI `49299499957` and merge-SHA CI `49299711286` passed. PR-head test totals: Vitest 15 files / 125 tests; Node 95 tests.
- Swing classifier output is an input trigger for the existing bowling roll action, not a game-agnostic motion pose or continuous 3D tool transform.

## v0.55 motion action adapter notes
- src/controller/motion-action.ts defines the game-scoped contract and independent bowlingMotionAdapter / tennisMotionAdapter.
- The contract preserves the calibrated classifier signed dominant axis as a direction vector and clamps speed/intensity to 0..1. Bowling projection deterministically maps direction to screen offset, intensity to scale/opacity, and speed to transition duration.
- The controller-only bowling preview is presentation feedback; the current LAN roll message is unchanged and carries no sensor pose. The host remains the only gameplay authority.
- Tennis projection and resolveTennisBallCollision are pure deterministic helpers. They are not proof of a playable tennis scene, physical racket tracking, or device compatibility.
- Reduced Motion removes the decorative transform transition while status text remains. Test with deterministic synthetic samples; physical device/TV behavior remains unverified.

## v0.56 TV split-screen camera reference
- `src/ui/SplitScreenCameras.tsx` exports `projectPlayerCamera(playerSlot)` and the `SplitScreenCameras` TV component.
- The component renders up to two player-specific viewport articles. Each has its own clipped stage, camera-world subtree, lane/pins/ball elements, player score label and active-turn indicator.
- Deterministic camera parameters: slot 0 yaw -11deg and pan -4%; slot 1 yaw +11deg and pan +4%; pitch 48deg; perspective 720px; horizon 34%.
- `TvScreen` passes `game.players.slice(0, 2)`, activePlayer, frame, ball and host-accepted rollSequence. No reducer or LAN message is called by the view.
- CSS class `split-camera-ball.is-rolling` is keyed by player ID and rollSequence to replay local presentation feedback. The `prefers-reduced-motion: reduce` rule removes this animation while retaining the two viewports.
- Tests: `src/ui/SplitScreenCameras.test.tsx` covers deterministic projection, distinct viewport styles/subtrees, active player, scores, and the one-player edge case; `src/ui/App.test.tsx` verifies TV integration.
- This is an independent 2.5D CSS projection, not a full 3D world camera. Only the first two player slots are shown. Remote first-person and physical TV compatibility remain unverified.

## v0.56 verified release evidence
- PR #62 final head f399e9ccf593ee64014ccaa7be0d80cd14c59f49 passed CI #613: build + Vitest 17 files / 137 tests + Node 95 tests.
- Merge SHA 65eda439051ca9b2c49ed9f75fc757091f54ed99 passed exact merge CI #614 with the same totals.
- Pages artifact run #329 uploaded successfully; deployment was skipped in pull_request context.
- DOM/CSS 2.5D split-screen is shipped in the renderer; remote first-person and physical TV compatibility remain unverified.

## v0.57 participant first-person projection API
- Source: `src/ui/participant-first-person-view.ts`.
- Entry point: `projectParticipantFirstPersonView(game, participant)`.
- `game` is the existing synchronized `BowlingState`; `participant.playerSlot` is the existing assigned slot. The function is pure and read-only.
- Projection statuses: `waiting-for-state`, `unassigned`, `invalid-slot`, or `ready`.
- Ready view contains participant identity/slot, a first-person camera intent (72° FOV, 38% horizon, centered vanishing point), and the assigned player's score/turn plus shared frame/ball/pins/game-complete status.
- `rendering: 'not-implemented'` is a required honesty marker. This contract is not a camera renderer, LAN message, or hardware compatibility proof.

## v0.57 verified source and CI
- Projection source: `src/ui/participant-first-person-view.ts`; tests: `src/ui/participant-first-person-view.test.ts`.
- PR #63 merged at `9f60c0448f551e080580e601ddab7c63ad6dab76`.
- Exact feature HEAD CI #626 and exact merge SHA CI #627 passed: production build, Vitest 18 files / 141 tests, Node 95/95.
- Pages artifact `16819907895` uploaded by run #332; deploy skipped. No live deployment claim.
- The projection is not a renderer; remote first-person and physical-device evidence remain unverified.
- Final closeout Actions inventory: 968/968 unique runs retrieved across CI (636) and Deploy GitHub Pages (332); 294 push and 674 pull_request events; 408 success, 428 cancelled, 132 failure; 0 still running.

## v0.58 participant scene references
- Renderer: `src/ui/ParticipantFirstPersonScene.tsx`.
- Projection contract: `src/ui/participant-first-person-view.ts`.
- Renderer tests: `src/ui/ParticipantFirstPersonScene.test.tsx`; LAN controller integration: `src/ui/App.test.tsx`.
- Styles: `src/ui/styles.css` under the v0.58 participant first-person scene section.
- Renderer reads host state and the existing participant slot only. It does not add network payload fields or write state.

## v0.58 verified renderer references
- Component: `src/ui/ParticipantFirstPersonScene.tsx`; projection: `src/ui/participant-first-person-view.ts`.
- Tests: `src/ui/ParticipantFirstPersonScene.test.tsx` and LAN integration in `src/ui/App.test.tsx`.
- PR #64 merged at `2e5689fda243edd3f09423a011f328cd5a860ba3`; exact PR-head CI #642 and merge-SHA CI #643 passed (147 Vitest, Node 95/95).
- Pages artifact `16822577609` uploaded, deploy skipped; repository Pages disabled.
- Physical phone/TV rendering and real LAN behavior remain unverified.


## v0.59 participant first-person roll feedback
- Source: `src/ui/ParticipantFirstPersonScene.tsx`, `src/ui/ParticipantFirstPersonScene.test.tsx`, and the participant scene rules in `src/ui/styles.css`.
- The component compares the assigned participant's `player.rolls.length` across connected host-state snapshots. It establishes a baseline when connected state first becomes available; only a later increase triggers presentation feedback.
- Disconnect, missing assigned player, slot/identity change, or roll-count rollback resets the baseline. Another player's turn/state update clears the transient feedback when this participant's roll count is unchanged.
- CSS animation is presentation-only and disabled by `prefers-reduced-motion: reduce`; the accessible status text is retained.
- This mechanism is not an event protocol, does not prove physical motion accuracy, and must not be used as a client authority signal.



## v0.59 verified implementation reference
- `ParticipantFirstPersonScene.tsx` tracks the assigned player's host-synchronized roll count. A connected baseline is established before new roll feedback is allowed.
- `ParticipantFirstPersonScene.test.tsx` covers initial snapshot, own accepted roll, same participant's consecutive ball, other-player roll isolation, and reconnect without historical replay.
- `styles.css` animates the ball for 520ms; Reduced Motion disables movement while the accessible confirmation remains.
- PR #65 merged at `c8f9d65fe29bbe082fd87a38a28423afae719a17`; exact-head CI #655 and exact merge-SHA CI #656 passed (149 Vitest + 95 Node tests).
- No new event protocol, client authority, scoring, persistence, checkpoint/schema, legacy payload, or restore-history behavior was introduced. Physical-device validation remains unverified.



## v0.60 participant roll feedback identity guard
- Component source: `src/ui/ParticipantFirstPersonScene.tsx`.
- Feedback state shape: `{ identity: participant.id + ':' + participant.playerSlot, count }`.
- The `ownRollAccepted` render condition requires the stored identity to match the current participant key and the stored count to equal the current assigned player's host-synchronized roll count. This prevents stale feedback from rendering for one frame after participant or slot reassignment.
- Tests in `src/ui/ParticipantFirstPersonScene.test.tsx` cover identity/slot replacement when counts match, final accepted roll at game completion, and Reduced Motion CSS suppression while the accessible message remains.
- Projection API documentation now correctly calls the integrated output `component-renderer`; physical-device and multi-device LAN behavior remain unverified.



## v0.60 verified source and tests
- Participant component: `src/ui/ParticipantFirstPersonScene.tsx`; accepted feedback is `{ identity, count }`, where identity is `participant.id:playerSlot`.
- The render condition requires current identity and current host-synchronized assigned-player roll count to match. The effect still establishes baselines and clears feedback on reconnect, rollback, and another player's roll.
- Tests: `src/ui/ParticipantFirstPersonScene.test.tsx` now includes same-count identity/slot replacement, final accepted roll completing frame 10, and accessible status retention under the Reduced Motion-safe presentation.
- Reduced Motion CSS rule is in `src/ui/styles.css`; it disables the ball animation while leaving DOM status content present. JSDOM does not emulate the physical OS preference.
- PR #66 merged at `a1604678b081781b30b3c0fcdf88904c6324fb40`; exact-head CI #671 and exact merge-SHA CI #672 passed (Vitest 152 + Node 95).
- The integrated component is not proof of physical phone/TV or real multi-device LAN compatibility.



## v0.60 final CI evidence
- Implementation merge `a1604678b081781b30b3c0fcdf88904c6324fb40` passed exact merge-SHA CI #672.
- Main documentation checkpoint `93c8c2c42ec789eb07bec3596d32179ac5b66345` passed CI #681: build, 19 Vitest files / 152 tests, Node 95/95.
- Final docs synchronization CI is pending; no physical-device or multi-device LAN evidence is implied.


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


## v0.66 LAN reconnect test evidence
- The Node.js test runner launches the actual `server/lan-host.mjs` child process on loopback and uses real WebSocket connections. This validates the OS-process host integration boundary, not physical devices or household network behavior.
- WebSocket message order is per connection. Concurrent joiners may receive different `joined` snapshots because each snapshot reflects the roster at that join; subsequent `roster` messages provide convergence.
- Revision checks are validated both at the host's authoritative `state_sync` boundary and in the browser controller UI. Keep browser tests, in-process registry tests, and OS child-process tests as separate evidence layers.


## v0.66 final documentation-head verification (2026-12-15)
- Nine-document closeout commit `0fdb7315448d8cef42273bdf8ecd1be56c107299` passed exact-main CI run `49506815722`: production build, Vitest 19/19 files / 155/155 tests, Node integration 96/96.
- At this inventory snapshot, all 1,071 Actions runs were enumerated across 11 pages: CI 714, Deploy GitHub Pages 357; 470 success, 142 failure, 459 cancelled, 0 in progress; 347 push and 724 pull_request events. These are lifetime totals, not current-main health metrics.
- Main matched the documentation commit; open PRs: 0. Repository Pages remains disabled (`has_pages=false`). Physical-device verification remains unverified.

## v0.67 browser-profile reconnect test boundary
- `src/ui/App.test.tsx` uses two React roots and separate in-memory Storage implementations to model independent browser profiles while exercising the shipped `LanClient` and controller UI.
- This validates client-side identity persistence, message projection, joined snapshot timing, roster convergence, player-slot updates, reconnect clearing, revision monotonicity, and superseded-socket callback rejection.
- The browser UI test uses a simulated WebSocket. Keep it distinct from the real OS child-process LAN-host integration suite; neither is a substitute for physical phone/TV and household Wi-Fi validation.

## v0.68 reconnect evidence boundary
- `src/ui/App.test.tsx` models independent browser profiles with separate Storage implementations and mounted controller UI roots. Its WebSocket is simulated; it verifies UI projection and deterministic message interleavings, not real radio/network behavior.
- `src/network/lan-client.ts` fences callbacks from superseded socket instances and keeps controller identity in profile-local storage. The OS child-process LAN-host suite remains a separate integration layer.
- Do not infer physical phone/TV, household Wi-Fi, browser-vendor interoperability, or live Pages availability from Vitest or Actions artifact upload.

## v0.68 closeout evidence
- Reviewed documentation-inclusive PR #74 HEAD `3bf4ae6a9a504be44d18bb539d78f1252885d16e` and merge SHA `70bf917c452870ff2568d708039ea37dd329f1fb`.
- Exact PR-head CI and merge-SHA CI passed production build, Vitest 19/19 files / 157/157 tests, and Node 96/96.
- Pages artifact build/upload is distinct from deployment. Repository Pages is disabled (`has_pages=false`); no live Pages URL or deployment is verified.
- Physical phone/TV and household Wi-Fi remain outside automated browser and OS-process evidence.


## v0.69 gameplay evidence boundary (2026-12-16)
- The LAN lobby/start flow uses the existing server-assigned participant slots and the existing `BowlingState` scoring engine. A UI-level three-player acceptance test does not prove real phone/TV interoperability or household Wi-Fi behavior.
- Keep exact-head CI, OS child-process host integration, actual browser sessions, physical devices, and live GitHub Pages deployment as separate evidence categories.


## v0.69 closeout evidence (2026-12-16)
- Feature-head and merge-SHA CI are successful: `49677264613` and `49677471194`; each ran the production build, 19 Vitest files / 158 tests, and 96 Node integration tests.
- PR Pages artifact build/upload run `49677264606` succeeded; its deploy job was skipped. Artifact creation is not a live Pages deployment.
- The new roster acceptance test uses the existing bowling engine; it is not a real browser, physical-device, TV compatibility, or household Wi-Fi test. Those remain unverified.


## v0.69 documentation-main CI verified (2026-12-16)
- Documentation closeout commit `667ae7b0108a1f6c9bf68b617060c492d0f51fd7` passed exact-main CI run `49677850046`: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- This confirms the nine-document closeout tree builds and tests successfully. Real browser/physical-device/household Wi-Fi and live Pages deployment remain unverified; PR Pages deploy job was skipped.


## v0.70 TV first-person presentation evidence (2026-12-16)
- `TvFirstPersonViews` maps the current authoritative `BowlingState.players` array into one `ParticipantFirstPersonScene` per slot. `projectParticipantFirstPersonView` remains read-only and derives score, pins, frame, and active turn from the supplied state.
- The TV mode uses unique React-generated heading IDs and non-live grouped status text to avoid duplicate live announcements across multiple player panels. The controller mode retains its own polite roll confirmation.
- CSS layout is 3 columns above 760px, 2 columns at 521–760px, and 1 column at 520px or less. Existing `prefers-reduced-motion: reduce` rules continue to remove decorative scene animation; turn and score remain text.
- CI evidence does not prove a real TV browser or phone compatibility. Repository metadata currently reports `has_pages=false`; artifact upload is not a live Pages deployment.


## v0.70 verified presentation and evidence
- `TvFirstPersonViews` iterates the entire `BowlingState.players` array. Each `ParticipantFirstPersonScene` calls the existing read-only `projectParticipantFirstPersonView`; per-player score/turn/pins remain derived from authoritative state.
- Player-specific TV camera offsets are presentation-only; active turn is sourced from `game.activePlayer`. No LAN protocol or score authority is added.
- Exact-head CI `49680880934` and merge-SHA CI `49681044541` passed: build, Vitest 159/159, Node 96/96. Pages artifact upload is not a live deployment. Repo metadata `has_pages=false`; real browser and device checks remain unverified.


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


## v0.73 result feedback data flow (2026-12-16)
- TV: capture the pre-roll BowlingState, apply the existing `applyRoll`, then render outcome/pin count and next action from the returned state.
- Phone: keep the latest revision-accepted BowlingState in a ref. For each newer `game_state`, identify exactly one player's roll-count increment with matching stable player ID; derive the pin count from that new roll index, and project the same outcome/next action. Ignore no-op, multi-player, identity-changing, and stale updates; clear on reset/reconnect/disconnect.
- `describeNextTurn` reads post-transition `activePlayer`, `frame`, `ball`, and `complete`; it does not recalculate score or assign turns.
- No new protocol fields, persisted data, or cross-device authority. The TV remains authoritative; BroadcastChannel remains same-device preview only.


## v0.73 verified code-head reference
- Result/next-turn presentation is derived from before/after BowlingState. Phone projection accepts one stable player ID's single-roll delta only; reset/reconnect/disconnect clears transient UI feedback.
- Exact implementation/test head `c47b89643a10600c6b00842c25548da50c031886` passed CI `49688140361`: Production build, Vitest 19/19 files / 162/162, Node integration 96/96.
- Two earlier failures were mismatched test expectations about the actual player/frame transition; corrected tests now assert the engine's unchanged turn order. No new LAN messages, persisted fields, or score authority.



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

## v0.74 phone controller guidance reference
- `src/ui/App.tsx`: `describeControllerRollAvailability` is a display-only projection. Reasons cover LAN disconnected, authoritative state not received, prior roll pending, match complete, no player slot, another player active, and own turn.
- The phone's `rollUnavailable` predicate is shared by the native button disabled state; `aria-describedby` connects the control to the explanation. The helper is not server authorization.
- `src/ui/App.test.tsx` verifies each reason and the accessible relation. `src/ui/styles.css` keeps the message readable on narrow screens and respects Reduced Motion.

## v0.74 verified implementation and merge reference
- `src/ui/App.tsx` adds `describeControllerRollAvailability`, a display-only phone message derived from existing LAN connection, host state, player slot, active turn, match completion, and pending-roll state. The button's disabled predicate is shared with the helper state and is associated through `aria-describedby`.
- PR #80 merged at `fae25986bac0f14687a179e5292ad8549048251a`. Exact PR-head CI `49691281508` and merge-SHA CI `49691436476` passed Production build, Vitest 19/19 / 163/163, Node 96/96.
- Pages artifact build/upload passed (`49691281480`); deploy skipped because Pages is disabled. Physical device validation remains unverified.

## Final documentation-inclusive main CI — 2026-12-16
- Main SHA `92f45bc4ef64e86acb951064c8b473df19d56bab` passed exact-main CI `49691684093`: Production build, Vitest 19/19 files / 163/163 tests, Node integration 96/96. This entry is included in the next main commit, which requires its own exact-main CI.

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

- Reconnect display rule: retained roster and turn information is historical context only. `lanStatus !== '연결됨'` blocks roll input; the host's `joined` payload replaces the snapshot. `game_state` messages with revisions not greater than the current joined revision are ignored.


## v0.77 — active-player controller connectivity guidance (2026-12-16)
- Baseline main: `7bf85f6fa416a94983a5feabf962e5c74d52e14e`; runtime PR #83 code HEAD: `bae8b94baffe3ed86afc19623607e88558e939e2`.
- TV and phone show the connection state of the host-authoritative active player's assigned controller: connected, disconnected (wait for reconnect; TV game/score remain), transport reconnecting (last-confirmed state explicitly stale), missing roster entry, and completed game.
- Presentation-only projection of existing BowlingState.activePlayer, participant roster/playerSlot/connected fields, and LanClient status. No permission, turn, score, payload, or input-queue changes.
- Runtime diff limited to `src/ui/App.tsx` and `src/ui/App.test.tsx`. LAN permission/protocol, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and free/local-only architecture unchanged.
- Exact runtime-code HEAD CI `49700005998` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96. First attempt `49699838836` exposed a missing test-only stub for the local TV credential prompt; corrected without changing production credential/security flow.
- Pages run `49700006049` built and uploaded artifact `16954681833`; deploy skipped. Repository metadata `has_pages=false`; no live publication claimed. Physical TV/phone play remains unverified.
- Documentation-inclusive PR HEAD, merge SHA, post-merge CI, and final-main CI are recorded at closeout.

- `describeLanTurnConnectivity(gameState, roster, lanStatus)` is the display projection shared by TV and phone. It matches the active player by zero-based `playerSlot`; it uses `connected` only when transport status is current. A disconnected host/controller transport produces an explicitly last-confirmed message.


## v0.77 verified merge closeout (2026-12-16)
- PR #83 merged from documentation-inclusive exact HEAD `5326136d1d5faf5d8f1350ea863ba567535a641b` as merge/main SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`.
- Exact PR-head CI `49700388420` and exact merge-SHA main CI `49700501973` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96.
- PR #83 diff: 12 files, 201 additions / 9 deletions; two runtime/test files, nine operating docs, and README dashboard. No unrelated production files or protected architecture boundaries changed.
- Pages artifact build/upload passed in `49700388537`, artifact `16955057391`; deploy skipped. Repository `has_pages=false`; no live Pages deployment. Physical TV/phone play remains unverified.
- Open PRs after merge: 0. The next main commit is a documentation-only closeout; its exact-main CI is a separate release check.

- TV and controller render the same `describeLanTurnConnectivity` projection. It consumes existing state and roster fields only; no new wire payload or authority is introduced.


## v0.78 — verified handoff and dashboard drift correction (2026-12-16)
- Repository file discovery: use the live GitHub contents tree to resolve canonical paths before reading. Current operating docs are under `docs/`; root-relative guesses return 404 and must not be treated as absent memory.
- Actions history: paginate workflow runs and report both fetched/total counts. Historical outcome totals are not a health score; exact current main SHA CI is the release signal.
- Handoff integrity: compare README first-screen SHA/CI/PR/Pages fields against live repository state before closeout.


- v0.78 evidence links: [PR #84](https://github.com/UForPel/wii-party-home/pull/84), [PR-head CI 49704607496](https://github.com/UForPel/wii-party-home/actions/runs/49704607496), [Pages artifact workflow 49704607629](https://github.com/UForPel/wii-party-home/actions/runs/49704607629), [exact merge-SHA CI 49704689850](https://github.com/UForPel/wii-party-home/actions/runs/49704689850), [merge SHA](https://github.com/UForPel/wii-party-home/commit/57aaea41f12c10f615ce90e13f92e05cec24717d).
## v0.78 verified merge closeout (2026-12-16)
- PR #84 merged from exact reviewed HEAD `227058696e214633eaf62ff092741244adfb1f9c` as main merge SHA `57aaea41f12c10f615ce90e13f92e05cec24717d`.
- Exact PR-head CI `49704607496` passed; Pages artifact build/upload `49704607629` passed. Exact merge-SHA main CI `49704689850` passed.
- PR #84 changed 10 files (+73/-2): README dashboard plus all nine operating records. A final review caught and corrected a stale CI hyperlink before merge; the corrected exact-head CI passed.
- README links dynamically to the live main branch and separately identifies the v0.78 runtime merge baseline and documentation closeout checkpoint. Open PRs after merge: 0. Repository Pages remains disabled (`has_pages=false`); artifact generation is not live publication. Physical TV/phone LAN play remains unverified.
- No runtime/gameplay code, LAN authority/protocol, score authority, checkpoint/schema, legacy payload, append-only restore history, Reduced Motion, dependencies, paid services, or Pages settings were changed.


## v0.79 GitHub Pages release references
- Repository workflow: [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) — PR build, main-push deploy, and manual main dispatch.
- Workflow contract test: [`server/pages-workflow.node.mjs`](../server/pages-workflow.node.mjs) — guards trigger, main-only deployment, and deploy permissions.
- Owner-controlled publication setting: [Repository Settings → Pages](https://github.com/UForPel/wii-party-home/settings/pages). A successful artifact upload alone does not establish a live site; verify the deploy job and published URL separately.


## v0.79 disabled-Pages preflight
- Repository metadata field `has_pages` is read by the workflow's `pages-status` job using the preinstalled GitHub CLI. The output gates only the deploy job; it does not enable Pages or change repository settings.
- A skipped deploy while `has_pages=false` is expected and distinct from a failed deployment when Pages is enabled. Artifact upload is still not proof of a live site.
- Workflow and regression coverage: [Pages workflow](../.github/workflows/pages.yml) · [workflow contract test](../server/pages-workflow.node.mjs).


## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Main-push Pages run `49707555828` exposed the disabled-Pages 404 after a successful artifact upload.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall with preflight/build/artifact success and deploy skipped while `has_pages=false`.
- Current main `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone play remain unverified.
- No runtime/gameplay, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.80 live evidence references (2026-12-16)
- [Exact main CI 49708389207](https://github.com/UForPel/wii-party-home/actions/runs/49708389207) on `8af9c7151cf330a9dcb3561392e2f0325528c0c9`.
- [Main Pages workflow 49708389220](https://github.com/UForPel/wii-party-home/actions/runs/49708389220): preflight/build/artifact success; deploy skipped because `has_pages=false`.
- [Owner Pages settings](https://github.com/UForPel/wii-party-home/settings/pages); verify the actual URL only after owner enablement and a successful deploy.
- [LAN-01–LAN-12 checklist](../LAN_DEVICE_TEST_CHECKLIST.md): procedures only; result cells currently blank.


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

## v0.82 live reference checkpoint (2026-12-16)
- Main branch: `21cfc1331ddedb17bdd83bda2c7e8dad963573f8`; [exact CI 49711669323](https://github.com/UForPel/wii-party-home/actions/runs/49711669323).
- v0.81 PR [#88](https://github.com/UForPel/wii-party-home/pull/88) merged as `90f5ca8a445c5bd70b86803738b18416bafc99c2`; exact-head CI [49711097967](https://github.com/UForPel/wii-party-home/actions/runs/49711097967), merge CI [49711231295](https://github.com/UForPel/wii-party-home/actions/runs/49711231295), docs checkpoint CI [49711502992](https://github.com/UForPel/wii-party-home/actions/runs/49711502992).
- Latest Pages workflow [49711669456](https://github.com/UForPel/wii-party-home/actions/runs/49711669456): preflight/build/artifact succeeded; deploy skipped. Repository `has_pages=false`, `homepage=null`; no verified public URL.
- Actions inventory: 1,327 total / 14 pages; CI 872, Pages 455; success 579, failure 163, cancelled 585. Open PRs 0.
- LAN_DEVICE_TEST_CHECKLIST.md remains the owner-run source of truth. LAN-01–LAN-12 result cells are blank; physical validation is not run / unverified.
- No unverified behavior should be described as complete. No runtime scope until a concrete observed player issue exists.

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
