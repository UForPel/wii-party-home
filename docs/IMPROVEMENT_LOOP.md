# Auditable Improvement Loop

## Purpose
Use repository evidence and tests to imitate disciplined iterative improvement. This is a project workflow, not model self-training, autonomous self-modification, or an unbounded recursive agent.

## One cycle
1. **Observe:** inspect main HEAD, open PRs, Actions, deployment state, and operating Markdown.
2. **Diagnose:** identify one reproducible defect, missing test, compatibility gap, or user-facing improvement.
3. **Bound:** define scope, acceptance criteria, affected files, and protected constraints.
4. **Implement:** make the smallest coherent change on a branch.
5. **Verify:** run unit tests, type-check/build, and exact-HEAD GitHub Actions.
6. **Review:** inspect diff, permissions, dependency changes, and free-tier implications.
7. **Record:** append decisions and outcomes to SESSION_LOG; update STATUS and ROADMAP without erasing history.
8. **Continue:** select the next evidence-backed task. Stop when blocked, uncertain, or a user decision is required.

## Autonomy boundaries
- Routine code, tests, docs, CI, and free static hosting work may proceed within the agreed scope.
- Never access the user's local device, contact people, spend money, create paid accounts, or add paid dependencies.
- Never expose secrets, collect unnecessary personal data, or silently change privacy behavior.
- Never make the improvement loop rewrite its own governance or broaden permissions.
- Human approval is required for paid infrastructure, external contact, sensitive data collection, and destructive repository operations.

## Quality gates
A task is complete only when the exact changed commit is identified, tests/build are run, CI is checked, and docs record evidence. If any check cannot run, mark it unverified and state why.


## 2026-12-13 — Autonomous improvement and conversation-record policy
## Owner-approved operating scope (2026-12-13)
- The owner authorizes autonomous routine development and GitHub operations for this public project: code, tests, documentation, CI, PRs, merges, and free static publishing, provided the existing safety and repository invariants pass.
- Excluded without exception: local-device access, external contact, and collecting, exposing, or processing the owner's personal/private information or weakening privacy/security protections.
- No paid services, accounts, or dependencies. Preserve local-first operation, game-state authority, LAN authorization, BroadcastChannel same-device scope, checkpoints, and append-only history.
- Material decisions from conversations are recorded concisely in the appropriate docs; never store full chat transcripts or personal information.

## Evidence-based recursive improvement
1. Inspect current GitHub state and relevant operating/reference docs.
2. Identify the highest-value defect, repeated cost, missing verification, or product risk.
3. Select the smallest coherent change that addresses it without broadening permissions.
4. Test the behavior and inspect the exact commit's CI and delivery evidence.
5. Compare observed outcomes: tests/build, CI result, failures/retries, regression coverage, repeated steps removed, and unresolved risks.
6. Append the result and next improvement to SESSION_LOG; keep STATUS, ROADMAP, and BUTTONS actionable.
- This loop improves the project workflow and task methods; it does not train or modify model weights. It must not rewrite its own governance or broaden authorization. Only the owner can change the boundaries.
- Prefer one atomic documentation update per cycle to reduce redundant CI runs. Keep all claims evidence-based; physical-device verification and live Pages deployment require their own evidence.


## v0.26 — LAN readiness checklist and bowling presentation (2026-12-13)
- The first PR CI surfaced a mismatch between the test's expected completion label and the actual UI contract (`FINAL`), plus duplicate sibling React keys. Inspecting job logs—not merely the red status—identified both causes. The follow-up commit fixed the contract assertion and key namespace; exact-head CI then passed.
- For UI tests, assert stable semantic states (final badge, F10 column, player turn, score totals) rather than assuming a transient label. Ensure sibling React keys are unique even when separate animated elements share one sequence counter.
- The checklist review caught an invalid host-restart procedure: closing the room before restarting would destroy the recovery precondition. The documented procedure now keeps the room active during host restart.
- CI emitted a Node.js 20 action deprecation warning for existing action versions; record as a v0.27 maintenance item and upgrade only after checking compatible releases and testing exact-head CI.

## v0.27 observation and process improvement
- Previous bowling presentation used animation as the main feedback signal; reduced-motion users could lose the clearest indication of a roll outcome. Add a persistent textual live status as the primary information channel and keep animation decorative.
- Classify outcomes from the pre-roll game state and accepted pins; never duplicate scoring rules or derive authoritative state from presentation feedback.
- Distinguish GitHub Action runtime from the Node version used by the application build. Verify each Action's published metadata/release notes before upgrading; do not blindly bump all majors.
- Verify all changed paths with exact-head CI and the Pages artifact workflow. Keep artifact generation separate from Pages site enablement/deployment claims.


- Follow-up log inspection found a nested runtime warning hidden behind a composite action: upload-pages-artifact v4 invoked upload-artifact v4.6.2 (node20). Verify composite internals and pin compatibility, not just top-level workflow steps; upgrade to upload-pages-artifact v5 only after confirming its pinned upload-artifact v7.0.0 metadata declares node24.


## v0.27 verified outcome
- Exact PR HEAD passed build and all automated tests (Vitest 35/35; Node 44/44). A first test build failed on TypeScript's delete-operator rule; logs isolated the failure and the test cleanup was corrected before final validation.
- The first passing Pages artifact run exposed a Node 20 warning nested in the v4 composite action. Reviewing its pinned sub-action metadata led to v5, which embeds upload-artifact v7.0.0 / node24; final artifact logs contain no Node 20 runtime warning. This validates inspecting composite internals, not just top-level action metadata.
- PR #17 merged; post-merge main CI passed. Pages artifact success remains distinct from deployment, and real device compatibility remains owner-run only.


## 2026-12-13 — Measure whether recursive improvement is working
Evaluate the bounded loop using first-pass exact-head CI rate; recurring failure categories and root-cause removal; regression tests added; cycle time and redundant steps removed; unsupported claims/stale SHAs/unverified deployment or device assertions; and completeness/alignment of SESSION_LOG, STATUS, ROADMAP, BUTTONS, and chat next-action control. The method is useful only when outcomes improve over multiple cycles. It improves project code, tests, documentation, and repeatable methods, not model weights. Governance and authorization boundaries remain fixed.


## v0.28 observed improvement
- Review found that the generic second-ball spare check could mislabel a second strike after a first-ball tenth-frame strike. The display now consults the projected tenth-frame first mark before choosing the feedback label; scoring engine is unchanged.
- Scorecard accessibility includes explicit keyboard navigation, screen-reader guidance, caption, and semantic roll marks. Regression tests cover these paths.
- The progress dashboard uses a 100-point weighted acceptance list. Planned, blocked, and unverified work does not inflate the completion percentage. Compare future estimates against actual cycle duration to measure ETA calibration.


## v0.28 validation and corrective iteration
- The first exact-head CI caught a TypeScript test-scope error: new UI test helpers were declared outside the suite that owned them. The job log pinpointed missing helper names; scoping the setup/cleanup inside the new describe block fixed it. The subsequent exact-head CI passed.
- A second review identified that the second tenth-frame delivery after a first-ball strike is a bonus delivery, not an open frame. Presentation now labels that first bonus delivery separately and explains the second bonus delivery. Regression tests cover both strike chains and spare bonus paths.
- The final tested feature head passed 44 Vitest and 44 Node tests. This demonstrates the loop's value when failure evidence changes the smallest code/test scope; it does not establish model self-training.


## v0.28 measured closeout
- The initial UI test scope failure was diagnosed from exact CI logs and fixed with local helper setup/cleanup. The subsequent final feature-head build and tests passed (44 Vitest + 44 Node), and post-merge main CI also passed.
- A second review caught the missing distinction between the first and second strike bonus deliveries; explicit presentation logic and regression tests were added without touching score authority.
- The cycle demonstrates practical recursive improvement through log-driven correction, added regression tests, and evidence-based progress accounting. Keep comparing failure recurrence, first-pass CI, and ETA accuracy over future cycles; do not claim model-weight self-training.


## v0.29 Pattern Recall improvement record
- Product opportunity: after bowling reached its weighted acceptance gate, the next user-visible gap was a second original game. A bounded independent game module avoids coupling new scoring rules to bowling.
- Implementation uses seeded generation and pure transitions so rule tests are deterministic and repeatable. Invalid/out-of-phase actions return the original state, making the state machine fail closed.
- UI feedback is text-first and combines glyph, letter, and name with color. Touch buttons and keyboard shortcuts use the same transition path; reduced motion does not suppress status information.
- The preview is deliberately isolated from LAN. This avoids accidentally treating same-device messaging as authenticated cross-device transport. Exact-head CI remains the acceptance gate; weighted progress must not advance before it passes.


## v0.29 corrective review and verification
- A focused diff review identified that a controller reload could reuse a low sequential intent ID still present in the TV's bounded duplicate cache. The UI now scopes IDs to a per-controller instance, preserving duplicate suppression without relying on engine randomness.
- Added keyboard interaction regression coverage while reduced motion is requested; the essential progress/status message remains available. A repeated README edit was also caught and cleaned during diff review.
- Exact feature-head CI 49077680912 passed build + 61 Vitest + 44 Node tests. Pages artifact 16660484409 uploaded; deployment skipped.
- This cycle improved first-pass correctness by reviewing the reconnect/idempotency boundary beyond the happy path. LAN integration remains a separate gate; do not interpret the local preview as cross-device security or transport.


## v0.30 review quality improvement
- The review compared the actual host, registry, client, checkpoint store, and tests instead of assuming the existing LAN layer was generic. This exposed a critical mismatch: checkpoint schema v1 and its validator/outbox are bowling-only.
- It also distinguished routing identity from authentication: room code, localStorage ID, and first-TV-join ownership are not cryptographic credentials; Origin validation and a cross-process checkpoint lock are not implemented.
- A pure reducer was added and tested without touching transport or storage. It makes persistence/broadcast ordering explicit and exercises replay, stale/out-of-turn, duplicate, concurrent, reconnect, and pending-action recovery cases.
- Keep pure contract evidence separate from real host/checkpoint integration evidence. The next improvement is a migration/authentication design, not enabling the new game over LAN.


## v0.44 observed improvement
- The prior fixed acknowledgement timeout could leave a durable pendingDelivery but did not actively retry a reconnected TV. A finite exponential retry schedule now retransmits only to current TV membership and leaves the marker intact after bounded exhaustion.
- Recovery is single-flight per room/event, exact duplicate acknowledgements are idempotent, and controller sockets remain unable to clear delivery.
- Graceful shutdown now emits aggregate start/completion evidence; a child-process test checks that one pending delivery remains durable and that the TV credential is absent from telemetry.
- The local execution environment could not resolve GitHub for cloning, so local test execution is unverified; exact-head GitHub CI is the required validation gate.
- Compare retry counts, recovery success, shutdown duration, duplicate-delivery suppression, and first-pass exact-head CI in subsequent cycles. Keep Pages and physical-device evidence separate.

- CI audit found the verify job had no timeout, allowing a stalled npm test step to remain in progress indefinitely. Add a 15-minute job ceiling; treat timeout as a failed/unverified test gate, never as success, and investigate the underlying stalled test separately.

- When an integration test fails after opening WebSocket clients, ensure all client sockets close in test cleanup so CI exits promptly. Distinguish the observed assertion from inferred reasons for a runner timeout.

- Reconnect integration tests must drain and assert each room-wide state replay in delivery order. An unread first-join revision-0 replay can be mistaken for the later reconnect/action state; test inbox ordering is part of the deterministic protocol contract.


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


## 2026-12-14 — v0.45 improvement hypothesis
- Repeated recovery tests previously proved state correctness but offered limited process-level evidence of retry exhaustion and no aggregate event counters for diagnosis.
- Change: add non-identifying aggregate counters/events and extend a real OS child-process test to observe all bounded retransmissions, exhaustion, shutdown, and same-directory restart acknowledgement.
- Compare using exact-head CI. Reject the change if diagnostics contain private identifiers/payloads or if diagnostics callbacks can change protocol outcomes.


## 2026-12-14 — v0.45 process-boundary recovery observability (implementation in CI)
- Starting main: `2dd3d8b294233b99fc5f58032b492b346c98b1c9`; PR #50 merge SHA `bca6cc1d298f2b9123004c44028000e9e881982b` CI `49216543720` and documentation main CI `49216747516` were rechecked as successful. PR #50 is merged. No open PRs at cycle start. Repository Pages metadata still reports `has_pages=false`.
- Added privacy-safe aggregate delivery diagnostics to PatternRecallOutbox: retry attempts, send-unavailable/errors, retry exhaustion, exact acknowledgements, mismatches, duplicate acknowledgements, pending-delivery replay starts/completions. Diagnostic records intentionally omit room codes, event IDs, participant IDs, credentials, checkpoint contents, and player slots; callback failures cannot affect protocol outcomes.
- Wired structured diagnostics and aggregate metrics into real LAN host stdout and graceful shutdown summaries. No new endpoint, cloud service, paid API, secret, or remote telemetry destination was introduced.
- Strengthened actual OS child-process integration coverage: deliberately withhold the TV acknowledgement, observe all four bounded retry sends and retry exhaustion, verify each resend keeps the same event/revision, preserve the durable pending marker through graceful shutdown, restart a second host process with the same data directory, reject controller/wrong-revision/wrong-event acknowledgements, accept exact TV acknowledgement, verify duplicate exact acknowledgement is idempotent, and inspect safe diagnostics for private-data leakage.
- Expanded unit diagnostics assertions for reconnect recovery and retry exhaustion. Code changes currently on branch `feat/v0.45-process-recovery-observability`; local container network is unavailable, so local execution is not claimed. Exact-head GitHub CI and diff review are pending.
- Protected checkpoint schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, and append-only restore-history are not intentionally edited. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative acknowledgement remain unchanged.
- Pages and physical-device validation remain unverified.


## 2026-12-14 — v0.45 improvement result
- Two first-pass CI failures were diagnosed from full logs: incorrect test newline parsing and an overbroad privacy assertion scanning startup text. Both were corrected without changing protocol authorization or persistence.
- Final exact-head and post-merge CI passed. The improvement loop now has a repeatable process-level test for bounded delivery exhaustion and restart replay plus aggregate diagnostics. Container networking was unavailable, so no local run is claimed; GitHub Actions provides the verified execution evidence.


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

## v0.46 measured improvement
- The first exact-head CI failed only because the newly authored test expected 13 while the authoritative engine's provisional total was 16. Inspecting the full log prevented an unnecessary scoring-code change; correcting the test to the observed engine contract produced a clean exact-head and post-merge run.
- New coverage checks pending strike bonus state, transition to settled cumulative values, accessible UI labeling, and player-column visibility behavior in CSS review. Continue adding explicit assertions for all supported browser widths when a real browser/device harness is available; no physical device is claimed.

## v0.47 improvement outcome
- The scorecard already contained authoritative per-player totals but lacked a clear end-of-game ranking. A read-only projection closes that player-facing gap without extending game rules.
- Competition ranking makes tied outcomes unambiguous while preserving every player. Incomplete games return no final standings.
- Exact feature-head CI `49227160755` passed build, 14 Vitest files / 106 tests, and Node 95 tests. New tests cover three-player ties and a single-player game; the TV UI test confirms final result rendering.
- Diff review confirms the feature touches only scorecard projection, TV presentation, CSS, and their tests. No persistence, LAN, or scoring authority files changed.
- Next process gate: rerun exact-head CI after the operating-document update, review final PR diff, merge the verified HEAD, and check post-merge CI on the exact merge SHA. Pages and physical devices remain separate, unverified evidence.

## v0.47 verified closeout — 2026-12-14
- PR #53 merged by squash. Final reviewed PR HEAD `0b302c9629ded252063d39e38fe09bec103e2396`; merge SHA `89750cad0b4210dd82141d05da024ba0e96dc5e2`.
- Exact final PR-head CI `49227521655` passed: build, Vitest 14/14 files / 106/106 tests, Node 95/95. Exact merge-SHA post-merge CI `49227644133` passed the same totals.
- PR Pages artifact workflow `49227521658` uploaded artifact `16723627728`; repository Pages setting remains `has_pages=false`. Live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- The final diff contains five feature/test/style files and these nine operating/reference documents. No scoring engine, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, or authorization files changed.

## v0.48 improvement outcome (verification pending)
- The previous restart control existed only in the lower local-input panel; the final standings had no direct next-game action. The rematch action closes this discoverability gap at the moment players finish.
- The feature intentionally reuses the existing reset path and existing game creation helper, preserving score authority. Local names and touch slider default are retained/reset predictably; LAN roster and sync behavior remain unchanged.
- A deterministic UI test covers completed-only visibility and a complete two-player rematch cycle. Exact-head CI and post-merge CI are still required before declaring the cycle complete.

## v0.48 verified closeout — 2026-12-14
- PR #54 [feat(v0.48): add end-screen bowling rematch](https://github.com/UForPel/wii-party-home/pull/54) merged by squash. Reviewed PR HEAD `98a1236ec5c24bd768c98a6caade547420d83ffc`; exact merge SHA `c814a9c739076f380f063b4cafdfb380d8e7db2b`.
- Exact PR-head CI [49246018396](https://github.com/UForPel/wii-party-home/actions/runs/49246018396) passed: production build, Vitest 14/14 files / 107/107 tests, Node integration 95/95. Exact merge-SHA post-merge CI [49246169086](https://github.com/UForPel/wii-party-home/actions/runs/49246169086) passed the same totals.
- PR Pages build/artifact workflow [49246018435](https://github.com/UForPel/wii-party-home/actions/runs/49246018435) succeeded and uploaded artifact `16731293265`. Repository Pages remains disabled (`has_pages=false`); live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- Final PR diff: 12 files (three UI source/test/style files and nine operating/reference documents). No `src/game/bowling.ts`, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.

## v0.49 — match-history improvement hypothesis
- User-facing gap: after a rematch, the previous final result disappears, so players cannot compare the same roster's successive games.
- Bounded solution: retain up to 20 read-only result snapshots in TV component memory and compare the two newest matches.
- Acceptance evidence: deterministic UI test completes a perfect-game / gutter-game match, rematches, completes a second match, and asserts exact score deltas without touching scoring or persistence.
- Reject any implementation that writes history into checkpoints, local storage, LAN payloads, or append-only restore-history.

## v0.49 initial verification result
- Exact feature-head CI 49249893252 passed build, 14 Vitest files / 108 tests, and Node integration 95/95.
- The Pages artifact build succeeded, but the PR deploy job was skipped. Do not count artifact upload as live deployment or automated tests as physical-device evidence.
- PR diff review found no changes to scoring, checkpoint, legacy data, restore-history, or LAN authentication/authorization.

## v0.49 measured result
- The first exact code-head CI passed, then the final documentation-head CI and exact merge-SHA post-merge CI also passed: production build, 14 Vitest files / 108 tests, Node 95/95.
- The PR changed 12 intended files and left all protected scoring, checkpoint, legacy, restore-history, and LAN authorization paths untouched.
- The new history is limited to the TV component's in-memory presentation state. The next evidence-backed task is multi-match per-player trend summaries; keep it read-only and session-local.
- Pages artifact creation and automated CI do not verify a live deployment or physical devices.

## v0.49 verified closeout evidence
- PR #55 merged by squash; final reviewed PR HEAD e8f56ee8078fcc16dad37d3ce0fbaf8d9d65d3c1; exact merge SHA c57124cd2d6f2079435e6a488cc3d6706d85e74c.
- Final PR-head CI 49250247167 and exact merge-SHA post-merge CI 49250393169 passed production build, Vitest 14/14 files / 108 tests, and Node 95/95.
- Final PR scope was 12 files: three TV UI files and nine operating/reference documents. No scoring engine, checkpoint/schema, legacy data, append-only restore-history, or LAN authentication/authorization paths changed.
- Pages artifact 16733233262 was uploaded by the PR workflow, but deployment was skipped. Last verified Pages setting was disabled; current Pages status and physical-device behavior remain unverified.


## v0.50 improvement hypothesis
- v0.49 solved short-term match recall but only compared the latest two matches. This leaves longer-term player progress and rank movement hidden.
- Bounded improvement: derive each player's chronological trend from at most 20 existing result snapshots, keyed by exact slot ID and name; display only existing totals/ranks and their differences.
- Tests must prove score/rank changes across multiple rematches and prove that either a changed slot or changed name breaks identity continuity.
- Measure scope by keeping the implementation in TV presentation, tests, styles, and nine operating documents. Protected score, persistence, restore-history, and LAN paths remain untouched.
- Exact-head CI, merge, and post-merge CI evidence are pending until verified.


## v0.50 outcome and verification
- Improvement shipped: per-player trend visibility extends v0.49's recent-20 history without adding storage or changing the scoring engine.
- Final PR-head CI 49262359435 and merge-SHA post-merge CI 49262544318 passed production build, Vitest 14/14 files / 109 tests, and Node integration 95/95.
- Earlier CI failures were traced to test harness issues (generic tbody selectors, incomplete tenth-frame bonus fixture, and tied-rank expectations), corrected, then re-run on the final head. No production code failure remained in the final run.
- Final diff 12 files: TV UI/test/style plus nine docs. No protected scoring, checkpoint, legacy, restore-history, or LAN authority/protocol files changed.
- Pages artifact 16739625528 was uploaded but deployment skipped; live Pages and physical-device behavior remain unverified.


## v0.51 improvement hypothesis and measurement
- Hypothesis: players can misread a first trend row as missing data or zero movement when no previous matching result exists.
- Bounded change: expose an explicit per-player first-appearance note only for exact identities with one matching result in the recent-20 session history.
- Measure with deterministic UI assertions that the note exists after one match, disappears after a second same-identity match, and identity changes remain separate.
- Reject changes that introduce persistence, new score calculations, or edits to protected checkpoint/legacy/restore-history/LAN authority paths.


## v0.51 measured outcome
- The one-appearance case now explicitly says that no previous matching match exists for that exact player slot/name; the message disappears after the second matching appearance.
- Exact PR-head CI 49264739737 and exact merge-SHA CI 49264891977 passed: build, Vitest 14/14 / 109, Node 95/95.
- Final diff was 12 files / +87 -0. Protected scoring, checkpoint/schema, legacy, append-only restore-history, and LAN authority/protocol boundaries were untouched.
- Pages artifact workflow succeeded but its deploy job was skipped; live Pages and physical devices remain unverified.


## v0.52 improvement hypothesis and measurement
- Hypothesis: a disabled phone throw action is confusing when the controller is unassigned, another player is active, or the game is complete.
- Bounded solution: add a pure status projection from existing host game state and assigned player slot; do not change action availability or protocol.
- Measure with deterministic tests for five states: no game state, unassigned, own turn, waiting for another player, completed.
- Reject any change that introduces client authority, new protocol messages, scoring/persistence changes, paid services, or protected checkpoint/legacy/restore-history modifications.


## v0.52 measured outcome
- The phone controller now explains why a LAN throw is unavailable before state arrives, before slot assignment, during another player's turn, and after game completion; own-turn availability is explicit.
- A review caught and corrected a conditional-rendering omission for the pre-state message before the final exact-head CI.
- Exact PR-head CI 49268203740 and exact merge-SHA CI 49268398859 passed: production build, Vitest 14/14 / 113, Node 95/95.
- Final PR diff was 12 files / +113 -2. Protected LAN protocol/authorization, scoring, checkpoint/schema, legacy, append-only restore-history, and free/local operation were unchanged.
- Pages artifact uploaded but deployment skipped because Pages is disabled; live Pages and physical-device validation remain unverified.


## v0.53 improvement hypothesis and measurement
- Hypothesis: independently clamping the slider/send value but not the top pin estimate can make the controller show a larger pin count than the host will accept.
- Evidence: ControllerScreen used resolveControllerPins for the preview; the send path separately applied Math.min(..., gameState?.pins ?? 10). The displayed and transmitted values could diverge.
- Bounded solution: centralize the host-reported remaining-pin cap in resolveControllerPinsForLimit and use it for the visible/requested value. Preserve touch fallback and cap motion the same way.
- Tests: touch above/below remaining pins, motion above remaining pins, negative/oversized/NaN limits. Exact-head CI 49279276338 and exact merge-SHA CI 49279423550 passed build and full test command.
- Outcome: PR #59 merged at c4c3e41ea4952a26f438198a1bcc926afbb8e114. Initial build failure 49279144858 was an unused import corrected before final verification. No protected scoring, checkpoint, legacy, restore-history, LAN authority/protocol, or paid-service boundary changed.

## Product-level improvement hypothesis — Wii-like motion experience (2026-12-14)
- Product-defining target: phone held as a motion remote, player's own swing drives a game-specific in-game implement, and local/remote multiplayer provides independent player perspectives.
- Audit sensor permissions/support, neutral calibration, gyro/accelerometer sampling, tilt-vs-swing classification, per-game tool mapping, impact feedback, local split-screen, remote first-person, and LAN sync.
- Each dimension needs implementation/test evidence and separate physical-device status. Synthetic tests do not prove sensor accuracy or TV compatibility.
- Preserve free/local, touch/keyboard fallback, Reduced Motion, LAN authorization/protocol, checkpoint/schema, legacy payloads, and append-only restore-history. A controller screen or basic motion input alone does not satisfy this vision.

## v0.54 measured motion improvement
- Baseline evidence: existing `readMotion` exposed tilt and linear acceleration magnitude only; no ready-pose calibration or swing classifier existed.
- Bounded improvement: normalize gyro and linear acceleration separately, learn neutral bias from 12 samples, detect dynamic movement relative to that baseline, and trigger the existing bowling roll action with a cooldown.
- Regression coverage: calibration minimum, bias learning, static tilt rejection, gyro direction, no-gyro acceleration fallback, bias subtraction, and non-finite/missing sensor normalization.
- Do not overclaim: no continuous tool trajectory/impact model, tennis/boxing mapping, split-screen camera implementation, remote first-person view, physical device test, or motion-state LAN replication.
- Guardrails preserved: manual touch, Reduced Motion, free/local, existing host authority, checkpoint/schema, legacy payloads, append-only restore-history, and LAN auth/protocol.

## v0.54 CI learning
- First failure `49298644581`: test helper was scoped inside a sibling suite; fix by giving the controller UI suite its own typed host/root and cleanup.
- Second failure `49299001553`: calibration mean values cannot be asserted with strict decimal equality; use tolerance-based numeric assertions.
- Green code HEAD `f30a429bb886556cb0dc4b2399c9cc08feb4b2a0` passed `49299148912` (build, 15/15 Vitest files / 125/125 tests, Node 95/95). Record both failed attempts as learning, not as successful runs.
- Re-run CI after documentation closeout because any new commit changes the exact head.

## v0.54 outcome measurement
- Merged PR #60 at `f7366f0b5b2bcda57f37acfcfe3ac125b326586e`.
- Exact PR-head CI `49299499957` and exact merge-SHA CI `49299711286` passed; PR-head build + 125 Vitest tests + 95 Node tests passed.
- Initial helper-scope and floating-point assertion failures were corrected and retained in SESSION_LOG.
- Outcome is intentionally bounded: calibrated movement detection triggers existing bowling roll action; racket/fist trajectories, split-screen, remote first-person, and device validation remain future/unverified.

## v0.55 measured motion-tool improvement
- Gap: v0.54 classified a swing and dispatched the existing bowling roll request, but direction/speed/intensity did not drive any visible tool representation.
- Change: added a game-scoped contract and isolated bowling/tennis adapters. Bowling now displays a local controller tool preview whose offset, scale, opacity and duration derive deterministically from the calibrated action. Tennis has an isolated racket projection and pure collision helper.
- Safety/authority boundary: the preview does not score, alter TV state, persist, or enter LAN messages. The existing roll request remains unchanged. Combat/fist mapping is excluded.
- Regression tests cover normalized values, signed axis mapping, adapter mismatch rejection, tennis collision and no-collision, and controller UI rendering with touch fallback.
- Measurement limits: no actual tennis scene, split-screen camera, remote first-person renderer, motion-pose LAN sync, live Pages deployment, or physical phone/TV evidence is claimed.

## v0.55 CI learning and test repair
- First PR CI 49412731778 passed build but failed three Vitest assertions. Logs distinguished an IEEE-754 exact-value assertion, an incorrect tennis adapter duration expectation (the implementation formula yields 456ms), and a UI test coupled to an obsolete inline-transform implementation.
- Repair the implementation/test boundary: round projected CSS values to three decimals; assert the adapter's actual duration formula; test CSS custom properties with numeric tolerance; key the animation so repeated same-direction actions restart from neutral pose.
- Pages artifact build/upload 49412731775 passed, but deploy was skipped because Pages is disabled. Never treat that as live-site evidence.
- Do not count the initial failed run as success. Re-run the full suite on the final exact PR head.

## v0.56 independent-view rendering improvement
- Gap: v0.55 completed a local controller tool preview, but the TV still rendered one shared bowling lane and did not provide separate player perspectives.
- Change: added two independently clipped render subtrees with deterministic symmetric camera yaw/pan and separate CSS perspective stages. Each view has its own lane/pins/ball render elements and player-specific score/active-turn labels.
- Data/authority: view reads the existing host-authoritative BowlingState and rollSequence only. It does not call applyRoll, alter score/revision, persist, or send LAN messages.
- Accessibility: semantic labels and text status remain; Reduced Motion suppresses the ball travel animation without hiding either viewport. Existing touch/keyboard fallback is untouched.
- Tests cover projection determinism, independent viewport styles and subtrees, score/active-turn binding, one-player edge case, and TvScreen integration.
- Measurement boundary: this is a real DOM/CSS 2.5D rendering proof, not a full 3D camera engine or hardware compatibility claim. Remote participant first-person and physical TV/mobile tests remain planned/unverified.

## v0.56 CI selector regression and repair
- First PR CI found one existing completed-game test coupled to a generic `.frame-tag` selector. Adding the split-screen's DUAL VIEW badge changed which element the selector returned.
- Repair: scope the assertion to `.bowling-scoreboard .frame-tag`, so it verifies the intended final-scorecard badge instead of relying on document order.
- The new split-screen test suite passed 3/3 and production build passed in the failing run. Do not count the full CI as green; re-run all tests on the corrected exact head.
- Pages artifact build/upload succeeded but deploy was skipped; this is not live-site evidence.

## v0.56 verified outcome
- PR #62 merged at 65eda439051ca9b2c49ed9f75fc757091f54ed99.
- Exact PR-head CI #613 and exact merge-SHA CI #614 passed: production build, Vitest 17/17 files / 137/137 tests, Node 95/95.
- First CI exposed a test selector collision caused by the new DUAL VIEW badge; the selector was scoped to the bowling scorecard and the corrected exact-head CI passed.
- Pages artifact upload succeeded; deploy skipped. No live Pages or physical-device evidence is claimed.
- The shipped result is a deterministic two-player DOM/CSS 2.5D split-screen. Remote first-person, full 3D cameras, and hardware validation remain unverified.

## v0.57 improvement measurement — remote participant view contract
- Gap: v0.56 provided two local TV DOM/CSS perspectives but no participant-scoped remote first-person rendering.
- Bounded improvement: establish a pure read-only view model derived from existing host state and assigned slot before building any renderer or changing transport.
- Tests: no-state, unassigned, invalid slot, two participants mapped to different scores/turns, completed state, and source-state immutability.
- Measurement boundary: this verifies projection logic only. No remote first-person scene, physical device, or TV compatibility is claimed. Keep the capability planned/unverified until a renderer is separately implemented and tested.

## v0.57 measured closeout
- The first PR CI caught a fixture that assumed turn progression after only one ball; corrected the fixture to follow the existing two-ball frame rule and reran the entire suite.
- Exact feature-head CI #626 and exact merge-SHA CI #627 passed: build, 18 Vitest files / 141 tests, Node 95/95.
- Full Actions inventory: 968/968 runs retrieved across both workflows; historical outcome totals 408 success / 428 cancelled / 132 failure. All were completed at audit time.
- The delivered result is a tested read-only view model, not a remote first-person renderer. Keep rendering and hardware validation explicitly unverified.
- Final closeout Actions inventory: 968/968 unique runs retrieved across CI (636) and Deploy GitHub Pages (332); 294 push and 674 pull_request events; 408 success, 428 cancelled, 132 failure; 0 still running.

## v0.58 renderer measurement
- v0.57 exposed a projection contract but no component consumed it. v0.58 closes that UI gap with an actual React component mounted in the LAN controller route.
- Regression cases cover stale-state suppression during reconnect, waiting for host state, unassigned/invalid slots, per-participant score and turn isolation, completion, keyboard focus, static rendering, touch-control coexistence, responsive CSS and Reduced Motion safeguards.
- The renderer is automated-DOM verified only. Physical phone/TV and real multi-device LAN rendering remain unverified; do not count the component test as device evidence.

## v0.58 measured outcome
- The projection contract is now consumed by a mounted React component on the LAN controller screen. It uses only host state, existing roster identity, host-assigned slot and current connection status.
- The first CI found two fixture/message expectation mismatches; both were corrected and the full exact-head CI passed.
- Exact PR-head CI #642 and merge-SHA CI #643 passed: build, 19 Vitest files / 147 tests, Node 95/95.
- Automated DOM rendering is verified; physical phone/TV and real multi-device LAN evidence remain outstanding.


## v0.59 measured improvement hypothesis — participant roll feedback
- Observed gap: the v0.58 participant first-person scene showed a static ball even after the host accepted that participant's roll, so the remote view lacked immediate feedback for its own action.
- Bounded intervention: observe only the assigned player's roll-count change in the existing connected host-synchronized BowlingState; animate the local presentation and announce the accepted state. No new transport or scoring state.
- False-positive controls: first snapshot and reconnect baseline; slot/identity and rollback reset; other-player roll must not animate this participant; later host state clears transient feedback.
- Acceptance tests cover own accepted roll, other-player isolation, and no replay of historical rolls after initial connection/reconnect. Reduced Motion keeps the text announcement and removes movement.
- Baseline main CI #652 passed; #650 was cancelled and its logs were unavailable. Feature-head CI and PR/merge verification are pending until run. Physical phone/TV and real LAN evidence remain unverified.



## v0.59 measured outcome — participant roll feedback
- User-facing gap closed: the participant scene previously showed a static ball after the host accepted the participant's roll. The scene now gives a short ball-travel animation and accessible confirmation only when the assigned player's roll count increases in connected host-synchronized state.
- False-positive controls verified by deterministic tests: first snapshot/reconnect baseline, consecutive own balls, other-player isolation, and clearing feedback on a subsequent host state.
- Exact PR-head CI #655 and exact merge-SHA CI #656 passed: build, Vitest 19/19 files / 149 tests, Node 95/95. PR #65 merged at `c8f9d65fe29bbe082fd87a38a28423afae719a17`.
- Main CI #652 baseline passed 147 Vitest + 95 Node tests; earlier run #650 was cancelled and its detailed log unavailable (404).
- PR Pages workflow #339 uploaded artifact successfully; deploy skipped. Live Pages and physical devices remain unverified.
- Full historical Actions pagination was unavailable through the current connector; targeted evidence is recorded without claiming a full inventory.



## v0.60 measured improvement — participant feedback identity isolation
- **Observed issue:** v0.59 stored only the accepted roll count. On participant ID/slot reassignment, the next render could match the new participant's equal count before the effect reset stale state, briefly showing the prior participant's feedback.
- **Bounded fix:** retain the accepted roll's participant ID + assigned slot key alongside its count, and gate the feedback synchronously in render. No state authority or protocol changes.
- **Regression tests:** same-count participant replacement; same-count slot reassignment; final accepted roll that transitions the game to complete; Reduced Motion rule suppresses animation while status text remains available.
- **Scope check:** only participant scene, its tests, projection API comment, and operating docs changed. No LAN, score, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard or free/local changes.
- **Evidence pending:** exact feature-head CI and PR review. Device and real multi-device LAN tests remain unverified.



## v0.60 measured outcome — participant feedback identity isolation
- **Gap:** v0.59 stored only the accepted roll count. Equal-count participant/slot reassignment could briefly show the previous participant's feedback before the effect reset it.
- **Fix:** feedback state now includes participant ID + assigned slot + count, and the UI checks the identity synchronously during render. Host-synchronized state remains the only game-state source.
- **Regression tests:** identity swap with equal count; slot swap with equal count; final accepted roll completing frame 10; accessible confirmation remains in the Reduced Motion-safe presentation.
- **CI history:** #669 failed on missing Node fs typings; #670 exposed an invalid final-frame fixture. After fixes, exact PR-head #671 and exact merge-SHA #672 both passed build, Vitest 19/19 / 152, Node 95/95.
- **Release:** PR #66 merged at `a1604678b081781b30b3c0fcdf88904c6324fb40`. Pages artifact uploaded; deployment skipped (Pages disabled).
- **Remaining evidence:** physical phone/TV, real multi-device LAN, and final documentation-main CI remain unverified/pending as applicable.



## v0.60 final main CI checkpoint
- Exact merge-SHA CI #672 passed after PR #66 merged.
- Documentation checkpoint main SHA `93c8c2c42ec789eb07bec3596d32179ac5b66345` passed CI #681: production build, Vitest 19/19 / 152, Node 95/95.
- Final atomic synchronization of all nine operating docs requires exact-main CI. Hardware and real multi-device LAN remain unverified.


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


## v0.66 observed improvement-loop result
- Rechecked exact main, open PRs, Actions, Pages metadata, and the nine operating/reference documents before implementation.
- Added a real OS child-process LAN test for two concurrent controller reconnects, replacement identity slot allocation, retained player slots, roster convergence, state revision broadcast, stale revision rejection, and checkpointed generations.
- The first exact PR run failed on a test-only assumption: a per-connection `joined` snapshot cannot include a later join. The test was corrected to verify the subsequent ordered `roster` event; the failure did not establish a production defect.
- Final PR-head CI passed build, Vitest 19/19 files / 155/155 tests, and Node 96/96. Exact merge-SHA CI passed the same gates.
- The improvement was deliberately test-only. Do not infer a user-facing bug or alter the production protocol without a reproducible browser/host failure.


## v0.66 final documentation-head verification (2026-12-15)
- Nine-document closeout commit `0fdb7315448d8cef42273bdf8ecd1be56c107299` passed exact-main CI run `49506815722`: production build, Vitest 19/19 files / 155/155 tests, Node integration 96/96.
- At this inventory snapshot, all 1,071 Actions runs were enumerated across 11 pages: CI 714, Deploy GitHub Pages 357; 470 success, 142 failure, 459 cancelled, 0 in progress; 347 push and 724 pull_request events. These are lifetime totals, not current-main health metrics.
- Main matched the documentation commit; open PRs: 0. Repository Pages remains disabled (`has_pages=false`). Physical-device verification remains unverified.

## v0.67 browser-profile improvement-loop result
- Added a React/jsdom integration test with two independent profile-storage contexts and two mounted controller app roots using the real `LanClient`.
- Verified distinct persistent controller IDs, `roster → joined` order, distinct point-in-time joined snapshots, subsequent roster convergence, live player-slot reassignment, simultaneous reconnect, stale turn-state clearing, newer revision application, stale revision rejection, and superseded-socket callback fencing.
- Existing real OS LAN-host integration coverage remains separate and continues to validate host-side reconnect/session/revision behavior.
- Exact PR-head CI `49510035155` and exact merge-SHA CI `49510182366` both passed build, Vitest 19/19 files / 156/156 tests, and Node 96/96.
- First CI iterations exposed a nullable test-root TypeScript error and one incorrect expected turn label; both test-only issues were corrected. A temporary Node test import of the TypeScript class was abandoned because Node's strip-only runner does not support its parameter-property syntax; the browser UI test was kept in Vitest instead.
- No user-visible production defect was reproduced; no runtime or protocol changes were made.

## 2026-12-15 — v0.68 product-first reconnect cycle
- Observed baseline main `e48677dd508d578a11406a460350199ca471617b`, no open PRs, all Actions history, Pages metadata, and all nine operating/reference documents.
- Diagnosed that the existing two-profile UI integration test did not cover three independently stored controllers through multiple reconnect-order permutations. Added one test-only integration case using three independent storage contexts and three deterministic reconnect rounds.
- The first CI failure was a test expectation that all roster names would be rendered in each controller. Inspection of the actual screen showed a participant count plus the current profile's own name; the test was corrected to the product contract.
- Final code-head CI `49540978870` passed build, Vitest 19/19 / 157/157, Node 96/96. Pages artifact run `49540978833` passed build/upload; deployment skipped because Pages is disabled.
- No user-visible defect reproduced. Production code and LAN protocol were deliberately left unchanged; no dependency or paid service was added.
- Next cycle is product-facing: complete the end-to-end multiplayer bowling session journey and implement one real player-visible gap rather than optimizing test volume.

## v0.68 — merge and evidence closeout (2026-12-15)
- Reviewed the full 10-file PR diff (one UI test and all nine operating/reference documents); no production runtime or protocol files changed.
- Merged PR #74 as `70bf917c452870ff2568d708039ea37dd329f1fb` after documentation-inclusive exact-head CI passed. Exact merge-SHA CI also passed: build, Vitest 19/19 / 157/157, Node 96/96.
- Re-enumerated all Actions history: 1,101 runs across 12 pages, 487 success, 152 failure, 462 cancelled; lifetime totals only. Open PRs: 0; Pages disabled.
- Preserved the boundary between simulated UI, OS-host integration, and physical-device evidence. Phone/TV, household Wi-Fi, and live Pages remain unverified.
- v0.69 is product-facing: complete a multiplayer bowling session from room creation through rematch, then fix one concrete player-visible gap. Do not optimize test volume.


## v0.69 first CI feedback (2026-12-16)
- Exact-head CI `49676967802` passed install and production build; two UI assertions failed only because an established waiting-state phrase was replaced. Keep that phrase and append the lobby-specific instruction instead. Preserve both existing assertions and rerun the full workflow.


## v0.69 verified improvement result (2026-12-16)
- Fixed the player-visible mismatch between controller count and game player count: LAN rooms wait in a lobby, then start with the connected contiguous participant roster. Three controllers create three bowling players, not eight placeholders.
- One focused acceptance case verifies the three-player roster and turn progression. Existing UI assertions were preserved; the first CI exposed a changed waiting phrase, which was corrected before the successful exact-head CI.
- PR #75 merged as `9b87ba7462970612834f7b2fdc2c6e106d99f68f`; exact-head CI `49677264613` and merge-SHA CI `49677471194` passed build, Vitest 158/158, Node 96/96.
- Pages deployment and real browser/physical-device play remain unverified. Stop here rather than claiming an actual device session from CI evidence.


## v0.69 documentation-main CI verified (2026-12-16)
- Documentation closeout commit `667ae7b0108a1f6c9bf68b617060c492d0f51fd7` passed exact-main CI run `49677850046`: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- This confirms the nine-document closeout tree builds and tests successfully. Real browser/physical-device/household Wi-Fi and live Pages deployment remain unverified; PR Pages deploy job was skipped.


## v0.70 player-visible improvement (2026-12-16)
- Observation: TV's camera section used `game.players.slice(0, 2)`, so a three-player match had a third participant and scorecard row but no third TV first-person view.
- Improvement: render one existing participant-scoped first-person component for every authoritative game player; project each player's own score and accepted-roll feedback and emphasize only `activePlayer`. Use responsive 3/2/1 columns and retain Reduced Motion/accessibility behavior.
- Keep this cycle gameplay-focused. Do not expand the LAN protocol, scoring engine, checkpoint/schema, legacy payload, append-only restore-history, dependencies, or paid services. Report CI, Pages, and physical-device evidence separately.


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


## v0.73 improvement-loop observation and correction (2026-12-16)
- Observation: a generic phone sync message and separate TV turn label made players mentally combine result, pin count, and next action. This was a real presentation gap, not a scoring or protocol defect.
- Hypothesis: project one shared outcome vocabulary from authoritative before/after BowlingState; show the accepted pin count and next action in the same visual region on both screens.
- Validation: browser UI tests cover TV strike-to-next-player rotation, spare progression, phone authoritative-state result, one-roll identity delta, and stale feedback clearing on reset. Existing score engine and LAN contract remain unchanged.
- First run exposed an incorrect test assumption about strike rotation; inspection confirmed the engine correctly moves to the next player. The test expectation was corrected, not the product logic or test coverage.
- Remaining gates: rerun CI on exact docs-inclusive PR HEAD, full diff review, merge, exact merge-SHA CI, final main CI, and separately report live Pages/physical-device evidence.


## v0.73 validation feedback and correction
- Run `49687690754` found the strike next-turn expectation wrong (expected same player; host game engine correctly advanced to PLAYER 2). Run `49688031564` found the following spare expectation still had the two players reversed. Both were test-only mistakes, not a gameplay defect.
- Corrected sequence assertions to match the real engine and added phone feedback assertions for accepted pin count, next ball, and clearing stale result on authoritative reset.
- Exact code/test head `c47b89643a10600c6b00842c25548da50c031886` passed `49688140361`: build, 19/19 Vitest files / 162/162 tests, Node 96/96.
- Next verification must run on the documentation-inclusive PR head; preserve exact-head CI, merge-SHA CI, final main CI, and separate device/Pages evidence.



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

## v0.74 — phone turn and disabled-action clarity (2026-12-16)
- Observation: the controller distinguished turn ownership in prose, but the disabled throw button did not explain its immediate cause or the next action beside the control.
- Improvement: add a dedicated live availability line, align it with the existing disabled predicate, and associate it to the button for assistive technology. No scoring, LAN, or persistence changes.
- Regression coverage: all disabled states plus actionable own-turn state; UI confirms another-player wait reason and `aria-describedby`. Existing multi-player, strike/spare, tenth-frame bonus, reconnect, stale-revision, and Reduced Motion coverage remains in place.

## v0.74 merge and verification closeout (2026-12-16)
- PR #80 merged after full 12-file diff review: nine operating/reference documents plus `src/ui/App.tsx`, `src/ui/App.test.tsx`, and `src/ui/styles.css` (79 additions / 2 deletions).
- Reviewed exact PR HEAD `d23306435905f4494f6307610c95cd410a9c5cc2`; PR CI `49691281508` passed build, 19/19 Vitest files / 163/163 tests, and Node 96/96. Merge SHA `fae25986bac0f14687a179e5292ad8549048251a`; exact merge-SHA CI `49691436476` passed the same gates.
- Pages run `49691281480` completed build and artifact upload; deploy skipped and `has_pages=false`. No live deployment or physical-device validation is claimed.
- No LAN protocol/permission, scoring engine, checkpoint/schema, legacy payload, append-only restore-history, or dependency files changed.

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

- v0.76 loop result: a real UX defect was found (disconnect cleared all participant/turn/result context); the fix preserves read-only context and explicitly marks it as last confirmed. The first CI run exposed stale expectations and a feedback-message precedence issue; both were corrected, then exact-head and merge-SHA CI passed. Stop this loop here; next useful evidence is real-device play, not more synthetic test layers.


## v0.77 — active-player controller connectivity guidance (2026-12-16)
- Baseline main: `7bf85f6fa416a94983a5feabf962e5c74d52e14e`; runtime PR #83 code HEAD: `bae8b94baffe3ed86afc19623607e88558e939e2`.
- TV and phone show the connection state of the host-authoritative active player's assigned controller: connected, disconnected (wait for reconnect; TV game/score remain), transport reconnecting (last-confirmed state explicitly stale), missing roster entry, and completed game.
- Presentation-only projection of existing BowlingState.activePlayer, participant roster/playerSlot/connected fields, and LanClient status. No permission, turn, score, payload, or input-queue changes.
- Runtime diff limited to `src/ui/App.tsx` and `src/ui/App.test.tsx`. LAN permission/protocol, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and free/local-only architecture unchanged.
- Exact runtime-code HEAD CI `49700005998` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96. First attempt `49699838836` exposed a missing test-only stub for the local TV credential prompt; corrected without changing production credential/security flow.
- Pages run `49700006049` built and uploaded artifact `16954681833`; deploy skipped. Repository metadata `has_pages=false`; no live publication claimed. Physical TV/phone play remains unverified.
- Documentation-inclusive PR HEAD, merge SHA, post-merge CI, and final-main CI are recorded at closeout.

- Improvement outcome: the practical gap was the lack of a shared visible indication that the active player was offline. One helper now gives TV and phone the same state wording, with one helper-state test group and one TV render test. The next valuable evidence is a real TV/phone playthrough, not more synthetic layers.


## v0.77 verified merge closeout (2026-12-16)
- PR #83 merged from documentation-inclusive exact HEAD `5326136d1d5faf5d8f1350ea863ba567535a641b` as merge/main SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`.
- Exact PR-head CI `49700388420` and exact merge-SHA main CI `49700501973` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96.
- PR #83 diff: 12 files, 201 additions / 9 deletions; two runtime/test files, nine operating docs, and README dashboard. No unrelated production files or protected architecture boundaries changed.
- Pages artifact build/upload passed in `49700388537`, artifact `16955057391`; deploy skipped. Repository `has_pages=false`; no live Pages deployment. Physical TV/phone play remains unverified.
- Open PRs after merge: 0. The next main commit is a documentation-only closeout; its exact-main CI is a separate release check.

- v0.77 closes the visible active-player connectivity gap with one shared helper, one TV render integration test, and five state cases. Further automated test expansion is not the next priority; physical play is.


## v0.78 — verified handoff and dashboard drift correction (2026-12-16)
- Audit finding: the loop and nine operating records existed, but README's first-screen main SHA lagged the live main commit. Correct internal logs are insufficient if the user's first operational view is stale.
- Process correction: resolve docs from the live tree, paginate all Actions, verify exact current-main CI, reconcile README + all handoff docs, and supply a copy-ready next prompt with an explicit copy action in the user response.
- Measure this change by whether the next cycle starts from the correct SHA without a user correction and whether the next prompt is usable. Do not count documentation synchronization as gameplay progress.
- Product restraint: because Pages remains disabled and real TV/phone playthrough is unverified, next gameplay changes must wait for a concrete owner-observed issue rather than manufacturing test-only feature work.


- v0.78 correction validated: the README dashboard's incorrect CI URL was caught in final diff review, corrected on the PR branch, and the corrected exact PR-head CI passed before merge. This demonstrates why final diff review must check link targets, not only changed-file counts.
- The closeout is documentation/handoff reliability, not gameplay progress. The next product iteration remains gated on actual Pages/device evidence.
## v0.78 verified merge closeout (2026-12-16)
- PR #84 merged from exact reviewed HEAD `227058696e214633eaf62ff092741244adfb1f9c` as main merge SHA `57aaea41f12c10f615ce90e13f92e05cec24717d`.
- Exact PR-head CI `49704607496` passed; Pages artifact build/upload `49704607629` passed. Exact merge-SHA main CI `49704689850` passed.
- PR #84 changed 10 files (+73/-2): README dashboard plus all nine operating records. A final review caught and corrected a stale CI hyperlink before merge; the corrected exact-head CI passed.
- README links dynamically to the live main branch and separately identifies the v0.78 runtime merge baseline and documentation closeout checkpoint. Open PRs after merge: 0. Repository Pages remains disabled (`has_pages=false`); artifact generation is not live publication. Physical TV/phone LAN play remains unverified.
- No runtime/gameplay code, LAN authority/protocol, score authority, checkpoint/schema, legacy payload, append-only restore history, Reduced Motion, dependencies, paid services, or Pages settings were changed.


## v0.78 final dashboard audit checkpoint (2026-12-16)
- Dashboard semantics were corrected so the README links dynamically to live main and labels immutable SHAs as runtime-merge / docs-checkpoint records rather than pretending an earlier commit is the current branch HEAD.
- Verified baseline at this checkpoint: main `8b421e04dcf9d34752092d52db2b75549948ceb3`; exact-main CI `49705030870` passed; open PRs 0; Actions inventory total 1,270; repository Pages disabled (`has_pages=false`).
- PR #84 is merged; PR-head CI `49704607496`, Pages artifact workflow `49704607629`, runtime merge-SHA CI `49704689850`, and docs closeout CI `49704846373` passed.
- No runtime/gameplay changes were made. Real TV/phone LAN play remains unverified; Pages enablement remains owner-controlled. Next gameplay work is gated on actual LAN-01–LAN-12 results.


## v0.79 — correct the missing automatic deployment trigger
- Observation: the Pages workflow built pull requests and supported manual dispatch but had no `push` event, so an ordinary merge to `main` did not initiate publication even after Pages settings were enabled.
- Bounded fix: trigger builds on PRs and `main` pushes; permit deploy only for a `main` push or manual dispatch on `main`; keep Pages write and OIDC permissions in the deploy job.
- Regression protection: `server/pages-workflow.node.mjs` runs under the existing `node --test server/*.node.mjs` command and asserts the workflow contract without adding dependencies.
- Verification boundary: CI can verify workflow configuration and build/test code, but cannot enable repository Pages or prove the public URL, and it cannot replace LAN-01–LAN-12 physical-device testing.


## v0.79 — make the disabled Pages state non-failing
- Observation: after adding the missing `main` push trigger, the build and artifact upload passed but the deploy action failed with HTTP 404 because repository metadata said `has_pages=false`.
- Root cause was confirmed from the deploy job log and repository metadata, not inferred from the error alone.
- Bounded correction: add a read-only `pages-status` job; require `needs.pages-status.outputs.enabled == 'true'` for deploy. The main-push and manual-main paths remain intact; PRs remain build-only.
- Acceptance: when Pages is disabled, build/artifact succeed and deploy is skipped; when enabled, deploy runs and any real deployment error remains a failure. Verify both behavior branches where feasible without changing repository settings.


## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Main-push Pages run `49707555828` exposed the disabled-Pages 404 after a successful artifact upload.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall with preflight/build/artifact success and deploy skipped while `has_pages=false`.
- Current main `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone play remain unverified.
- No runtime/gameplay, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.80 — prevent unsupported gameplay iteration (2026-12-16)
- Observation: the 12-case LAN checklist is a procedure, not test evidence; all result cells remain blank. The Pages preflight and artifact build pass but deployment is skipped because `has_pages=false`.
- Improvement: refresh the README dashboard and nine operating records from live GitHub evidence; separate current-main CI, Pages preflight/build/artifact/deploy, historical Actions totals, and physical-device status.
- Stop condition: no runtime feature is justified until the owner supplies an observed LAN failure or concrete player-friction report. Do not treat automated tests as physical-device proof.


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

## v0.82 improvement-loop outcome (2026-12-16)
- **Observe:** current main and all operating evidence were rechecked; no owner-provided LAN defect was found.
- **Diagnose:** Pages remains disabled (`has_pages=false`); workflow builds and uploads but deploy is skipped. LAN-01–LAN-12 are procedures only, with blank result fields.
- **Improve:** corrected the live audit record and reconciled the full Actions inventory to 1,327 runs (CI 872 / Pages 455; success 579 / failure 163 / cancelled 585). Kept owner gates explicit rather than inventing a feature.
- **Implement:** documentation-only updates across README and nine canonical operating docs. No runtime or gameplay code changed.
- **Verify:** exact main CI 49711669323 passed; Pages workflow 49711669456 build/artifact passed and deploy skipped; open PR count 0 at audit baseline.
- **Record:** this v0.82 closeout is recorded here and in the other nine docs.
- **Next:** owner enables Pages and verifies its actual URL; owner runs LAN-01–LAN-12 and records results. Resume player-facing implementation only for a concrete observed issue.
- Protections unchanged: LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, free/local-only operation.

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
- Live main baseline confirmed as `5160e78a725e93b3876869b16759eba8656c7fe7`; exact-main CI [49929983772](https://github.com/UForPel/wii-party-home/actions/runs/49929983772) passed (dependency install, production build, and `npm test`).
- Pages workflow [49929983720](https://github.com/UForPel/wii-party-home/actions/runs/49929983720): preflight/build/artifact passed; deploy skipped. No public URL or deployment is verified.
- Open PRs: 0 at audit. No new owner LAN-result submission was found in the checked PR/issue records. Root `LAN_DEVICE_TEST_CHECKLIST.md` still has 12 unchecked result boxes and blank aggregate observations.
- A complete paginated Actions inventory could not be re-fetched through the available GitHub integration; only the exact-main CI and Pages run/job outcomes are asserted here.
- No physical failure is evidenced, so no gameplay/runtime change is justified. Preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.
- Documentation-only audit; Pages settings, local devices, external contacts, dependencies, paid services, and runtime behavior were not changed. Next owner actions: enable Pages and provide the real URL; complete LAN-01–LAN-12 with non-sensitive pass/fail/blocked/not-run outcomes.
