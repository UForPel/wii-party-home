## v0.81 — complete (documentation-only closeout)
- [x] Live main, README, nine operating docs, open PRs, full Actions inventory, and Pages state rechecked.
- [x] Corrected README's stale Actions inventory and current-main evidence.
- [x] Updated all nine operating documents with current owner gates and next handoff.
- [x] PR #88 merged as `90f5ca8a445c5bd70b86803738b18416bafc99c2`; exact PR-head CI 49711097967 passed.
- [x] Exact merge-SHA CI 49711231295 passed; Pages workflow 49711231280 passed preflight/build/artifact and skipped deploy.
- [ ] Owner enables Pages and verifies the actual public URL.
- [ ] Owner runs LAN-01–LAN-12 and records actual results.
- [ ] Runtime/gameplay improvements remain gated on a concrete observed player issue.

## v0.81 — live release gates and evidence (2026-12-16)
- [x] Rechecked main, README, all nine operating docs, open PRs, all 1,313 Actions runs across 14 pages, Pages metadata, and current-main workflows.
- [x] Exact-main CI 49709909577 passed on `e92b41da7e046760d5953d66ed1cbbdd82fb0530` (dependency install, production build, npm test).
- [x] Pages preflight/build/artifact 49709909535 passed; deploy skipped because `has_pages=false`.
- [x] Confirmed LAN-01–LAN-12 have no recorded physical-device results; no speculative gameplay change made.
- [ ] Owner enables Pages and verifies the actual public URL.
- [ ] Owner runs LAN-01–LAN-12 on trusted private LAN and records each outcome.
- [ ] Only after an observed player-facing issue, implement the smallest evidence-backed runtime improvement while preserving all authority, compatibility, history, accessibility, and free/local invariants.

## v0.67 — independent browser-profile reconnect verification (complete)
- [x] Two isolated browser-profile storage contexts and two mounted controller app roots in jsdom.
- [x] Distinct persistent controller IDs and initial per-connection `roster → joined` ordering.
- [x] Different point-in-time joined snapshots and subsequent roster convergence.
- [x] Live player-slot reassignment and UI projection from roster updates.
- [x] Concurrent reconnect with identity retention and stale turn-state clearing.
- [x] Strictly newer game-state revision accepted; older revision and superseded-socket callback ignored.
- [x] Exact PR-head CI `49510035155`: build, Vitest 19/19 files / 156/156 tests, Node 96/96.
- [x] PR #73 merged as `6e2d955785d15bf6b1d906f8ae969b7dd5500006`; exact merge-SHA CI `49510182366` passed.
- [x] Pages artifact build/upload `49510035144` passed; deploy skipped because `has_pages=false`.
- [ ] Physical-device and household Wi-Fi verification (unverified).

## v0.68 — deterministic three-profile reconnect interleavings (complete)
- [x] Three independent profile-storage contexts and three mounted controller app roots.
- [x] Initial per-connection `roster → joined` ordering and distinct point-in-time joined snapshots.
- [x] Three deterministic reconnect rounds with different close, open, and joined order permutations.
- [x] Stable participant IDs across repeated reconnects and reassignment across all three player slots.
- [x] Roster convergence and current-profile participant summary after each reconnect.
- [x] Accept strictly newer game revisions; reject stale revisions and superseded-socket callbacks.
- [x] Exact PR-head CI #730 / run `49541507689`: production build, Vitest 19/19 files / 157/157 tests, Node 96/96.
- [x] PR #74 merged as `70bf917c452870ff2568d708039ea37dd329f1fb`.
- [x] Exact merge-SHA CI #731 / run `49541719266` passed the same gates.
- [x] Pages artifact run `49541507801` passed build/upload; deploy skipped because `has_pages=false`.
- [x] All nine operating/reference documents updated; full diff review completed (10 files, 262 additions, 8 deletions).
- [x] Exact-main CI #732 / run `49542155274` passed on closeout SHA `a8ddc048f1790c390597ddf34f6afc99c563be32`: build, Vitest 19/19 / 157/157, Node 96/96.
- [ ] Physical-device and household Wi-Fi verification (unverified).

## v0.69 — complete a player-facing multiplayer bowling session (next)
- [ ] Review the real player journey from TV room creation through three controller joins, host player assignment, turn ownership, bowling input, final results, and rematch.
- [ ] Implement one concrete player-visible gap that prevents or weakens that complete session; do not add test-only work without a corresponding gameplay need.
- [ ] Preserve server-authoritative scoring, LAN permissions/protocol, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.
- [ ] Keep automated evidence, OS-host integration, and physical-device/household-Wi-Fi validation explicitly separate.

## v0.66 — concurrent multi-controller reconnect audit (complete)
- [x] Real OS child-process integration test for two simultaneous controller reconnects.
- [x] Preserve existing participant IDs and reassigned slots while a new identity takes only an unoccupied slot.
- [x] Verify `roster` then `joined` ordering and eventual roster convergence across concurrent joins.
- [x] Verify the next authoritative `game_state` revision reaches all controllers and stale revisions are rejected without broadcast.
- [x] Verify checkpointed slot ownership and session generations.
- [x] Exact PR-head CI `49506309993`: build, Vitest 19/19 files / 155/155 tests, Node 96/96.
- [x] PR #72 merged as `719bad0d043a9ee469e352bcc18b885a7ca41f1a`; exact merge-SHA CI `49506478237` passed.
- [ ] Physical-device and household Wi-Fi verification (unverified; separate evidence required).

## v0.67 — browser-level concurrent controller verification (next)
- [ ] Exercise two independent browser profiles reconnecting concurrently in the UI test harness.
- [ ] Verify per-socket joined snapshots converge through ordered roster updates without stale player-slot or game-state display.
- [ ] Keep production behavior unchanged unless a reproducible user-visible failure is found.


## v0.45 — process-boundary delivery recovery (complete)
- [x] Privacy-safe aggregate retry/ACK/recovery diagnostics; no identifiers or checkpoint payloads.
- [x] Actual OS child-process test for four bounded retries, retry exhaustion, pendingDelivery preservation, graceful shutdown, same-directory restart, exact TV ACK, and duplicate ACK idempotency.
- [x] Exact-head CI `49218264975`: build + Vitest 14/14 files / 101/101 tests + Node 95/95.
- [x] PR #51 merged as `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`; exact merge-SHA CI `49218428066` passed.
- [x] Nine operating/reference documents updated; docs commit CI `49218678104` passed.
- [ ] Live Pages deployment and physical-device verification (unverified; separate evidence required).

## v0.46 — bowling scorecard clarity and mobile usability (complete)
- [x] Responsive ten-frame score grid uses only authoritative BowlingState / scoreRolls values.
- [x] Strike, spare, open-frame, tenth-frame bonus marks and cumulative values remain projected without duplicating score calculations.
- [x] Explicit provisional-total / bonus-pending status, cleared when bonus deliveries settle.
- [x] Sticky player identity column during horizontal mobile scrolling; touch pan and existing keyboard navigation preserved.
- [x] Accessible score-total description and deterministic projection/UI regression tests.
- [x] Exact-head CI `49220005023`: build + Vitest 14/14 files / 103/103 tests + Node 95/95.
- [x] PR #52 merged as `c648149187e330890b8bb01d5381bac164e2e33b`; exact merge-SHA CI `49220127315` passed.
- [ ] Live Pages deployment and physical-device verification (unverified; separate evidence required).

## v0.47 — bowling match completion and results (next)
- [ ] Review complete-game state and present a clear per-player final-results summary with tie-aware ranking.
- [ ] Keep score display derived from BowlingState / existing engine output; do not add UI scoring rules.
- [ ] Preserve TV/controller turn authority, touch fallback, keyboard access, Reduced Motion, and LAN boundaries.
- [ ] Add deterministic projection and UI tests for ties, game completion, and multi-player results.

## v0.43 — TV replay, timeout, and session recovery
- [x] UI fake-socket transport reconnect after dropped acknowledgement; identical replay re-acks without a second state transition.
- [x] Real host-process timeout durability, graceful shutdown, same-directory restart replay, TV-only ACK, session generation increment, stale socket closure, and accepted generation-3 action.
- [x] Preserve schema-v1 bytes/copy-only backup, schema-v2 bowling, opaque unknown-game payload, and append-only restore-history bytes.
- [x] Exact PR-head CI `49197948919`: build + 14 Vitest files/101 tests + 92 Node tests passed.
- [x] PR #49 merged as `7934e5297314b7c7657ae0d5c9ac73370efb5473`.
- [ ] Post-merge CI `49198055154` is in progress.
- [ ] Pages live deployment and physical-device verification (no direct evidence; keep unverified).

## v0.43 — TV replay, timeout, and session recovery
- [x] UI fake-socket transport reconnect after dropped acknowledgement; exact state replay re-acks without a second state transition.
- [x] Real host-process test: acknowledgement timeout leaves pendingDelivery durable.
- [x] Real host-process test: graceful SIGTERM shutdown and same-directory restart retry.
- [x] Real host-process test: controller acknowledgement denied; reconnect increments server generation; old socket closes; accepted action records generation 3.
- [x] Preserve schema-v1 bytes/copy-only backup, schema-v2 bowling, opaque unknown-game payload, and append-only restore-history bytes.
- [x] Code HEAD `8568f3b4bd8999a4799ae6b970c1483ae935738f` exact-head CI `49197753176`: build + 14 Vitest files/101 tests + 92 Node tests passed.
- [ ] PR #49 merge and post-merge CI (pending).
- [ ] Pages live deployment and physical-device verification (not evidenced; keep unverified).

## v0.43 — TV replay, timeout, and session recovery
- [x] UI fake-socket reconnect after dropped acknowledgement; identical state replay re-acks without a second visible transition.
- [x] Real host-process test: TV acknowledgement timeout leaves pendingDelivery durable.
- [x] Real host-process test: graceful SIGTERM shutdown and same-directory restart retry.
- [x] Real host-process test: controller acknowledgement denied; reconnect advances session generation; old closed socket cannot submit; new generation is recorded.
- [x] Preserve schema-v2 bowling, opaque unknown-game payload, and append-only restore-history bytes; schema-v1/copy-only migration regression coverage remains unchanged.
- [ ] Exact-head CI, PR merge, and post-merge CI (pending at this document revision).
- [ ] Pages and physical device verification (separate owner/device evidence required; do not infer from CI).

# Roadmap

## v0.1 — Foundation
- [x] Public repository and operating documents
- [x] React + TypeScript + Vite scaffold
- [x] CI workflow definition
- [x] Ten-frame bowling rules and deterministic scoring tests
- [x] Separate TV and controller UI previews
- [x] Commit npm lockfileVersion 3 and verify npm ci in CI
- [ ] Confirm real Pages deployment URL and public response

## v0.2 — Local multiplayer
- [x] Optional PC/NAS static + WebSocket relay host
- [x] TV room creation and manual phone room-code join
- [x] Explicit separation of BroadcastChannel preview and LAN mode
- [x] Reconnect and bounded duplicate-event handling
- [x] Anonymous browser-profile controller identity and reconnect slot restoration
- [x] TV participant roster and connection status
- [x] Host-controlled player-slot assignment
- [x] Server-side active-turn, remaining-pin, duplicate, and pending-roll validation
- [x] Authoritative TV game-state synchronization to controllers
- [x] Unit tests for registry, client reconnect, identity, assignment, validation, sync, and checkpoint recovery
- [ ] QR pairing (optional)
- [ ] Verify LAN HTTP secure-context and motion permission constraints on physical devices
- [ ] Test on two or more physical devices and real TV browsers
- [ ] Measure reconnect, capacity, and latency on physical devices
- [x] Define versioned local checkpoint recovery, pending-roll replay, and corrupt-checkpoint quarantine
- [x] Add checkpoint and state-sync race tests
- [x] Add local checkpoint export/preview/import with checksum validation, format migration and rollback
- [x] Add per-room backup preview details and structured restore-conflict explanations
- [x] Add conservative stale-room cleanup and participant/slot collision tests
- [ ] Verify LAN host restart recovery on physical PC/NAS + TV + phone

## v0.3 — Remote/networked sessions
- [ ] Compare browser-native peer connectivity and free/local relay options
- [ ] Document privacy and availability limits
- [ ] No paid service dependency

## v1.0 — Party collection
- [ ] Bowling polish and animation
- [ ] Tennis / table tennis / racing prototypes
- [ ] TV compatibility matrix
- [ ] Accessibility and input calibration


- [x] Add room-selective LAN backup restore with confirmation plan, preservation of unselected rooms, and hash-chained restore history (CI verification pending)


- [x] Verify room-selective LAN restore, confirmation plan, preservation of unselected rooms, hash-chained restore history, and rollback verification (PR #10; CI 61/61)


- [x] Add read-only LAN restore history verification, interrupted `prepared` detection, and digest-bound unchanged-state reconciliation (PR pending; exact-head CI pending)


- [x] Add read-only LAN restore history verification, interrupted `prepared` detection, and digest-bound unchanged-state reconciliation (PR #12; exact-head CI 64/64; main CI passed)

- [x] Add real-process integration tests for LAN history/history:verify/recover CLI and digest-confirmed prepared reconciliation (PR pending)
- [x] Improve partial JSONL, duplicate/discontinuous sequence, previousDigest and recordDigest corruption diagnostics (PR pending)
- [x] Define permanent append-only history retention with separate-copy archival and no automatic pruning/compaction (PR pending)

- [x] Add real-process integration tests for LAN history/history:verify/recover CLI and digest-confirmed prepared reconciliation (PR #13; exact-head CI 68/68; merge CI passed)
- [x] Improve partial JSONL, duplicate/discontinuous sequence, previousDigest and recordDigest corruption diagnostics (PR #13 merged)
- [x] Define permanent append-only history retention with separate-copy archival and no automatic pruning/compaction (PR #13 merged)


## 2026-12-13 — Gameplay-first completion plan
The infrastructure foundation is substantially implemented, but the product is not complete. Prioritize visible playability over further infrastructure-only expansion.

### v0.25 — Bowling gameplay presentation (next implementation)
- [ ] Add a standards-based ten-frame score grid per player: roll marks, cumulative frame totals, tenth-frame bonus balls, and responsive TV layout.
- [ ] Add clear active-player/turn and game-complete presentation without relying on color alone.
- [ ] Add bowling-lane roll feedback with reduced-motion support; animation must not change authoritative scoring or network state.
- [ ] Add unit tests for score-grid projection and UI tests for strike, spare, open frame, tenth-frame bonus, multiple players, and completed game.
- Acceptance: all scoring presentation is derived from the existing deterministic BowlingState; no duplicate scoring engine; LAN and same-device behavior unchanged.

### v0.26 — Physical-device readiness (verification gate)
- [ ] Provide a concise repeatable LAN test checklist for PC/NAS host + TV browser + at least two phones.
- [ ] Verify same-origin LAN HTTP/WebSocket behavior, reconnect, host restart recovery, and controller slot restoration on real devices.
- [ ] Record device/browser model, OS/browser version, network topology, measured reconnect time, and failures without collecting personal identifiers.
- [ ] Keep motion optional and verify touch fallback when permission is denied or unavailable.
- Acceptance: report observed device results only; untested models remain explicitly unverified.

### v0.3 — Free/local session reliability
- [ ] Evaluate local network failure modes and security boundaries using the reference guide.
- [ ] Document room-code threat model, trusted-LAN assumptions, and practical host lifecycle.
- [ ] Keep remote-play ideas experimental until a genuinely free, safe, low-friction transport is demonstrated.
- Acceptance: no paid service, secret, public unauthenticated exposure, or unsupported compatibility claim.

### v1.0 — Party collection
- [ ] Finish bowling interaction, accessibility, calibration, and TV/phone responsive layouts.
- [ ] Prototype original tennis/table-tennis and racing games only after the bowling vertical slice passes its acceptance criteria.
- [ ] Maintain a device compatibility matrix and game-specific regression suite.
- Acceptance: each game has independently tested rules, input, turn flow, scoring, reset/replay, and TV/controller UX.

### Priority rule
Do not expand networking or add another game while a core bowling UX or safety defect blocks a complete round. Prefer one small, independently testable PR per cycle. See [REFERENCE_GUIDE.md](REFERENCE_GUIDE.md) for browser, accessibility, security, and test references.


## 2026-12-13 — Planning/reference milestone merged
- [x] Gameplay-first roadmap and acceptance gates recorded in PR #14.
- [x] Stable browser, accessibility, WebSocket security, test, and Pages reference guide added in PR #14.
- [ ] v0.25 score-grid implementation remains the next code milestone; documentation completion does not mark gameplay completion.


## v0.25 implementation update — 2026-12-13
- [x] Add a display-only per-player ten-frame scorecard projection from existing BowlingState.
- [x] Show roll marks for strike, spare, open-frame, zero-pin, and tenth-frame bonus balls.
- [x] Show settled cumulative totals using the existing `scoreRolls` authority; do not duplicate scoring rules.
- [x] Replace total-only TV score cards with responsive semantic score table and horizontal scrolling on narrow screens.
- [x] Add active player/frame and game-complete status; add presentation-only roll motion with reduced-motion fallback.
- [x] Add deterministic scorecard projection and TV UI regression tests.
- [ ] Complete exact-head PR CI, Pages artifact build, review, merge, and post-merge main CI.
- [ ] Complete real TV + at least two smartphone LAN verification; automated browser tests do not satisfy this gate.


## v0.25 — bowling scorecard (merged 2026-12-13)
- [x] Display-only ten-frame scorecard projection from `BowlingState`.
- [x] Strike, spare, open/zero, and tenth-frame bonus marks.
- [x] Settled cumulative frame scores and final player totals using existing `scoreRolls`.
- [x] Responsive TV score table and narrow-screen horizontal scrolling.
- [x] Active player/frame and completed-game presentation.
- [x] Presentation-only roll animation with reduced-motion support.
- [x] Scorecard unit tests and TV UI regression tests.
- [x] PR #15 merged; exact-head CI `49051001877`, Pages artifact `49051001866`, and post-merge main CI `49051048297` succeeded.
- [ ] v0.26: record actual PC/NAS + TV browser + two-phone LAN verification; no CI-only compatibility claims.
- [ ] Continue lane/pinfall visual feedback and multi-player/final-state UI coverage after device-test plan is ready.


## 2026-12-13 — Autonomous improvement and conversation-record policy
### Operating-system improvement (ongoing, every cycle)
- [ ] Record material conversation decisions in the appropriate docs; never archive full chats or personal information.
- [ ] Recheck live main SHA, open PRs, available Actions history, and operating/reference docs before selecting work.
- [ ] Maintain a compact evidence-based quality record: tests/build, exact-head CI, failure/retry count, regression coverage, repeated steps removed, and unresolved risks.
- [ ] Prefer one coherent documentation commit per cycle to avoid serial CI churn; batch related append-only doc updates atomically where possible.
- [ ] Improve the next task based on observed defects and product priorities; preserve free/local architecture and all security/state/history invariants.
- [ ] Keep physical-device and live-deployment claims separate from automated CI/artifact evidence.


## v0.26 — LAN readiness checklist and bowling presentation (2026-12-13)
### v0.26 — LAN readiness and bowling feedback
- [x] Add an owner-run PC/NAS + TV browser + two-phone LAN verification checklist with privacy-safe result fields.
- [x] Document host startup, controller join, turn authorization, reconnect, host restart recovery, read-only checkpoint/history verification, preview scope, motion fallback, and reduced-motion checks.
- [x] Expand UI regression tests for multiplayer turn changes, scorecard total updates, tenth-frame spare bonus deliveries, and completed-game state.
- [x] Add presentation-only pinfall feedback with reduced-motion suppression; do not change score, turn, LAN, or checkpoint authority.
- [x] PR #16 merged; exact-head CI `49052145241` passed (33 Vitest + 44 Node tests); Pages artifact `49052145257` succeeded with deploy skipped; post-merge main CI `49052191343` passed.
- [ ] Owner-run physical PC/NAS + TV + two-phone verification. Do not claim device compatibility until results are recorded.
- [ ] Live Pages deployment remains a separate, unverified delivery item.

### v0.27 — Bowling interaction polish
- [ ] Add explicit strike/spare/open-frame feedback and accessible non-motion status cues.
- [ ] Verify that reduced-motion mode preserves all gameplay information without relying on animation.
- [ ] Review and address CI action runtime deprecation warnings when a compatible, tested action upgrade is available.
- [ ] Keep the v0.26 physical-device checklist pending; do not substitute automated tests for hardware evidence.

## v0.27 — Bowling feedback and accessibility
- [x] Add explicit strike/spare/open-frame/tenth-frame bonus outcome text.
- [x] Keep outcome information visible without animation and preserve reduced-motion score/turn context.
- [x] Add UI regressions for outcome feedback and reduced-motion behavior.
- [x] Migrate workflow actions to verified Node 24-compatible releases without changing the app's Node 22 build target.
- [ ] Recheck physical PC/NAS + TV + phone behavior only through owner-run checklist; do not infer from CI.
- [ ] Revisit Pages activation only when a free, permitted repository-level path exists; artifact success is not deployment.


## v0.27 acceptance evidence
- PR #17 merged as `4cae1298af4dd2b055f795b7c591ddf734817350`.
- Exact PR HEAD CI `49054748862` passed 35 Vitest + 44 Node tests; Pages artifact `49054748196` uploaded successfully, deploy skipped for pull_request.
- Post-merge main CI `49054813225` passed. Live Pages and physical-device compatibility remain unverified.


## 2026-12-13 — v0.28 progress visibility and next-cycle reliability
### v0.28 — Bowling UX + project progress dashboard (issue #18)
- [ ] Explain tenth-frame strike/spare bonus deliveries and remaining bonus balls from authoritative BowlingState presentation.
- [ ] Add keyboard navigation and screen-reader semantics for the scorecard, with visible focus and restrained live announcements.
- [ ] Add UI/accessibility regression tests for tenth-frame bonuses, focus/navigation, and announcements.
- [ ] Define weighted milestone acceptance criteria and complete / in-progress / blocked / unverified states before displaying a numeric progress percentage.
- [ ] Add ETA ranges with assumptions and confidence; separate code completion from hardware verification and Pages activation.
- [ ] Add live status dashboard and next-action links to README; keep BUTTONS_AND_ACTIONS synchronized.
- Acceptance: do not change src/game/bowling.ts / scoreRolls, LAN authorization, BroadcastChannel boundary, checkpoints, append-only restore history, or free/local architecture. Exact-head CI, artifact build, live deployment, and physical-device checks are separate evidence gates.
- Progress percentages require explicit weights and evidence; otherwise report milestone counts/status. ETA is a range, not a guarantee. Every report must include an actionable next-development button.


## v0.28 — Bonus guidance, accessibility, and progress dashboard
- [x] Tenth-frame guidance for strike/spare bonus deliveries, projected from BowlingState.
- [x] Correctly distinguish a second strike after a tenth-frame first-ball strike from a spare.
- [x] Keyboard-operable scorecard region with arrow/Home/End navigation and screen-reader instructions/labels.
- [x] Regression tests for tenth-frame bonus paths and accessible scorecard semantics (CI pending).
- [x] Weighted 100-point project criteria, README progress dashboard, and explicit ETA assumptions.
- [ ] Exact feature-head CI and Pages artifact verification.
- [ ] Review and merge only after exact-head checks pass.
- [ ] Post-merge main CI; verify live Pages setting/deployment independently.
- Remaining project scope: original additional party games (15 points), Pages public deployment (5 points), physical TV + PC/NAS + two-phone validation (5 points), and v0.28 exact-head verification (10 points).


## v0.28 — Bonus guidance, accessibility, and progress dashboard (implementation complete)
- [x] Tenth-frame strike/spare bonus guidance projected from BowlingState.
- [x] Correctly distinguish consecutive tenth-frame strikes, first/second strike bonus deliveries, and spare bonus delivery.
- [x] Keyboard-operable scorecard region with ArrowLeft/ArrowRight/Home/End navigation.
- [x] Screen-reader instructions, table caption, current player/frame semantics, and spoken roll-mark labels.
- [x] Regression coverage for strike/spare bonus paths and scorecard accessibility.
- [x] Weighted 100-point project criteria and README dashboard; verified completed weight 75/100.
- [x] Exact-head CI `49060627397`: build + 44 Vitest + 44 Node tests passed.
- [x] Pages artifact run `49060627362` uploaded artifact `16653098290`; deployment skipped for pull_request.
- [ ] Merge PR #19 after final diff/check review; verify post-merge main CI.
- [ ] Live Pages enablement/deployment and physical TV + PC/NAS + two-phone test remain separate, unverified tasks.
- Remaining project scope: original additional games (15 points), Pages deployment (5 points), physical device validation (5 points).


## v0.28 — Complete and merged
- [x] Tenth-frame strike/spare bonus guidance and corrected second-strike/bonus feedback.
- [x] Keyboard and screen-reader scorecard accessibility, with regression tests.
- [x] Weighted progress dashboard and ETA assumptions in README.
- [x] Exact-head PR CI 49060891956 passed (44 Vitest + 44 Node); Pages artifact 16653942066 uploaded.
- [x] PR #19 merged as 966c1e0905e4390890ed0f6c78490c4f7a1b5673; post-merge main CI 49060949334 passed.
- [ ] Live Pages activation/deployment (blocked/not verified) and physical TV + PC/NAS + two-phone test (unverified).

## v0.29 — Pattern Recall (Issue #20)
- [ ] Define and test a deterministic, separate memory-sequence game engine and scoring model.
- [ ] Add TV presentation and accessible phone controller with keyboard/touch support, shape/text cues, and reduced motion.
- [ ] Begin with explicit local preview; review LAN authorization, state sync, replay, checkpoint, and recovery boundaries before considering LAN support.
- [ ] Add UI/engine regression tests and update weighted progress only after exact-head CI passes.


## v0.29 — Pattern Recall (Issue #20), implementation under verification
- [x] Add a separate seeded deterministic engine with explicit phase, turn, round, and scoring transitions.
- [x] Add tests for deterministic generation, valid/invalid transitions, player ownership, scoring, round completion, and sequence bounds.
- [x] Add TV presentation and phone-sized controller route with touch buttons and keyboard 1–4.
- [x] Provide shape glyphs and letter/text names in addition to color; keep outcome and progress in semantic status text.
- [x] Add reduced-motion CSS and same-device-only preview messaging; keep LAN disconnected.
- [x] Add route integration tests.
- [ ] Exact-head PR CI and Pages artifact verification.
- [ ] After CI, update weighted progress with verified evidence; review LAN authorization/revision/deduplication/checkpoint/recovery separately before any LAN integration.
- [ ] Live Pages deployment and physical-device compatibility remain separate unverified gates.


## v0.29 — Pattern Recall verified
- [x] Deterministic independent engine and explicit phase/turn/round/scoring tests.
- [x] TV + phone-sized controller routes with touch and keyboard controls.
- [x] Shape, letter, and text cues; persistent semantic feedback; reduced-motion support.
- [x] Same-device preview only; no LAN protocol changes.
- [x] Exact feature-head CI 49077680912 passed: production build, 10 Vitest files / 61 tests, Node 44/44.
- [x] Pages artifact 16660484409 uploaded; PR deploy skipped and live Pages remains unverified.
- [x] PR #20 merged as `f344e6abd9bffcbe1437d51059ff1068d7976446`; post-merge main CI 49077920107 passed.
- [ ] Live Pages deployment (5 points blocked/unverified) and physical-device validation (5 points unverified).

## v0.30 — LAN authority and recovery review (Issue #21)
- [ ] Review TV-authoritative turn ownership, controller permissions, duplicate IDs, monotonic revisions, and stale-state rejection.
- [ ] Design and test deterministic replay, reconnect, pending-action checkpoint/outbox, and acknowledgement/recovery before any LAN connection.
- [ ] Preserve bowling scoring, checkpoint semantics, and append-only restore history; keep same-device preview if safety cannot be proven.


## v0.29 — Pattern Recall merged
- [x] Separate deterministic engine, state transitions, turn ownership, round progression, and scoring tests.
- [x] TV and phone-sized controller views with touch, keyboard, shape/text cues, and reduced-motion support.
- [x] Same-device preview only; LAN integration deferred.
- [x] Exact PR HEAD CI 49077838201 passed (61 Vitest + 44 Node tests; production build passed).
- [x] Pages artifact 16661041362 uploaded; PR deploy skipped.
- [x] PR #20 merged as `f344e6abd9bffcbe1437d51059ff1068d7976446`; post-merge main CI 49077920107 passed.
- [ ] Live Pages deployment (5 points blocked/unverified) and physical-device validation (5 points unverified).

## v0.30 — LAN authority and recovery review (Issue #21)
- [ ] Review existing TV-authoritative permissions, turn ownership, duplicate IDs, revisions/state sync, checkpoint/outbox, and recovery.
- [ ] Add deterministic replay/reconnect/stale-state/out-of-turn/overlap/pending-action recovery tests before any LAN connection.
- [ ] Preserve bowling scoring authority, checkpoint semantics, and append-only restore history; retain same-device preview if safe integration cannot be proven.


## v0.30 — Pattern Recall LAN boundary review
- [x] Trace TV role, room pairing, controller identity, turn/slot ownership, rate/payload limits, duplicate cache, revision checks, pending-roll outbox, reconnect, checkpoint schema, and restore-history boundaries.
- [x] Document threat/boundary matrix and decision to keep Pattern Recall off LAN until a versioned multi-game protocol and authentication review exist.
- [x] Add a pure Pattern Recall authority reducer with deterministic replay, expected revision, actor/slot checks, duplicate fingerprint, one pending action, reconnect snapshot, and pending-action recovery.
- [ ] Exact-head CI and Pages artifact verification.
- [ ] Real host/checkpoint crash-boundary integration remains a separate future gate; no LAN integration in this issue.
- [ ] Live Pages and physical device verification remain separate unverified gates.


## v0.30 PR #22 verification checkpoint
- [x] Implementation HEAD `ff32256bb37cdf8e00dbd99d22352a96b696fe56` passed CI 49079738764 (production build, Vitest 71/71, Node 44/44).
- [x] Pages artifact 16661489049 uploaded by run 49079866793; PR deploy skipped.
- [ ] Latest documentation HEAD `7c64d46e890245a79d7bb0d415a00bcc6a3ce901` exact-head CI 49079973811 is pending with no jobs yet. Do not merge until this exact HEAD has a successful CI.


## v0.30 exact verification gate — final status
- [x] Implementation HEAD CI 49079738764 passed (71 Vitest + 44 Node; production build passed).
- [x] Pages artifact 16660988740 uploaded; PR deploy skipped; repo Pages disabled (`has_pages=false`).
- [ ] Latest PR head CI 49080012245 pending with zero jobs. An older run 49079827142 is still in_progress with no steps; do not merge until the latest exact HEAD is green.


## v0.31 — Multi-game checkpoint and LAN trust contract (Issue #23)
- [x] Define v1 preservation and explicit copy-only schema-v2 checksummed multi-game envelope.
- [x] Preserve legacy seenEvents as opaque IDs where fingerprint/revision metadata is unavailable.
- [x] Define TV host credential and strict WebSocket Origin policy.
- [x] Define server-membership-derived actor identity contract.
- [x] Define persist/apply/commit-persist/broadcast/ack ordering and crash replay policy.
- [x] Add isolated Node contract regression tests.
- [ ] Exact-head CI must pass before considering design tests accepted.
- [ ] Future separate gate: real RoomRegistry/host integration and durable filesystem crash tests; only then consider LAN enablement. Pattern Recall remains disconnected.


## v0.31 — Multi-game checkpoint and LAN trust contract — verified
- [x] Preserve bowling schema-v1 and define explicit checksummed schema-v2 multi-game envelope.
- [x] Preserve legacy v1 seenEvents opaquely, including pending roll ID overlap.
- [x] Define TV credential, strict WebSocket Origin, and membership-derived actor identity contracts.
- [x] Define durable outbox ordering and crash/reconnect replay behavior.
- [x] Exact PR HEAD CI `49105358877`: build + 71 Vitest tests / 11 files + Node 55/55 passed.
- [x] Pages artifact `16671744384` uploaded; PR deployment skipped, live Pages unverified.
- [x] PR #25 merged as `371b42b059490bf10e807dc3c381f4b3b8623aa8`; post-merge main CI `49105439335` passed.
- [ ] Actual host integration, dual-reader/opt-in v2 writer, crash-fsync tests, and process lock remain in [Issue #26](https://github.com/UForPel/wii-party-home/issues/26). Pattern Recall LAN remains disabled.


## v0.32 — Issue #26 real LAN host integration
- [x] Add ephemeral TV bootstrap credential and strict exact WebSocket Origin enforcement to the actual host transport.
- [x] Derive controller actor identity/slot/room from server membership and validate reconnect generations.
- [x] Add actual HTTP/WebSocket tests for Origin, credential, duplicate TV, reconnect, spoofed identity, and disabled Pattern Recall actions.
- [x] Add exclusive checkpoint-directory process lock with fail-closed contention and manual stale-lock recovery.
- [x] Add dual v1/v2 checkpoint read; explicit opt-in v1 migration with exact source digest/byte backup; v2 bowling writes preserve other games; reject v1 downgrade.
- [x] Add filesystem-backed outbox crash/replay tests and restore-history byte-preservation checks.
- [ ] Final exact-head PR CI and Pages artifact workflow.
- [ ] Review final diff, merge only after exact-head checks pass, then verify post-merge main CI.
- [ ] Keep Pattern Recall LAN disabled until a separately reviewed end-to-end Pattern Recall action adapter passes real host tests.
- [ ] Live Pages deployment and physical-device validation remain separate evidence gates.


### v0.32 corrective gates
- [x] Bind the ephemeral TV credential to one active room across reconnect; release only on explicit room close.
- [x] Roll back the complete event-ID cache and controller membership slot when persistence fails.
- [x] Reject lossy v1 migration when unknown legacy fields are present.
- [ ] Run exact-head CI and Pages artifact on the final replacement PR HEAD; the prior artifact is from an intermediate HEAD only.


### Pattern Recall LAN enablement remains gated
- [x] Wire the outbox adapter into the actual WebSocket host behind a default-off production flag.
- [x] Test membership-derived action staging, pending persist, deterministic apply, committed persist, broadcast/ack order, crash recovery, and reconnect replay with a test-only reducer.
- [ ] Integrate and validate the actual Pattern Recall game-engine reducer and client state protocol. Keep production `enabled: false` until this is complete and exact-head CI passes.


### Final exact-head regression corrections
- [x] Reject wildcard Origin patterns.
- [x] Verify reconnect session generations from actual forwarded WebSocket actions and cover stale-close behavior with direct RoomRegistry peers.
- [x] Make reconnect/outbox tests robust to roster/join frame ordering and await teardown.
- [ ] Fresh exact-head CI and Pages artifact on replacement verification PR.


### Test harness stability
- [x] Buffer WebSocket integration frames per socket to prevent lost roster/join/ack messages between awaits.
- [ ] Run a fresh exact-head CI and Pages artifact on the corrected verification branch.


## v0.32 — Issue #26 infrastructure merge verified
- [x] Actual host TV bootstrap credential and room binding.
- [x] Exact WebSocket Origin enforcement and membership-derived actor/session generation.
- [x] Exclusive checkpoint-directory lock with fail-closed contention.
- [x] v1/v2 dual reader, digest-verified copy-only migration, exact v1 backup, v2 bowling merge preservation, and downgrade/lossy-field rejection.
- [x] PatternRecallOutbox host transport behind production-disabled gate; crash/reconnect tests with injected deterministic reducer.
- [x] Exact-head CI `49110048038`: build + 11 Vitest files + Node 72/72.
- [x] Pages artifact `16674188840` uploaded; deploy skipped.
- [x] PR #31 merged as `ae5f561e77980829c62f9c905d89e5854fc12f93`; post-merge main CI `49110196161` passed.
- [ ] Actual Pattern Recall game-engine reducer, client state protocol, and parity/state validation. Keep production LAN disabled until complete.
- [ ] Live Pages deployment and physical-device validation remain separate gates.


## v0.33 — Real Pattern Recall reducer and state protocol
- [x] Replace test-injected reducer with the shipped Pattern Recall engine reducer in the LAN outbox.
- [x] Validate Pattern Recall runtime state/action schema and pending action turn/revision provenance.
- [x] Bind actor/player slot to server-side RoomRegistry membership; reject client identity overrides and event-ID fingerprint conflicts.
- [x] Define shared client/server action, state, acknowledgement, and revision protocol.
- [x] Broadcast committed Pattern Recall state to all room members.
- [x] Add real WebSocket/RoomRegistry crash and reconnect tests across pending persist, apply, committed persist, broadcast, and ack.
- [x] Assert bowling v2 game data and append-only restore-history bytes are preserved.
- [ ] Exact-head PR CI and Pages artifact workflow verification.
- [ ] Complete the actual LAN WebSocket connection flow in the Pattern Recall TV/controller UI; keep production enabled false until this is complete.
- [ ] Live Pages deployment and physical-device validation remain separate.


### v0.33 code verification update
- [x] Code HEAD 719521582eba750b38dffaaaed5299aa5deec461 — CI 49112795651 passed (build, Vitest 73/73 across 12 files, Node 77/77).
- [x] Pages artifact 16674929226 uploaded by 49112795647 (86,506 bytes; SHA-256 7add337bd06de7a91b7f2eb8576b8cac952acf5d502f55613e17de8c351c3d7a); deploy skipped.
- [ ] Reverify exact-head CI after the current docs-only commits.
- [ ] Finish LAN WebSocket connection UI and browser tests; do not enable Pattern Recall LAN yet.
- [ ] Live Pages deployment and physical-device validation remain separate.


## v0.33 merged
- [x] PR #32 merged as 63353f7e202df045d7b3b656cae31edbd69bc4ad.
- [x] Exact PR-head CI 49112974017 and post-merge main CI 49113093224 passed.
- [x] Pages artifact 16675867182 uploaded; deploy skipped.
- [ ] v0.34: finish Pattern Recall TV/controller LAN WebSocket connection UI and browser-level reconnect/state tests. Keep production disabled until complete.
- [ ] Live Pages deployment and physical PC/NAS/TV/phone validation remain separate gates.


## v0.34 Pattern Recall LAN
- [x] TV/controller LAN WebSocket UI and typed protocol integration.
- [x] Server-authoritative scoring/reducer; expectedRevision stale-action rejection; monotonic state application.
- [x] Event ID + original revision replay after reconnect; acknowledgement and pending-action gating.
- [x] Host-only durable v2 room initialization; schema-v1 implicit migration refused; v2 bowling/history preserved in regression tests.
- [x] Browser integration and real WebSocket/RoomRegistry initialization tests.
- [x] Code HEAD 972bdd8 CI 49114977018 passed: Vitest 77/77, Node 80/80; Pages artifact 16676985744 uploaded, deploy skipped.
- [ ] Run exact-head CI for the subsequent host enablement and docs updates before merge.
- [ ] Live Pages deployment and physical PC/NAS/TV/phone validation remain separate and unverified.


## v0.34 complete
- [x] PR #33 merged as 1f08835cef64ab1edda2a5c57b828157013baa12.
- [x] Final PR exact-head CI 49115192115 passed: build, Vitest 77/77, Node 80/80.
- [x] Post-merge main CI 49115281405 passed: build, Vitest 77/77, Node 80/80.
- [x] Pages artifact 16676990966 uploaded; deploy skipped.
- [x] PatternRecallOutbox enabled after final exact-head CI; schema-v1 auto-migration remains fail-closed.
- [ ] v0.35: add multi-controller player-slot assignment UX and real browser reconnect/replay against a local host process; keep physical device testing as a separately reported manual gate.
- [ ] Live Pages deployment and physical PC/NAS/TV/phone validation remain separate and unverified.


- [x] Close Issue #26 after exact-head, post-merge, and documentation CI all passed (49115192115, 49115281405, 49115420429).

## v0.35 — multiplayer identity and recovery gate
- Complete explicit TV-controlled mapping from connected controller identities to Pattern Recall player slots.
- Validate two-player turn transitions and deny unassigned, duplicate, out-of-turn, stale-revision, and stale-session actions.
- Exercise reconnect and full host-process restart against a real WebSocket server and filesystem-backed checkpoint; preserve pending event IDs and revision provenance.
- Keep browser clients input-only and the host-side reducer authoritative for scoring.
- Preserve schema-v1 bytes, schema-v2 bowling entries, and append-only restore history.
- Separate CI, Pages artifact generation, live Pages deployment, and physical-device validation in the acceptance record.

## v0.35 acceptance complete
- Merged PR #34; exact PR-head and post-merge main CI passed.
- Explicit TV-owned Pattern Recall identity assignment, two-player turns, stale-session rejection, reconnect, and host restart pending-outbox replay are implemented and covered by real WebSocket integration tests.
- Schema-v1 byte preservation, schema-v2 bowling records, and append-only restore history remain regression gates.
- Next: [v0.36 Issue #35 — assignment lifecycle and recovery UI](https://github.com/UForPel/wii-party-home/issues/35).


## v0.36 — Pattern Recall assignment lifecycle
- [x] Add a durable TV-only command to explicitly release a known controller identity's player assignment, including a disconnected identity.
- [x] Add server WebSocket routing and TV UI controls for reassignment/release; display disconnected and newly unassigned identities distinctly.
- [x] Reject occupied-slot reassignment; do not silently steal a slot or transfer identity ownership.
- [x] Add server regression coverage for unassignment, disconnected identity cleanup, reassignment, and preservation of game history/bowling data.
- [x] Add UI-level regression coverage for TV assignment, explicit release, and reassignment states.
- [ ] Pass exact PR-head CI, review diff, merge within authorized safeguards, and pass post-merge main CI.
- [ ] Keep live Pages activation and physical PC/NAS/TV/phone tests as separate unverified gates.

- [x] Exact PR HEAD `7864b50326d241223c79791b2877655eb09f700e` passed CI `49173767973` (build, Vitest 77/77, Node 83/83); Pages artifact `16701640647` uploaded, deploy skipped.
- [x] PR #36 merged as `9b1f323dd02968e00fdae51ac3d3749414d59161`; Issue #35 closed.
- [x] Post-merge main CI `49173999504` passed on the exact merge commit (build, Vitest 77/77, Node 83/83).


## v0.36 closeout
- [x] PR #36 merged; explicit reassignment/unassignment lifecycle and recovery UI are in main.
- [x] Exact PR-head CI and post-merge main CI passed: 12 Vitest files / 77 tests, Node 83/83.
- [x] Pages artifact uploaded; live deployment remains blocked because Pages is disabled.
- [ ] Owner-run PC/NAS + TV + two-phone LAN test remains outstanding.
- Next: inspect the first-run user journey and choose one evidence-backed player-facing usability improvement.


## v0.37 — Pattern Recall quick join (merged)
- [x] Carry the active Pattern Recall room code in the TV's controller invite link.
- [x] Accept only valid 4–8 character room codes from the `room` query parameter; ignore malformed values.
- [x] Auto-select LAN mode, prefill the room code, and connect when a phone opens a valid invite.
- [x] Add UI/WebSocket integration coverage for invite → auto-join → explicit TV assignment → server-authoritative play.
- [x] Exact PR-head CI `49174812779` passed (build, Vitest 77/77, Node 83/83).
- [x] PR #37 merged as `c0b6c2dec00ec7f0c5dd6704dded6919a0402972`; post-merge main CI `49174883204` passed.
- [x] Pages artifact uploaded; deploy skipped because Pages is disabled.
- [ ] QR-based phone handoff and dependable host-address presentation.
- [ ] Owner-run PC/NAS + TV + two-phone LAN test remains outstanding.
- Do not treat room code as authentication or weaken TV-owned player assignment.



## v0.38 — verified local LAN origins and offline QR pairing (merged)
- [x] Discover host-local non-internal RFC1918 IPv4 interface addresses; add exact origins to the default WebSocket Origin allowlist.
- [x] Print interface-labelled address candidates and expose read-only `/api/lan-info` without credentials or checkpoint content.
- [x] Generate Pattern Recall QR SVG locally from selected allowlisted local origin + valid room code; no external QR service/CDN/API.
- [x] Reject loopback/public/wildcard origins, malformed room/origin, duplicate/extra invite parameters; show manual fallback when no verified origin/QR is available.
- [x] Invalidate stale controller invite after explicit room close; retain existing checkpoint restore and reconnect behavior.
- [x] Exact PR-head CI `49178101931` passed (build, Vitest 83/83, Node 87/87); PR #38 merged as `152f08522548ac1690f1c3087e03dd3b9073b48a`.
- [x] Post-merge main CI `49178179659` passed; Pages artifact uploaded, deployment skipped because Pages is disabled.
- [ ] Owner-run PC/NAS + TV + two-phone test: choose the correct same-Wi-Fi interface, scan QR, join, assign player, play, close room, and verify stale invite rejection.
- Next: guided local connection diagnostics for wrong interface, blocked WebSocket, stale invite, host restart, and reconnect.


## v0.39 — read-only LAN connection diagnostics (merged)
- [x] Probe only the existing same-origin read-only `GET /api/lan-info` endpoint from the phone controller.
- [x] Compare the current browser origin against server-reported allowlisted origins; display only exact host-reported shareable local origins and interface labels.
- [x] Distinguish stale/closed invite, malformed room code, duplicate browser identity, room-full rejection, unavailable host HTTP endpoint, unlisted origin, and WebSocket upgrade/reachability failure.
- [x] Report successful controller rejoin after a host restart using non-sensitive `recoveryStatus` metadata.
- [x] Add pure diagnostic tests, UI tests for origin mismatch/stale invite/HTTP probe failure/restore status, and real WebSocket restored-room test.
- [x] Exact PR-head CI `49181008405` and post-merge main CI `49181091776` passed: Vitest 94/94, Node 88/88.
- [x] PR #40 merged as `208ee4c6cd8b08b2369293fb1e2ad630dbe24b48`.
- [ ] Owner-run PC/NAS + TV + two-phone test: wrong Wi-Fi interface, blocked WebSocket, room close/stale invite, host restart and reconnect.
- [ ] GitHub Pages live deployment remains blocked while `has_pages=false`.
- Next: TV-side local host readiness diagnostics that remain read-only and expose no credentials/checkpoint data.


## 2026-12-14 — v0.39 LAN diagnostics software acceptance
- [x] Add phone-side read-only diagnostics for exact origin mismatch, unavailable host HTTP probe, WebSocket reconnect/upgrade failure, stale/closed room, duplicate controller, room capacity, and restored-room reconnect.
- [x] Add TV-side read-only diagnostics for host-reported allowlisted origins/interface labels and rotated TV credential guidance without exposing the credential.
- [x] Keep QR selection gated on host-reported shareable origins and Pattern Recall initialization.
- [x] Exact PR #41 HEAD CI passed: build, Vitest 14 files / 97 tests, Node 88/88; post-merge main CI passed on merge SHA.
- [x] Keep mock UI tests separate from existing real WebSocket host-restart/rejoin integration coverage.
- [ ] Physical PC/NAS + TV + two-phone LAN verification: wrong Wi-Fi interface, blocked WebSocket, room closed/stale invite, host restart, controller reconnect.
- [ ] GitHub Pages live deployment remains disabled (`has_pages=false`); artifact upload is not deployment.
- Next software improvement: malformed host-reported origin entries must be ignored individually rather than causing the complete origin response to be treated as unavailable. Add malformed-entry UI regression and real-host HTTP/WebSocket diagnostics tests.


## v0.39 — malformed LAN origin isolation (PR #42 merged)
- [x] Parse each `/api/lan-info` origin entry independently; malformed, noncanonical, path-bearing, duplicate, and incomplete entries cannot discard valid host-reported candidates.
- [x] Reuse the parser for TV and phone diagnostics; keep QR candidates restricted to shareable local origins.
- [x] Add unit and TV UI regression coverage for malformed entries alongside valid interface candidates.
- [x] Exact PR-head CI `49182019446` and post-merge main CI `49182084740` passed: Vitest 99/99, Node 88/88.
- [x] PR #42 merged as `8d4c8c19661746e452111f2a1d8f609f17724658`.
- [ ] Add real temporary-loopback host process integration tests for HTTP `/api/lan-info` and WebSocket Origin/restart/reconnect; keep separate from UI fake sockets.
- [ ] Owner-run PC/NAS + TV + two-phone LAN verification remains outstanding.
- [ ] GitHub Pages live deployment remains disabled (`has_pages=false`).


## v0.40 — real host diagnostics integration (merged)
- [x] Add actual LAN host process integration tests in a separate Node test file; bind loopback only and use a temporary port/data directory.
- [x] Verify real `GET /api/lan-info` headers and allowlisted origin metadata.
- [x] Verify diagnostics response contains no TV credential, checkpoint contents, participant/controller identity/session details, event ID, or outbox fields.
- [x] Verify actual WebSocket upgrade accepts the exact configured Origin and rejects unlisted or absent Origin.
- [x] Keep fake WebSocket UI tests, real host-process integration, and lower-level WebSocket/RoomRegistry tests distinct.
- [x] Exact PR #43 HEAD CI [49183863555](https://github.com/UForPel/wii-party-home/actions/runs/49183863555) passed; post-merge main CI [49183948133](https://github.com/UForPel/wii-party-home/actions/runs/49183948133) passed: Vitest 99/99, Node 90/90.
- [x] PR #43 merged as `0150ad6b46d1a0500dc3c4614becd4d2aba165f1`.
- [ ] Real process restart with same checkpoint directory, TV credential rotation, controller restored-room reconnect, and stale/closed room behavior.
- [ ] Owner-run PC/NAS + TV + two-phone LAN verification remains unverified.
- [ ] GitHub Pages live deployment remains disabled (`has_pages=false`); artifact upload is not deployment.


## v0.41 — Real LAN host restart and credential rotation (complete)
- [x] Reuse one temporary checkpoint directory across two real LAN host process lifetimes on loopback.
- [x] Capture the ephemeral TV bootstrap credential in memory only; do not retain or print child process logs.
- [x] Reject the prior TV credential after restart and authenticate the restored room with the newly generated credential.
- [x] Restore bowling state/revision, controller identity, and explicit player slot; increment persisted session generation on reconnect.
- [x] Reject controller rejoin after the room is explicitly closed.
- [x] Keep UI fake-socket tests separate from real host-process tests.
- [x] PR #44 exact-head CI and post-merge CI passed; docs and operating records updated.
- [ ] Live Pages deployment and physical-device LAN verification remain unverified.

## v0.42 — Pending outbox replay across real host restart (next)
- [ ] Use actual host processes and a shared temporary checkpoint directory to restart with an unacknowledged pending roll.
- [ ] Verify TV receives the restored pending action, replays it once, and clears it only after matching revision/appliedEventId acknowledgement.
- [ ] Verify duplicate event IDs are suppressed and stale controller sessions cannot replay or mutate state.
- [ ] Add schema-v2 unknown-game payload preservation and append-only restore-history byte-integrity assertions without changing schema-v1 legacy bytes.
- [ ] Keep UI fake-socket, in-process protocol, and real process integration layers distinct.

- [x] Add explicit non-exposure assertions for the in-memory TV credential across actual host HTTP and WebSocket responses (PR #45; exact-head and post-merge CI passed).


## v0.42 — process-boundary outbox recovery (2026-12-14)
**Status: pending implementation; do not mark complete from the current in-process test.**

Acceptance gates:
1. Seed a schema-v2 Pattern Recall checkpoint with an unacknowledged pending action and an independent unknown-game payload; preserve a known schema-v2 bowling entry and exact restore-history bytes.
2. Launch the real `server/lan-host.mjs` as a child process, stop it with pending work durable, then launch a second child against the exact same temporary checkpoint directory. Capture TV credentials in memory only; never log them.
3. TV receives the recovered pending action once. The durable outbox is cleared only after a TV state acknowledgement matches both the expected next revision and the exact `appliedEventId`. Mismatched, stale, duplicate, and wrong-session acknowledgements must leave pending work intact or fail closed.
4. Verify duplicate event IDs cannot reapply the reducer and stale controller session generations cannot replay or mutate state after reconnect/restart.
5. Verify schema-v2 unknown-game payload, bowling data, and append-only restore-history bytes remain byte/value-identical as applicable. Do not mutate/delete schema-v1 legacy bytes, copy-only migration backups, or existing restore history.
6. Keep UI fake-socket tests, in-process protocol tests, and real OS-process tests in separate suites with explicit names and evidence.

Baseline: main `cfa0cf6dcd5be0eacda3af7c765a89698164c07c`, exact-head CI `49185485628`; PR #44/#45 post-merge CI `49185016612` / `49185290867`. Pages disabled; physical devices unverified. Free/local only.


## v0.42 — TV-acknowledged Pattern Recall outbox delivery
**Status: implementation branch submitted for exact-head CI; not complete until CI and post-merge verification.**
- [x] Persist a committed `pendingDelivery` marker before broadcasting state.
- [x] Require a TV-role socket to acknowledge exact `revision` and `appliedEventId`; mismatches do not clear the marker.
- [x] Block subsequent Pattern Recall actions while a previous delivery remains unacknowledged.
- [x] Send controller completion acknowledgement only after TV application acknowledgement.
- [x] Treat unknown schema-v2 game payloads as opaque checksum-protected data; preserve known bowling and unknown games while Pattern Recall is updated.
- [x] Add a distinct UI fake-socket acknowledgement test and in-process protocol harness acknowledgement.
- [x] Add a separate `spawn`-based real `server/lan-host.mjs` restart test reusing the exact same temporary checkpoint directory.
- [x] Include wrong revision/event ID, duplicate event ID, identity/session override, unknown-game payload, bowling payload, and binary restore-history byte-integrity assertions.
- [x] Exact-head PR CI pass and source review — PR #47 CI 49188739571.
- [x] Merge and verify post-merge main CI on exact merge SHA — PR #47 merge 1160db5db8c7534266897da5fe5605fd69ad85b1; CI 49188835886.
- [ ] Pages deployment and physical PC/NAS/TV/phone verification (Pages disabled; physical devices unverified).



## v0.44 — reliable pending delivery and shutdown observability
- [x] Bounded exponential retry/backoff to the current TV membership.
- [x] Single-flight delivery for duplicate recovery, exact acknowledgement idempotency, and durable pending marker on retry exhaustion.
- [x] Deterministic retry/reconnect/concurrency/acknowledgement regression coverage.
- [x] Structured graceful shutdown start/completion telemetry without secrets or personal identifiers.
- [x] Exact-head CI `49216450313`, PR #50 review/merge, and exact merge-SHA post-merge CI `49216543720` all passed.
- [ ] Live Pages deployment and physical PC/NAS/TV/phone compatibility remain separate unverified gates.

- [x] Fix the reconnect integration test to perform explicit TV player assignment and close all test client sockets on failure (commit `d5c8d6a73025f201361e0d7195c49275e4b4ebfb`).
- [ ] Re-run exact-head CI; review/merge PR #50 only after success; verify post-merge CI.

- [x] Correct reconnect-test diagnosis: the TV-authorized player assignment was already present; the failure was an unread first-controller-join `revision: 0` replay. Commit `a3589da80724d8c7605087c42102f3575d96fb0b` consumes the first replay before asserting the later reconnect replay.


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


## v0.45 — process-boundary delivery recovery (in progress)
- [ ] Exact-head CI for aggregate-only recovery diagnostics and real child-process retry exhaustion/restart replay.
- [x] Add privacy-safe retry/ack/recovery counters without room/event/participant/credential/checkpoint data.
- [x] Extend OS-process test to observe all bounded retries, retain pendingDelivery after exhaustion and graceful shutdown, then recover with a second process and exact TV acknowledgement.
- [ ] Review full diff and verify protected file bytes remain unchanged.
- [ ] Merge only after exact-head CI passes; verify exact merge SHA post-merge CI.
- [ ] Pages live deployment and physical-device checks (remain unverified).


## 2026-12-14 — v0.45 process-boundary recovery observability (implementation in CI)
- Starting main: `2dd3d8b294233b99fc5f58032b492b346c98b1c9`; PR #50 merge SHA `bca6cc1d298f2b9123004c44028000e9e881982b` CI `49216543720` and documentation main CI `49216747516` were rechecked as successful. PR #50 is merged. No open PRs at cycle start. Repository Pages metadata still reports `has_pages=false`.
- Added privacy-safe aggregate delivery diagnostics to PatternRecallOutbox: retry attempts, send-unavailable/errors, retry exhaustion, exact acknowledgements, mismatches, duplicate acknowledgements, pending-delivery replay starts/completions. Diagnostic records intentionally omit room codes, event IDs, participant IDs, credentials, checkpoint contents, and player slots; callback failures cannot affect protocol outcomes.
- Wired structured diagnostics and aggregate metrics into real LAN host stdout and graceful shutdown summaries. No new endpoint, cloud service, paid API, secret, or remote telemetry destination was introduced.
- Strengthened actual OS child-process integration coverage: deliberately withhold the TV acknowledgement, observe all four bounded retry sends and retry exhaustion, verify each resend keeps the same event/revision, preserve the durable pending marker through graceful shutdown, restart a second host process with the same data directory, reject controller/wrong-revision/wrong-event acknowledgements, accept exact TV acknowledgement, verify duplicate exact acknowledgement is idempotent, and inspect safe diagnostics for private-data leakage.
- Expanded unit diagnostics assertions for reconnect recovery and retry exhaustion. Code changes currently on branch `feat/v0.45-process-recovery-observability`; local container network is unavailable, so local execution is not claimed. Exact-head GitHub CI and diff review are pending.
- Protected checkpoint schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, and append-only restore-history are not intentionally edited. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative acknowledgement remain unchanged.
- Pages and physical-device validation remain unverified.


## v0.45 — process-boundary delivery recovery (complete)
- [x] Privacy-safe aggregate retry/ACK/recovery diagnostics; no identifiers or checkpoint payloads.
- [x] Actual OS child-process test for four bounded retries, retry exhaustion, pendingDelivery preservation, graceful shutdown, same-directory restart, exact TV ACK, and duplicate ACK idempotency.
- [x] Exact-head CI `49218264975`: build + Vitest 14/14 files / 101/101 tests + Node 95/95.
- [x] PR #51 merged as `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`; exact merge-SHA CI `49218428066` passed.
- [x] Nine operating/reference documents updated.
- [ ] Live Pages deployment and physical-device verification (unverified; separate evidence required).

## v0.46 — gameplay-first bowling presentation (next)
- [ ] Add responsive ten-frame score grid derived only from authoritative BowlingState.
- [ ] Show strike/spare/open-frame marks, cumulative totals, tenth-frame bonus rolls, active player and turn state.
- [ ] Add accessible textual outcome/score feedback and reduced-motion-safe lane feedback; no duplicate scoring rules.
- [ ] Add deterministic projection and UI regression tests; preserve LAN protocol and checkpoint formats.


## 2026-12-14 — v0.45 verified closeout
- PR #51 merged by squash. Final reviewed PR HEAD: `b32c2bcfec4df1f4749ff03c043915936403576a`; merge SHA and post-merge main at feature closeout: `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`.
- Exact-head PR CI `49218264975` passed: production build succeeded, Vitest 14/14 files and 101/101 tests passed, Node integration suite 95/95 passed. Exact merge-SHA post-merge CI `49218428066` also passed with the same build/test totals.
- PR Pages artifact workflow `49218264965` passed build/upload; deploy was skipped because this was a pull_request. Repository metadata still reports `has_pages=false`; live Pages deployment and physical-device validation remain unverified.
- Two intermediate exact-head failures were diagnosed from full logs and corrected: `49218072418` exposed a test parser using a literal backslash-n separator instead of newline; `49218146355` exposed a privacy assertion that scanned ordinary startup output containing the local checkpoint path rather than structured diagnostic JSON. Neither was a server authorization or persistence failure.
- Actual OS child-process coverage now withholds TV acknowledgement, observes four bounded retry sends with the same committed revision/event, verifies retry exhaustion and durable pendingDelivery retention, gracefully stops the process, restarts a second process against the same data directory, rejects Controller/wrong-revision/wrong-event acknowledgements, accepts exact TV acknowledgement, and verifies duplicate acknowledgement idempotency. Aggregate diagnostics cover retries, send failures/errors, exhaustion, ACK mismatch/acceptance/duplicate, and recovery replay.
- Final PR diff: 13 files (nine operating/reference documents and four host/outbox source/test files). No checkpoint store/schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, or append-only restore-history file was modified. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative state/ACK boundaries remain intact.
- Full Actions history was reviewed across 8 pages (788 runs at that snapshot); PR #51 and its artifact were the two active entries then. The exact feature CI and post-merge CI are now successful. No live Pages or physical-device claim is made.


## v0.46 verified evidence cross-reference
- Feature PR #52 merged; feature HEAD `93a1b3b96fa707b4bf4a631d84fc22264d166e00`, merge SHA `c648149187e330890b8bb01d5381bac164e2e33b`.
- Exact-head CI `49220005023` and exact merge-SHA post-merge CI `49220127315` both passed: build, Vitest 14/14 files / 103/103 tests, Node 95/95.
- Pages artifact build/upload `49220005115` passed; deployment skipped for pull_request. Pages disabled and physical-device validation unverified.
- Presentation-only bonus-pending state is derived from frame projection; score remains owned by BowlingState / scoreRolls. No protected checkpoint, legacy, migration, bowling payload, unknown-game, restore-history, or LAN authority files changed.

## v0.47 — player-by-player final results
- [x] Add completed-game-only, presentation-only final standings using existing scorecard totals.
- [x] Sort all players by final score and display competition ranks for ties (1, 1, 3).
- [x] Add one-player and multi-player/tied-score projection tests; verify incomplete games do not expose final standings.
- [x] Add TV UI regression coverage for final result visibility, multiple players, tie labels, and final scores.
- [x] Preserve semantic text, keyboard access, touch layout, and Reduced Motion.
- [x] Exact feature-head CI `49227160755`: build + Vitest 106/106 + Node 95/95.
- [ ] Merge PR #53 after final documentation-head CI succeeds; verify exact merge-SHA post-merge CI.
- [ ] Keep live Pages deployment and physical-device validation unverified until separate direct evidence exists.

## v0.47 verified closeout — 2026-12-14
- PR #53 merged by squash. Final reviewed PR HEAD `0b302c9629ded252063d39e38fe09bec103e2396`; merge SHA `89750cad0b4210dd82141d05da024ba0e96dc5e2`.
- Exact final PR-head CI `49227521655` passed: build, Vitest 14/14 files / 106/106 tests, Node 95/95. Exact merge-SHA post-merge CI `49227644133` passed the same totals.
- PR Pages artifact workflow `49227521658` uploaded artifact `16723627728`; repository Pages setting remains `has_pages=false`. Live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- The final diff contains five feature/test/style files and these nine operating/reference documents. No scoring engine, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, or authorization files changed.

## v0.48 — end-screen rematch
- [x] Add an obvious rematch action to the completed-game results screen using the existing reset handler.
- [x] Preserve local player names and restore the local touch slider default.
- [x] Preserve the existing LAN roster and state revision synchronization path.
- [x] Add UI regression coverage for completed-only visibility, keyboard-operable native button, roster retention, and reset state.
- [x] Keep touch target sizing, responsive layout, and Reduced Motion behavior.
- [ ] Run exact-head CI, inspect complete PR diff, merge reviewed HEAD, and verify CI on exact merge SHA.
- [ ] Keep live Pages and physical-device validation unverified absent direct evidence.

## v0.48 verified closeout — 2026-12-14
- PR #54 [feat(v0.48): add end-screen bowling rematch](https://github.com/UForPel/wii-party-home/pull/54) merged by squash. Reviewed PR HEAD `98a1236ec5c24bd768c98a6caade547420d83ffc`; exact merge SHA `c814a9c739076f380f063b4cafdfb380d8e7db2b`.
- Exact PR-head CI [49246018396](https://github.com/UForPel/wii-party-home/actions/runs/49246018396) passed: production build, Vitest 14/14 files / 107/107 tests, Node integration 95/95. Exact merge-SHA post-merge CI [49246169086](https://github.com/UForPel/wii-party-home/actions/runs/49246169086) passed the same totals.
- PR Pages build/artifact workflow [49246018435](https://github.com/UForPel/wii-party-home/actions/runs/49246018435) succeeded and uploaded artifact `16731293265`. Repository Pages remains disabled (`has_pages=false`); live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- Final PR diff: 12 files (three UI source/test/style files and nine operating/reference documents). No `src/game/bowling.ts`, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.

## v0.49 — local match history
- [x] Capture completed results as immutable display snapshots from the existing result projection.
- [x] Retain the latest 20 matches in TV component memory only; clear on reload.
- [x] Compare the latest two matches by exact player ID and name; display latest-minus-previous deltas.
- [x] Add regression coverage for history retention across rematch and score comparison.
- [x] Preserve keyboard/touch access and Reduced Motion.
- [ ] Exact-head CI, final PR review, merge, and exact merge-SHA post-merge CI.
- [ ] Keep Pages and physical-device status unverified without direct evidence.

## v0.49 initial verification
- [x] Initial feature code HEAD e8b0c8dd39134f8f7cfbf600d4dd84f74cc3acd3 passed CI 49249893252 (build, 108 Vitest / 14 files, Node 95/95).
- [x] PR diff review confirmed only three UI files and nine operating/reference documents; no protected persistence or LAN authority paths.
- [ ] Final documentation-head CI, merge, and exact merge-SHA post-merge CI.
- [ ] Keep live Pages and physical-device validation unverified without direct evidence.

## v0.49 verified closeout
- [x] Implement session-only history capped at 20 completed matches.
- [x] Compare latest and previous scores only for exact player-slot/name matches.
- [x] Pass final PR-head CI 49250247167 and exact merge-SHA CI 49250393169 (build, Vitest 14/14 files / 108 tests, Node 95/95).
- [x] Merge PR #55 at c57124cd2d6f2079435e6a488cc3d6706d85e74c and record the result in all nine operating/reference documents.
- [x] v0.50: add accessible per-player trend summaries across the retained session history without persistence or scoring changes.
- [ ] Keep live Pages and physical-device validation unverified absent direct evidence.


## v0.50 next development
- Complete verification and merge of per-player match trends.
- Next UI improvement opportunity: add explicit empty-state messaging when fewer than two matching appearances exist, while retaining exact slot/name identity and session-only history.
- Do not broaden this presentation-only cycle into checkpoint, legacy, restore-history, LAN authorization/protocol, or scoring changes.


## v0.50 completed — next cycle
- [x] Add per-player chronological trends over the existing recent-20 session history.
- [x] Require exact player slot ID + player name identity; show existing score/rank and adjacent-matching-appearance deltas in an accessible table.
- [x] Preserve session-only memory, keyboard/touch operation, and Reduced Motion; avoid all protected score/persistence/LAN paths.
- [x] Merge PR #56 at f15718388a25997948e2e2b68785c2409ad8ade3; exact PR CI 49262359435 and exact merge CI 49262544318 passed.
- [ ] Next opportunity: clarify the trend-table empty/first-appearance state for players with only one matching result, without changing identity or storage rules.
- Live Pages and physical-device validation remain unverified.


## v0.51 — first-appearance trend clarity
- [x] Explain per-player trend rows with only one exact slot/name appearance; explicitly state that no prior matching result exists.
- [x] Verify the explanation disappears once the same player identity has a second matching result.
- [x] Preserve recent-20 session-only history, score/rank source, mobile layout, keyboard access, and Reduced Motion.
- [x] Keep scoring, checkpoint/schema, legacy data, append-only restore-history, and LAN authority/protocol unchanged.
- [x] Pass exact-head CI, review the complete diff, merge only the verified HEAD, and pass post-merge CI on the exact merge SHA.
- [ ] Keep live Pages and physical-device validation unverified unless direct evidence is obtained.


## v0.51 verified closeout — 2026-12-14
- [x] PR #57 merged at 40a95cd228a8577d5f615658c912897e59a16819.
- [x] Exact PR-head CI 49264739737 and exact merge-SHA CI 49264891977 passed build, Vitest 14/14 files / 109 tests, Node 95/95.
- [x] Nine operating/reference documents updated with the final evidence.
- [ ] Live Pages deployment and physical-device validation remain separate and unverified.

## v0.52 next-cycle gate
- Recheck the current main SHA, open PRs, available Actions evidence, Pages state, and all nine operating/reference documents.
- Identify one concrete, bounded player-facing improvement from the current UI and tests before implementation; do not assume an unverified issue.
- Preserve free/local operation and all score, checkpoint, legacy, restore-history, and LAN authority boundaries.


## v0.52 — controller turn guidance
- [ ] Explain no game state, unassigned controller, own turn, another player's turn, and completed game in the LAN controller UI.
- [ ] Expose turn guidance through a polite accessible status region; retain the existing throw-button disabled predicate.
- [ ] Add deterministic tests for every status branch.
- [ ] Preserve host authority, LAN protocol/authorization, touch fallback, scoring, checkpoint/schema, legacy, append-only restore-history, and free/local operation.
- [ ] Pass exact-head CI, review the full PR diff, merge only the verified HEAD, and pass exact merge-SHA CI.
- [ ] Record Pages as unavailable/unverified and physical-device validation as unverified unless direct evidence changes.


## v0.52 — controller turn guidance (verified complete)
- [x] Explain no game state, unassigned controller, own turn, another player's turn, and completed game in the LAN controller UI.
- [x] Expose turn guidance through a polite accessible status region; retain the existing throw-button disabled predicate.
- [x] Add deterministic tests for every status branch.
- [x] Preserve host authority, LAN protocol/authorization, touch fallback, scoring, checkpoint/schema, legacy, append-only restore-history, and free/local operation.
- [x] Pass exact-head CI, review the full PR diff, merge only the verified HEAD, and pass exact merge-SHA CI.
- [x] Record Pages as unavailable and physical-device validation as unverified.

### v0.52 closeout evidence
- PR #58 merge SHA 5bae6cf75cf8ba70648e4b4b15195f427d995180; exact PR-head CI 49268203740; post-merge CI 49268398859.
- Both CI runs passed build, Vitest 14/14 files / 113 tests, and Node 95/95.
- Pages artifact workflow succeeded; deploy skipped because Pages is disabled. Physical devices remain unverified.

## v0.53 next-cycle gate
- Recheck current main, open PRs, available Actions evidence, Pages state, and all nine operating/reference documents.
- Inspect actual current UI and tests before selecting one concrete, bounded player-facing improvement; do not preselect a speculative feature.
- Preserve free/local operation and all score, checkpoint, legacy, restore-history, and LAN authority boundaries.


## v0.54 discovery gate
- Recheck latest main SHA, open PRs, available Actions, Pages metadata, and all nine operating/reference documents.
- Inspect the actual TV/controller/Pattern Recall UI and existing tests before selecting one evidence-backed player-facing issue; define acceptance criteria before implementation.
- Prefer bounded UX/accessibility correctness over speculative features. Keep bowling scores derived from BowlingState/scoreRolls only.
- Preserve free/local operation, checkpoint/schema, legacy data, append-only restore-history, and LAN authentication/authorization/protocol. Pages and physical devices remain unverified until direct evidence exists.

## Core experience track — Wii-like motion play (2026-12-14)
1. Audit phone controller inputs, game action adapters, TV rendering, and tests; classify calibration, gyro/accelerometer, swing-vs-tilt, tool response, split-screen, and remote first-person with evidence.
2. Add ready-pose calibration and sensor sampling with permission/unsupported-device handling; retain touch/keyboard fallback.
3. Test deterministic motion classification separating static orientation from dynamic swing direction/speed/trajectory; synthetic tests do not prove physical accuracy.
4. Add one game-specific motion-to-tool mapping and impact feedback, then expand.
5. Add independent local player cameras and TV split-screen.
6. Add per-participant remote first-person rendering and LAN state sync within existing security/permission rules.
7. Validate supported phone/TV combinations only with authorized physical-device testing. Keep free/local; no paid APIs.

## v0.54 — calibrated swing input foundation
- [x] Read all nine operating/reference documents and audit motion, controller UI, bowling/Pattern Recall, LAN and accessibility boundaries.
- [x] Capture normalized linear acceleration and DeviceMotion rotationRate separately from gravity tilt.
- [x] Add neutral-pose calibration and deterministic gyro/acceleration swing classification.
- [x] Wire detected swing to the existing host-authoritative bowling roll request; retain manual touch fallback and cooldown.
- [ ] Complete exact PR-head CI, review, merge, and exact merge-SHA CI.
- [ ] Validate sensor thresholds on authorized physical devices (unverified).
- [ ] Implement game-specific racket/fist/tool movement and trajectory/impact feedback.
- [ ] Implement independent local TV split-screen cameras and participant-specific remote first-person views.

## v0.54 verification correction and next gate
- [x] Diagnose and fix TypeScript test-helper scope/type failure from CI `49298644581`.
- [x] Diagnose and fix floating-point exact-equality assertion from CI `49299001553`.
- [x] Green code HEAD `f30a429bb886556cb0dc4b2399c9cc08feb4b2a0`: CI `49299148912` passed build + Vitest 15/15 files / 125/125 tests + Node 95/95.
- [x] Pages artifact build/upload `49299149033`; deploy skipped because Pages is disabled.
- [ ] Re-run CI on the final documentation-updated PR HEAD, then review/merge and verify exact merge-SHA CI.

## v0.54 — calibrated swing foundation (complete)
- [x] Separate linear acceleration and rotationRate from gravity tilt.
- [x] Add neutral-pose calibration, deterministic swing classification, and existing bowling roll dispatch with cooldown.
- [x] Preserve manual touch fallback and host-authoritative LAN validation.
- [x] Exact PR-head CI `49299499957`: build + Vitest 15/15 files / 125/125 tests + Node 95/95.
- [x] PR #60 merged at `f7366f0b5b2bcda57f37acfcfe3ac125b326586e`; exact merge-SHA CI `49299711286` passed.
- [ ] Physical sensor/TV testing (unverified); Pages deployment (disabled).
- [ ] Next: game-specific tool response, then local independent split-screen and remote first-person.

## v0.55 — game-specific motion action contract
- [x] Define deterministic game-scoped action contract with direction, normalized speed/intensity, and tool identity.
- [x] Add independent bowling-ball and tennis-racket adapter projections.
- [x] Add pure deterministic tennis ball-contact/collision helper.
- [x] Render first visible bowling tool response locally on the controller screen; keep existing roll dispatch and host authority unchanged.
- [x] Add deterministic unit and controller UI coverage for projection, adapter isolation, collision, and touch fallback.
- [ ] Run exact final-head CI, review complete PR diff, merge only the reviewed green HEAD, and verify exact merge-SHA and final main CI.
- [ ] Build an actual tennis game scene and connect its adapter only through a separately reviewed game-state authority path.
- [ ] Combat/fist motion mapping is excluded from this increment.
- [ ] Implement TV independent split-screen cameras and remote participant-specific first-person rendering; both remain planned/unverified.
- [ ] Authorized physical phone/TV validation remains a separate unverified gate; Pages is disabled (has_pages=false).

## v0.55 closeout — verified
- [x] PR #61 squash-merged at 2fa5accd5bd55688b891f83151b92e2891c94d8d.
- [x] Exact PR-head CI 49413145958 passed: build, Vitest 16/16 files / 134/134 tests, Node 95/95.
- [x] Exact merge-SHA push CI 49413403926 passed: build, Vitest 16/16 files / 134/134 tests, Node 95/95.
- [x] PR Pages artifact build/upload 49413145830 passed; deployment skipped because has_pages=false.
- [x] No open PRs remained at closeout.
- [ ] Physical phone/TV testing remains unverified.
- [ ] TV independent split-screen cameras and remote participant-specific first-person rendering remain planned.
- [ ] Build a playable tennis scene before claiming racket/ball collision integration; current adapter/collision helper is only a foundation.
- [ ] Full historical Actions pagination was unavailable through the current connector; do not claim the complete inventory was re-audited.

## v0.56 — TV two-player independent camera views
- [x] Add two independently clipped player render viewports to the TV screen.
- [x] Give each viewport its own deterministic yaw/pan/perspective projection and separate scene subtree.
- [x] Render player-specific score/identity and active-turn state from existing BowlingState without modifying game logic.
- [x] Add ball travel presentation tied only to host-accepted rollSequence; Reduced Motion keeps views/status and suppresses animation.
- [x] Add projection, viewport isolation, active-player, score and TV integration tests.
- [ ] Run exact final feature-head CI and review the complete PR diff.
- [ ] Merge only the reviewed green PR head; verify exact merge-SHA CI and final main CI.
- [ ] Remote participant-specific first-person rendering remains a separate planned/unverified item.
- [ ] Full 3D camera/world integration is future work; current rendering is 2.5D CSS only.
- [ ] Physical phone/TV validation remains unverified; Pages last known disabled.

## v0.56 CI repair note
- Initial exact PR CI found a selector collision in the pre-existing final-scorecard test after insertion of the new DUAL VIEW badge. Scoped the assertion to `.bowling-scoreboard .frame-tag`.
- The first run remains failed; only a successful rerun on the corrected final head can satisfy the CI gate.

## v0.56 verified completion
- [x] PR #62 merged at 65eda439051ca9b2c49ed9f75fc757091f54ed99.
- [x] Exact PR-head CI #613: build, Vitest 17/17 files / 137/137 tests, Node 95/95.
- [x] Exact merge-SHA CI #614: build, Vitest 17/17 files / 137/137 tests, Node 95/95.
- [x] Full PR diff reviewed across 14 changed files; no review threads or outstanding review requests were present.
- [x] No open PRs remained after merge.
- [x] PR Pages artifact build/upload #329 succeeded; deploy skipped in pull_request context. Live Pages not claimed.
- [ ] Remote participant-specific first-person remains planned/unverified.
- [ ] Full 3D engine camera integration remains future work; current result is DOM/CSS 2.5D.
- [ ] Physical phone/TV validation remains unverified.
- [ ] Final documentation commit exact-main CI remains the last closeout gate.

## v0.57 next steps — remote participant perspective
1. Keep the read-only view-model contract as the input boundary; do not add LAN protocol fields for camera pose or per-participant score authority.
2. Design a renderer that consumes only the participant-scoped view model and existing static lane primitives; prove two separate participant instances cannot leak another player's private presentation state.
3. Add component-level rendering tests for participant identity, active-turn/idle/completed states, responsive viewport, keyboard/touch coexistence, and Reduced Motion before calling the renderer implemented.
4. Keep actual phone/TV LAN verification as a separately reported owner-run device test. Do not infer it from CI.

## v0.57 verified handoff
- PR #63 merged as `9f60c0448f551e080580e601ddab7c63ad6dab76`; exact feature-head CI #626 and merge-SHA CI #627 both passed (18 Vitest files / 141 tests; Node 95/95).
- Next development remains the participant-scoped scene renderer consuming only `ParticipantFirstPersonViewModel`; do not extend LAN messages or trust client authority.
- Actual remote first-person rendering and physical phone/TV testing are still unverified. Pages artifact upload is not live deployment evidence.
- Final closeout Actions inventory: 968/968 unique runs retrieved across CI (636) and Deploy GitHub Pages (332); 294 push and 674 pull_request events; 408 success, 428 cancelled, 132 failure; 0 still running.

## v0.58 next milestone
- Implemented first participant-scoped first-person React scene, mounted on the LAN controller route and driven only by host-synchronized state and existing player assignment.
- Next evidence gate: validate the rendered scene on a real controller phone connected to a LAN host and TV, including reconnect, participant isolation, and responsive orientation. This remains unverified until a physical-device test is performed.
- Keep scoring, host authority, LAN protocol, checkpoint/schema, legacy payloads, and append-only restore-history unchanged.

## v0.58 verified handoff
- PR #64 merged at `2e5689fda243edd3f09423a011f328cd5a860ba3`; exact-head CI #642 and exact merge-SHA CI #643 passed (147 Vitest + 95 Node tests).
- Next evidence gate: owner-run real phone + TV + LAN host validation, two participant identities, reconnect, viewport orientation, touch/keyboard and Reduced Motion.
- Do not extend LAN protocol or introduce client-side slot assignment. Keep physical rendering unverified until evidence is recorded.


## v0.59 — host-accepted participant roll feedback
- [x] Animate the participant's first-person ball only when that assigned player's roll count increases in connected host-synchronized BowlingState.
- [x] Establish fresh baselines on initial connection/reconnect and prevent historical roll replay.
- [x] Keep another participant's roll from triggering this view; clear stale feedback on subsequent host state.
- [x] Keep accessible confirmation text while Reduced Motion suppresses movement.
- [x] Add deterministic component tests for accepted own roll, other-player isolation, and reconnect baseline.
- [x] Exact feature-head CI #655 passed: build, Vitest 19/19 / 149, Node 95/95.
- [x] PR #65 reviewed and merged at c8f9d65fe29bbe082fd87a38a28423afae719a17; exact merge-SHA CI #656 passed.
- [ ] Final documentation commit CI; physical phone/TV, real multi-device LAN, and live Pages remain unverified.



## v0.59 verified completion
- [x] Participant-scoped ball animation triggers only on the assigned player's own newly host-synchronized roll.
- [x] Consecutive own balls animate independently; other-player rolls do not trigger this participant's feedback.
- [x] Initial connection/reconnect establish baselines and do not replay historical rolls.
- [x] Accessible text confirmation remains while Reduced Motion suppresses movement.
- [x] Exact PR-head CI #655 / run `49438532111`: build, Vitest 19/19 / 149, Node 95/95.
- [x] PR #65 merged at `c8f9d65fe29bbe082fd87a38a28423afae719a17`; exact merge-SHA CI #656 / run `49438654942` passed the same totals.
- [x] PR Pages workflow #339 built and uploaded artifact; deploy skipped.
- [ ] Final main CI for the documentation closeout commit (pending).
- [ ] Physical phone/TV, real multi-device LAN, and live Pages validation remain unverified.
- Historical full Actions pagination was not available in this cycle; only targeted runs were verified.



## v0.59 main documentation CI checkpoint
- [x] Documentation closeout SHA `3d54abe244405c5a219badd03278a4fc67d7972d` passed main CI #665 / run `49438958558`: build, Vitest 19/19 / 149, Node 95/95.
- [ ] Verify exact-main CI for this final status/roadmap synchronization commit.



## v0.60 — identity-scoped roll feedback
- [x] Inspect initial sync, reconnect, consecutive rolls, other-player turns, completion and Reduced Motion behavior in source/tests.
- [x] Fix stale feedback flash on participant ID or slot change by checking identity and count synchronously during render.
- [x] Add equal-count identity/slot replacement regression tests.
- [x] Add final accepted roll + game completion test.
- [x] Verify Reduced Motion CSS suppresses movement while accessible acceptance text remains in the DOM.
- [x] Correct the stale projection API comment to reflect the integrated component renderer.
- [ ] Run exact feature-head CI; repair failures and rerun on the final exact HEAD.
- [ ] Review the complete PR diff and review threads; merge only the exact reviewed green HEAD.
- [ ] Verify exact merge-SHA CI, final main CI, and update the nine operating docs with final evidence.
- [ ] Physical phone/TV and real multi-device LAN validation remain unverified; Pages is disabled.



## v0.60 verified completion
- [x] Fix stale feedback flash across participant identity/slot changes by scoping accepted feedback to `participant.id:playerSlot` and roll count, checked synchronously during render.
- [x] Add same-count identity replacement and slot reassignment regression coverage.
- [x] Add a valid tenth-frame final-roll completion fixture and verify accepted feedback + completed status.
- [x] Verify accessible confirmation remains present in the Reduced Motion-safe scene; inspect existing CSS media rule that disables animation.
- [x] Correct stale projection API comment to reflect integrated `component-renderer` without claiming hardware validation.
- [x] PR #66 merged at `a1604678b081781b30b3c0fcdf88904c6324fb40`; exact-head CI #671 and exact merge-SHA CI #672 passed (build, Vitest 19/19 / 152, Node 95/95).
- [x] PR Pages artifact #342 uploaded; deploy skipped because Pages is disabled.
- [ ] Verify exact-main CI for the final nine-document closeout commit.
- [ ] Physical phone/TV and real multi-device LAN validation remain unverified.
- Note: CI #669 (missing Node fs typings) and #670 (invalid tenth-frame fixture) failed before corrections and are preserved in SESSION_LOG.



## v0.60 final main verification checkpoint
- [x] PR #66 merge-SHA CI #672 passed (build, Vitest 19/19 / 152, Node 95/95).
- [x] Documentation checkpoint `93c8c2c42ec789eb07bec3596d32179ac5b66345` passed main CI #681 with the same totals.
- [ ] Verify exact-main CI for the final atomic synchronization of all nine operating docs.
- [ ] Physical phone/TV and real multi-device LAN tests remain unverified.



## v0.60 final closeout — all repository CI gates passed
- [x] Exact PR-head CI #671 passed (build, Vitest 19/19 / 152, Node 95/95).
- [x] Exact merge-SHA CI #672 passed (same totals).
- [x] Final atomic nine-document main SHA `593d3c312f4485a059f5225ee628f705b3ac0f28` passed CI #682 (same totals).
- [x] PR #66 merged and all nine operating documents synchronized.
- [ ] Physical phone/TV and real multi-device LAN validation remain unverified until performed on actual devices.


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


## v0.66 final documentation-head verification (2026-12-15)
- Nine-document closeout commit `0fdb7315448d8cef42273bdf8ecd1be56c107299` passed exact-main CI run `49506815722`: production build, Vitest 19/19 files / 155/155 tests, Node integration 96/96.
- At this inventory snapshot, all 1,071 Actions runs were enumerated across 11 pages: CI 714, Deploy GitHub Pages 357; 470 success, 142 failure, 459 cancelled, 0 in progress; 347 push and 724 pull_request events. These are lifetime totals, not current-main health metrics.
- Main matched the documentation commit; open PRs: 0. Repository Pages remains disabled (`has_pages=false`). Physical-device verification remains unverified.


## v0.69 — playable LAN bowling session (2026-12-16)
- Replace the fixed eight-player LAN match with a TV-controlled lobby that starts from the actual connected controller roster and contiguous assigned slots.
- Complete the path: TV room → three controller joins → slot roster → match start → authoritative turns/rolls → final results → same-player rematch.
- Keep real browser/physical-device/Pages evidence distinct from CI and simulated browser tests. Preserve LAN authority, score engine, checkpoint/schema, legacy payloads, restore-history, Reduced Motion, and free/local constraints.


## v0.69 complete — player-driven LAN bowling session (2026-12-16)
- Delivered TV room → controller roster → explicit match start → actual roster-sized BowlingState → turn/roll progression → existing final results → same-roster rematch.
- Three connected controllers now produce exactly three game players rather than eight placeholder turns. Slot assignment is locked during play to preserve the server's existing slot/turn authority.
- Exact-head and merge-SHA CI passed (158 Vitest + 96 Node). The single new acceptance test checks three-player roster projection and frame progression; no test-count-only work.
- Remaining evidence gap: actual browser session, three physical controllers/phones, TV browser, household Wi-Fi, and live Pages deployment are unverified. Next product opportunity: verify the real play journey on owner-provided devices before expanding multiplayer presentation.


## v0.69 documentation-main CI verified (2026-12-16)
- Documentation closeout commit `667ae7b0108a1f6c9bf68b617060c492d0f51fd7` passed exact-main CI run `49677850046`: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- This confirms the nine-document closeout tree builds and tests successfully. Real browser/physical-device/household Wi-Fi and live Pages deployment remain unverified; PR Pages deploy job was skipped.


## v0.70 — all-player TV first-person gameplay display (in progress)
- [x] Replace fixed two-player TV camera slice with a view for every current BowlingState player.
- [x] Reuse read-only participant first-person projection and per-player roll feedback; no new scoring or LAN authority.
- [x] Mark only the authoritative active player with visible text, border treatment, and semantic current-turn state.
- [x] Responsive 3-column wide / 2-column medium / 1-column narrow layout; preserve Reduced Motion text and status.
- [ ] Exact-head CI, full PR diff review, merge, exact merge-SHA CI, final main CI, and final nine-document closeout.
- [ ] Real browser, physical TV/phone, household Wi-Fi, and live Pages deployment evidence (separate owner/device evidence required; currently unverified).


## v0.70 — all-player TV first-person gameplay display (complete)
- [x] Replace the fixed two-player TV camera slice with one independent first-person viewport for every authoritative `BowlingState.players` entry.
- [x] Show each player's own name, score, remaining pins, and accepted-roll feedback; give each viewport a player-specific camera offset.
- [x] Highlight only the `game.activePlayer` using visible text, border/badge, and semantic current-turn state.
- [x] Responsive 3-column wide / 2-column medium / 1-column narrow layout; Reduced Motion preserves essential text and status.
- [x] PR #76 merged as `be30a3a9bd2a1fc04cbdd78b7d46a845326ac7cf` from exact reviewed HEAD `cdb54553635a104832b3b7560e587df0297ee0d7`.
- [x] Exact-head CI `49680880934` and exact merge-SHA CI `49681044541`: build, Vitest 19/19 / 159/159, Node 96/96.
- [x] All nine operating/reference documents updated.
- [ ] Real browser, physical TV/phone, household Wi-Fi, and live Pages deployment remain unverified; repo `has_pages=false`, PR artifact upload only.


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


## v0.73 — player-facing feedback (2026-12-16)
- Implemented TV and smartphone roll outcome text, accepted pin count, and next-action cue. This completes the presentation design, pending exact documentation-inclusive CI and merge verification.
- Phone outcome is inferred from a single stable player-ID roll-count increment in a newer authoritative state; no ack-only success claim or local score calculation.
- Next: finish PR #79 exact-head tests and diff review, merge only after green CI, then verify exact merge-SHA and final documentation-inclusive main CI. Physical TV/phone/LAN acceptance remains a separate owner-run check; do not represent Pages artifact upload as live deployment.


## v0.73 code/test gate passed (2026-12-16)
- TV/phone result and next-action feedback implementation and tests pass on code/test HEAD `c47b89643a10600c6b00842c25548da50c031886` (CI `49688140361`: build, 19/19 Vitest files, 162/162 tests, Node 96/96).
- Final gate: the nine-document-inclusive PR head must pass exact-head CI; merge only after full diff review, then verify merge SHA and final main docs commit.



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

## v0.74 — phone turn and action clarity
- [x] Distinguish connection, state wait, pending roll, unassigned slot, another player's turn, completed match, and own-turn action guidance.
- [x] Align disabled throw button with a shared LAN-side availability predicate and connect its explanation using `aria-describedby`.
- [x] Add deterministic tests for all availability states and a phone UI accessibility assertion.
- [ ] Physical TV/phone and household Wi-Fi playthrough; unverified until directly exercised.

## v0.74 verified closeout
- [x] PR #80 merged at `fae25986bac0f14687a179e5292ad8549048251a` from exact reviewed HEAD `d23306435905f4494f6307610c95cd410a9c5cc2`.
- [x] Exact PR-head CI `49691281508`: build, Vitest 19/19 files / 163/163, Node integration 96/96.
- [x] Exact merge-SHA CI `49691436476`: same gates passed.
- [x] Pages artifact build/upload `49691281480` passed; deploy skipped; repository Pages disabled (`has_pages=false`).
- [ ] Physical TV/phone and household Wi-Fi playthrough; remains unverified.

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

### Next product gates
1. Owner enables GitHub Pages in repository Settings → Pages (GitHub Actions source), then a main-branch `workflow_dispatch` deploy is run and the public URL is checked.
2. Run a real phone + TV session on the same trusted Wi-Fi: disconnect/reconnect during an active turn, verify participant identity/slot, turn, accepted roll, and input lock. Record actual browser/device details only after the owner tests them.
3. Continue with player-visible game polish only after these release gates; avoid infrastructure expansion without a concrete gameplay need.


## v0.77 — active-player controller connectivity guidance (2026-12-16)
- Baseline main: `7bf85f6fa416a94983a5feabf962e5c74d52e14e`; runtime PR #83 code HEAD: `bae8b94baffe3ed86afc19623607e88558e939e2`.
- TV and phone show the connection state of the host-authoritative active player's assigned controller: connected, disconnected (wait for reconnect; TV game/score remain), transport reconnecting (last-confirmed state explicitly stale), missing roster entry, and completed game.
- Presentation-only projection of existing BowlingState.activePlayer, participant roster/playerSlot/connected fields, and LanClient status. No permission, turn, score, payload, or input-queue changes.
- Runtime diff limited to `src/ui/App.tsx` and `src/ui/App.test.tsx`. LAN permission/protocol, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and free/local-only architecture unchanged.
- Exact runtime-code HEAD CI `49700005998` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96. First attempt `49699838836` exposed a missing test-only stub for the local TV credential prompt; corrected without changing production credential/security flow.
- Pages run `49700006049` built and uploaded artifact `16954681833`; deploy skipped. Repository metadata `has_pages=false`; no live publication claimed. Physical TV/phone play remains unverified.
- Documentation-inclusive PR HEAD, merge SHA, post-merge CI, and final-main CI are recorded at closeout.

### Next product gates
1. Complete documentation-inclusive PR CI, diff review, merge, exact merge-SHA CI, and final main CI.
2. On trusted private Wi-Fi, disconnect the active phone during a live turn and verify TV/other phone show it offline; reconnect and confirm same slot/turn/result. Never skip a player or fabricate a roll.
3. Owner enables Pages with GitHub Actions in Settings → Pages; only then verify public URL. Artifact upload is not publication.


## v0.77 verified merge closeout (2026-12-16)
- PR #83 merged from documentation-inclusive exact HEAD `5326136d1d5faf5d8f1350ea863ba567535a641b` as merge/main SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`.
- Exact PR-head CI `49700388420` and exact merge-SHA main CI `49700501973` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96.
- PR #83 diff: 12 files, 201 additions / 9 deletions; two runtime/test files, nine operating docs, and README dashboard. No unrelated production files or protected architecture boundaries changed.
- Pages artifact build/upload passed in `49700388537`, artifact `16955057391`; deploy skipped. Repository `has_pages=false`; no live Pages deployment. Physical TV/phone play remains unverified.
- Open PRs after merge: 0. The next main commit is a documentation-only closeout; its exact-main CI is a separate release check.

### Remaining release gates
1. Owner enables GitHub Pages in Settings → Pages with GitHub Actions as source; then run the manual main deployment and verify the public URL.
2. Perform LAN-01 through LAN-12 on a trusted private Wi-Fi, paying special attention to active-player disconnect/reconnect and same-slot/turn/result recovery. Record only non-sensitive device classes and outcomes.
3. Only take the next feature slice from a real playthrough issue; avoid more synthetic infrastructure work without a player-facing need.


## v0.78 — verified handoff and dashboard drift correction (2026-12-16)
1. Owner enables GitHub Pages in Settings → Pages using GitHub Actions, then dispatches the main deployment and verifies the public URL. This assistant cannot change the repository Pages setting through the available GitHub connection.
2. Owner performs LAN-01 through LAN-12 on trusted private Wi-Fi, especially active-player disconnect/reconnect, same participant/slot/turn/result recovery, and input lock. Record only actual device/browser outcomes.
3. Choose the next gameplay feature only from a concrete issue observed during that playthrough. Until then, avoid synthetic feature work and preserve current authority/persistence invariants.


## v0.78 completed — verified handoff synchronization
- PR #84 is merged and exact merge-SHA CI passed. README dashboard and all nine operating records now reflect the verified main baseline.

## Next development gate
1. Owner enables Pages in Settings → Pages with GitHub Actions as source; verify a real main deployment and public URL.
2. Owner performs LAN-01 through LAN-12 on trusted private Wi-Fi and records pass/fail/blocked/not-run accurately.
3. Implement the next gameplay improvement only from an observed failure or concrete player friction; preserve all existing authority and persistence constraints.

## v0.78 verified merge closeout (2026-12-16)
- PR #84 merged from exact reviewed HEAD `227058696e214633eaf62ff092741244adfb1f9c` as main merge SHA `57aaea41f12c10f615ce90e13f92e05cec24717d`.
- Exact PR-head CI `49704607496` passed; Pages artifact build/upload `49704607629` passed. Exact merge-SHA main CI `49704689850` passed.
- PR #84 changed 10 files (+73/-2): README dashboard plus all nine operating records. A final review caught and corrected a stale CI hyperlink before merge; the corrected exact-head CI passed.
- README links dynamically to the live main branch and separately identifies the v0.78 runtime merge baseline and documentation closeout checkpoint. Open PRs after merge: 0. Repository Pages remains disabled (`has_pages=false`); artifact generation is not live publication. Physical TV/phone LAN play remains unverified.
- No runtime/gameplay code, LAN authority/protocol, score authority, checkpoint/schema, legacy payload, append-only restore history, Reduced Motion, dependencies, paid services, or Pages settings were changed.


## v0.79 — Pages trigger correction
- [x] Add automatic Pages workflow trigger for pushes to `main` while retaining PR build-only and manual main dispatch.
- [x] Add a Node test that protects the main-only deployment condition and scoped Pages permissions/actions.
- [x] Record the change in README and all nine operating documents.
- [ ] Owner enables GitHub Pages with GitHub Actions as source in Settings → Pages; verify a successful deploy job and actual public URL. No assistant-side setting change or public deployment is claimed.
- [ ] Owner performs LAN-01–LAN-12 on trusted private Wi-Fi and records real TV/phone outcomes. Do not invent gameplay changes without observed evidence.


## v0.79 follow-up — disabled Pages guard
- [x] Reproduce and inspect main-push deployment failure: artifact succeeded; deployment returned 404 while repository `has_pages=false`.
- [x] Add read-only repository Pages preflight and gate deploy on the enabled flag; preserve automatic main-push deployment once enabled.
- [x] Extend the workflow contract test for preflight output, dependency, and deploy condition.
- [x] PR #86 exact-head CI `49707915429` passed; Pages workflow `49707915514` passed with build/artifact success and deploy skipped while `has_pages=false`.
- [ ] Owner enables GitHub Pages with Actions source and verifies the actual public URL. LAN-01–LAN-12 still require owner-run physical playthrough on trusted private Wi-Fi.


## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Main-push Pages run `49707555828` exposed the disabled-Pages 404 after a successful artifact upload.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall with preflight/build/artifact success and deploy skipped while `has_pages=false`.
- Current main `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone play remain unverified.
- No runtime/gameplay, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.80 release gates — live audit (2026-12-16)
- [x] Recheck main SHA, exact-main CI, open PRs, all Actions pages, Pages workflow jobs, README, and nine canonical operating docs.
- [x] Correct README/dashboard evidence to current main `8af9c7151cf330a9dcb3561392e2f0325528c0c9` and exact CI 49708389207.
- [ ] Owner enables Pages in Settings → Pages with GitHub Actions as source; confirm a successful deploy and actual public URL. Current `has_pages=false`; latest deploy skipped.
- [ ] Owner completes LAN-01–LAN-12 on trusted private LAN and records each result.
- [ ] Only after physical evidence, select a concrete player-facing defect for runtime improvement. Preserve all existing authority/persistence/accessibility/free-local constraints.


## v0.80 verified merge closeout (2026-12-16)
- PR [#87](https://github.com/UForPel/wii-party-home/pull/87) merged from final reviewed HEAD `258b357468c26c464651db7a2056a93b18c32c0e` as `9ca86df368e70bba499b113cc0030f4e0dddbacf`.
- Exact PR-head CI [49709413060](https://github.com/UForPel/wii-party-home/actions/runs/49709413060) passed: production build, Vitest 19 files / 165 tests, Node integration 98/98. PR Pages workflow [49709412966](https://github.com/UForPel/wii-party-home/actions/runs/49709412966) passed build/artifact and skipped deploy as expected for a pull request.
- Exact merge-SHA main CI [49709588652](https://github.com/UForPel/wii-party-home/actions/runs/49709588652) passed. Main-push Pages workflow [49709588585](https://github.com/UForPel/wii-party-home/actions/runs/49709588585) passed preflight/build/artifact; deploy skipped because repository metadata remains `has_pages=false`.
- Open PRs after merge: 0. Pages public URL: not available / not verified. LAN-01–LAN-12 physical play: not run / unverified.
- Documentation-only change across README and nine canonical operating docs. No gameplay/runtime, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependency, Pages setting, local-device access, or external contact change.

## v0.82 audit and release gates (2026-12-16)
- [x] Recheck requested main SHA `21cfc1331ddedb17bdd83bda2c7e8dad963573f8` and exact-main CI 49711669323 (passed).
- [x] Confirm v0.81 PR #88 merge and exact-head/merge-SHA/final-doc CI: 49711097967, 49711231295, 49711502992 (all passed).
- [x] Fetch all Actions pages: 1,327 runs / 14 pages (CI 872, Pages 455; success 579, failure 163, cancelled 585).
- [x] Confirm open PR count 0 and read README plus all nine operating documents.
- [x] Re-read LAN checklist; LAN-01–LAN-12 results remain empty; physical owner gate retained.
- [x] Confirm Pages metadata `has_pages=false`, `homepage=null`; Pages build/artifact pass but deploy skipped.
- [ ] Owner enables GitHub Pages (Actions source) and verifies the actual public URL.
- [ ] Owner performs LAN-01–LAN-12 on a trusted private LAN and records pass/fail/blocked/not-run.
- [ ] Select runtime improvement only after a concrete owner-observed play issue is recorded.
- v0.82 is documentation-only; retain free/local operation and all LAN/score/persistence/schema/legacy/restore-history/accessibility protections.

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
