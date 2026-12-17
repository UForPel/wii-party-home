## Latest verified cycle — v0.81 (documentation-only; merged)
- PR #88 merged from HEAD `e009c38fa3a7fd28eca201192706d29c64ede1fe` as `90f5ca8a445c5bd70b86803738b18416bafc99c2`.
- Exact PR-head CI 49711097967 passed; PR Pages workflow 49711097966 passed preflight/build/artifact and skipped deploy.
- Exact merge-SHA CI 49711231295 passed; main Pages workflow 49711231280 passed preflight/build/artifact and skipped deploy.
- Open PRs: 0. Pages remains disabled (`has_pages=false`); public URL and physical LAN play are unverified.
- LAN-01–LAN-12 checklist results are blank. No gameplay change was justified; no runtime code changed.



## v0.81 live evidence closeout (2026-12-16)
- Verified main at cycle start: `e92b41da7e046760d5953d66ed1cbbdd82fb0530`; exact-main CI [49709909577](https://github.com/UForPel/wii-party-home/actions/runs/49709909577) passed on that exact SHA (dependency install, production build, and `npm test`).
- Main-push Pages workflow [49709909535](https://github.com/UForPel/wii-party-home/actions/runs/49709909535): Pages preflight passed, build passed, artifact upload passed, deploy skipped. Repository metadata: `has_pages=false`, homepage unset; no public URL or live deployment is verified. Owner must enable Pages in Settings → Pages using GitHub Actions, then verify the actual deployed URL.
- Open PRs: 0. Actions inventory: 1,313/1,313 across 14 pages (CI 865, Pages 448; success 570, failure 163, cancelled 580). These are cumulative historical outcomes, not a current health score.
- LAN checklist review: LAN-01–LAN-12 procedures are present, but every result remains blank. Physical TV + two-phone LAN play is unrun/unverified. No local device access or external contact occurred.
- No runtime/gameplay change is justified by current evidence. Preserve LAN and score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.
- Next owner gates: enable Pages and verify its actual URL; perform LAN-01–LAN-12 on trusted private LAN and record pass/fail/blocked/not-run. Implement a player-facing change only after a concrete observed issue is supplied.
## Latest verified cycle — v0.68 (merged; documentation-main CI passed)
- PR #74 merged from reviewed documentation-inclusive HEAD `3bf4ae6a9a504be44d18bb539d78f1252885d16e` as main SHA `70bf917c452870ff2568d708039ea37dd329f1fb`.
- Exact PR-head CI #730 / run `49541507689`: production build passed, Vitest 19/19 files / 157/157 tests passed, Node integration 96/96 passed.
- Exact merge-SHA CI #731 / run `49541719266`: same build and test totals passed.
- Pages artifact workflow #370 / run `49541507801` passed build/upload; deployment skipped because repository metadata reports `has_pages=false`. No live Pages deployment is claimed.
- Reviewed PR diff: 10 files (one browser UI test + all nine operating/reference docs), 262 additions, 8 deletions. No runtime or LAN protocol code changed.
- Post-merge: main equals merge SHA; PR #74 merged; open PRs: 0.
- Complete Actions inventory at merge: 1,101 runs across 12 pages (CI 731, Pages 370; 487 success, 152 failure, 462 cancelled; 351 push, 750 pull_request). Final documentation-main verification snapshot: 1,102 runs (CI 732, Pages 370; 488 success, 152 failure, 462 cancelled; 352 push, 750 pull_request). Lifetime totals only.
- Physical phone/TV, household Wi-Fi, and live Pages remain unverified. Final documentation-main CI #732 / run `49542155274` passed on exact SHA `a8ddc048f1790c390597ddf34f6afc99c563be32`: production build, Vitest 19/19 files / 157/157 tests, Node integration 96/96.

## Latest verified cycle — v0.67
- PR #73 merged: https://github.com/UForPel/wii-party-home/pull/73
- Feature HEAD `dccb18b61e76913aedb33d2c74b54f907ae1f7ec`; merge/main SHA `6e2d955785d15bf6b1d906f8ae969b7dd5500006`.
- Exact PR-head CI `49510035155`: production build passed, Vitest 19/19 files / 156/156 tests, Node integration 96/96.
- Exact merge-SHA CI `49510182366`: same build and test gates passed.
- PR Pages artifact `49510035144`: build and artifact upload passed; deploy job skipped because repository `has_pages=false`. Live Pages remains unavailable/unverified.
- Added one browser UI integration test in `src/ui/App.test.tsx`: two isolated profile-storage contexts, two controller app roots, persistent distinct participant IDs, joined snapshot timing, roster convergence, slot reassignment, concurrent reconnect, stale revision rejection, and superseded-socket callback fencing.
- Existing real OS LAN-host tests remain a separate evidence layer. No production defect was reproduced and no runtime/protocol code changed.
- Open PRs: 0 at closeout. Actions snapshot: 1,093 runs across 11 pages (CI 726, Pages 367; success 480, failure 151, cancelled 462; 349 push, 744 pull_request; 0 in progress). Lifetime totals, not current-main health metrics.
- Physical devices, household Wi-Fi, and live Pages remain unverified.


## Latest verified cycle — v0.66
- PR #72 merged as `719bad0d043a9ee469e352bcc18b885a7ca41f1a`.
- Final feature HEAD `349fa6233fd3fe475842764bde5e4ef025cd29b3`; exact-head CI `49506309993` passed production build, Vitest 19/19 files / 155/155 tests, and Node integration 96/96.
- Exact merge-SHA CI `49506478237` passed the same gates.
- Pages artifact `49506309820` passed build/upload; deployment was skipped because `has_pages=false`. Live Pages remains unavailable/unverified.
- Added real OS host coverage for simultaneous reconnect, identity replacement, slot preservation/non-collision, ordered roster convergence, valid state broadcast, stale revision rejection, and persisted session generations.
- No production code changed because no user-visible runtime defect was reproduced. Browser UI reconnect/revision tests remain passing.
- Physical TV/phone, household Wi-Fi, keyboard, touch, and screen-reader validation remain unverified.

## Latest verified release — v0.46
- PR #52 merged as `c648149187e330890b8bb01d5381bac164e2e33b`.
- Feature HEAD `93a1b3b96fa707b4bf4a631d84fc22264d166e00`; exact-head CI `49220005023` passed build, Vitest 14/14 files / 103/103 tests, Node 95/95.
- Exact merge-SHA post-merge CI `49220127315` passed the same checks.
- PR Pages artifact `49220005115` passed build/upload; deploy skipped for pull_request. Pages disabled; physical-device validation unverified.
- Scorecard now marks unresolved strike/spare bonus totals, retains engine-owned score values, and pins player identity during mobile horizontal scrolling. Existing keyboard, touch, semantic, and Reduced Motion support preserved.
- Protected checkpoint/legacy/migration/bowling/unknown-game/restore-history payloads and LAN authority boundaries unchanged.

## Latest verified release — v0.45
- PR #51 merged as `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`.
- Final feature HEAD `b32c2bcfec4df1f4749ff03c043915936403576a`; exact-head CI `49218264975` passed: build, Vitest 14/14 files / 101/101 tests, Node 95/95.
- Exact merge-SHA post-merge CI `49218428066` passed the same checks.
- Nine-document closeout commit `9160bf36f6037623c85ca471f04ef949399f40c6` CI `49218678104` passed.
- Actual OS-process retry exhaustion, pendingDelivery retention, graceful shutdown, same-directory restart, exact TV acknowledgement, duplicate ACK idempotency, and privacy-safe aggregate diagnostics are verified.
- Pages is disabled; live deployment and physical-device testing remain unverified.

## v0.43 — merged; post-merge CI pending
- Main merge SHA: `7934e5297314b7c7657ae0d5c9ac73370efb5473` (PR #49).
- Exact PR-head CI `49197948919` passed: build, Vitest 14/14 files / 101/101 tests, Node 92/92 tests.
- Pages artifact workflow `49197948949` passed build/upload; deployment skipped because `has_pages=false`.
- Post-merge CI `49198055154` for the merge SHA is in progress; wait for final status before declaring cycle fully closed.
- Physical-device testing remains unverified.

## v0.43 — code verification passed; merge pending
- Passing code HEAD: `8568f3b4bd8999a4799ae6b970c1483ae935738f`.
- Exact-head CI `49197753176`: build passed, Vitest 14/14 files and 101/101 tests passed, Node 92/92 passed.
- Verified UI reconnect after dropped TV acknowledgement and idempotent same-state replay.
- Verified actual OS-process timeout, durable pendingDelivery, graceful shutdown, same-directory restart replay, controller ACK rejection, server-issued session generation increment, stale socket closure, and accepted action generation provenance.
- Preservation gates passed: schema-v1 bytes/copy-only migration backup, schema-v2 bowling, opaque unknown-game payload, append-only restore-history.
- PR #49 merge and post-merge CI remain pending at this document revision. Pages deployment remains disabled; physical-device testing remains unverified.

## v0.43 — TV replay and host-process recovery
- UI: dropped-ack transport reconnect replays the same revision/eventId/payload; TV re-acknowledges while preserving the already-rendered state.
- OS process: pending delivery timeout, graceful shutdown, same-directory restart/replay, TV-only acknowledgement, controller reconnect generation, and stale closed-socket behavior are covered.
- Preservation gates: schema-v1 legacy bytes/copy-only migration backup; schema-v2 bowling; opaque unknown-game payload; append-only restore-history bytes.
- Evidence layers remain separate: UI fake-socket, in-process protocol, actual OS child process.
- PR #49 validation is in progress at this document revision. Pages disabled; physical-device validation remains unverified.

# Project Status

Updated: 2026-12-14

## Latest verified feature merge
- LAN restart recovery PR #7 merged by squash as `1be74cd9cb99361041a13d432fffe160de1191eb`.
- Final PR feature HEAD: `dd71a32e5b17244bb327fee7ccf36c649c008531`.
- PR exact-head CI `49039290902` passed: `npm ci`, TypeScript/Vite production build, Vitest 24/24, Node checkpoint/registry tests 18/18 (42 total).
- PR Pages artifact build `49039290927` passed build and artifact upload; deploy was skipped for `pull_request`.
- Main merge commit CI `49039370801` passed on `1be74cd9cb99361041a13d432fffe160de1191eb`.
- Post-merge Actions listing: 108 runs; open PRs: 0.
- All seven operating documents were reviewed at cycle start; SESSION_LOG, PROJECT_STATUS, ROADMAP, PROJECT_MEMORY, DECISIONS, BUTTONS_AND_ACTIONS, README, and LAN_HOST were updated.

## LAN host checkpoint recovery
- Versioned schema v1 local checkpoint with SHA-256 integrity envelope, 8 MB size bound, restrictive file modes where supported, temporary-file write, file fsync, and atomic rename.
- Default path: `.wii-party-home-data/lan-checkpoint.json`; optional local override: `WII_PARTY_HOME_DATA_DIR`.
- Persists room code, anonymous participant ID/name/player slot, bowling state, monotonic state revision, most recent 512 event IDs, and pending-roll outbox. WebSocket connections always restore as disconnected.
- Controller identity and TV room code use browser localStorage. IDs survive browser restarts in the same profile; clearing site data loses them. One active controller tab per browser profile is supported.
- Pending rolls are durably recorded before relay. After restart, TV receives base state + pending roll; it replays the roll and sends the matching next revision/ `appliedEventId`. Only then does the host clear the outbox and broadcast state.
- Stale/out-of-order state syncs are rejected. Storage failures fail closed; unpersisted rolls are not forwarded. Automatic retry storms are avoided.
- Corrupt/unsupported checkpoints are quarantined; the affected room starts clean with a visible warning rather than partially restoring data.
- Explicit room close removes the room checkpoint. Ordinary disconnect and process restart preserve it.
- BroadcastChannel remains separate and same-device/same-browser-profile only.

## Not yet verified
- Physical PC/NAS restart and TV/phone reconnection; real browser compatibility, firewall/Wi-Fi reachability, latency, motion permission, disk-full and power-loss behavior.
- Checkpoint is local and unencrypted; it is not a backup or authentication system. Use one host process per data directory and a trusted private LAN.
- GitHub Pages deployment URL and public response. PR artifact builds are not deployments.


## Portable LAN checkpoint backup/import
- Local CLI provides export, read-only preview, and import. Portable format v2 uses SHA-256; valid format-v1 backup envelopes migrate in memory to v2. Nested room checkpoint remains schema v1.
- Export refuses to overwrite an existing file or the live checkpoint. Import validates outer/inner checksums, registry schema, participant IDs, slot uniqueness, and pending-roll references before write; verifies the result and restores the original checkpoint on post-write failure.
- Host startup prunes only disconnected rooms older than 30 days without pending rolls. Missing legacy activity timestamps are retained conservatively.
- PR #8 merged as `13b2ed3c2a230cbd2b34297acc9fc6a27f6c6f6b`; feature HEAD `1b1f2dc712928102072e13bb269599c39acd7ccd`.
- Exact-head PR CI `49040376621` passed: build + Vitest 24/24 + Node tests 28/28 (52/52).
- PR Pages artifact run `49040376565` passed artifact build/upload; deploy skipped on pull_request.
- Main merge CI `49040436809` passed on merge commit `13b2ed3c2a230cbd2b34297acc9fc6a27f6c6f6b`. Open PRs: 0; Actions records reviewed: 116.
- Physical-device and power-loss tests remain unverified; Pages deployment remains unverified.


## Verification notes
- PR #8 exact-head CI and post-merge validation will be appended after Actions complete. The CLI and automated tests do not substitute for physical PC/NAS + TV + phone testing.


## LAN backup preview detail (PR pending)
- Preview output now includes room code, participant IDs/names/player slots, state revision, compact game-state summary, and pending-roll details/acknowledgement state.
- Invalid restore candidates report structured conflict codes and explanations before import; v1-to-v2 backup-envelope migration is explicitly described. Preview is read-only.
- Existing checksum validation, invalid-file quarantine on import, atomic restore verification and rollback remain in place. Exact-head CI passed on the first PR head; a small documentation/comment clarification now requires final-head CI verification.


## LAN backup preview diagnostics
- PR #9 merged as `7383fc32781559314520b54144e3bdc6e6ec7e42` (feature HEAD `22531ade73b1330912444cc247efac394e02927d`).
- Exact-head CI `49040998561` passed: build, Vitest 24/24, Node tests 32/32 (56/56 total). PR Pages artifact `49040998464` passed; deploy skipped on pull_request.
- Preview displays room participants and slots, state revision, concise game state, pending-roll acknowledgement data, and structured restore-conflict causes. Migration explains envelope v1-to-v2 separately from nested room schema v1.
- Preview is read-only. Import still independently validates, quarantines invalid files, post-verifies and rolls back the original checkpoint on failure.
- Main merge CI `49041040804` pending at time of status update; open PRs 0; Actions records reviewed 123.


## LAN room-selective restore (PR pending)
- Room-code selection supports add/replace of selected rooms and preservation of unselected live rooms.
- Read-only plan displays selected/add/replace/preserve room codes, counts, and migration result. Import rechecks the pre-confirmation live checkpoint SHA-256 to avoid stale-plan overwrites.
- Append-only hash-chained JSONL restore history records prepared/committed/rollback outcomes; rollback verification compares restored bytes with the original. Broken history fails closed.
- Existing checksum, invalid-backup quarantine, and post-write verification safeguards remain in place. Exact-head CI pending; physical LAN/device and Pages deployment remain unverified.


## LAN room-selective restore — merged
- PR #10 merged as cd8b52792fd19692384f31552fb7cb8b0c478a3e; feature HEAD 2fdf06abf070fc494b2c77ac31ee9442e2d9fdb6.
- Exact-head PR CI 49041982270 passed: build + Vitest 24/24 + Node 37/37 (61/61). PR Pages artifact 49041982144 built/uploaded successfully; deploy skipped for pull_request.
- Main merge CI 49042030443 passed on merge SHA cd8b52792fd19692384f31552fb7cb8b0c478a3e.
- Room-selective restore supports add/replace of selected rooms while preserving unselected live rooms. Read-only plan, stale-checkpoint digest guard, append-only hash-chained JSONL restore history, and byte-for-byte rollback verification are implemented.
- Invalid live checkpoints are not quarantined or modified by restore planning. Invalid-backup quarantine, backup checksums, migration and post-write verification remain.
- Actual Pages deployment, physical PC/NAS + TV/phone testing, LAN/firewall/browser compatibility and power-loss/disk-full behavior remain unverified.


## Restore confirmation hardening (PR #11 pending)
- Restore plan now exposes the SHA-256 digest of the exact live checkpoint bytes. CLI import requires the user to pass that digest with --confirm-digest; it rejects missing or stale confirmation instead of silently generating a fresh confirmation at import time.
- The plan and import commands are now explicitly implemented in the CLI, including room-code parsing. Exact-head CI pending.


## Restore confirmation binding — merged
- PR #11 merged as 9f3395ed3371c7d0ddc6fa177cf1cc49b61325ab; feature HEAD d61c366a0e1f03667aa8a2352df87a54b3116964.
- Exact-head PR CI 49042214686 passed; PR Pages artifact build 49042214712 passed upload, deploy skipped for pull_request. Main CI 49042258353 passed on merge SHA.
- CLI plan is implemented and prints the exact live checkpoint SHA-256 (or null/missing). CLI import requires --confirm-digest with the previously displayed value and rejects stale/missing confirmation.
- Selective room restore, preservation of unselected rooms, append-only hash-chained restore history, invalid-backup quarantine, existing checkpoint protection, and byte-for-byte rollback verification remain in place.
- Actual Pages deployment and physical LAN/device testing remain unverified.


## LAN restore history recovery CLI (PR pending)
- Added `npm run lan:backup -- history` / `history:verify` for read-only JSONL framing, sequence, hash-chain, and unresolved prepared-operation inspection.
- New transactions include transactionId. Unresolved prepared records block new imports.
- `npm run lan:backup -- recover` reports pending operation state and checkpoint digest. Explicit `--resolve-unchanged <sequence> --confirm-digest <digest|missing>` only appends a reconciliation history record when checkpoint bytes still match beforeDigest; checkpoint remains untouched.
- If checkpoint bytes changed or disappeared, automatic recovery is intentionally refused; manual comparison with an independent backup is required. Exact-head CI pending.


## LAN restore history recovery CLI — merged
- PR #12 merged as `de2b3868b35fe72725f06984e3e03c5d35bfef08`; feature HEAD `1bab8f83e71d47a16e2bc93a43446f019b960af2`.
- Exact-head CI `49046589411`: build success, Vitest 24/24, Node 40/40 (64/64). PR Pages artifact `16647467827` built/uploaded; deploy skipped for PR. Main CI `49046645726` passed on merge SHA.
- `history` / `history:verify` inspect strict JSONL framing, sequence, hash chain, and pending prepared operations. `recover` is read-only by default; explicit digest-bound reconciliation is allowed only when checkpoint bytes still match beforeDigest. Changed/missing checkpoint state is not auto-modified.
- New imports are blocked while prepared operations remain unresolved. Checksum validation, invalid-backup quarantine, --confirm-digest guard, existing checkpoint protection and rollback verification remain.
- Main SHA `de2b3868b35fe72725f06984e3e03c5d35bfef08`; open PRs 0; Actions reviewed 162. Repository Pages currently disabled; actual LAN/device testing unverified.

## LAN restore history process integration and retention hardening (in progress)
- Actual Node child-process integration tests cover `history`, `history:verify`, and `recover`, including unresolved prepared status, digest-confirmed reconciliation, and unchanged checkpoint bytes.
- JSONL diagnostics now distinguish partial final records, empty/blank/invalid lines, duplicate/discontinuous sequences, previousDigest chain breaks, and recordDigest SHA-256 mismatches with line/sequence context.
- Canonical restore history is permanent append-only for the checkpoint lineage. No automatic prune/compact/rotate/delete/reset; independent archives are separate copies. Disk pressure must fail closed and block new restores.
- Exact-head CI pending; physical LAN/device behavior and Pages deployment remain unverified.

## LAN restore history CLI integration and retention — merged
- PR #13 merged as `22f9fad1040bec59e0683785b001e8cec35615a0`; feature HEAD `954116dc68e0ddc824f16681d813175a8d4a1066`.
- Exact-head CI `49048738605` passed: Vitest 24/24 + Node 44/44 (68/68); Pages artifact build/upload `49048738604` succeeded, deploy skipped for pull_request. Main merge CI `49048805581` passed.
- Real-process tests execute history/history:verify/recover and exact --confirm-digest reconciliation. Partial JSONL, duplicate/discontinuous sequence, previousDigest, and recordDigest corruption diagnostics include line/sequence context.
- Canonical history is permanent append-only for its checkpoint lineage. Automatic prune/compact/rotation/deletion/reset is prohibited; separate archives do not replace the canonical file.
- Actual physical LAN/device and Pages deployment behavior remain unverified.


## 2026-12-13 — Current verified baseline and product gap
- Latest main HEAD at review: `702b3931f764bd1a38d7875209b7b0c4aac8adbc`.
- PR #13 is merged; live open-PR search returned 0.
- Exact-main push CI run `49048952355` completed successfully. Its `verify` job passed checkout, Node 22 setup, `npm ci --no-audit --no-fund`, `npm run build`, and `npm test`.
- Latest CI evidence available in this review is the exact-head run above. A complete repository-wide Actions history count was not independently established in this review.
- The repository is public, default branch is `main`, and current repository metadata reports `has_pages=false`. Pages deployment and public URL are not verified.
- The seven operating documents plus the improvement-loop and LAN host reference were reviewed. PR #13's child-process history/recovery integration and permanent append-only retention are merged.
- Product state: playable ten-frame bowling browser prototype; TV/controller split; optional PC/NAS LAN WebSocket host; participant/turn management; checkpoint restore and backup/restore CLI.
- Product gap: the current TV scoreboard emphasizes player totals and roll count but does not yet present a complete per-frame bowling score grid. Bowling animation/polish and real device verification remain incomplete.
- Next implementation is v0.25 bowling presentation: a tested score-grid projection and responsive frame-by-frame UI. It must reuse the existing BowlingState and preserve server-authoritative scoring.
- Physical PC/NAS + TV + phone behavior, actual motion permission, real network recovery, power-loss behavior, and TV compatibility remain unverified. No local device was accessed in this review.
- Reference links and acceptance gates are maintained in [REFERENCE_GUIDE.md](REFERENCE_GUIDE.md) and [ROADMAP.md](ROADMAP.md).


## PR #14 — gameplay-first roadmap and references merged
- PR #14 merged as `0773a1ff57c17de4dda770796a9c5e2e5a669b8e`; feature HEAD `55b196bad5a3216eb710e64472b00e75197f7680`.
- PR exact-head CI `49050063651` passed; Pages artifact build/upload `49050063657` passed and deploy was skipped for pull_request.
- Post-merge main CI `49050111198` passed on the merge SHA: install, build, and tests.
- Full Actions listing reviewed across 2 pages: 186 runs; open PRs after merge: 0.
- New `docs/REFERENCE_GUIDE.md` provides stable browser, accessibility, WebSocket security, testing, and Pages references. README and operating documents link to it.
- The next product milestone is v0.25 bowling presentation: a complete per-player ten-frame score grid and reduced-motion feedback, derived from existing `BowlingState`. No duplicate scoring logic or LAN authority changes.
- Pages and real-device behavior remain unverified; repository metadata reports `has_pages=false`.


## 2026-12-13 — v0.25 bowling scorecard implementation (feature branch)
- Baseline rechecked at `f0c2d40c7c47abd1747d7479514e110e26733d9a`; prior exact-main CI run `49050201036` passed all install/build/test steps. Open PRs were 0; Actions history contained 191 runs across two pages.
- Added `src/game/scoreboard.ts` as a display-only projection of the existing `BowlingState`. Roll scoring continues to come from `scoreRolls` in `bowling.ts`; no second scoring authority is introduced.
- Added per-player ten-frame scorecards, X/spare/zero marks, settled cumulative frame totals, tenth-frame third-ball marks, active-player/frame emphasis, and final total.
- Replaced the total-only TV score cards with a semantic table and mobile horizontal-scroll container. Added a live turn/game-complete status and presentation-only ball-roll animation with `prefers-reduced-motion` fallback.
- Added projection tests for strike bonus, spare bonus, open frames, tenth-frame spare bonus, perfect game, and active-player projection, plus TV UI tests for grid structure and a local roll update.
- Feature branch: `feat/bowling-frame-scoreboard`. Exact-head CI and Pages artifact checks are pending PR creation. Local `npm ci` could not be run in the isolated container because outbound DNS/network access to GitHub is unavailable; rely on GitHub Actions for reproducible install/build/test verification and report its actual result.
- LAN room authority, active-player validation, checkpoint persistence, append-only restore JSONL, BroadcastChannel same-device scope, and free/local architecture were not intentionally changed. Physical TV/phone/browser testing remains unverified.


## 2026-12-13 — v0.25 bowling scorecard merged and verified
- PR #15 merged: https://github.com/UForPel/wii-party-home/pull/15
- Feature exact HEAD: `9199f1a9c2f3a3393babdf7ac7523b9cc60ae720`; merge commit: `ca423c0cdee2010e65e6e32b21b35fb1b9fb9036`.
- Exact-head PR CI run `49051001877` passed all steps: `npm ci`, `npm run build`, and `npm test`.
- Exact-head Pages artifact run `49051001866` passed build and `upload-pages-artifact`; deploy was skipped as expected for a pull_request event.
- Post-merge main push CI run `49051048297` passed on the merge commit.
- The scorecard renders per-player ten-frame roll marks, settled cumulative frame totals, tenth-frame bonus rolls, total score, active player/frame, and final state. UI is horizontally scrollable on narrow screens; ball animation is presentation-only and disabled for reduced-motion preference.
- Existing `bowling.ts` / `scoreRolls` remains the sole scoring authority. No LAN authority, turn validation, checkpoint/restore history, BroadcastChannel scope, or paid/cloud architecture was changed.
- Open PR search after merge: 0. Repository Pages remains unverified/not activated (prior metadata reported `has_pages=false`); artifact success is not a live site deployment.
- Physical TV + multiple-phone LAN behavior and TV browser compatibility remain unverified. Local `npm ci` was not run in the isolated container due DNS/network restrictions; GitHub exact-head CI supplied successful install/build/test evidence.
- Next milestone: v0.26 physical-device LAN checklist and verification, followed by further lane/pinfall presentation polish without coupling animation to scoring.


## 2026-12-13 — Autonomous improvement and conversation-record policy
- Operating authorization updated 2026-12-13: routine public-repository development and GitHub operations may proceed autonomously within project safeguards.
- Exclusions remain absolute: no local-device access, no external contact, and no collection/exposure/processing of personal/private information or weakening of privacy/security protections.
- Recursive improvement now explicitly covers evidence-based workflow efficiency, decision quality, test completeness, failure prevention, and handoff quality. It does not change model weights and cannot unilaterally change governance or permissions.
- Current baseline at policy update: main `f30a50e059c3ceb77763ac0ee055e228fbeab8ac`; 0 open PRs; 198 Actions runs available across two pages; exact-main docs CI `49051132524` completed successfully.
- No product code or live deployment changed in this cycle. Device compatibility and live Pages remain unverified.


## v0.26 — LAN readiness checklist and bowling presentation (2026-12-13)
- v0.26 implementation merged in PR #16 (`a2545736528f267ef3d5050ac78d27f86d89e9ac`).
- `LAN_DEVICE_TEST_CHECKLIST.md` now covers PC/NAS host, TV browser, two phones, turn authorization, frame progression, tenth-frame bonus, reconnect, host restart recovery, read-only history integrity, same-device preview boundary, motion fallback, and reduced-motion behavior.
- UI regression coverage now includes two-player turn changes, scorecard total updates, tenth-frame spare bonus display, and completed-game state. PR exact-head CI `49052145241`: 33/33 Vitest tests and 44/44 Node tests passed; build/install passed.
- Decorative ten-pin fall effect is driven only by presentation state and respects `prefers-reduced-motion`; scoring authority remains `src/game/bowling.ts` `scoreRolls`.
- Pages artifact `49052145257` succeeded, but deploy was skipped on pull_request. Post-merge main CI `49052191343` passed. Live Pages remains unverified.
- No physical devices were accessed; device compatibility and host-restart recovery remain unverified pending an owner-run test. No personal data was collected.

## v0.27 — Bowling feedback and Actions runtime (merged)
- Added persistent, accessible roll outcome text for strike, spare, open frame, and tenth-frame bonus delivery. Feedback is derived from the existing game state and does not participate in score calculation or networking.
- Reduced-motion mode retains outcome, turn, and score information while decorative motion is disabled.
- Added UI regressions for outcome classification and reduced-motion information retention.
- CI/Pages workflow action versions updated to Node 24-compatible releases (checkout v5, setup-node v5, deploy-pages v5; Pages artifact v5 is composite). App build Node version remains 22.
- Exact PR HEAD CI, Pages artifact, merge, and post-merge CI evidence will be appended after runs finish. Physical-device compatibility and live Pages deployment remain unverified.


- Runtime follow-up: the first v0.27 artifact run showed the nested Node 20 action warning in upload-pages-artifact@v4; the workflow now uses v5, which pins upload-artifact@v7.0.0 with runs.using: node24. Recheck fresh logs before marking the warning resolved.


## v0.27 final verification
- PR #17 merged as `4cae1298af4dd2b055f795b7c591ddf734817350`; final PR HEAD `693687165612050efc34328533fc3a48ea2d419e`.
- Exact-head CI `49054748862`: build passed, Vitest 35/35 across 6 files, Node tests 44/44.
- Pages artifact `49054748196`: build and upload succeeded (artifact `16651435272`); deployment skipped for `pull_request`. `has_pages=false`; live deployment remains unverified.
- Post-merge main CI `49054813225` passed. 215 Actions records reviewed; 0 open PRs.
- Node 20 warning cleared by upgrading the Pages artifact composite to v5, which embeds upload-artifact v7.0.0 / node24. Physical-device compatibility remains unverified.


## 2026-12-13 — Live baseline and user-facing progress report
- Live main: 116ca93529d4350210e453fdbdc49970661fcd6d. Open PRs: 0. Actions API total: 217; latest 100-run page inspected, older pages not fully re-reviewed this cycle.
- Latest exact-main push CI 49054979993 succeeded on current main. Previous main CI 49054923921 also succeeded.
- Last verified v0.27 tests: 35 Vitest + 44 Node = 79; exact feature HEAD CI 49054748862; post-merge main CI 49054813225 passed.
- Pages was previously reported has_pages=false; no live deployment is claimed. Physical PC/NAS + TV + multiple-phone compatibility remains unverified.
- Bowling is a playable prototype, not a completed party-game collection. LAN host/recovery and scorecard foundation exist; physical compatibility and public Pages delivery remain outstanding.
- Next milestone: issue #18 (tenth-frame bonus guidance, accessible scorecard navigation, and progress dashboard): https://github.com/UForPel/wii-party-home/issues/18.
- Numeric progress percentage is withheld until weighted acceptance criteria exist. ETA is also withheld until issue #18 is decomposed and measured; owner-run hardware and Pages activation are separate dependencies.
- Earlier chat mockup's 10/10 test counter was illustrative, not a verified project metric; never reuse it.
- Chat reports must include an interactive next-development action and direct issue/PR link. Missing either is an incomplete handoff.


## 2026-12-13 — v0.28 feature branch in progress
- Feature branch: `feat/v0.28-accessible-bonus-progress` from main `f80f4116a4978f9ff9124f803407863b8c62a8f0`.
- Implemented pending exact-head CI: tenth-frame bonus guidance, correct consecutive-strike feedback, keyboard-operable scorecard region, screen-reader labels/caption, and regression tests.
- Weighted project criteria: 65/100 points (6/10 criteria complete). The v0.28 criterion remains in-progress until exact-head CI passes. Remaining weights: additional original games 15, Pages deployment 5 (blocked/not verified), physical TV + PC/NAS + two-phone validation 5 (unverified), and v0.28 verification 10.
- ETA: v0.28 code/CI closeout 1–3 days (medium confidence); first public LAN-ready release 1–2 weeks after code closeout (low confidence), excluding unknown Pages/hardware scheduling.
- No scoring engine, LAN authority, BroadcastChannel boundary, checkpoint, append-only restore history, or paid/free architecture changes.
- Exact-head CI, Pages artifact, actual Pages deployment, and physical device tests are separate gates; all pending at this entry.
- Progress source: [PROJECT_PROGRESS.json](PROJECT_PROGRESS.json).


## 2026-12-13 — v0.28 implementation verified; merge pending
- Feature branch: feat/v0.28-accessible-bonus-progress; PR [#19](https://github.com/UForPel/wii-party-home/pull/19), head `8b8d33dcf01d1bb38a9513dc987a1d8ff62b0763`, base main `f80f4116a4978f9ff9124f803407863b8c62a8f0`.
- Exact-head CI [49060627397](https://github.com/UForPel/wii-party-home/actions/runs/49060627397) passed: build, 7 Vitest files / 44 tests, Node test runner 44/44.
- Pages artifact run [49060627362](https://github.com/UForPel/wii-party-home/actions/runs/49060627362) succeeded; artifact `16653098290` (`github-pages`, 82,513 bytes, SHA-256 `8733d7caed2459ccef4af7021d5e64f8c3bd40b712e8027eb9049e14c61a08eb`). Deployment was skipped for pull_request; this is not a live Pages deployment.
- First CI attempt failed because newly appended UI test helpers were outside their original describe scope. Logs identified the missing names; helpers were scoped locally, cleanup added, and the later exact-head CI passed. A follow-up review also added explicit image roles for roll-mark accessible names and coverage for both strike bonus deliveries.
- Weighted progress is now 75/100 (7/10 criteria complete). Remaining: additional original games 15 points (planned), Pages deployment 5 (blocked/not verified), and physical TV + PC/NAS + two-phone test 5 (unverified).
- v0.28: tenth-frame strike/spare bonus guidance, accurate second-strike/bonus-delivery feedback, keyboard horizontal scorecard navigation, screen-reader instructions/caption/roll labels, and regression tests are complete.
- Invariants: no changes to `src/game/bowling.ts` / `scoreRolls`, LAN authority/protocol, BroadcastChannel scope, checkpoint semantics, append-only restore history, or free/local architecture.
- Remaining gates: review final PR diff, merge after all required checks pass, verify post-merge main CI. Live Pages setting/deployment and physical devices remain unverified.
- ETA: code milestone complete; merge/verification closeout expected this cycle if checks stay green. First public LAN-ready release estimate 1–2 weeks after code closeout (low confidence), excluding unknown Pages/hardware scheduling.


## Final v0.28 HEAD verification — 2026-12-13
- Final PR #19 HEAD: `5dffa1c8032acc5a778e68816b6d9c83b8a62292`; mergeable, open.
- Exact-head CI `49060791131`: success — production build, Vitest 44/44 (7 files), Node 44/44.
- Pages artifact run `49060791116`: success; artifact `16654000819`, 82,512 bytes, SHA-256 `022903ffdd804f224410b4a497093eb4897b7a22421ac520c363f4035fb46f80`. Deployment skipped for pull_request.
- Weighted progress: 75/100. Remaining: original additional games 15 points (planned), Pages deployment 5 (blocked/not verified), physical device verification 5 (unverified).
- Merge and post-merge main CI pending. Live Pages and physical device status remain unverified.


## 2026-12-13 — v0.28 merged and verified
- PR [#19](https://github.com/UForPel/wii-party-home/pull/19) merged by squash as `966c1e0905e4390890ed0f6c78490c4f7a1b5673`; no open PRs at post-merge check.
- Final PR HEAD `7cce62fa0fb46bf34883558d1f0a66ede86a48a3`: exact-head CI [49060891956](https://github.com/UForPel/wii-party-home/actions/runs/49060891956) passed production build, 7 Vitest files / 44 tests, and Node 44/44.
- Pages artifact workflow [49060892047](https://github.com/UForPel/wii-party-home/actions/runs/49060892047) passed and uploaded artifact `16653942066` (82,513 bytes; SHA-256 `bf77a6baf3cf418d55e19e54cc5f505be0ec0f1b85a3d683a572b15238545f2d`). Deploy job skipped for pull_request; live Pages remains unverified.
- Post-merge main CI [49060949334](https://github.com/UForPel/wii-party-home/actions/runs/49060949334) passed on merge commit: build, 44 Vitest tests, Node 44/44.
- Weighted progress: 75/100. Remaining: additional original games 15 (planned), Pages deployment 5 (blocked/not verified), physical TV + PC/NAS + two-phone test 5 (unverified).
- Next issue [#20 — Pattern Recall](https://github.com/UForPel/wii-party-home/issues/20) is open. It starts with a deterministic isolated game engine; LAN integration is a separate gate after reviewing existing authorization/recovery boundaries.
- No scoring authority, LAN host protocol, BroadcastChannel scope, checkpoints, append-only restore history, or free/local architecture changed. No device access, external contact, or paid services.


## v0.29 Pattern Recall — implementation under verification
- PR [#20](https://github.com/UForPel/wii-party-home/pull/20), branch `feat/v0.29-pattern-recall`; implementation HEAD before documentation synchronization: `a970a9f12c46d76d09ced2dd7657c3d6746c7ec2`.
- Added separate deterministic engine, scoring/turn/round tests, TV view, phone-sized controller view, keyboard/touch input, shape + letter/name cues, reduced-motion styling, and route tests.
- Local preview only: isolated same-device BroadcastChannel. No Pattern Recall LAN integration. Existing bowling engine, LAN host protocol, checkpoint/outbox, revision/deduplication rules, and append-only restore history are unchanged.
- Exact-head CI and Pages artifact are pending. Live Pages deployment and physical-device compatibility are not claimed. Weighted progress remains 75/100 until CI acceptance.


## v0.29 Pattern Recall — exact feature-head acceptance verified
- Feature code HEAD `eb1fceac8a39210b20076000a6aec54fef76f7a6` passed exact-head CI [49077680912](https://github.com/UForPel/wii-party-home/actions/runs/49077680912): production build, 10 Vitest files / 61 tests, Node 44/44.
- Pages artifact [run 49077680940](https://github.com/UForPel/wii-party-home/actions/runs/49077680940) succeeded; artifact `16660484409`, 86,383 bytes, SHA-256 `5479d777b139a3cab6dcebdbffe18a2d2588605507cb7f9a3842cf4e2c6adb17`. Deploy job skipped for pull_request; no live Pages deployment is claimed.
- Weighted progress: 90/100. Second original game criterion (15 points) is complete after exact-head CI. Remaining: Pages 5 points blocked/unverified; physical-device validation 5 points unverified.
- PR #20 merged as `f344e6abd9bffcbe1437d51059ff1068d7976446`; post-merge main CI 49077920107 passed. The latest main documentation HEAD is separately verified by CI 49078019165. Pattern Recall remains same-device preview only; LAN boundary review is Issue [#21](https://github.com/UForPel/wii-party-home/issues/21).


## v0.29 Pattern Recall — merged and main verified
- PR [#20](https://github.com/UForPel/wii-party-home/pull/20) merged by squash as `f344e6abd9bffcbe1437d51059ff1068d7976446`.
- Exact PR HEAD `ca44c1039b9897948be1b31ed6e97c50355562df` CI [49077838201](https://github.com/UForPel/wii-party-home/actions/runs/49077838201) passed: production build, 10 Vitest files / 61 tests, Node 44/44.
- Pages artifact [run 49077838192](https://github.com/UForPel/wii-party-home/actions/runs/49077838192) uploaded artifact `16661041362` (86,358 bytes; SHA-256 `2145e5603900dcd8be2b4d06a119559d744d135d480c6877975dc86152ac1123`). PR deploy skipped; live Pages deployment remains unverified.
- Post-merge main CI [49077920107](https://github.com/UForPel/wii-party-home/actions/runs/49077920107) passed on merge commit `f344e6abd9bffcbe1437d51059ff1068d7976446`: build + 61 Vitest + 44 Node tests.
- Open PRs: 0. Weighted progress: 90/100. Remaining: Pages 5 points blocked/unverified; physical-device testing 5 points unverified.
- Next: Issue [#21](https://github.com/UForPel/wii-party-home/issues/21) — review LAN authorization, turn ownership, duplicate IDs, revisions, checkpoint/outbox, and recovery before considering any Pattern Recall LAN connection.


## v0.30 — LAN boundary review in progress
- Decision: Pattern Recall remains same-device-only. Existing LAN host/checkpoint is bowling-only (schema v1, `validBowlingState`, `pendingRoll`, `appliedEventId` acknowledgement); no safe direct Pattern Recall integration is possible without a separate versioned protocol/checkpoint change.
- Reviewed trust model: TV role is not authenticated beyond first join while vacant; room code and controller localStorage ID are not credentials; Origin is unchecked; plain LAN HTTP has no TLS. Existing payload/rate bounds, active-slot check, bounded 512-event dedupe, one pending roll, and exact-next-revision host sync were traced.
- Added isolated pure reducer + regression tests for deterministic replay, reconnect snapshot, stale revision, out-of-turn/forged slot, duplicate/conflicting event ID, concurrent action, and pending-action recovery. No LAN socket/checkpoint wiring.
- Exact-head CI pending. Bowling scoring, LAN host/client, checkpoint schema, and append-only restore history remain untouched. Full matrix: [PATTERN_RECALL_LAN_BOUNDARY.md](PATTERN_RECALL_LAN_BOUNDARY.md).


## v0.30 PR #22 evidence update
- Implementation HEAD `ff32256bb37cdf8e00dbd99d22352a96b696fe56`: CI 49079738764 passed production build, 11 Vitest files / 71 tests, Node 44/44.
- Pages artifact 16661489049 uploaded by run 49079866793 (86,383 bytes; SHA-256 `78dbcd032ccdbf8b16d2f06014122fdb8525602c0c2a992e3fe3cd59d672a9c2`); PR deploy skipped.
- Final docs HEAD `c92fcfee39c2b6298be3fcf4a2ae5412a05f5055` CI run 49079866725 remains pending with zero jobs. Exact final-head CI is unverified; PR #22 must not merge until a green run is attached to the current head.
- Live Pages deployment and physical-device compatibility remain unverified. Pattern Recall remains disconnected from LAN.


## v0.30 final verification state
- PR #22 remains open. Latest reviewed head before this status commit: `866dd4153b3a97601e30a9fe5e30525d92bd3c4f`.
- Implementation-head CI 49079738764 passed build + 71 Vitest + 44 Node tests. Latest-head CI 49080012245 is pending with no jobs; older CI 49079827142 remains in_progress with no steps, apparently holding the PR concurrency group. Do not merge until a green exact-head CI completes.
- Pages artifact 16660988740 uploaded successfully; deploy skipped. Repository `has_pages=false`; live deployment unavailable/unverified.
- All 316 Actions runs were paginated: 143 success, 123 cancelled, 48 failure, 1 pending, 1 in progress. Main `e89dd6127a2ad5307e5d5908374eef3078ecce14` CI 49078101667 passed.
- No LAN transport, host, registry, client, checkpoint schema/store, bowling scoring, or append-only restore-history implementation changed. Pattern Recall remains same-device only.


## v0.31 — Issue #23 design/test slice
- PR #22 v0.30 merged by squash as `e05217b66d9a0dc738cd237d20d685899976cbaa`; exact-head CI `49080126059` succeeded on PR HEAD `8a850a18f42a16c55068c872fe1df7bc46bd0e54`. Pages artifact run `49080126058` uploaded artifact `16661363083` (86,357 bytes, SHA-256 `b54a988b1dff209b24db7dcfdfe8c66f58764cc8bd687238553ed7560ac64f64`); PR deploy skipped; live Pages remains unverified.
- Issue #23 implementation is on `feat/v0.31-multigame-lan-contract-mainline`. Isolated schema/auth/origin/actor/outbox contract helpers, Node regression tests, and design matrix are included. Exact-head CI is pending.
- Pattern Recall LAN remains disconnected. No changes to `server/lan-host.mjs`, `server/room-registry.mjs`, `server/checkpoint-store.mjs`, bowling scoring, or append-only restore-history implementation.
- Unverified: real filesystem crash durability, cross-process lock enforcement, real socket auth/origin integration, live Pages deployment, and physical devices.


## v0.31 — Issue #23 design/test milestone completed
- Latest main merge: `371b42b059490bf10e807dc3c381f4b3b8623aa8` (PR #25). Exact PR HEAD `172b5e4c0da4c5232da5288ce35ff66d5c36bcd6` CI `49105358877` passed: production build, 11 Vitest files / 71 tests, Node 55/55.
- Post-merge main CI `49105439335` passed on the merge commit.
- Pages artifact run `49105358882` uploaded `github-pages` artifact `16671744384` (86,382 bytes; SHA-256 `03b7a9ec65f3880ef7e7de2bc6ec4f4adfc5828fdfbbbf3092ae79b6af93b003`). Deploy skipped on pull_request; live Pages remains unverified.
- Issue #23 design/test acceptance is complete. Pattern Recall remains LAN-disconnected. Next implementation gate: [Issue #26](https://github.com/UForPel/wii-party-home/issues/26), requiring real host integration tests, durable crash recovery, and process locking.
- Unverified: actual host credential/Origin enforcement, real filesystem crash durability, cross-process lock enforcement, live Pages deployment, and physical devices.


## v0.32 — Issue #26 host integration in progress
- Main baseline at start: `a418b98436f98392343dcdd5bff4c2517824c202`; its latest commit-scoped push CI `49105584490` passed. Open PR count at start: 0.
- Current branch: `feat/v0.32-real-lan-host-integration`.
- Implemented on branch: TV bootstrap credential, exact WebSocket Origin enforcement, membership-derived actor/session generation, real WebSocket integration harness, exclusive checkpoint-directory lock, dual v1/v2 checkpoint read and explicit preserved migration, v2 bowling write merge preserving other games, append-only history protection, durable outbox filesystem crash/replay tests.
- Pattern Recall LAN remains explicitly disabled. Existing bowling transport remains the only enabled game.
- Exact-head feature CI: pending. Pages artifact: pending. Live Pages deployment: not verified. Physical PC/NAS/TV/phone compatibility: not verified.
- Full historical Actions enumeration: unavailable from the commit-scoped workflow interface used in this cycle; latest main push run and job steps were inspected.


### Corrective review after initial CI attempt
- Initial intermediate-head build failure `49108162854` was a TypeScript socket-close signature mismatch; corrected in the client type.
- Added room-bound TV credential semantics, full rollback of membership/event-cache state on persistence failure, and rejection of lossy migrations containing unknown v1 fields.
- Intermediate Pages artifact `16673637166` belongs to HEAD `d60a7ab436145fefdde91a8b16e9b8af357d760f`, not the later final feature HEAD. Final exact-head CI/artifact must be rerun from the replacement PR.


### Pattern Recall outbox implementation boundary
- The transport/outbox pipeline is integrated and tested through real WebSocket + RoomRegistry using an injected deterministic reducer. Pending and committed states are fsync-persisted; crash/reconnect replay is covered.
- Production remains explicitly disabled because the actual Pattern Recall game-engine reducer/client protocol is not yet wired. This is a remaining acceptance gate, not an unverified success claim.


### Final test review
- The first PR #28 run's production build passed, but the test phase exposed issues in test assumptions and wildcard Origin handling. Corrective commits are present on the final verification source branch.
- No final exact-head CI or final-head Pages artifact is claimed until the replacement verification PR completes.


### Current test harness correction
- Replaced race-prone one-shot WebSocket test listeners with persistent per-socket frame queues. Previous exact-head CI failures remain intermediate; final verification is still pending.


## v0.32 — merged host integration status
- Latest v0.32 merge commit: `ae5f561e77980829c62f9c905d89e5854fc12f93` (PR #31).
- Exact feature HEAD `59594a8cb6f3165ea4db8eafcec4ff8fbd4b9a7e` CI `49110048038` passed: production build, 11 Vitest files, Node 72/72. Post-merge main CI `49110196161` passed.
- Pages artifact `16674188840` uploaded by run `49110048129`; deploy skipped. Live Pages deployment unverified.
- Open PRs: 0. Issue #26 remains open for real Pattern Recall reducer/client protocol integration.
- PatternRecallOutbox is wired and tested using an injected deterministic reducer; production flag remains false and no game reducer is supplied. Pattern Recall LAN is not connected.
- Physical PC/NAS/TV/phone compatibility remains unverified.


## v0.33 — Pattern Recall reducer/protocol implementation (PR #32)
- PR: https://github.com/UForPel/wii-party-home/pull/32
- Base main: 96575c074fb2248ad958f060d3bc4b13b2c06dbc
- Feature HEAD at PR creation: 47f1420cdcf53f09065987f3ed89294744ca226c
- Implemented: actual game-engine reducer adapter; runtime Pattern Recall state/action validation; server membership/player-slot authorization; event fingerprint conflict rejection; shared LAN action/state/ack protocol; committed state broadcast to all room members; crash/reconnect replay tests across all outbox ordering boundaries.
- Preservation assertions: schema-v2 bowling entry and append-only restore-history fixture bytes remain unchanged through Pattern Recall actions. Existing schema-v1 immutable/migration regression tests remain part of CI.
- CI run 49112206060: queued at log time. Pages workflow run 49112206080: queued at log time. Do not mark either successful until the final PR HEAD has completed.
- Remaining: implement a real LAN WebSocket connection experience in the Pattern Recall TV/controller UI; production outbox remains disabled. Live Pages deployment and physical-device validation remain unverified.


### v0.33 code verification — 2026-12-13
- Verified code HEAD: 719521582eba750b38dffaaaed5299aa5deec461.
- Exact-head CI: 49112795651 passed — build, Vitest 12/12 files and 73/73 tests, Node 77/77.
- Pages workflow: 49112795647 passed build/upload; artifact 16674929226, 86,506 bytes, SHA-256 7add337bd06de7a91b7f2eb8576b8cac952acf5d502f55613e17de8c351c3d7a. Deploy skipped.
- The final PR head changes after docs updates and needs a fresh CI run. Pattern Recall LAN remains disabled. Actual LAN controller UI, live Pages deployment, and physical-device validation are still unverified.


## v0.33 merge checkpoint
- Merged PR #32: https://github.com/UForPel/wii-party-home/pull/32
- Main merge commit: 63353f7e202df045d7b3b656cae31edbd69bc4ad
- Exact PR-head CI 49112974017 passed: build, Vitest 12 files / 73 tests, Node 77/77.
- Post-merge main CI 49113093224 passed.
- Pages artifact 16675867182 uploaded (86,508 bytes; SHA-256 79511b575844c14bdf0dd2fadb219b01881bd649c6827a213e9fb40f1e126aa); deploy skipped.
- Issue #26 remains open. Production Pattern Recall LAN remains disabled pending LAN UI connection flow/browser tests. Live Pages deployment and physical-device verification remain unverified.


## v0.34 implementation status
- PR #33 open: https://github.com/UForPel/wii-party-home/pull/33
- LAN UI and protocol integrated. Host owns reducer/scoring. Actions include expectedRevision; reconnect retries preserve event ID and original revision; stale actions rejected; UI state revisions monotonic.
- Host initializes a fresh schema-v2 Pattern Recall game before displaying room code. Existing schema-v1 checkpoints are fail-closed and byte-preserved. Bowling v2 data and append-only history are covered by regression tests.
- Code HEAD 972bdd8afa88f7d2e2e43e757f108903383a87a7 passed CI 49114977018 (Vitest 77/77, Node 80/80). Pages artifact 16676985744 uploaded; deploy skipped.
- Host enablement changed to true in the PR branch after that pass; final exact-head CI pending. Main still has enabled:false until PR merge.
- Live Pages deployment and physical-device validation remain unverified.


## v0.34 final status — merged and verified
- PR #33 merged to main commit 1f08835cef64ab1edda2a5c57b828157013baa12.
- Final PR exact-head CI 49115192115 passed (build, Vitest 12 files / 77 tests, Node 80/80).
- Post-merge main CI 49115281405 passed (build, Vitest 12 files / 77 tests, Node 80/80).
- Pages artifact 16676990966 uploaded (88,445 bytes; SHA-256 408ac85157636e556a409e473c7f07547b01e7e2cba19b8f4c330e72c24d5686); deploy skipped.
- PatternRecallOutbox enabled in main after exact-head CI. Client sends revision-bound actions only; server owns scoring and state. Schema-v1 implicit migration refused and byte-preserved.
- Issue #26 implementation gates complete. Live Pages deployment and physical-device validation remain unverified.


### Issue #26
- Closed as completed after PR exact-head CI 49115192115, post-merge main CI 49115281405, and documentation/main CI 49115420429 passed.
- Physical device validation and live Pages deployment remain unverified and are separate from the code acceptance gate.


### Latest main checkpoint
- Main HEAD 17c3c213e351a2f797cff54736e365df692904b1 passed CI 49115546903 (build, Vitest 77/77, Node 80/80).
- Issue #26 closed as completed; open PR count 0.

## v0.35 — Pattern Recall multiplayer authorization and recovery
- Implementation branch: feat/v0.35-pattern-recall-player-assignments.
- Added TV-only explicit identity-to-Pattern-Recall-playerSlot assignment, persisted in the schema-v2 Pattern Recall game record; legacy v2 records without assignments default to unassigned.
- Added live-membership checks for assignment, unique slot ownership, and rejection of unassigned, wrong-turn, stale-revision, and stale-session actions.
- Added real WebSocket integration coverage for two-player turn progression, duplicate identity connection rejection, disconnect/reconnect, and host-process restart with a durable pending outbox.
- Pending verification: exact-head CI, Pages artifact result, merge, post-merge main CI, and final docs checkpoint. No live Pages deployment or physical device test is claimed.

## v0.35 final status — merged and verified
- PR #34 merged by squash as bb459832e67439f9443d84e7a62b9167283e2ef8.
- Exact PR-head CI 49165716246 passed: build, Vitest 12 files, Node 82/82. Post-merge main CI 49165818533 passed on the merge commit.
- TV host explicitly assigns connected controller identities to Pattern Recall player slots. Unassigned, duplicate slot, wrong-turn, stale-revision, and stale-session actions are rejected.
- Real WebSocket integration verifies two-player turns, reconnect, stale old socket rejection, and durable pending-outbox replay after host process restart.
- Schema-v1 bytes, schema-v2 bowling data, and append-only restore history remain covered by regression tests.
- Pages artifact 16697633843 uploaded successfully (88,971 bytes; SHA-256 191851e7f30036c6500d429ce5abc35ea820288f494439ab580860391128398a). Deploy skipped; Pages disabled on repository. Live deployment not verified.
- Physical-device validation remains unverified. Free/local-only boundary unchanged.


## v0.36 — Pattern Recall assignment lifecycle (in progress)
- Audit base main: `2991c9d99eee0ba34b5d2c8cf7d0f88238e70143`; latest main CI `49166040485` passed on exact main SHA; open PR count was 0 before branch creation.
- All 589 Actions runs were paginated and inspected across six pages: 219 success, 88 failure, 282 cancelled. These totals are historical. Latest main CI is green.
- `has_pages=false`; live Pages is blocked/not enabled. Pages artifact uploads do not count as deployment. Physical device validation remains unverified.
- Feature branch: `feat/v0.36-pattern-recall-assignment-lifecycle`.
- Implemented durable TV-only unassignment for known connected or disconnected identities, WebSocket command routing, TV reassignment/release controls, and explicit unassigned identity visibility. Occupied slots are not stolen.
- Added server regression coverage for occupied-slot rejection, disconnected identity cleanup, reassignment, and preservation of game revision, processed events, bowling record, and restore-history fixture.
- Pending: final exact-head CI, UI-level regression coverage review, PR review/merge, post-merge main CI, and documentation-head CI. No live Pages deployment or real-device test is claimed.


### v0.36 PR #36 — exact-head verification
- PR [#36](https://github.com/UForPel/wii-party-home/pull/36) latest HEAD `7864b50326d241223c79791b2877655eb09f700e`; exact-head CI [49173767973](https://github.com/UForPel/wii-party-home/actions/runs/49173767973) passed: production build, 12 Vitest files / 77 tests, Node 83/83.
- UI integration now covers TV assignment, explicit unassignment, and reassignment. Server tests cover occupied-slot rejection, disconnected identity release, reassignment, and preservation of bowling/game history.
- Pages artifact [16701640647](https://github.com/UForPel/wii-party-home/actions/runs/49173767981) uploaded (89,080 bytes; SHA-256 `b236b3502565734606a67c88db0fc3b9f14aa7d382fb5e17e73985cddcc0f0cb`). Deploy job skipped; repository `has_pages=false`.
- First CI failure was a missing `LanHostPayload` union member for the new command; corrected and revalidated on the final PR HEAD.
- PR #36 remains open pending merge. Post-merge main CI is not yet available. Physical-device validation and live Pages deployment remain unverified.


## v0.36 final status — merged and verified
- PR [#36](https://github.com/UForPel/wii-party-home/pull/36) merged as `9b1f323dd02968e00fdae51ac3d3749414d59161`; Issue #35 closed; open PR count 0.
- Exact PR HEAD `4bb23678e26c52b6c677cd2f0ff3a6beea0a7e00` CI [49173915972](https://github.com/UForPel/wii-party-home/actions/runs/49173915972) passed: production build, 12 Vitest files / 77 tests, Node 83/83.
- Post-merge main CI [49173999504](https://github.com/UForPel/wii-party-home/actions/runs/49173999504) passed on exact main HEAD `9b1f323dd02968e00fdae51ac3d3749414d59161` with the same test totals.
- TV can reassign a connected identity to an unoccupied slot and explicitly release connected or disconnected known identities. New browser identities remain unassigned until TV action. Occupied slots fail closed.
- Assignment metadata updates do not increment game revision or modify processed events, bowling data, or append-only restore history.
- Pages artifact `16701640647` uploaded by run [49173916015](https://github.com/UForPel/wii-party-home/actions/runs/49173916015); deploy skipped because `has_pages=false`. Physical-device testing remains unverified.
- All 602 Actions runs inspected across seven pages: 225 success, 90 failure, 287 cancelled (historical totals).


## v0.37 status — Pattern Recall quick join
- PR [#37](https://github.com/UForPel/wii-party-home/pull/37) merged as `c0b6c2dec00ec7f0c5dd6704dded6919a0402972`; open PR count after merge: 0.
- Exact PR HEAD `ef5c2415b3123b1f976becb5291e897649e5acf7` passed CI [49174812779](https://github.com/UForPel/wii-party-home/actions/runs/49174812779); post-merge main CI [49174883204](https://github.com/UForPel/wii-party-home/actions/runs/49174883204) passed on the exact merge commit. Both: build, 12 Vitest files / 77 tests, Node 83/83.
- Pattern Recall TV controller link includes the room code. A phone opening the valid invite enters Wi-Fi LAN mode, pre-fills the room, and connects without manual mode selection or code submission.
- TV explicit player assignment remains required; room code is not authentication. Server authority and session/revision/event/outbox protections are unchanged.
- Pages artifact `16701682345` uploaded by [run 49174812809](https://github.com/UForPel/wii-party-home/actions/runs/49174812809); deploy skipped because `has_pages=false`.
- Actions audit at merge closeout: 606 runs / 7 pages — 229 success, 90 failure, 287 cancelled. CI 388 (127/65/196); Pages 218 (102/25/91). Historical totals.
- Physical PC/NAS/TV/two-phone testing remains unverified. QR handoff and host-address discovery remain future improvements.



## v0.38 status — verified LAN origin discovery and QR pairing
- PR [#38](https://github.com/UForPel/wii-party-home/pull/38) merged as `152f08522548ac1690f1c3087e03dd3b9073b48a`; open PR count: 0.
- Exact PR-head CI [49178101931](https://github.com/UForPel/wii-party-home/actions/runs/49178101931) passed; post-merge main CI [49178179659](https://github.com/UForPel/wii-party-home/actions/runs/49178179659) passed on the exact merge SHA. Both: build, Vitest 13/13 files / 83/83 tests, Node 87/87.
- LAN host discovers host-local RFC1918 IPv4 interfaces, allows their exact origins by default, prints interface-labelled candidates, and exposes read-only `/api/lan-info` without secrets/checkpoint data.
- Pattern Recall creates QR SVGs locally from a selected allowlisted local origin and validated room code. No external QR API/CDN/service. No-origin/QR failure retains a manual fallback; public and loopback origins are excluded.
- Explicit room close invalidates stale controller invite links; controller-only joins cannot create a fresh empty room. Existing checkpoint restore/reconnect remains covered.
- Pages artifact `16701934307` uploaded by [run 49178101926](https://github.com/UForPel/wii-party-home/actions/runs/49178101926); deploy skipped because `has_pages=false`.
- Actions audit: 612 runs / 7 pages — 234 success, 91 failure, 287 cancelled. CI 392 (130/66/196); Pages 220 (104/25/91). Historical totals.
- Live Pages deployment and physical PC/NAS/TV/two-phone verification remain unverified; owner must confirm the correct Wi-Fi interface and real-device reachability.


## QR renderer fallback regression — PR #39
- PR [#39](https://github.com/UForPel/wii-party-home/pull/39) merged as `951c0db4b3888213ab4462125037c5f090a3612c`; it adds a UI test for renderer-unavailable fallback and confirms the validated invite URL remains usable manually.
- Exact PR CI [49178741221](https://github.com/UForPel/wii-party-home/actions/runs/49178741221) and post-merge main CI [49178798285](https://github.com/UForPel/wii-party-home/actions/runs/49178798285) passed: build, Vitest 13 files / 84 tests, Node 87/87.
- Pages artifact `16703153050` uploaded; deployment skipped because `has_pages=false`. No production code or schema changed in this follow-up.
- Actions audit at PR #39 closeout: 617 runs / 7 pages — 239 success, 91 failure, 287 cancelled. CI 395 (133/66/196); Pages 221 (105/25/91).


## v0.39 — LAN connection diagnostics merged and verified
- PR [#40](https://github.com/UForPel/wii-party-home/pull/40) merged as `208ee4c6cd8b08b2369293fb1e2ad630dbe24b48`; exact PR HEAD `e808b7c33f8e3d57e6be21860a40fce29dbd7e5d`.
- Exact PR-head CI [49181008405](https://github.com/UForPel/wii-party-home/actions/runs/49181008405) passed; post-merge main CI [49181091776](https://github.com/UForPel/wii-party-home/actions/runs/49181091776) passed on the exact merge SHA. Both: production build, Vitest 14/14 files / 94/94 tests, Node 88/88.
- Phone diagnostics use only same-origin read-only `GET /api/lan-info`. They compare the current exact origin with the complete server-reported allowed-origin list and display only host-reported shareable local origins/interface labels. No network scanning or address inference.
- The UI separates host HTTP discovery failure, unlisted origin, WebSocket upgrade/reachability failure, malformed code, stale/closed room, duplicate browser identity, room-full rejection, and restored-room reconnect after host restart.
- Controller join response adds only non-secret `recoveryStatus`; real WebSocket restore test verifies checkpoint state revision and slot are restored while host credential and seen-event ledger are not sent.
- Pages artifact `16703089686` uploaded; deploy skipped because `has_pages=false`. Live Pages and physical device validation remain unverified.
- Actions audit at merge closeout: 625 runs / 7 pages — 244 success, 94 failure, 287 cancelled. CI 401 (137/68/196); Pages 224 (107/26/91). Historical totals.
- Schema-v1 checkpoint bytes, schema-v2 bowling data, append-only restore history, TV credential, explicit assignment, identity/session, revision/event/outbox protections remain unchanged.


## v0.39 TV-side LAN diagnostics — verified software closeout (2026-12-14)
- Current feature merge: PR #41 merged as `8e582ccde99220801033dcceb05d31265111fb6a`; no open PRs after merge.
- Exact PR HEAD `84d1fddb11ba17415f4c6ee4071ecae6f0a36d76` passed CI `49181665077`: production build, Vitest 14 files / 97 tests, Node 88/88.
- Post-merge main CI `49181720101` passed on the exact merge SHA with the same totals.
- TV host diagnostics use same-origin read-only `GET /api/lan-info`, compare exact browser origin to host-reported allowlisted origins, and show only host-reported shareable interface labels. A rotated TV bootstrap credential is described without printing its value.
- First CI failure `49181506379` was caused by test localStorage leakage; UI-test teardown now clears the saved TV room code. Final exact-head CI passed.
- Pages artifact `16704172345` uploaded (101,171 bytes; SHA-256 `4118d2e8ace04641fc67261ad427500c5cc99299ec1be39f20ac8384a2bbb6ba`); deploy job skipped because `has_pages=false`. Live Pages is not deployed.
- Existing real WebSocket restart/rejoin integration coverage is separate from PR #41 fake-socket UI tests. Physical PC/NAS/TV/two-phone verification remains unverified.
- Room-code pairing semantics, TV host credential, explicit player assignment, server authority, identity/session, revision/event ID/outbox, schema-v1 bytes, schema-v2 bowling data, and append-only restore history remain protected.
- Next: malformed server-reported origin isolation and separate real-host HTTP/WebSocket diagnostics integration coverage.


## v0.39 LAN origin parsing hardening — PR #42
- PR [#42](https://github.com/UForPel/wii-party-home/pull/42) merged as `8d4c8c19661746e452111f2a1d8f609f17724658`; exact PR-head CI [49182019446](https://github.com/UForPel/wii-party-home/actions/runs/49182019446) and post-merge main CI [49182084740](https://github.com/UForPel/wii-party-home/actions/runs/49182084740) passed.
- Both runs: production build, Vitest 14/14 files / 99/99 tests, Node 88/88.
- Added a defensive shared origin parser. Malformed/noncanonical/path-bearing/duplicate/incomplete origin entries are skipped individually; valid host-reported interface entries remain visible to TV and phone. QR still uses only shareable local origins.
- Pages artifact `16704830660` uploaded; deploy skipped because `has_pages=false`. Physical-device verification remains unverified.
- Actions audit at PR #42 closeout: 643 unique runs / seven pages — 256 success, 96 failure, 291 cancelled. CI 415 (145/70/200); Pages 228 (111/26/91).
- Next software gate: real temporary-loopback host process integration tests for `/api/lan-info` and WebSocket Origin/reconnect/restart paths, separate from UI mocks.


## v0.40 — real LAN host diagnostics integration verified (2026-12-14)
- PR [#43](https://github.com/UForPel/wii-party-home/pull/43) merged as `0150ad6b46d1a0500dc3c4614becd4d2aba165f1`; open PRs: 0.
- Exact PR HEAD `2718a59409eace5e93abe429b34d327c5a56396b` passed [CI 49183863555](https://github.com/UForPel/wii-party-home/actions/runs/49183863555); post-merge exact-main CI [49183948133](https://github.com/UForPel/wii-party-home/actions/runs/49183948133) passed. Both: production build, Vitest 14/14 files / 99/99 tests, Node 90/90.
- Added actual LAN host process integration tests in `server/lan-host.node.mjs`: temporary loopback binding, reserved port, temporary data directory, real HTTP diagnostics endpoint and real WebSocket Origin upgrade.
- The real `/api/lan-info` response is restricted to host-reported origin metadata and security headers; regression assertions reject credential, checkpoint, participant/controller identity/session, event ID, and outbox fields.
- Exact configured WebSocket Origin succeeds; unlisted and missing Origin are rejected. UI mock-socket tests and real host-process tests remain separate.
- Pages artifact workflow [49183863573](https://github.com/UForPel/wii-party-home/actions/runs/49183863573) succeeded; deploy skipped because `has_pages=false`. Live Pages remains disabled/unverified; physical PC/NAS/TV/two-phone verification remains unverified.
- Full Actions audit: 653 runs / seven pages — 263 success, 99 failure, 291 cancelled. Includes corrected failed CI attempts; final exact-head and post-merge checks are green.
- No changes to room-code pairing semantics, TV credential authorization, explicit player assignment, server authority, identity/session, revision/event ID/outbox, schema-v1 bytes, schema-v2 bowling data, or append-only restore history.
- Next: actual process restart with preserved temporary checkpoint, TV credential rotation, controller rejoin and stale/closed room behavior; do not claim physical compatibility from automated tests.


## Latest verified feature merge — v0.41
- PR [#44](https://github.com/UForPel/wii-party-home/pull/44) merged as `3e138a11a6980d48d0695ad8fa16ccc64ec35cac`.
- Feature HEAD: `9978f3578e49a4d2198e998af070ea022b391622`.
- Exact-head CI [49184918601](https://github.com/UForPel/wii-party-home/actions/runs/49184918601) passed; post-merge main CI [49185016612](https://github.com/UForPel/wii-party-home/actions/runs/49185016612) passed. Both completed `npm ci`, production build, and `npm test`.
- Real process restart test reused the same temporary checkpoint directory and verified TV credential rotation, rejection of the prior credential, new TV authentication, restored bowling state/revision, controller identity and explicit player slot, session generation 1→2, and stale/closed room rejection.
- Optional participant `sessionGeneration` is persisted in the existing schema-v1 registry snapshot; older snapshots without the field remain accepted. Checkpoint migration code, schema-v2 bowling envelope code, and append-only restore-history implementation were not changed.
- Credential remains private to the test process memory; child stdout is not logged, and credential material is absent from HTTP/WebSocket responses.

## Current verification boundaries
- Full Actions audit: 660 runs over 7 pages; 268 success, 99 failure, 292 cancelled, 1 in progress at audit time; 182 push and 478 pull_request events. Open PRs: 0.
- Pages artifact [49184918567](https://github.com/UForPel/wii-party-home/actions/runs/49184918567) succeeded; deploy job skipped. Repository metadata reports `has_pages=false`; live Pages deployment is unverified.
- Physical PC/NAS/TV/two-phone validation, real Wi-Fi/firewall/browser compatibility, and power-loss behavior remain unverified.
- Free/local architecture retained; no paid services, cloud relay, external diagnostic API, or local-device access.

## Next development gate — v0.42
- Add actual host-process pending-roll/outbox replay across restart, prove exactly-once application through duplicate event suppression and matching revision acknowledgement, and ensure stale sessions cannot replay.
- Add schema-v2 unknown-game payload preservation and append-only restore-history byte-integrity tests without altering v1 legacy bytes or pruning history.
- Keep UI fake-socket tests separate from actual LAN host process integration tests.


## v0.41 follow-up — credential non-exposure assertions
- PR [#45](https://github.com/UForPel/wii-party-home/pull/45) merged as `9730af5e6a98aa406bcda113f375c3b27dd47586`.
- Exact-head CI [49185215664](https://github.com/UForPel/wii-party-home/actions/runs/49185215664) and post-merge CI [49185290867](https://github.com/UForPel/wii-party-home/actions/runs/49185290867) passed.
- The actual process test now compares the in-memory credential against HTTP diagnostics and TV/controller/forwarded/ack WebSocket payloads, proving no exact credential value is exposed.


## v0.42 audit — 2026-12-14 (not complete)
- Current main audited: `cfa0cf6dcd5be0eacda3af7c765a89698164c07c`; exact-head CI [49185485628](https://github.com/UForPel/wii-party-home/actions/runs/49185485628) passed.
- PR #44/#45 are merged; post-merge CI [49185016612](https://github.com/UForPel/wii-party-home/actions/runs/49185016612) and [49185290867](https://github.com/UForPel/wii-party-home/actions/runs/49185290867) passed. Open PRs at audit: 0.
- Full Actions history: 666 runs (275 success / 99 failure / 292 cancelled; 186 push / 480 pull_request).
- **v0.42 pending:** actual child-process restart of the schema-v2 Pattern Recall pending outbox; TV-side matching revision + appliedEventId acknowledgement before outbox clearing; duplicate delivery suppression and stale session rejection across process restart; schema-v2 unknown-game payload preservation; append-only restore-history byte identity across process restart.
- Existing in-process outbox restart tests are not OS-process restart evidence. Existing child-process host restart tests cover the earlier registry/bowling path.
- Pages: disabled (`has_pages=false`); physical PC/NAS/TV/phone validation: unverified. No code-level v0.42 completion is claimed.


## v0.42 runtime — implementation branch in CI validation
- PR #46 documentation audit merged as `13df1071e44a044a16969b2fbe60751a8a549c0a`; post-merge main CI [49188071762](https://github.com/UForPel/wii-party-home/actions/runs/49188071762) passed.
- Runtime branch: `feat/v0.42-tv-acknowledged-outbox`.
- Implemented candidate changes: durable schema-v2 `pendingDelivery`; exact TV `revision` + `appliedEventId` gate; block later actions until delivery ack; controller ack after TV ack; opaque unknown-game payload validation; TV client ack-after-apply; UI fake-socket and in-process protocol coverage; separate real child-process restart test against one reused temporary checkpoint directory.
- Real process test covers unacknowledged pending action recovery, wrong revision/event ID rejection, one matching delivery ack, duplicate event ID non-reapplication, client session/identity override rejection, bowling/unknown-game preservation, and restore-history byte integrity.
- Status: source and tests committed to feature branch; exact-head CI and review not yet complete. Do not mark v0.42 complete until exact-head CI passes and merge/post-merge CI is verified.
- Pages disabled/unverified; physical PC/NAS/TV/phone testing unverified. Free/local-only design retained.


## v0.42 runtime — merged and CI-verified
- Runtime PR [#47](https://github.com/UForPel/wii-party-home/pull/47) merged as `1160db5db8c7534266897da5fe5605fd69ad85b1`; exact feature HEAD `d2dfcffe8254dc7989bed5e8fbd6858379f66d5f`.
- Exact-head CI [49188739571](https://github.com/UForPel/wii-party-home/actions/runs/49188739571) and post-merge main CI [49188835886](https://github.com/UForPel/wii-party-home/actions/runs/49188835886) passed: production build, Vitest 14/14 files and 100/100 tests, Node 92/92.
- Durable `pendingDelivery` is written before state broadcast. It is cleared only by TV-role acknowledgement with exact `revision` and `appliedEventId`; mismatches retain the marker and subsequent actions are blocked. Controller completion acknowledgement follows TV confirmation.
- Unknown schema-v2 game payloads are opaque and preserved. The actual `spawn`-based host process restart test uses the same temporary checkpoint directory for both host processes and validates pending delivery replay, wrong-ack rejection, duplicate event suppression, unknown-game and bowling payload preservation, and restore-history byte integrity.
- UI fake-socket, in-process protocol, and real OS-process tests are distinct. Existing stale-session and session-generation tests pass.
- Pages artifact uploaded in PR workflow [49188739617](https://github.com/UForPel/wii-party-home/actions/runs/49188739617); deploy skipped because `has_pages=false`. Live Pages and physical PC/NAS/TV/phone remain unverified.
- Schema-v1 legacy bytes, copy-only migration backups, schema-v2 bowling data, and restore history remain protected. Free/local-only policy retained.


## v0.44 — bounded pendingDelivery retry / shutdown observability
- [x] Implement finite exponential retry schedule with TV-only delivery and pending marker preservation on exhaustion.
- [x] Deduplicate concurrent delivery/recovery per room/event and make repeated exact TV acknowledgement idempotent.
- [x] Add deterministic retry disconnect/reconnect, concurrent duplicate, controller rejection, repeated acknowledgement, and retry-exhaustion tests.
- [x] Add aggregate-only graceful shutdown lifecycle events and child-process assertions for pending marker visibility and credential non-disclosure.
- [x] Exact-head CI and PR review passed on `ecd23702d0c2aafaf0bbaf64d53dbe420894474a` (CI `49216450313`).
- [x] PR #50 merged as `bca6cc1d298f2b9123004c44028000e9e881982b`; post-merge CI `49216543720` passed on the exact merge SHA.
- [ ] Pages deployment and physical-device LAN verification (unverified; separate evidence required).
- Checkpoint schemas/legacy bytes, copy-only backup, bowling and unknown-game payloads, and append-only restore-history are explicitly out of scope and must remain unchanged.

- [x] Add a 15-minute timeout to the CI verify job after discovering that a stalled npm test could remain in progress indefinitely.
- [ ] Diagnose baseline CI 49198955683, which remains in progress on main SHA 5262cb2c5db9b4ae8af9c705235a3c48a60300e9 with npm test still active.

- [x] Diagnose PR #50 exact-head CI failure: reconnect integration test omitted explicit TV player assignment; assertion failed at `server/lan-host.node.mjs:457`.
- [x] Add explicit player assignment and failure-safe client WebSocket cleanup in corrective commit `d5c8d6a73025f201361e0d7195c49275e4b4ebfb`.
- [ ] Exact-head CI on corrective commit; PR review/merge; post-merge CI.
- [ ] Baseline CI `49198955683` remains in progress; cause unverified. Pages and physical-device verification remain unverified.

- [x] Correct the reconnect-test diagnosis: the original test already performed TV-authorized assignment; the failure was an unread first-join `revision: 0` replay. Commit `a3589da80724d8c7605087c42102f3575d96fb0b` consumes it before the reconnect assertion.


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


## v0.45 — implementation in progress
- Starting main: `2dd3d8b294233b99fc5f58032b492b346c98b1c9`; PR #50 merge CI `49216543720` and documentation commit CI `49216747516` rechecked successful.
- Added aggregate-only delivery retry/ack/recovery counters and structured host stdout diagnostics; no identifiers or payloads are included.
- Added real OS-process test for bounded retry exhaustion, durable pending marker across shutdown, same-directory restart replay, exact TV acknowledgement and duplicate acknowledgement idempotency. Exact-head CI pending; local execution not claimed (container network unavailable).
- Pages disabled; physical-device validation unverified.


## 2026-12-14 — v0.45 process-boundary recovery observability (implementation in CI)
- Starting main: `2dd3d8b294233b99fc5f58032b492b346c98b1c9`; PR #50 merge SHA `bca6cc1d298f2b9123004c44028000e9e881982b` CI `49216543720` and documentation main CI `49216747516` were rechecked as successful. PR #50 is merged. No open PRs at cycle start. Repository Pages metadata still reports `has_pages=false`.
- Added privacy-safe aggregate delivery diagnostics to PatternRecallOutbox: retry attempts, send-unavailable/errors, retry exhaustion, exact acknowledgements, mismatches, duplicate acknowledgements, pending-delivery replay starts/completions. Diagnostic records intentionally omit room codes, event IDs, participant IDs, credentials, checkpoint contents, and player slots; callback failures cannot affect protocol outcomes.
- Wired structured diagnostics and aggregate metrics into real LAN host stdout and graceful shutdown summaries. No new endpoint, cloud service, paid API, secret, or remote telemetry destination was introduced.
- Strengthened actual OS child-process integration coverage: deliberately withhold the TV acknowledgement, observe all four bounded retry sends and retry exhaustion, verify each resend keeps the same event/revision, preserve the durable pending marker through graceful shutdown, restart a second host process with the same data directory, reject controller/wrong-revision/wrong-event acknowledgements, accept exact TV acknowledgement, verify duplicate exact acknowledgement is idempotent, and inspect safe diagnostics for private-data leakage.
- Expanded unit diagnostics assertions for reconnect recovery and retry exhaustion. Code changes currently on branch `feat/v0.45-process-recovery-observability`; local container network is unavailable, so local execution is not claimed. Exact-head GitHub CI and diff review are pending.
- Protected checkpoint schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, and append-only restore-history are not intentionally edited. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative acknowledgement remain unchanged.
- Pages and physical-device validation remain unverified.


## v0.45 — merged and verified
- PR #51 merged as `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`.
- Final feature HEAD `b32c2bcfec4df1f4749ff03c043915936403576a`: exact-head CI `49218264975` passed build, Vitest 14/14 files / 101/101 tests, Node 95/95.
- Exact merge-SHA post-merge CI `49218428066` passed the same checks.
- Real OS-process tests prove bounded retry exhaustion, durable pendingDelivery through shutdown, same-directory restart replay, TV-only exact acknowledgement and duplicate ACK idempotency. Aggregate local diagnostics omit private identifiers/payloads.
- No protected checkpoint/legacy/backup/bowling/unknown-game/restore-history file changed. Pages disabled; physical-device checks unverified.


## 2026-12-14 — v0.45 verified closeout
- PR #51 merged by squash. Final reviewed PR HEAD: `b32c2bcfec4df1f4749ff03c043915936403576a`; merge SHA and post-merge main at feature closeout: `f4bd887f899bfd7140f38eb098ad1a70f9d974b3`.
- Exact-head PR CI `49218264975` passed: production build succeeded, Vitest 14/14 files and 101/101 tests passed, Node integration suite 95/95 passed. Exact merge-SHA post-merge CI `49218428066` also passed with the same build/test totals.
- PR Pages artifact workflow `49218264965` passed build/upload; deploy was skipped because this was a pull_request. Repository metadata still reports `has_pages=false`; live Pages deployment and physical-device validation remain unverified.
- Two intermediate exact-head failures were diagnosed from full logs and corrected: `49218072418` exposed a test parser using a literal backslash-n separator instead of newline; `49218146355` exposed a privacy assertion that scanned ordinary startup output containing the local checkpoint path rather than structured diagnostic JSON. Neither was a server authorization or persistence failure.
- Actual OS child-process coverage now withholds TV acknowledgement, observes four bounded retry sends with the same committed revision/event, verifies retry exhaustion and durable pendingDelivery retention, gracefully stops the process, restarts a second process against the same data directory, rejects Controller/wrong-revision/wrong-event acknowledgements, accepts exact TV acknowledgement, and verifies duplicate acknowledgement idempotency. Aggregate diagnostics cover retries, send failures/errors, exhaustion, ACK mismatch/acceptance/duplicate, and recovery replay.
- Final PR diff: 13 files (nine operating/reference documents and four host/outbox source/test files). No checkpoint store/schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, or append-only restore-history file was modified. Free/local operation, room-code pairing-only semantics, TV credential, explicit player assignment, and server-authoritative state/ACK boundaries remain intact.
- Full Actions history was reviewed across 8 pages (788 runs at that snapshot); PR #51 and its artifact were the two active entries then. The exact feature CI and post-merge CI are now successful. No live Pages or physical-device claim is made.

## v0.47 — final results implementation
- **Implementation:** complete on PR #53; feature HEAD `f334429a94c4f6ba05f3922c7070427ffd343dc6`.
- **Behavior:** final results appear only after `BowlingState.complete`; standings use existing `Player.score`; tied ranks use competition ranking; every player remains listed.
- **Verification:** feature-head CI `49227160755` passed build, Vitest 14/14 files / 106/106 tests, and Node 95/95.
- **Pages:** artifact workflow `49227160721` uploaded artifact `16723607214`; repository setting `has_pages=false`, so live Pages deployment is unverified.
- **Physical devices:** unverified; no device testing is claimed.
- **Protected scope:** no scoring engine, checkpoint, legacy/schema-v2/unknown-game data, append-only restore-history, or LAN permission/authentication changes.
- **Current gate:** PR #53 is open; the follow-up documentation commit requires its own exact-head CI before merge.

## v0.47 verified closeout — 2026-12-14
- PR #53 merged by squash. Final reviewed PR HEAD `0b302c9629ded252063d39e38fe09bec103e2396`; merge SHA `89750cad0b4210dd82141d05da024ba0e96dc5e2`.
- Exact final PR-head CI `49227521655` passed: build, Vitest 14/14 files / 106/106 tests, Node 95/95. Exact merge-SHA post-merge CI `49227644133` passed the same totals.
- PR Pages artifact workflow `49227521658` uploaded artifact `16723627728`; repository Pages setting remains `has_pages=false`. Live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- The final diff contains five feature/test/style files and these nine operating/reference documents. No scoring engine, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, or authorization files changed.

## v0.48 — rematch discoverability
- **Change:** add an immediate rematch action to the completed-game results screen.
- **Reset behavior:** reuse existing `resetGame`; local player names are retained and touch slider returns to five. LAN continues using the existing eight-slot reset and revision/state-sync path.
- **Accessibility:** native button, keyboard focus semantics, 48px minimum touch target, narrow-screen full-width layout, Reduced Motion override.
- **Scope:** no scoring, checkpoint, legacy, restore-history, or LAN permission/protocol changes.
- **Verification:** pending exact-head CI and final diff review. Pages and physical-device validation remain unverified.

## v0.48 verified closeout — 2026-12-14
- PR #54 [feat(v0.48): add end-screen bowling rematch](https://github.com/UForPel/wii-party-home/pull/54) merged by squash. Reviewed PR HEAD `98a1236ec5c24bd768c98a6caade547420d83ffc`; exact merge SHA `c814a9c739076f380f063b4cafdfb380d8e7db2b`.
- Exact PR-head CI [49246018396](https://github.com/UForPel/wii-party-home/actions/runs/49246018396) passed: production build, Vitest 14/14 files / 107/107 tests, Node integration 95/95. Exact merge-SHA post-merge CI [49246169086](https://github.com/UForPel/wii-party-home/actions/runs/49246169086) passed the same totals.
- PR Pages build/artifact workflow [49246018435](https://github.com/UForPel/wii-party-home/actions/runs/49246018435) succeeded and uploaded artifact `16731293265`. Repository Pages remains disabled (`has_pages=false`); live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- Final PR diff: 12 files (three UI source/test/style files and nine operating/reference documents). No `src/game/bowling.ts`, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.

## v0.49 — local match history (verification pending)
- Implemented: session-only TV history of the most recent 20 completed matches, latest-vs-previous comparison, exact player-slot/name matching, and signed score deltas.
- Authority: results are snapshots from projectBowlingResults; existing BowlingState / scoreRolls remain the only scoring authority.
- Persistence boundary: React memory only; reload clears history. No checkpoint, localStorage, IndexedDB, LAN, or append-only restore-history changes.
- Accessibility: semantic comparison table and ordered history list, keyboard-scrollable comparison region, responsive layout, Reduced Motion override.
- Verification: exact-head CI, final diff review, merge, and merge-SHA CI pending. Pages and physical-device validation unverified.

## v0.49 initial CI result
- Initial code HEAD e8b0c8dd39134f8f7cfbf600d4dd84f74cc3acd3 passed exact-head CI 49249893252: build, Vitest 14/14 files / 108 tests, Node 95/95.
- PR #55 remains under final documentation/CI review. Pages artifact 16733337306 built successfully; live deployment and physical-device validation remain unverified.

## v0.49 verified closeout — 2026-12-14
- **Merged:** PR #55; merge SHA c57124cd2d6f2079435e6a488cc3d6706d85e74c.
- **Verified:** PR-head CI 49250247167 and exact merge-SHA CI 49250393169 both passed production build, Vitest 14/14 files / 108 tests, Node 95/95.
- **Feature:** session-only recent 20 match history and latest-vs-previous comparison; score source remains projectBowlingResults / BowlingState.
- **Protected scope:** scoring engine, checkpoint, legacy data, append-only restore-history, and LAN auth/protocol untouched.
- **Unverified:** live Pages deployment and physical-device validation. PR Pages artifact build success is not deployment evidence.


## v0.50 — initial implementation snapshot (superseded by verified closeout below)
- Main baseline confirmed at 131bfc486035e3d4343d91d1c88668eba451b439; open PR count 0; latest main CI 49250945715 succeeded.
- Initial branch implementation was prepared on feat/v0.50-player-match-trends. This initial snapshot is superseded by the verified closeout below: PR #56 merged and both exact-head and merge-SHA CI passed.
- Pages deployment and physical-device behavior remain unverified; the Pages status endpoint was not available through the connected GitHub reader.


## v0.50 — shipped and verified
- Feature PR #56 merged to main at f15718388a25997948e2e2b68785c2409ad8ade3; final PR head 342aa6c9f4ed02df3fd79dc83c9915c7014da8e1.
- Exact PR-head CI 49262359435 and exact merge-SHA post-merge CI 49262544318 passed: build, Vitest 14/14 files / 109 tests, Node integration 95/95.
- Player trend table derives only from the existing recent-20 session memory and projectBowlingResults; exact slot ID + name identity; score/rank deltas only. No new storage or scoring logic.
- Final diff 12 files: three TV UI files plus nine operating documents. Protected score, checkpoint, legacy, append-only restore-history, and LAN auth/authorization/protocol paths unchanged.
- **Unverified:** live Pages status (artifact 16739625528 uploaded; deploy skipped) and physical-device behavior.


## v0.51 — in progress
- Baseline main ecaa667612272664ed94e177cd4f73e60511b1f5; baseline push CI 49263354697 passed; no open PRs at cycle start.
- Implement per-player first-appearance explanatory state for trends with exactly one matching identity record; hide it after a second exact slot/name match.
- Scope: TV UI, UI regression tests, responsive styles, and nine operating/reference documents. No scoring or persistence changes.
- Pending: exact-head CI, full PR diff review, merge decision, exact merge-SHA CI, final documentation evidence. Pages and physical devices remain unverified.


## v0.51 — shipped and verified
- PR #57 merged by squash: merge/main SHA 40a95cd228a8577d5f615658c912897e59a16819; reviewed PR HEAD e67ca26751609a32eb2cb80d2f9d40750519d375.
- Exact PR-head CI 49264739737 and exact merge-SHA post-merge CI 49264891977 passed: production build, Vitest 14/14 files / 109 tests, Node integration 95/95.
- The trend UI now explains when a player has only one matching exact slot/name appearance in the retained recent-20 session history; the note disappears after a second matching appearance.
- Final diff 12 files / +87 -0, including nine operating/reference documents. Protected score, checkpoint, legacy, append-only restore-history, and LAN authority/protocol files unchanged.
- Pages artifact workflow 49264739953 succeeded; deploy job skipped. Live Pages and physical-device validation remain unverified.


## v0.52 — in progress
- Baseline main db42c8bdd6154b4088b615726fc058708f243d8d confirmed as latest commit; document CI 49265219470 passed. No open PRs at cycle start.
- v0.51 PR #57 merged at 40a95cd228a8577d5f615658c912897e59a16819; exact PR CI 49264739737 and merge CI 49264891977 passed (109 Vitest, 95 Node).
- Identified a phone-controller clarity gap: disabled throw state did not explain unassigned, waiting-turn, or completed-game states. Controller screen lacked regression tests.
- Implement display-only turn guidance using host state and assigned player slot; accessible polite status; deterministic branch tests.
- Pending: exact-head CI, full PR diff review, merge, exact merge-SHA CI, documentation closeout. Pages unavailable/unverified; physical devices unverified.


## v0.52 — shipped and verified
- PR #58 merged by squash: merge/main SHA 5bae6cf75cf8ba70648e4b4b15195f427d995180; reviewed PR HEAD a9649626327d0397c081fbe2e406dd4a3e813c79.
- Exact PR-head CI 49268203740 and exact merge-SHA post-merge CI 49268398859 passed: production build, Vitest 14/14 files / 113 tests, Node integration 95/95.
- Controller LAN status now explains no game state, no player assignment, own turn, another player's turn, and completed game in an accessible polite status region. Existing throw-button disabled logic and host authority unchanged.
- Final diff 12 files / +113 -2: three UI/test/style files and nine operating/reference documents. Protected LAN protocol/authorization, scoring, checkpoint/schema, legacy, and append-only restore-history unchanged.
- Pages artifact 16740869382 uploaded successfully; deploy skipped because has_pages=false. Live Pages and physical-device validation remain unverified.
- Open PRs after merge: 0.


## v0.53 status — controller pin preview consistency
- Shipped: visible controller pin estimate and requested pins now share a projection bounded by the latest host-reported remaining rack.
- PR #59 merged: c4c3e41ea4952a26f438198a1bcc926afbb8e114.
- Exact-head CI 49279276338: success. Exact merge-SHA CI 49279423550: success. Initial CI 49279144858 failed on an unused import and was corrected before merge.
- Open PRs at closeout: 0. Pages disabled (has_pages=false), live Pages unverified. Physical-device validation unverified.
- Protected score, checkpoint/schema, legacy, append-only restore-history, and LAN authority/protocol boundaries unchanged.

## Product vision gap — Wii-like motion and independent perspectives (2026-12-14)
- Target: phone held with right edge toward player's face; gyro+accelerometer swing drives game-specific racket/fist/tool and impact response.
- Target: shared-TV two-player independent split-screen perspectives; remote participants each see their own first-person view with LAN-synchronized match state.
- Current verified status: full swing recognition, calibration, per-game tool tracking, local split-screen, remote first-person, and physical TV/phone behavior are NOT verified by v0.53 evidence. v0.53 only normalized bowling remaining-pin preview/request values.
- Next: source/test capability audit, then prioritize a bounded motion-play foundation. No paid services; preserve touch/keyboard and LAN security.

## v0.54 — calibrated swing input (implementation in review)
- Baseline: `4c18016d0d8ce46e31f9faf5e1ff7af5657e931c`; baseline CI `49296520100` success; open PRs 0; Pages disabled (`has_pages=false`).
- Implemented code: separate linear acceleration and angular velocity sample capture; 12-sample neutral-pose calibration; bias-relative swing classification; controller feedback and automatic dispatch of the existing bowling roll action after a detected swing; 700ms client cooldown; manual touch throw retained.
- Tests added: deterministic calibration/classification and sensor normalization cases. Final CI result pending PR creation.
- Product capability matrix:
  - Sensor sample extraction: PARTIAL — browser API extraction implemented; device support unverified.
  - Neutral-pose calibration: IMPLEMENTED IN CODE — no physical validation.
  - Tilt-vs-dynamic-swing classification: IMPLEMENTED IN PURE CODE — thresholds not device tuned.
  - Bowling action: PARTIAL — gesture triggers existing roll request; no continuous ball trajectory/tool tracking.
  - Tennis racket / boxing fist: PLANNED.
  - Local two-player independent TV split-screen: UNVERIFIED / not present in audited UI.
  - Remote participant-specific first-person rendering: UNVERIFIED / not present in audited UI.
  - Motion pose LAN synchronization: PLANNED; existing LAN state authority remains separate.
- Physical phone, TV, and LAN device behavior remain unverified. Pages remains disabled. Free/local, touch, Reduced Motion, checkpoint/legacy/restore-history, and LAN security boundaries preserved.

## v0.54 validation correction and green code HEAD
- PR #60 code HEAD `f30a429bb886556cb0dc4b2399c9cc08feb4b2a0` passed exact-head CI `49299148912`: build; Vitest 15/15 files, 125/125 tests; Node 95/95.
- Earlier CI failures were diagnosed and fixed: `49298644581` test-helper scope/type errors; `49299001553` exact float comparison in calibration test (124/125 passed).
- Pages workflow `49299149033` passed build/artifact upload; deployment skipped because `has_pages=false`.
- Full Actions inventory: 891 runs across 9 pages (CI 205 success / 99 failure / 275 cancelled; Pages 179 success / 28 failure / 105 cancelled).
- This is not yet merge evidence: the docs closeout creates a new PR HEAD and that exact HEAD must pass CI. Physical device/TV and live Pages remain unverified.

## v0.54 — merged and verified
- PR #60 merged by squash; main merge SHA `f7366f0b5b2bcda57f37acfcfe3ac125b326586e`.
- Exact PR-head CI `49299499957`: build passed, Vitest 15/15 files / 125/125 tests, Node 95/95. Exact merge-SHA CI `49299711286`: success.
- Pages artifact `49299500019`: build/upload success; deployment skipped because `has_pages=false`.
- Implemented: browser motion sample normalization, neutral-pose calibration, bias-relative swing classifier, existing bowling roll dispatch, touch fallback.
- Not implemented/unverified: continuous racket/fist movement, ball trajectory/impact model, TV split-screen independent cameras, remote participant first-person rendering, motion-pose LAN synchronization, physical phone/TV validation.
- Protected checkpoint/schema, legacy payload, append-only restore-history, LAN auth/authorization/protocol and free/local operation remain unchanged.

## v0.55 — game-specific motion action contract (implementation in review)
- Baseline main: afc0cc90b4c0150f9b459aaa57308578f5c7d2db; v0.54 merge verified. Start-of-cycle open PR search returned 0. Repository Pages setting: has_pages=false. SHA-targeted push Actions query returned CI run 49300016827 success; full historical Actions pagination was not available through the current connector and is not claimed complete.
- Implemented on feature branch: deterministic game-scoped action contract with direction/speed/intensity; separate bowling and tennis adapters; deterministic tennis ball-contact helper; local controller bowling-tool preview.
- Bowling gameplay still dispatches only the existing roll request. Tool preview metadata stays local and presentation-only; no LAN protocol or motion-pose replication change.
- Tennis is adapter/collision foundation only, not a playable tennis scene. Combat/fist adapter is excluded.
- Tests added for contract normalization, adapter isolation, bowling visual projection, tennis racket projection, collision/no-collision, and invalid contact radius; controller UI test checks visible direction/speed/intensity response and retained touch fallback. Exact-head CI pending.
- TV split-screen independent cameras: PLANNED / not rendered. Remote participant-specific first-person: PLANNED / not rendered. Physical phone/TV testing: UNVERIFIED. Live Pages: disabled.
- Protected checkpoint/schema, legacy payload, append-only restore-history, LAN authentication/authorization/protocol, free/local operation, Reduced Motion and touch/keyboard fallback remain unchanged by design.

## v0.55 CI correction update
- Earlier PR-head CI 49412731778 passed TypeScript/production build but failed 3 of 134 Vitest assertions (131 passed). Full logs identified two expectation precision/formula issues and one stale UI style assertion; no bowling scoring, LAN authorization, or Node integration failure was reported before the Vitest gate stopped the job.
- Corrected deterministic visual rounding, tennis duration expectation (456ms), CSS-variable assertions, and repeatable animation behavior.
- Pages workflow 49412731775 passed build/artifact upload; deploy skipped because has_pages=false.
- The above run is for the earlier PR head, not the current branch head. Final exact-head CI remains pending.

## v0.55 merged and verified (2026-12-15)
- PR #61 squash-merged: https://github.com/UForPel/wii-party-home/pull/61.
- Final PR head: 3de6326fc2797fb3200fe5b5aa130ac728347800. Exact-head CI run 49413145958 passed: production build, Vitest 16/16 files and 134/134 tests, Node 95/95.
- Merge SHA / main at verification: 2fa5accd5bd55688b891f83151b92e2891c94d8d. Exact merge-SHA push CI run 49413403926 passed: production build, Vitest 16/16 files and 134/134 tests, Node 95/95.
- Pages PR artifact build/upload run 49413145830 passed; deploy skipped because has_pages=false. Live Pages remains disabled/unavailable.
- Open PR search after merge returned 0. The current connector allowed SHA-targeted workflow checks but not a complete historical Actions pagination in this cycle; full Actions history is therefore not claimed as re-audited.
- v0.55 delivers the game-scoped direction/speed/intensity contract, local bowling tool preview, and isolated tennis racket/collision foundation. Tennis is not yet a playable scene. Existing bowling scoring authority and LAN host authority/protocol remain unchanged.
- Combat/fist mapping is excluded. TV independent split-screen and remote participant-specific first-person rendering remain planned/unverified. Physical phone/TV testing remains unverified.
- Touch/keyboard fallback, Reduced Motion, free/local operation, checkpoint/schema, legacy payloads, append-only restore-history, and LAN authentication/authorization/protocol remain protected.

## v0.56 — TV two-player independent camera viewports (implementation in review)
- Baseline main: 993dd787902516cd0b70c6d9815f8f4f2296e398. Open PR search: 0. Main SHA push CI #608 / run 49413680914 passed. Other SHA/event queries (pull_request, schedule, workflow_dispatch) returned no runs. Full historical Actions pagination is not available through the current connector.
- Pages: last recorded setting is has_pages=false from v0.55. Current repository metadata omits this field; no live Pages deployment is claimed.
- Feature branch: feat/v0.56-tv-split-screen-cameras. Added two independent clipped DOM/CSS player views with separate deterministic camera transforms, player-specific labels/scores, active-turn emphasis and ball travel feedback. Mounted on TV after the existing bowling hero.
- Tests added: camera projection symmetry, independent viewport transforms/subtrees, player-specific score/active state, one-player non-duplication, and TV integration rendering.
- This is a 2.5D CSS rendering proof in the existing renderer, not a full 3D camera engine. First two player slots only. Remote participant-specific first-person remains planned/unverified.
- No scoring reducer, LAN authority/protocol, authentication, checkpoint/schema, legacy payload or append-only restore-history code changed. Touch/keyboard and free/local remain. Reduced Motion suppresses decorative ball animation.
- Exact feature-head CI, full PR diff review, PR, merge, exact merge-SHA CI and final main CI are pending. Physical TV/mobile validation remains unverified.

## v0.56 CI correction
- Initial PR CI #609 / run 49414734719 passed production build and all three new split-screen tests, but failed one existing completed-game UI test because the generic `.frame-tag` query selected the newly inserted DUAL VIEW badge before the FINAL scorecard badge.
- Fixed the assertion to query `.bowling-scoreboard .frame-tag`; this is a test selector scope correction, not a game-state or score logic change. New exact-head CI is required.
- Pages artifact build/upload run 49414734769 passed; deploy job skipped. No live Pages deployment is claimed.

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

## v0.57 status — remote first-person foundation
- **Implemented:** pure participant-scoped read-only view-model projection and deterministic unit tests.
- **Not implemented:** actual remote first-person scene/component; the model carries `rendering: 'not-implemented'`. Keep this product capability planned/unverified.
- **Verified boundaries:** no LAN protocol/server authority, scoring engine, checkpoint/schema, legacy payload, or append-only restore-history modifications in this feature slice; no paid services.
- **Unverified:** physical participant phone, TV, and live Pages deployment.

## v0.57 verified status — PR #63 merged
- **Merged:** PR #63 at `9f60c0448f551e080580e601ddab7c63ad6dab76`.
- **Exact PR-head CI:** #626 passed — build, Vitest 18/18 files / 141/141 tests, Node 95/95.
- **Exact merge-SHA CI:** #627 passed with the same totals.
- **Actions audit:** all 959 runs retrieved across CI and Pages; 0 still running. Historical outcomes: 408 success, 428 cancelled, 132 failure.
- **Pages:** PR artifact `16819907895` uploaded; deploy skipped. Live Pages setting/deployment unverified.
- **Implemented:** pure participant-scoped read-only first-person view-model projection.
- **Not implemented/unverified:** remote first-person scene rendering, physical participant phone/TV behavior.
- **Protected:** scoring authority, LAN auth/authorization/protocol, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard, Reduced Motion, free/local operation.
- Final closeout Actions inventory: 968/968 unique runs retrieved across CI (636) and Deploy GitHub Pages (332); 294 push and 674 pull_request events; 408 success, 428 cancelled, 132 failure; 0 still running.

## v0.58 current implementation status
- **Implemented:** participant-scoped React first-person scene integrated into LAN controller screen.
- **Read-only inputs:** existing host-synchronized BowlingState, current participant ID/name from roster, host-assigned playerSlot, and existing LAN connection status.
- **Rendered UI:** first-person lane, pin count, ball, frame/ball HUD, own score, turn state, and game-complete status.
- **Accessibility:** waiting/unassigned/invalid states, live status, keyboard focus, touch-friendly vertical scrolling, responsive layout, Reduced Motion CSS override.
- **Not verified:** physical phone/TV rendering, real LAN multi-phone behavior, live Pages deployment.

## v0.58 verified status
- **Merged:** PR #64, merge SHA `2e5689fda243edd3f09423a011f328cd5a860ba3`.
- **Exact PR-head CI #642:** passed — build, Vitest 19 files / 147 tests, Node 95/95.
- **Exact merge-SHA CI #643:** passed — same totals.
- **Implemented:** read-only participant first-person React scene mounted in LAN controller route.
- **Pages:** disabled (`has_pages=false`); PR artifact uploaded but deploy skipped.
- **Unverified:** physical phone/TV, real multi-device LAN rendering, live Pages.


## v0.59 — participant roll feedback (implementation in review)
- **Implemented in branch:** participant-scoped ball animation when the assigned player's own roll is newly reflected in connected host-synchronized BowlingState.
- **Safeguards:** first connection/reconnect baseline, no historical replay, no animation for another player's roll, stale feedback cleared on subsequent host state; accessible confirmation remains when Reduced Motion disables animation.
- **Tests added:** own accepted roll, other-participant isolation, initial connection and reconnect historical-roll suppression.
- **CI:** baseline main CI #652 / run 49420990540 passed build and tests (Vitest 147, Node 95); stale run #650 / 49420974927 cancelled, detailed logs unavailable (404). Feature exact-head CI not yet run.
- **Not changed:** host authority, LAN protocol/authorization, score reducer, checkpoint/schema, legacy payloads, append-only restore-history, dependencies, free/local operation, touch/keyboard fallback.
- **Unverified:** physical phone/TV, actual multi-device LAN behavior, live Pages deployment.



## v0.59 verified status — PR #65 merged
- **Merged:** PR #65 at `c8f9d65fe29bbe082fd87a38a28423afae719a17`; reviewed feature HEAD `4da18a7598c13c221999a98b9444ecb9b3fc7c15`.
- **Exact PR-head CI #655:** success — build, Vitest 19/19 files / 149 tests, Node 95/95.
- **Exact merge-SHA CI #656:** success — same totals.
- **Pages:** PR artifact workflow #339 succeeded; deploy skipped. Last recorded setting `has_pages=false`; current settings/live deployment not re-verified.
- **Implemented:** own-participant host-accepted roll animation, consecutive-ball support, no historical replay on initial connection/reconnect, other-player isolation, accessible text confirmation, Reduced Motion suppression.
- **Protected:** host authority, LAN auth/authorization/protocol, score reducer, checkpoint/schema, legacy payloads, append-only restore-history, dependencies, touch/keyboard, free/local.
- **Unverified:** physical phone/TV, real multi-device LAN behavior, live Pages. Final documentation commit CI remains pending.



## v0.59 final main CI checkpoint
- Documentation closeout main SHA `3d54abe244405c5a219badd03278a4fc67d7972d` passed CI #665 / run `49438958558`: build, Vitest 19/19 / 149, Node 95/95.
- Follow-up documentation-only status/roadmap commit requires its own exact-main CI; report that result separately.



## v0.60 — implementation in review
- **Main baseline:** `68b99015f91cd282da57abcd87de768c3c6be7b8`.
- **Improvement:** accepted-roll feedback now carries participant ID + assigned slot + roll count, and is checked during render. This prevents stale feedback from flashing after identity/slot reassignment when the new player's count happens to match.
- **Additional tests:** identity replacement with equal count, slot reassignment with equal count, final accepted roll that completes the game, and Reduced Motion CSS with accessible announcement retained.
- **Documentation correction:** projection comment now matches the integrated `component-renderer`; it still does not claim hardware validation.
- **Protected:** host authority, LAN protocol, score calculation, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard, free/local.
- **CI/PR:** feature exact-head CI and PR review/merge pending.
- **Unverified:** physical phone/TV, real multi-device LAN. Repository Pages is disabled (`has_pages=false`).



## v0.60 verified status — PR #66 merged
- **Merged:** PR #66 at `a1604678b081781b30b3c0fcdf88904c6324fb40`; reviewed feature HEAD `510793034a560e64d25e15156ae771042efafc03`.
- **Exact PR-head CI #671:** success — build, Vitest 19/19 files / 152 tests, Node 95/95.
- **Exact merge-SHA CI #672:** success — same totals.
- **Failed attempts retained:** #669 build failed from test-only `node:fs` typing; #670 test failed from an invalid tenth-frame fixture. Both corrected before the passing head.
- **Pages:** PR workflow #342 uploaded artifact `16831904431`; deploy skipped. Repository Pages disabled (`has_pages=false`).
- **Implemented:** accepted-roll state is keyed by participant ID + assigned slot + roll count and checked during render; no one-render cross-participant feedback flash.
- **Additional evidence:** equal-count identity/slot switch, final ball completing game, accessible Reduced Motion presentation marker/status. CSS Reduced Motion rule inspected; actual OS preference and device behavior not emulated.
- **Protected:** host authority, LAN auth/authorization/protocol, score reducer, checkpoint/schema, legacy payloads, append-only restore-history, touch/keyboard, free/local.
- **Unverified:** physical phone/TV and real multi-device LAN. Final documentation-main CI pending.



## v0.60 final documentation CI checkpoint
- Documentation checkpoint `93c8c2c42ec789eb07bec3596d32179ac5b66345` passed main CI #681 / run `49440630760`: build, Vitest 19/19 / 152, Node 95/95.
- The final atomic nine-document synchronization requires its own exact-main CI. Open PRs: 0; Actions total after this cycle: 1,023; Pages disabled.



## v0.60 final atomic documentation CI — passed
- Final nine-document synchronization SHA `593d3c312f4485a059f5225ee628f705b3ac0f28` passed CI #682 / run `49440878136`.
- Build succeeded; Vitest 19/19 files / 152 tests; Node 95/95.
- PR #66 remains merged at `a1604678b081781b30b3c0fcdf88904c6324fb40`; open PRs 0. Pages disabled.
- Physical phone/TV and real multi-device LAN remain unverified.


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


## v0.69 current cycle — implementation/CI pending (2026-12-16)
- Baseline: `9d9ff8b33100c53d4a673dc3c806c7ef1ebb1b6b`; no open PRs at cycle start.
- Confirmed user-impact issue: fixed eight-player LAN match roster creates phantom turns when fewer controllers join.
- Code commit: `570e273268139f8b59948533e7a7e35bb0d83f02`. Scope: explicit participant-driven LAN lobby/start, exact roster size, immutable in-match slot mapping, same-roster rematch. CI/PR/merge and live Pages/device checks remain pending.


## Latest verified cycle — v0.69 (merged; documentation-main CI pending)
- PR #75 merged as `9b87ba7462970612834f7b2fdc2c6e106d99f68f` from final reviewed HEAD `70d268a9bdd1b9fdf06e6fa4cb8d0a2d4aa58cf8`.
- Exact PR-head CI `49677264613` and exact merge-SHA CI `49677471194` passed: production build, Vitest 19/19 / 158/158, Node integration 96/96.
- Open PRs: 0. Pages artifact run `49677264606` succeeded; deployment skipped. Live Pages, real browser, physical devices, and household Wi-Fi remain unverified.
- Pre-documentation Actions inventory: 1,110 runs across 12 pages; CI 737, Pages 373; 493 success, 464 cancelled, 153 failure. Lifetime totals only.
- The feature replaces the fixed eight-player LAN game with a TV lobby and match roster derived from connected contiguous player slots; rematch preserves the match roster. No protected protocol/data/accessibility/free-local boundary changed.


## v0.69 documentation-main CI verified (2026-12-16)
- Documentation closeout commit `667ae7b0108a1f6c9bf68b617060c492d0f51fd7` passed exact-main CI run `49677850046`: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- This confirms the nine-document closeout tree builds and tests successfully. Real browser/physical-device/household Wi-Fi and live Pages deployment remain unverified; PR Pages deploy job was skipped.


## v0.70 current cycle — implementation awaiting exact-head CI
- Baseline main: `63c4884d18a0ea5cdb21af27b314b9f1c7e5f5a7`; open PRs 0. Repository reports `has_pages=false`.
- All 1,114 Actions runs enumerated: CI 741 and Pages 373; 495 success, 466 cancelled, 153 failure (historical totals, not current health).
- Identified user-visible gap: TV showed only two camera panels even when the match had three players. Replaced the TV dual-camera block with one first-person viewport per actual `BowlingState.players` entry; current turn is projected from the authoritative activePlayer.
- Implementation commit currently `8f577c1ba80c61c8e0af5e0331405099caf010da`; documentation-inclusive exact head pending. No protocol/scoring/checkpoint/schema/legacy/restore-history/free-local changes.
- Live browser, physical TV/phones, household Wi-Fi, and Pages deployment are not verified.


## Latest verified release — v0.70 (merged)
- PR #76 merged as `be30a3a9bd2a1fc04cbdd78b7d46a845326ac7cf` from reviewed HEAD `cdb54553635a104832b3b7560e587df0297ee0d7`.
- Exact-head CI `49680880934` and exact merge-SHA CI `49681044541` passed: build, Vitest 19/19 / 159/159, Node 96/96.
- Open PRs: 0. Pages artifact build/upload `49680881038` passed; deploy skipped; repository `has_pages=false`.
- All nine operating/reference docs updated. Actual browser, physical TV/phones, household Wi-Fi, and live Pages deployment remain unverified.
- TV first-person views now render all authoritative players with player-specific scores, unique camera offsets, active-turn emphasis, responsive 3/2/1 layout, and Reduced Motion support. No protected LAN/scoring/checkpoint/legacy/restore-history/free-local boundary changed.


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


## v0.73 status — verification in progress (2026-12-16)
- Baseline main `f96b11bb7de3be3c6d0d4542741815573a535ecd`; baseline CI `49686060457` passed; no open PRs before this cycle.
- PR #79 implements TV/phone result feedback and next-turn guidance; code/test head before docs: `e035c4f572c062d4e9dd602751c7ec3772a35aea`.
- First PR run found one incorrect test expectation for the existing strike turn rotation. Corrected assertion; latest code/test CI `49687862286` was pending when recorded. Merge not authorized until exact documentation-inclusive PR head passes.
- PR Pages artifact built/uploaded for an earlier code head; deployment skipped. Live Pages and physical devices are not verified.
- Existing scoring, LAN, checkpoint, legacy, restore-history, Reduced Motion, and free/local guarantees preserved.


## v0.73 code/test status update (2026-12-16)
- Exact code/test head `c47b89643a10600c6b00842c25548da50c031886` passed run `49688140361`: Production build, Vitest 19/19 / 162/162, Node 96/96.
- Two failed iterations were limited to incorrect test expectations for player rotation after strike/spare; corrected tests now reflect existing `applyRoll` state. No runtime scoring or LAN behavior changed.
- The documentation-inclusive PR head still needs exact-head CI before merge. Pages/device verification remain separate.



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

## v0.74 status — phone turn guidance
- Implemented a distinct live roll-availability message on the smartphone controller for disconnected, awaiting-state, pending-roll, unassigned, other-player, completed, and own-turn states.
- Disabled throw button references the message via `aria-describedby`. Added deterministic helper tests and a UI assertion for another-player waiting.
- LAN authority/protocol, score engine, checkpoint/schema, legacy payload, restore-history, Reduced Motion, and free/local-only architecture are unchanged. Physical device and household Wi-Fi validation remain unverified until directly performed.

## v0.74 verified closeout — 2026-12-16
- PR #80 merged at `fae25986bac0f14687a179e5292ad8549048251a` from reviewed HEAD `d23306435905f4494f6307610c95cd410a9c5cc2`.
- Exact PR-head CI `49691281508` and exact merge-SHA CI `49691436476` passed: Production build, Vitest 19/19 files / 163/163, Node integration 96/96.
- Pages artifact build/upload passed (`49691281480`); deploy skipped and Pages disabled. Physical device and household Wi-Fi verification remain unverified.
- No LAN, score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local architecture changes.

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

- Current main after runtime merge: `c99fd44d63f0148be47d4814f21457331857020f`. Open PRs: 0. Latest runtime and merge CI pass. Pages remains disabled; physical-device validation remains unverified.


## v0.77 — active-player controller connectivity guidance (2026-12-16)
- Baseline main: `7bf85f6fa416a94983a5feabf962e5c74d52e14e`; runtime PR #83 code HEAD: `bae8b94baffe3ed86afc19623607e88558e939e2`.
- TV and phone show the connection state of the host-authoritative active player's assigned controller: connected, disconnected (wait for reconnect; TV game/score remain), transport reconnecting (last-confirmed state explicitly stale), missing roster entry, and completed game.
- Presentation-only projection of existing BowlingState.activePlayer, participant roster/playerSlot/connected fields, and LanClient status. No permission, turn, score, payload, or input-queue changes.
- Runtime diff limited to `src/ui/App.tsx` and `src/ui/App.test.tsx`. LAN permission/protocol, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and free/local-only architecture unchanged.
- Exact runtime-code HEAD CI `49700005998` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96. First attempt `49699838836` exposed a missing test-only stub for the local TV credential prompt; corrected without changing production credential/security flow.
- Pages run `49700006049` built and uploaded artifact `16954681833`; deploy skipped. Repository metadata `has_pages=false`; no live publication claimed. Physical TV/phone play remains unverified.
- Documentation-inclusive PR HEAD, merge SHA, post-merge CI, and final-main CI are recorded at closeout.

- Main remains `7bf85f6fa416a94983a5feabf962e5c74d52e14e` until PR #83 is merged. PR #83 is the only open PR at this checkpoint; current main CI `49696078456` is green.


## v0.77 verified merge closeout (2026-12-16)
- PR #83 merged from the documentation-inclusive exact HEAD `5326136d1d5faf5d8f1350ea863ba567535a641b` as merge/main SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`.
- Exact PR-head CI `49700388420` and exact merge-SHA main CI `49700501973` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96.
- PR #83 diff: 12 files, 201 additions / 9 deletions; two runtime/test files, nine operating docs, and README dashboard. No unrelated production files or protected architecture boundaries changed.
- Pages artifact build/upload passed in `49700388537`, artifact `16955057391`; deploy skipped. Repository `has_pages=false`; no live Pages deployment. Physical TV/phone play remains unverified.
- Open PRs after merge: 0. The next main commit is a documentation-only closeout; its exact-main CI is a separate release check.

- Current main after runtime merge: `f14a6deee42627cbb538ac21b0ae4f17658c67f9`. PR #83 closed merged; open PR count 0. Runtime merge CI green; Pages disabled; physical device validation pending.


## v0.78 — verified handoff and dashboard drift correction (2026-12-16)
- Live main baseline: `0a8a9c39772db4373e41da2f38c25025a055ebf4`; exact main CI `49700765480` passed; open PRs 0; Pages disabled (`has_pages=false`).
- All nine operating documents are present under `docs/`. README first-screen dashboard had a stale v0.77 SHA and required synchronization.
- Full Actions inventory checked across 13 pages: 1,263 total (545 success / 162 failure / 556 cancelled / 0 running). Historical totals are informational only.
- Physical TV/phone + trusted-Wi-Fi play remains unverified. Pages artifact builds do not equal live deployment.
- v0.78 scope is documentation/handoff reliability only; no runtime/gameplay changes.


- v0.78 runtime merge: `57aaea41f12c10f615ce90e13f92e05cec24717d`; exact merge-SHA CI `49704689850` passed. Documentation closeout checkpoint: `c01027f5c3553a86e3d0a577feb8898c3413f7fc`; exact-main CI `49704846373` passed. Open PRs: 0. PR #84 merged; exact PR HEAD CI `49704607496` and Pages artifact workflow `49704607629` passed.
- GitHub Pages is disabled; physical TV/phone + trusted Wi-Fi play remains unverified. No live deployment or device test is claimed.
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


## v0.79 verified Pages workflow correction (2026-12-16)
- Start baseline: main `ad22d462bcb89411ee3ee4a1b8b4c31249f98d74`; exact-main CI `49705178199` passed; open PRs 0.
- Actions inventory rechecked across 13 pages: 1,271 total runs (844 CI, 427 Pages). Current main CI is green; historical failures/cancellations remain in the inventory.
- `.github/workflows/pages.yml` now includes `push` on `main`; deployment is allowed only for `main` push or manual dispatch on `main`. PRs remain build-only. `server/pages-workflow.node.mjs` asserts this contract.
- Pages remains owner-disabled/unverified for public deployment; no Pages enablement or public URL is claimed. Physical TV/phone LAN play remains unverified. No game runtime or protected LAN/persistence behavior changed.


## v0.79 disabled-Pages deployment recovery (2026-12-16)
- PR #85 merge SHA `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed.
- Main-push Pages run `49707555828`: build and artifact upload succeeded (artifact `16958377231`); deploy failed with `404 Not Found`. Job log explicitly required GitHub Pages to be enabled; repository metadata reports `has_pages=false`.
- Follow-up adds a `pages-status` read-only preflight and gates deployment on `has_pages == true`. This should preserve successful build/artifact checks and skip deploy while disabled; exact-head CI and Pages workflow result remain pending for the follow-up PR.
- Public Pages deployment and physical TV/phone LAN play remain unverified. No runtime/gameplay or protected LAN/persistence behavior changed.


## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Main-push Pages run `49707555828` exposed the disabled-Pages 404 after a successful artifact upload.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall with preflight/build/artifact success and deploy skipped while `has_pages=false`.
- Current main `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone play remain unverified.
- No runtime/gameplay, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.80 live audit status (2026-12-16)
- Main `8af9c7151cf330a9dcb3561392e2f0325528c0c9`; exact-main CI [49708389207](https://github.com/UForPel/wii-party-home/actions/runs/49708389207) passed; open PRs 0.
- Pages [49708389220](https://github.com/UForPel/wii-party-home/actions/runs/49708389220): preflight PASS, build PASS, artifact PASS, deploy SKIPPED; `has_pages=false`. Public deployment: unverified / owner-gated.
- Actions: 1,303/1,303 fetched (CI 860, Pages 443; 562 success, 163 failure, 578 cancelled); cumulative outcomes are not current health.
- LAN-01–LAN-12: not run / unverified. No device access or external contact.
- Runtime/gameplay change: none; no concrete playthrough defect is evidenced.


## v0.80 verified merge closeout (2026-12-16)
- PR [#87](https://github.com/UForPel/wii-party-home/pull/87) merged from final reviewed HEAD `258b357468c26c464651db7a2056a93b18c32c0e` as `9ca86df368e70bba499b113cc0030f4e0dddbacf`.
- Exact PR-head CI [49709413060](https://github.com/UForPel/wii-party-home/actions/runs/49709413060) passed: production build, Vitest 19 files / 165 tests, Node integration 98/98. PR Pages workflow [49709412966](https://github.com/UForPel/wii-party-home/actions/runs/49709412966) passed build/artifact and skipped deploy as expected for a pull request.
- Exact merge-SHA main CI [49709588652](https://github.com/UForPel/wii-party-home/actions/runs/49709588652) passed. Main-push Pages workflow [49709588585](https://github.com/UForPel/wii-party-home/actions/runs/49709588585) passed preflight/build/artifact; deploy skipped because repository metadata remains `has_pages=false`.
- Open PRs after merge: 0. Pages public URL: not available / not verified. LAN-01–LAN-12 physical play: not run / unverified.
- Documentation-only change across README and nine canonical operating docs. No gameplay/runtime, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependency, Pages setting, local-device access, or external contact change.


## v0.81 verified merge closeout (2026-12-16)
- Documentation PR [#88](https://github.com/UForPel/wii-party-home/pull/88) merged from exact reviewed HEAD `e009c38fa3a7fd28eca201192706d29c64ede1fe` as `90f5ca8a445c5bd70b86803738b18416bafc99c2`.
- Exact PR-head CI [49711097967](https://github.com/UForPel/wii-party-home/actions/runs/49711097967) passed (dependency install, production build, and `npm test`). PR Pages workflow [49711097966](https://github.com/UForPel/wii-party-home/actions/runs/49711097966) passed preflight/build/artifact; deploy skipped because Pages is disabled.
- Exact merge-SHA post-merge CI [49711231295](https://github.com/UForPel/wii-party-home/actions/runs/49711231295) passed. Main-push Pages workflow [49711231280](https://github.com/UForPel/wii-party-home/actions/runs/49711231280) passed preflight/build/artifact; deploy skipped because repository metadata remains `has_pages=false`.
- Final main: `90f5ca8a445c5bd70b86803738b18416bafc99c2`; open PRs: 0. Actions inventory reconciled to 1,321 runs across 14 pages (CI 869, Pages 452; success 575, failure 163, cancelled 583). Cumulative history only.
- Pages homepage remains unset and no public URL/live deployment is verified. LAN-01–LAN-12 result fields remain blank; physical TV + two-phone play remains unverified.
- Documentation-only changes. No gameplay/runtime, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, Pages settings, local-device access, or external contact changes.

## v0.82 live status and verification boundary (2026-12-16)
- Current main `21cfc1331ddedb17bdd83bda2c7e8dad963573f8`; exact-main CI [49711669323](https://github.com/UForPel/wii-party-home/actions/runs/49711669323) passed.
- Pages workflow [49711669456](https://github.com/UForPel/wii-party-home/actions/runs/49711669456): status preflight/build/artifact upload passed; deploy skipped. Live repository metadata is `has_pages=false`, `homepage=null`; no public URL/live deployment verified.
- Open PRs 0. Actions inventory: 1,327/1,327 across 14 pages; CI 872, Pages 455; success 579, failure 163, cancelled 585; push 449, pull_request 878. Historical totals only.
- v0.81 PR #88 merged from `e009c38fa3a7fd28eca201192706d29c64ede1fe` as `90f5ca8a445c5bd70b86803738b18416bafc99c2`; PR-head CI 49711097967, merge-SHA CI 49711231295, final docs checkpoint CI 49711502992 passed.
- LAN-01–LAN-12 checklist results remain blank. Owner physical-device validation is not run / unverified; no gameplay defect can be selected from current evidence.
- v0.82 scope: documentation-only audit. No runtime, LAN authority, score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependency, paid service, Pages setting, local-device access, or external contact change.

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
