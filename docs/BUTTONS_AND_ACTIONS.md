## v0.82 next development
Recheck live main, README, nine operating docs, all Actions, open PRs, and Pages. Confirm whether the owner enabled Pages and supplied the actual public URL. Review real owner-provided LAN-01–LAN-12 results. If results are still blank, keep gameplay changes blocked and do not invent a defect. If a concrete player-facing problem is recorded, implement the smallest fix while preserving LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation. Run tests, PR exact-head CI, review, merge only passing authorized work, and exact merge-SHA post-merge CI; update README and all nine operating documents.

### Copy-ready prompt
```text
Wii Party Home v0.82 개발을 시작해. 최신 main, README, docs/ 아래 9개 운영 문서, 전체 Actions, 열린 PR, Pages를 실시간 재확인해. Pages 실제 공개 URL과 owner가 기록한 LAN-01~LAN-12 실기기 결과를 확인해. 결과가 없다면 게임 기능을 임의로 만들지 말고 owner 관문으로 유지해. 구체적인 플레이 문제가 확인되면 기존 LAN 권한, 점수 권한, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, 무료·로컬 원칙을 보존하며 최소 수정해. 테스트, PR, exact-head CI, 병합, post-merge CI를 검증하고 README 및 9개 운영 문서에 기록해. 완료·실패·미확인을 구분해.
```

## Next development — v0.82
First recheck the live main SHA, README, nine operating docs, open PRs, all Actions, and Pages. Check whether the owner has enabled Pages and recorded the real public URL. Review actual owner-provided LAN-01–LAN-12 results. If the physical results remain blank, keep gameplay changes blocked and record the owner gate; do not invent a defect. If a concrete issue is documented, fix only that issue while preserving LAN and score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation. Run tests, PR exact-head CI, review, merge only passing authorized work, and verify exact merge-SHA post-merge CI. Update README and all nine operating documents.

### Copy-ready next development prompt
```text
Wii Party Home v0.82 개발을 시작해. 최신 main, README, docs/ 아래 9개 운영 문서, 전체 Actions, 열린 PR, Pages를 실시간 재확인해. Pages 실제 공개 URL과 owner가 기록한 LAN-01~LAN-12 실기기 결과를 확인해. 실제 결과가 없다면 게임 기능을 임의로 만들지 말고 owner 관문으로 유지해. 구체적인 플레이 문제가 확인되면 LAN 권한, 점수 권한, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, 무료·로컬 원칙을 보존하면서 최소 수정해. 테스트, PR, exact-head CI, 병합, post-merge CI를 검증하고 README 및 9개 운영 문서에 기록해. 완료·실패·미확인을 구분해.
```

## Next development — v0.69
Complete a player-facing multiplayer bowling session review: TV room creation → three controller joins → player assignment → turn ownership → bowling input → final results → rematch. Identify and implement one real gameplay gap in that journey; do not create test-only work for its own sake. Preserve LAN permissions/protocol, scoring authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation. Recheck main, open PRs, all Actions, Pages, and all nine operating/reference documents before the next cycle.

## Historical handoff — v0.68 (complete)
PR #74 merged as `70bf917c452870ff2568d708039ea37dd329f1fb` from reviewed HEAD `3bf4ae6a9a504be44d18bb539d78f1252885d16e`. Exact PR-head CI #730 / run `49541507689` and exact merge-SHA CI #731 / run `49541719266` passed build, Vitest 19/19 files / 157/157 tests, and Node 96/96. All nine operating/reference documents are updated. Pages artifact run `49541507801` passed build/upload; deployment skipped because `has_pages=false`. Open PRs: 0. Physical-device and household Wi-Fi validation remain unverified. Final documentation-main CI #732 / run `49542155274` passed on SHA `a8ddc048f1790c390597ddf34f6afc99c563be32`: build, Vitest 19/19 / 157/157, Node 96/96.
## Historical handoff — v0.67
Add browser-level integration coverage for two independent controller browser profiles reconnecting concurrently. Verify participant identity retention, player-slot reassignment, per-connection joined snapshots, subsequent roster convergence, and rejection of stale game revisions. Change production behavior only if the browser test reproduces a user-visible defect. Preserve LAN permissions/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation. Recheck current main, open PRs, all Actions, Pages, and nine operating/reference documents; run exact-head CI, review the full diff, merge only passing authorized work, verify exact merge-SHA CI, then verify final main CI. Keep physical-device verification unverified without direct evidence.

## Historical handoff — v0.47
Improve bowling match completion and final results. Review the complete-game state and add a clear per-player results summary with tie-aware ranking, derived only from BowlingState and existing engine totals. Do not duplicate scoring logic or change LAN authorization, player assignment, checkpoint formats, or restore-history. Add deterministic tests for ties, game completion, and multi-player results. Recheck main, all Actions, Pages, and nine operating/reference docs; run exact-head CI, review the full diff, open a PR, merge only after passing checks, and verify exact merge-SHA post-merge CI. Pages and physical devices remain unverified absent direct evidence.

## Historical handoff — v0.46
Prioritize visible bowling gameplay completeness. Add a responsive ten-frame score grid derived exclusively from authoritative BowlingState, with strike/spare/open-frame marks, cumulative totals, tenth-frame bonus rolls, active-player/turn status, and accessible text feedback. Add reduced-motion-safe lane feedback and deterministic projection/UI regression tests. Do not duplicate or change scoring authority, LAN permissions, or checkpoint formats. Recheck current main, all Actions, Pages, and nine operating/reference docs; run exact-head CI, review the full diff, open a PR, merge only after passing checks, and verify exact merge-SHA post-merge CI. Pages and physical devices remain unverified absent direct evidence.

## Historical handoff — v0.44
Start by checking exact-head CI `49198408346` for current main `e26b211c1b0d6e3c8634eb35755d0828c9e08ae4`; it was still running at the last verification. Then recheck current main, open PRs, all Actions pages, Pages metadata, seven operating documents, REFERENCE_GUIDE.md, and IMPROVEMENT_LOOP.md. Improve bounded pendingDelivery retry/backoff and orderly shutdown observability without changing checkpoint schema or restore-history bytes. Add deterministic tests for TV disconnect/reconnect during retry, repeated acknowledgements, concurrent duplicate deliveries, and controller reconnect races. Preserve free/local-only operation, room-code pairing-only semantics, TV credential, explicit player assignment, server authority, schema-v1 bytes, copy-only migration backup, schema-v2 bowling data, opaque unknown-game payload, and append-only restore-history. Run exact-head CI, PR review, merge only passing authorized work, verify post-merge CI, and keep Pages/device status unverified absent direct evidence.

## Historical handoff — v0.44
Continue from main merge SHA `7934e5297314b7c7657ae0d5c9ac73370efb5473`. First verify post-merge CI `49198055154` and record its final conclusion, then recheck current main, open PRs, all Actions pages, Pages metadata, seven operating documents, REFERENCE_GUIDE.md, and IMPROVEMENT_LOOP.md. Improve bounded pendingDelivery retry/backoff and orderly shutdown observability without changing checkpoint schema or restore-history bytes. Add deterministic tests for TV disconnect/reconnect during retry, repeated acknowledgements, concurrent duplicate deliveries, and controller reconnect races. Preserve free/local-only operation, room-code pairing-only semantics, TV credential, explicit player assignment, server authority, schema-v1 bytes, copy-only migration backup, schema-v2 bowling data, opaque unknown-game payload, and append-only restore-history. Run exact-head CI, PR review, merge only passing authorized work, verify post-merge CI, and keep Pages/device status unverified absent direct evidence.

## Historical handoff — v0.44
Continue from the merged v0.43 main SHA. Recheck current main, open PRs, all Actions pages, Pages metadata, seven operating documents, REFERENCE_GUIDE.md, and IMPROVEMENT_LOOP.md. Improve bounded pendingDelivery retry/backoff and orderly shutdown observability without changing checkpoint schema or restore-history bytes. Add deterministic tests for TV disconnect/reconnect during retry, repeated acknowledgements, concurrent duplicate deliveries, and controller reconnect races. Preserve free/local-only operation, room-code pairing-only semantics, TV credential, explicit player assignment, server authority, schema-v1 bytes, copy-only migration backup, schema-v2 bowling data, opaque unknown-game payload, and append-only restore-history. Run exact-head CI, PR review, merge only passing authorized work, verify post-merge CI, and keep Pages/device status unverified absent direct evidence.

## Historical handoff — v0.44
Continue from the latest merged main SHA after v0.43 verification. Recheck current main, open PRs, all Actions pages, Pages metadata, seven operating documents, REFERENCE_GUIDE.md, and IMPROVEMENT_LOOP.md. Improve bounded pendingDelivery retry/backoff and orderly shutdown observability without changing checkpoint schema or restore-history bytes. Add deterministic tests for TV disconnect/reconnect during retry, repeated acknowledgements, concurrent duplicate deliveries, and controller reconnect races. Preserve free/local-only operation, room-code pairing-only semantics, TV credential, explicit player assignment, server authority, schema-v1 bytes, copy-only migration backup, schema-v2 bowling data, opaque unknown-game payload, and append-only restore-history. Run exact-head CI, review PR, merge only passing authorized work, verify post-merge CI, and keep Pages/device status unverified absent direct evidence.

# Buttons and Actions

## Development actions
- **Pages deployment (still pending)** — [open the workflow](https://github.com/UForPel/wii-party-home/actions/workflows/pages.yml), select `main`, and click Run workflow. Then verify the `workflow_dispatch` event, deployment job, `page_url`, and public response.
- **LAN physical test** — on an existing PC/NAS run `npm ci && npm run lan:serve`; open the LAN address on TV and phones connected to the same trusted Wi-Fi. Create a TV room, join from a phone, test bowling/reset, briefly interrupt Wi-Fi and verify rejoin. Do not expose the unauthenticated host to the public internet.

## User-visible product actions
- Create LAN room and display six-character code
- Join LAN room by manual short code
- Reconnect and duplicate event acknowledgement
- Calibrate motion
- Switch to touch controls
- Start / pause / reset game
- TV screen: `?screen=tv`
- Controller preview: `?screen=controller`
- Current BroadcastChannel preview: same device/browser profile only; explicit separate mode
- LAN mode: optional PC/NAS host, same trusted Wi-Fi; not yet hardware-verified

- **LAN participant management** — create a room on TV; join from phones using the six-character code; review connection state and assign each participant to an available player slot on TV.
- **Turn-aware controller** — a phone can roll only when its assigned player is active; the controller displays the synchronized frame/ball/turn state. Reset is host-only.
- **Reconnect identity** — the same browser profile reuses its anonymous participant ID from localStorage; the host checkpoint restores the assigned player slot after process restart. Only one live controller tab per profile is supported.

- **LAN restart recovery** — the host saves a versioned checkpoint to `.wii-party-home-data/lan-checkpoint.json` (or `WII_PARTY_HOME_DATA_DIR`). Keep the same data directory and TV browser profile when restarting. The TV reconnects using its locally saved room code; phones rejoin with browser-profile IDs. A pending roll is replayed once and cleared only after the matching state revision is saved.
- **Corrupt checkpoint recovery** — invalid/unsupported files are moved to a `.rejected-*` quarantine file when possible; the host starts a clean registry and the TV shows a recovery warning. Do not delete the quarantined file until its cause has been investigated.
- **Close room** — use **LAN 방 닫기** on TV to explicitly remove the room and its checkpoint. Ordinary browser disconnect and host restart do not remove it.


## Local LAN checkpoint backup/restore
- **Export**: `npm run lan:backup -- export ./lan-backup.json` — creates a new portable format-v2 backup and refuses to overwrite an existing file.
- **Preview**: `npm run lan:backup -- preview ./lan-backup.json` — read-only checksum/schema validation and v1-to-v2 envelope migration preview.
- **Import**: `npm run lan:backup -- import ./lan-backup.json` — revalidates, writes atomically, verifies the result, and rolls back to the previous checkpoint on post-write failure.
- Invalid import files are quarantined as `.rejected-<timestamp>` when possible. Keep backups private; participant and game data are not encrypted.
- Use the same `WII_PARTY_HOME_DATA_DIR` for the backup CLI and LAN host process.


## LAN backup preview details
- `npm run lan:backup -- preview ./lan-backup.json` prints per-room participant identity and slot assignments, state revision, compact bowling state, and pending roll details.
- Valid previews report backup envelope migration from/to versions and clarify that the nested room checkpoint remains schema v1.
- Invalid previews report structured conflict codes (for example duplicate participant ID/slot or pending-roll participant mismatch) and exit with code 2. Preview never writes or quarantines the input; import remains responsible for quarantining invalid backups.


## PR #9 — detailed backup preview
- Preview now shows room-by-room participant IDs/names/player slots, game state revision and summary, plus pending roll details and acknowledgement state.
- Conflict diagnostics identify duplicate IDs/slots and invalid pending-roll references before import. Migration output clearly separates backup envelope v1-to-v2 from nested checkpoint schema v1.
- Preview is read-only; import independently validates and preserves quarantine/rollback safeguards.


## LAN room-selective restore
- Plan: npm run lan:backup -- plan ./lan-backup.json ROOM1,ROOM2 — read-only summary of rooms to add/replace and live rooms to preserve. Omit room codes to plan all rooms from the backup.
- Import selected rooms: npm run lan:backup -- import ./lan-backup.json ROOM1,ROOM2 — revalidates checksums and the live checkpoint digest, then replaces/adds only those rooms; unselected live rooms remain.
- Restore history: .wii-party-home-data/lan-checkpoint.json.restore-history.jsonl — local append-only hash-chained outcomes. A broken history blocks restore. A failed write is rolled back and checked byte-for-byte; inspect history status before recovery claims.
- Existing rooms not selected are preserved. Import is the explicit confirmation step; preview/plan do not modify the live checkpoint.


## PR #10 — room-selective restore
- Read-only plan: npm run lan:backup -- plan ./lan-backup.json ROOM1,ROOM2
- Confirm/import selected rooms: npm run lan:backup -- import ./lan-backup.json ROOM1,ROOM2
- Selected room codes replace same-code live rooms or are added if absent; all unselected live rooms are preserved.
- Import checks the live checkpoint digest observed immediately before command confirmation. Restore outcomes are recorded in lan-checkpoint.json.restore-history.jsonl; inspect the hash-chained entries for committed, rolled_back, or rollback_failed status.
- Exact-head PR CI: 49041982270 (61/61); PR Pages artifact build: 49041982144 (deploy skipped for pull_request); main CI: 49042030443.


## Restore confirmation digest — PR #11
- Run the read-only plan first: npm run lan:backup -- plan ./lan-backup.json ROOM1,ROOM2. Copy the checkpointDigest value from the plan output (or use missing if the live checkpoint does not exist).
- Confirm the same selection with: npm run lan:backup -- import ./lan-backup.json ROOM1,ROOM2 --confirm-digest CHECKPOINT_DIGEST
- Import refuses to proceed if the current checkpoint bytes differ from the digest shown by the earlier plan. Omitting --confirm-digest is rejected.


## PR #11 — plan-bound confirmation
- Plan: npm run lan:backup -- plan ./lan-backup.json ROOM1,ROOM2
- Copy checkpointDigest from the plan output. If no live checkpoint exists, use the literal missing.
- Import: npm run lan:backup -- import ./lan-backup.json ROOM1,ROOM2 --confirm-digest CHECKPOINT_DIGEST
- The command refuses to proceed without the digest from the plan and rejects if the live checkpoint changed since that plan. The same selected room codes must be used for plan and import.


## LAN restore history verification and recovery
- Inspect and verify: `npm run lan:backup -- history` or `npm run lan:backup -- history:verify`. Exit code 2 means the history is corrupt or unresolved prepared work exists. Output includes total record count, latest 100 records, pending sequences, and current checkpoint digest.
- Read-only recovery diagnosis: `npm run lan:backup -- recover`. It compares each pending prepared record's beforeDigest with current checkpoint bytes and prints recovery guidance.
- If and only if the checkpoint still matches beforeDigest, explicitly reconcile the history (checkpoint is not written): `npm run lan:backup -- recover --resolve-unchanged 4 --confirm-digest CHECKPOINT_DIGEST`. Use literal `missing` only when both the prepared beforeDigest and current checkpoint are absent.
- If the digest differs or checkpoint is missing unexpectedly, do not resolve or start another import. Preserve the checkpoint, compare it with an independent backup, and perform manual recovery. New imports are blocked until all prepared records are resolved.
- History file: `.wii-party-home-data/lan-checkpoint.json.restore-history.jsonl`; keep it with the local checkpoint directory. History verification is integrity checking, not protection against an actor able to rewrite the file.

## Restore history CLI integration and long-term retention
- Read-only history checks: `npm run lan:backup -- history` and `npm run lan:backup -- history:verify`. Exit code 2 means corrupted history or unresolved prepared work; diagnostics identify the affected line/sequence and failure class.
- Read-only recovery: `npm run lan:backup -- recover`. To reconcile only an unchanged checkpoint, pass the exact sequence and current checkpoint digest: `npm run lan:backup -- recover --resolve-unchanged 1 --confirm-digest CHECKPOINT_DIGEST`.
- Retention: keep `.wii-party-home-data/lan-checkpoint.json.restore-history.jsonl` with its checkpoint for the full checkpoint lineage. Never automatically prune, compact, rotate in place, truncate, delete, or reset it. Make independent separate copies for archives; do not replace the canonical ledger with an archive.
- If disk space becomes constrained, stop new restores and preserve the checkpoint + history. Inspection and recovery do not edit checkpoint bytes.

## PR #13 — CLI process integration and restore history retention (merged)
- Exact-head CI: `49048738605` — build passed, Vitest 24/24, Node 44/44 (68/68).
- Main merge CI: `49048805581` — success on `22f9fad1040bec59e0683785b001e8cec35615a0`.
- Pages artifact run: `49048738604` — build/upload succeeded; deploy skipped for pull_request.
- History checks remain: `npm run lan:backup -- history` / `history:verify`; read-only recovery: `npm run lan:backup -- recover`; unchanged-only reconciliation requires exact `--confirm-digest`.
- Preserve the canonical JSONL history indefinitely for its checkpoint lineage. Do not automatically prune, compact, rotate in place, truncate, delete, or reset its sequence/hash chain.


## 2026-12-13 — Next development cycle
- **Next code task:** implement the ten-frame bowling score grid from existing `BowlingState`: per-frame roll marks, cumulative totals, tenth-frame bonus balls, active-player highlighting, responsive TV layout, and deterministic projection tests.
- **Do not** create a second scoring authority, alter LAN turn validation, change BroadcastChannel scope, or add paid/cloud dependencies.
- After the score grid, add reduced-motion-aware roll feedback, then prepare a real-device LAN test checklist. Physical testing remains an owner/device task and must not be claimed from CI.
- Always inspect [ROADMAP.md](ROADMAP.md), [PROJECT_STATUS.md](PROJECT_STATUS.md), and [REFERENCE_GUIDE.md](REFERENCE_GUIDE.md) before selecting a follow-up task.


## PR #14 completion and next code action
- PR #14 merged: [gameplay-first roadmap and reference guide](https://github.com/UForPel/wii-party-home/pull/14).
- Exact-head PR CI `49050063651` passed; post-merge main CI `49050111198` passed.
- **Next development:** add a ten-frame bowling score grid from `BowlingState`, with roll marks, cumulative totals, tenth-frame bonus balls, active-player and completed-game states, responsive TV layout, and deterministic tests.
- Follow with reduced-motion-aware roll feedback. Do not begin another game before the bowling vertical slice meets its acceptance criteria.


## v0.25 scorecard implementation — 2026-12-13
- Feature branch: `feat/bowling-frame-scoreboard`.
- Implemented a ten-frame scorecard projection, TV score table, responsive horizontal scroll, active-player status, and reduced-motion-aware presentation-only ball animation.
- Added scorecard unit tests and TV UI regression tests. GitHub PR exact-head CI and Pages artifact build are the required validation gates; local dependency installation was unavailable in the isolated network environment.
- After merge, next development should improve visual lane feedback (pinfall/roll outcome presentation) without coupling animation to scoring or LAN delivery, and expand UI integration coverage for multi-player turn changes and final-game state.
- Do not alter LAN authority, BroadcastChannel scope, checkpoint semantics, or append-only restore history.


## v0.25 completion — PR #15
- Merged: https://github.com/UForPel/wii-party-home/pull/15
- Merge commit: `ca423c0cdee2010e65e6e32b21b35fb1b9fb9036`.
- PR exact-head CI `49051001877`, Pages artifact `49051001866`, and post-merge main CI `49051048297` all succeeded.
- **Next development:** prepare the repeatable v0.26 LAN device-verification checklist (PC/NAS host, TV browser, two smartphones), recording only device/browser/network test facts; improve lane/pinfall feedback and multi-player/final-state UI regression coverage without changing scoring or LAN authority.
- Do not claim physical compatibility until the owner performs the tests. Preserve free/local operation, BroadcastChannel same-device boundary, checkpoints, and append-only restore JSONL.


## 2026-12-13 — Autonomous improvement and conversation-record policy
## Standing autonomous operating scope
- Routine public-repository development, tests, documentation, CI, PR creation/review, merge, and free static publishing may proceed autonomously when safeguards and exact-head validation pass.
- Excluded: local-device access, external contact, and collection/exposure/processing of personal/private information or weakening privacy/security protections.
- Every meaningful operating decision from a conversation must be recorded concisely in GitHub; do not store full chat transcripts or personal data.
- Every cycle: live-state check → inspect relevant docs → identify improvement → implement smallest safe change → tests/build → exact-head CI and delivery verification → append SESSION_LOG → refresh STATUS/ROADMAP/BUTTONS → prepare the next actionable task.
- Self-improvement means improving this repeatable process using evidence, not claiming model-weight updates or changing governance permissions. Preserve free/local operation and existing LAN/state/history protections.


## v0.26 — LAN readiness checklist and bowling presentation (2026-12-13)
- **Completed:** [PR #16 — v0.26 LAN checklist and bowling feedback](https://github.com/UForPel/wii-party-home/pull/16), merged as `a2545736528f267ef3d5050ac78d27f86d89e9ac`.
- **Checklist:** [LAN_DEVICE_TEST_CHECKLIST.md](../LAN_DEVICE_TEST_CHECKLIST.md). It is a plan only; no real devices were accessed. Do not put room codes, SSIDs, IP/MAC addresses, serials, names, or other identifiers in the record.
- **Validation:** PR CI `49052145241` passed (33 Vitest + 44 Node tests); Pages artifact `49052145257` succeeded with deploy skipped for pull_request; main CI `49052191343` passed.
- **Next development:** v0.27 bowling interaction polish — clear strike/spare/open-frame feedback and accessible status cues, plus a review of the GitHub Actions Node runtime deprecation warning. Preserve scoring authority, free/local architecture, LAN and backup invariants. Physical-device tests remain owner-run only.

## v0.27 — Next development
- Continue: improve tenth-frame strike/spare bonus explanation and keyboard/screen-reader scorecard navigation without changing scoring authority.
- Owner-run device checklist: `LAN_DEVICE_TEST_CHECKLIST.md`; this is a procedure, not evidence of completed hardware testing.
- Next prompt: `Wii Party Home v0.28` should recheck live main, PRs, full Actions, all operating/reference docs; improve tenth-frame bonus narration and accessible scorecard navigation; preserve `bowling.ts`/`scoreRolls`, LAN authorization, BroadcastChannel same-device scope, checkpoints, append-only JSONL, and free/local architecture; test exact PR HEAD and record Pages artifact/deployment separately.


## v0.28 — Next development
- Improve tenth-frame strike/spare bonus narration and accessible scorecard keyboard/screen-reader navigation. Preserve score authority and all LAN/checkpoint/history invariants.
- Next prompt: Wii Party Home v0.28 next cycle. Recheck the live main and use its current SHA (the last verified feature merge was 4cae1298af4dd2b055f795b7c591ddf734817350), open PRs, all Actions and the seven operating docs plus REFERENCE_GUIDE.md and IMPROVEMENT_LOOP.md. Improve tenth-frame bonus narration and scorecard navigation without changing bowling.ts/scoreRolls. Preserve LAN authorization, BroadcastChannel same-device boundary, checkpoints, append-only JSONL, free/local architecture. Add UI/accessibility regression tests, verify exact-head CI, Pages artifact, merge, post-merge main CI. Keep live Pages and physical-device status explicitly unverified unless separately evidenced.


## 2026-12-13 — Mandatory next-development action and progress dashboard
- Current next action: [Issue #18 — v0.28 tenth-frame guidance, accessible scorecard navigation, and live progress dashboard](https://github.com/UForPel/wii-party-home/issues/18).
- Next prompt: Wii Party Home v0.28. Recheck live main SHA, open PRs, complete paginated Actions history, Pages/deployment state, and all seven operating docs plus REFERENCE_GUIDE.md and IMPROVEMENT_LOOP.md. Implement issue #18: tenth-frame strike/spare bonus guidance, accessible keyboard/screen-reader scorecard navigation, deterministic UI/accessibility tests, and evidence-backed progress dashboard with weighted acceptance criteria and ETA ranges. Preserve BowlingState/scoreRolls as sole scoring authority, LAN authorization, BroadcastChannel same-device boundary, checkpoints, append-only restore history, and free/local architecture. Use a feature branch and PR; verify exact-head CI, Pages artifact, live Pages status, merge, and post-merge main CI separately. Update README, PROJECT_STATUS, ROADMAP, SESSION_LOG, and this file. Do not claim physical-device compatibility without owner-run evidence.
- Handoff rule: every chat development report must include an interactive next-development action that submits this prompt (or updated equivalent) plus the direct issue link. Verify button presence before ending.
- Reports must show main SHA, open PRs, Actions total and inspected page coverage, exact-main CI, Pages status, completed/in-progress/blocked/unverified items, ETA assumptions, and evidence links. Do not publish percentages before weighted acceptance criteria exist. Last verified v0.27 suite: 35 Vitest + 44 Node = 79.


## v0.28 — Current development action
- **Issue:** [#18 — tenth-frame guidance, accessible scorecard navigation, and progress dashboard](https://github.com/UForPel/wii-party-home/issues/18).
- **Feature branch:** `feat/v0.28-accessible-bonus-progress` (base `f80f4116a4978f9ff9124f803407863b8c62a8f0`).
- **Next prompt:** Complete Wii Party Home v0.28. Recheck the feature HEAD and all Actions. Run exact-head CI and Pages artifact workflow; inspect every changed file and verify no edits to bowling.ts/scoreRolls, LAN host/auth, BroadcastChannel scope, checkpoint or append-only restore history. Fix any failures on this branch, update SESSION_LOG/STATUS/ROADMAP/README/PROJECT_PROGRESS.json, open/update PR, merge only after all required checks pass, then verify post-merge main CI and Pages deployment separately. Do not claim live Pages or physical-device compatibility without evidence. Preserve free/local operation.
- Every final response must include a visible interactive next-development action and this issue link.


## v0.28 — Merge verification and next development
- **Current PR:** [#19 — v0.28 tenth-frame guidance, accessible scorecard, and progress dashboard](https://github.com/UForPel/wii-party-home/pull/19).
- **Verified feature HEAD:** `8b8d33dcf01d1bb38a9513dc987a1d8ff62b0763`; CI `49060627397` passed (44 Vitest + 44 Node); Pages artifact `16653098290` uploaded by run `49060627362`, deployment skipped for PR.
- **Next prompt:** Complete Wii Party Home v0.28 closeout. Recheck PR #19 head, all paginated Actions, exact-head CI and Pages artifact. Review the final diff for scoring/LAN/checkpoint/append-only/free-local invariants, merge only if all checks remain green, then verify post-merge main CI. Update SESSION_LOG and PROJECT_STATUS with the merge SHA and post-merge result. Keep live Pages and physical device compatibility explicitly unverified unless separately evidenced. After closeout, prioritize an original second party-game prototype while preserving bowling quality.
- Every final response must include a visible interactive next-development action and direct link to the next GitHub issue/PR.


## Current next action — v0.29 Pattern Recall
- **Issue:** [#20 — Add a second original party game: Pattern Recall](https://github.com/UForPel/wii-party-home/issues/20).
- **Next prompt:** Wii Party Home v0.29. Recheck latest main, open PRs, all paginated Actions, all seven operating docs, REFERENCE_GUIDE.md, and IMPROVEMENT_LOOP.md. Implement Issue #20 starting with a pure deterministic Pattern Recall engine in a separate module, explicit state/turn/round/scoring rules, and unit tests. Then add TV presentation and phone controller with keyboard/touch support, shape/text cues as well as color, and reduced-motion support. Start with local preview. Do not integrate LAN until existing host authorization, duplicate/revision, checkpoint, and recovery boundaries have been reviewed and regression tests exist. Preserve bowling.ts/scoreRolls, LAN security, append-only restore history, and free/local architecture. Update weighted progress only after evidence-backed CI; record outcomes in SESSION_LOG and PROJECT_STATUS. Verify exact-head CI and keep README plus this button synchronized.
- Every final report must include an interactive next-development action and this direct issue link.


## Current development — v0.29 Pattern Recall
- **PR #20:** [Pattern Recall merged](https://github.com/UForPel/wii-party-home/pull/20) as `f344e6abd9bffcbe1437d51059ff1068d7976446`; exact-head CI 49077838201 and post-merge main CI 49077920107 passed. Weighted progress is 90/100.
- **Current next issue:** [#21 — Review Pattern Recall LAN authority, replay, and recovery boundaries](https://github.com/UForPel/wii-party-home/issues/21).
- **Boundary:** Pattern Recall remains same-device preview only. Do not connect it to LAN before reviewing host authorization, duplicate IDs, revisions/state sync, checkpoint/outbox, and recovery, then adding replay/reconnect regression tests. Preserve bowling scoring and append-only restore history.
- Keep live Pages deployment and physical-device compatibility unverified unless separately evidenced.
- Every final report must include an interactive next-development action and direct issue link.


## Next development — v0.30 LAN boundary review
- **Current implementation:** [PR #20 — Pattern Recall](https://github.com/UForPel/wii-party-home/pull/20). Exact feature-head CI [49077680912](https://github.com/UForPel/wii-party-home/actions/runs/49077680912) passed (61 Vitest + 44 Node tests; production build passed). Pages artifact [16660484409](https://github.com/UForPel/wii-party-home/actions/runs/49077680940) uploaded; deployment skipped.
- **Next issue:** [#21 — Review Pattern Recall LAN authority, replay, and recovery boundaries](https://github.com/UForPel/wii-party-home/issues/21).
- **Next prompt:** Close PR #20 only after final documentation-head CI and diff review. Then handle Issue #21: trace TV-authoritative permissions, turn ownership, duplicate event IDs, revision/state sync, checkpoint/outbox, and recovery; design deterministic replay/reconnect tests before any LAN connection. Do not widen host permissions. Preserve bowling `scoreRolls`, checkpoint semantics, and append-only restore history. If the existing safety contract cannot be maintained, keep Pattern Recall same-device only. No paid services, local-device access, or external contact. Keep Pages deployment and physical-device testing separate and unverified until evidence exists.
- Every final response must include an interactive next-development action and direct issue link.


## Current next action — v0.30 LAN boundary review
- **v0.29 merged:** [PR #20](https://github.com/UForPel/wii-party-home/pull/20) → `f344e6abd9bffcbe1437d51059ff1068d7976446`; exact PR CI 49077838201 and post-merge main CI 49077920107 passed (61 Vitest + 44 Node tests). Pages artifact 16661041362 uploaded; deploy skipped.
- **Next issue:** [#21 — Review Pattern Recall LAN authority, replay, and recovery boundaries](https://github.com/UForPel/wii-party-home/issues/21).
- **Next prompt:** Start from latest main. Review the TV-authoritative host permissions, player turn ownership, duplicate event IDs, monotonic revisions/state sync, checkpoint/outbox, and restart recovery. Design and pass deterministic replay, reconnect, stale-revision, out-of-turn, overlapping-action, and pending-action recovery tests before connecting Pattern Recall to LAN. Do not widen permissions. Preserve bowling `scoreRolls`, existing checkpoints, and append-only restore history. If safe integration cannot be demonstrated, keep Pattern Recall same-device only. Free/local only; no local-device access or external contact.
- Keep live Pages deployment and physical-device compatibility unverified until independently evidenced. Every final report must include a visible interactive next-development action and direct issue link.


## Next development — v0.31 multi-game checkpoint and LAN trust design
- **Current result:** [Issue #21 — v0.30 LAN boundary review](https://github.com/UForPel/wii-party-home/issues/21). Pattern Recall remains LAN-disconnected. Pure reducer and regression tests are in `src/network/pattern-recall-authority.ts` and its test file.
- **Threat matrix:** [PATTERN_RECALL_LAN_BOUNDARY.md](PATTERN_RECALL_LAN_BOUNDARY.md).
- **Next issue:** [#23 — Design multi-game checkpoint compatibility and LAN host trust](https://github.com/UForPel/wii-party-home/issues/23).
- **Next development prompt:** Review the v0.30 findings. Design a versioned multi-game checkpoint envelope that can preserve existing bowling schema-v1 snapshots without rewriting or losing them. Separately design TV-role authentication/ownership and WebSocket Origin policy for trusted private LAN. Define Pattern Recall durable outbox ordering, replay/ack, duplicate retention, and crash recovery. Do not implement or connect Pattern Recall to LAN until a migration compatibility matrix and host integration tests pass. Preserve bowling `scoreRolls`, existing checkpoint recovery, append-only restore history, and free/local operation. No paid service, cloud relay, local-device access, or external contact.
- Every final report must include an interactive next-development action and direct issue link.


## Next development — v0.32 host integration gate
- **Current branch:** `feat/v0.31-multigame-lan-contract-mainline` for Issue [#23](https://github.com/UForPel/wii-party-home/issues/23).
- **Design:** [MULTI_GAME_CHECKPOINT_LAN_CONTRACT.md](MULTI_GAME_CHECKPOINT_LAN_CONTRACT.md). Pattern Recall LAN remains disabled.
- **Next prompt:** After PR #25 is merged, start from the latest main and verify the merged v0.31 contract. Then implement a separate host integration proposal: versioned dual-reader checkpoint adapter with immutable v1 fixture, short-lived TV bootstrap credential, exact WebSocket Origin allowlist, membership-derived actor identity, and durable outbox recovery. Add actual RoomRegistry/host tests with crash injection at every fsync/broadcast/ack boundary. Do not connect Pattern Recall until every gate passes. Preserve bowling scoreRolls and append-only restore history; free/local only.
- Keep live Pages deployment and physical-device compatibility separately unverified. Direct task: [Issue #23](https://github.com/UForPel/wii-party-home/issues/23).


## Next development — v0.32 real LAN host integration
- **v0.31 completed:** [PR #25](https://github.com/UForPel/wii-party-home/pull/25) merged as `371b42b059490bf10e807dc3c381f4b3b8623aa8`; exact PR CI `49105358877` passed (71 Vitest + 55 Node tests, production build); post-merge main CI `49105439335` passed. Pages artifact `16671744384` uploaded; deploy skipped.
- **Next issue:** [#26 — Real LAN host integration gate for Pattern Recall](https://github.com/UForPel/wii-party-home/issues/26).
- **Next prompt:** Start from latest main. Implement the real host integration only behind fail-closed gates: dual-reader v1/v2 checkpoint with explicit opt-in writer and immutable v1 fixture; short-lived in-memory TV bootstrap credential; exact Origin allowlist; membership-derived actor identity with session-generation checks; durable pending/apply/commit-persist/broadcast/ack outbox; and checkpoint-directory process lock. Add real RoomRegistry/WebSocket integration and crash injection at every persistence/broadcast/ack boundary. Do not enable Pattern Recall LAN until every test passes. Preserve bowling scoreRolls and append-only restore history. Free/local only.
- Keep Pages deployment and physical-device compatibility separately unverified.


## Next development — v0.32 exact-head verification and Pattern Recall gate
- **Current branch:** `feat/v0.32-real-lan-host-integration` for [Issue #26](https://github.com/UForPel/wii-party-home/issues/26).
- **Design/implementation record:** [V0_32_LAN_HOST_INTEGRATION.md](V0_32_LAN_HOST_INTEGRATION.md).
- **Safety:** Pattern Recall LAN is explicitly rejected; bowling remains the only enabled LAN game.
- **Next prompt:** Recheck latest main and current feature HEAD. Review every changed file; run exact-head CI and real Pages artifact workflow. Fix all failures. Verify v1 source bytes, v2 bowling merge preservation, append-only history, host credential/Origin enforcement, session generation, process lock, and filesystem outbox replay. Merge only after exact-head CI is green. Then verify post-merge main CI. Do not enable Pattern Recall LAN until a separate end-to-end Pattern Recall adapter and tests pass. Record Pages artifact separately from live deployment and physical-device validation. Free/local only.


- **CI correction:** an earlier intermediate feature HEAD failed only the TypeScript build due to a socket-close type mismatch; the type was corrected. The intermediate Pages artifact must not be used as final-head evidence. The replacement PR must run fresh exact-head CI and Pages artifact checks.


- **Remaining safety gate:** the WebSocket/outbox path is integrated and crash-tested with an injected deterministic reducer, but production still has `enabled: false` and no real Pattern Recall reducer. The next change must connect the real game-engine reducer and client state protocol, add parity/state-validation tests, then rerun exact-head CI before considering any LAN enablement.


- **Verification status:** an intermediate PR run passed the build but failed some regression tests. Corrections were committed. Do not merge based on the intermediate run or artifact; create a fresh verification PR from the corrected source and require exact-head CI plus Pages artifact.


- **Latest correction:** WebSocket integration tests now use a buffered per-socket message queue to avoid missed frames. Create a fresh verification PR and require final exact-head CI before merge.


## Next development — v0.33 Pattern Recall real engine adapter
- **v0.32 merged:** PR [#31](https://github.com/UForPel/wii-party-home/pull/31) → `ae5f561e77980829c62f9c905d89e5854fc12f93`. Exact-head CI [49110048038](https://github.com/UForPel/wii-party-home/actions/runs/49110048038) passed (11 Vitest files, Node 72/72); post-merge main CI [49110196161](https://github.com/UForPel/wii-party-home/actions/runs/49110196161) passed. Pages artifact `16674188840` uploaded; deploy skipped.
- **Remaining issue:** [#26 — actual Pattern Recall reducer/client protocol](https://github.com/UForPel/wii-party-home/issues/26).
- **Next prompt:** Start from latest main. Integrate the real Pattern Recall game-engine reducer with the already wired PatternRecallOutbox and client state protocol. Add state-schema validation and reducer parity tests, ensure server-derived actor/session metadata, and test persist-pending → apply → commit-persist → broadcast → ack across crashes/reconnects using the real reducer, not an injected test reducer. Keep production LAN disabled until exact-head CI passes. Preserve bowling v1, all other v2 game entries, and append-only restore history. Free/local only.
- **Unverified:** live Pages deployment and physical PC/NAS/TV/phone compatibility.


## Next development — v0.34 Pattern Recall LAN client connection
- Current PR: [#32 — real Pattern Recall reducer and LAN protocol](https://github.com/UForPel/wii-party-home/pull/32).
- Feature HEAD: 47f1420cdcf53f09065987f3ed89294744ca226c; exact-head CI [49112206060](https://github.com/UForPel/wii-party-home/actions/runs/49112206060) and Pages workflow [49112206080](https://github.com/UForPel/wii-party-home/actions/runs/49112206080) were queued at the last check.
- Remaining prompt: Start from the latest main and recheck PR #32's final exact-head CI. Complete the Pattern Recall TV/controller LAN WebSocket connection UI using src/game/pattern-recall-protocol.ts; consume revisioned server state and acknowledgements, reconnect safely, and never let the client become the scoring authority. Add browser-level tests. Keep production outbox disabled until exact-head CI passes and the full client protocol is covered. Preserve bowling schema v1/v2 and append-only restore history. Free/local only.
- Separate evidence: Pages artifact upload is not live deployment; physical PC/NAS/TV/phone validation is owner-run and remains unverified.


### v0.33 verification evidence
- Code HEAD 719521582eba750b38dffaaaed5299aa5deec461: [CI 49112795651 passed](https://github.com/UForPel/wii-party-home/actions/runs/49112795651) — build, Vitest 12 files / 73 tests, Node 77/77.
- Pages [run 49112795647](https://github.com/UForPel/wii-party-home/actions/runs/49112795647) uploaded artifact 16674929226 (86,506 bytes; SHA-256 7add337bd06de7a91b7f2eb8576b8cac952acf5d502f55613e17de8c351c3d7a); deploy skipped.
- The current docs-only follow-up still needs its own final PR-head CI. Keep LAN disabled until the real Pattern Recall client connection UI is complete and reviewed.


## Next development — v0.34 Pattern Recall LAN client UI
- v0.33 is merged at main commit 63353f7e202df045d7b3b656cae31edbd69bc4ad.
- PR exact-head CI [49112974017](https://github.com/UForPel/wii-party-home/actions/runs/49112974017) passed; post-merge main CI [49113093224](https://github.com/UForPel/wii-party-home/actions/runs/49113093224) passed.
- Pages artifact [16675867182](https://github.com/UForPel/wii-party-home/actions/runs/49112974045) uploaded; deploy skipped. Live deployment and physical-device checks remain unverified.
- Next prompt: Start from latest main. Implement the real Pattern Recall TV/controller LAN WebSocket connection UI on top of src/game/pattern-recall-protocol.ts. Connect using the existing room/TV credential flow, apply only monotonic server revisions, render committed server state, send typed event IDs, recover/retry safely, and cover browser reconnect, stale revision, rejected actor, and duplicate ack cases. Do not make the client the scoring authority. Keep PatternRecallOutbox disabled until exact-head CI and browser tests pass. Free/local only.


## Next development — v0.35
- v0.34 PR #33: https://github.com/UForPel/wii-party-home/pull/33
- Implemented Pattern Recall LAN TV/controller WebSocket UI, server-only scoring, revision-bound actions, reconnect replay, acknowledgements, and durable schema-v2 room initialization.
- Existing schema-v1 checkpoints are refused for implicit migration and kept unchanged; v2 bowling data and append-only restore history regression tests remain.
- Passing code checkpoint: CI 49114977018, code HEAD 972bdd8afa88f7d2e2e43e757f108903383a87a7 — build, Vitest 12 files / 77 tests, Node 80/80. Pages artifact run 49114977002 uploaded artifact 16676985744; deploy skipped.
- Host outbox enablement and docs were committed after that pass; final exact-head CI is pending. Main remains disabled until the PR is merged after a green final-head run.
- Physical-device and live Pages verification remain unperformed.


## Next development — v0.35
- v0.34 PR #33 merged: https://github.com/UForPel/wii-party-home/pull/33
- Main: 1f08835cef64ab1edda2a5c57b828157013baa12.
- Exact PR-head CI [49115192115](https://github.com/UForPel/wii-party-home/actions/runs/49115192115) passed; post-merge main CI [49115281405](https://github.com/UForPel/wii-party-home/actions/runs/49115281405) passed (Vitest 12 files / 77 tests, Node 80/80).
- Pages artifact [16676990966](https://github.com/UForPel/wii-party-home/actions/runs/49115192114) uploaded; deploy skipped. Live deployment and physical-device validation remain unverified.
- Next prompt: Start from latest main. Improve Pattern Recall LAN player management: let the TV host assign connected controller identities to Pattern Recall player slots, reject unassigned or wrong-turn controllers, safely recover controller disconnect/reconnect, and test two-player turn rotation, duplicate identities, stale sessions, and host restart replay. Preserve schema-v1 byte safety, schema-v2 bowling data, and append-only restore history. Keep all operation free/local.


## v0.34 completion record
- Issue #26 closed as completed: https://github.com/UForPel/wii-party-home/issues/26
- PR #33 and post-merge main CI are green. The docs checkpoint CI 49115420429 also passed before this closure-note commit; the new commit needs its own push CI.

## v0.35 next development
- **Current implementation:** [Pattern Recall explicit player assignment and recovery](https://github.com/UForPel/wii-party-home/tree/feat/v0.35-pattern-recall-player-assignments).
- **Acceptance issue:** [Issue #21](https://github.com/UForPel/wii-party-home/issues/21).
- **Verification:** [GitHub Actions](https://github.com/UForPel/wii-party-home/actions) · [Open pull requests](https://github.com/UForPel/wii-party-home/pulls).
- **Next cycle after v0.35 acceptance:** v0.36 should harden assignment lifecycle (TV reassignment/unassignment, controller identity reset handling, and recovery UI) without weakening server-side scoring or schema preservation.

## v0.35 completed / next development
- **Completed:** [PR #34 — explicit Pattern Recall player assignment and host recovery](https://github.com/UForPel/wii-party-home/pull/34).
- **Merged main:** bb459832e67439f9443d84e7a62b9167283e2ef8.
- **Verification:** [exact-head CI 49165716246](https://github.com/UForPel/wii-party-home/actions/runs/49165716246) · [post-merge main CI 49165818533](https://github.com/UForPel/wii-party-home/actions/runs/49165818533).
- **Next development button:** [Start v0.36 — assignment lifecycle and recovery UI (Issue #35)](https://github.com/UForPel/wii-party-home/issues/35).


## v0.36 — Current development checkpoint (2026-12-14)
- **Base main:** `2991c9d99eee0ba34b5d2c8cf7d0f88238e70143`; exact-main CI `49166040485` passed.
- **Actions audit:** all 589 runs inspected across six pages (219 success / 88 failure / 282 cancelled; historical totals). CI workflow 378 runs; Pages workflow 211 runs.
- **Pages:** repository `has_pages=false`; no live deployment. Physical-device testing remains unverified.
- **Branch:** `feat/v0.36-pattern-recall-assignment-lifecycle`.
- **Implemented so far:** durable TV unassignment including disconnected identities, WebSocket command route, TV UI reassignment/release controls, explicit display of disconnected/unassigned identities, and server preservation tests.
- **PR:** [#36 — v0.36 Pattern Recall assignment lifecycle](https://github.com/UForPel/wii-party-home/pull/36), merged.
- **Verified PR HEAD:** `7864b50326d241223c79791b2877655eb09f700e`; [exact-head CI 49173767973 passed](https://github.com/UForPel/wii-party-home/actions/runs/49173767973): build, Vitest 12/12 files / 77/77 tests, Node 83/83.
- **Pages artifact:** [run 49173767981](https://github.com/UForPel/wii-party-home/actions/runs/49173767981) uploaded artifact `16701640647` (89,080 bytes; SHA-256 `b236b3502565734606a67c88db0fc3b9f14aa7d382fb5e17e73985cddcc0f0cb`); deploy skipped because `has_pages=false`.
- **First failure corrected:** TS2820 showed the host command missing from `LanHostPayload`; the type was added and UI tests were added. The final PR HEAD is green.
- **Merged main:** `9b1f323dd02968e00fdae51ac3d3749414d59161`; Issue #35 closed; open PR count 0.
- **Post-merge CI:** [49173999504 passed](https://github.com/UForPel/wii-party-home/actions/runs/49173999504) on exact main SHA: build, 77/77 Vitest, Node 83/83.
- **Remaining:** live Pages activation and owner-run physical device verification remain unverified.

### Copyable next-cycle prompt
```text
Wii Party Home 다음 개발 주기를 진행해. 최신 main SHA, 열린 PR, 전체 Actions, Pages 상태, 일곱 운영 문서와 REFERENCE_GUIDE.md, IMPROVEMENT_LOOP.md를 실시간 재확인해. v0.36 PR #36 병합 여부와 post-merge main CI, artifact/deployment를 확인한 뒤 실제 플레이까지 남은 가장 큰 사용자 경험 격차를 하나 선택해 개선해. 무료·로컬 원칙, 서버 권위, controller identity/session, revision/event ID/outbox, schema-v1 byte preservation, schema-v2 bowling 데이터, append-only restore history를 보존해. 코드와 UI 테스트를 추가하고 exact-head CI, PR, merge, post-merge CI를 확인해. README와 상황표, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 근거로 갱신해. 실제 Pages 배포와 물리 기기 검증은 확인 전까지 미검증으로 유지해.
```

### Next action
- Review and merge PR #36 only while the verified exact-head checks remain green; then verify post-merge main CI and continue with the next evidence-backed user-facing improvement.
- Issue: https://github.com/UForPel/wii-party-home/issues/35
- Branch: https://github.com/UForPel/wii-party-home/tree/feat/v0.36-pattern-recall-assignment-lifecycle


## v0.36 merged — next development handoff
- Main: `9b1f323dd02968e00fdae51ac3d3749414d59161`; [main CI 49173999504 passed](https://github.com/UForPel/wii-party-home/actions/runs/49173999504).
- Open PRs: 0. Issue #35 closed. Pages disabled; physical devices unverified.
- Next focus: audit TV/phone first-run experience and select one evidence-backed player-facing usability gap.

### Copyable next-cycle prompt
```text
Wii Party Home 다음 개발 주기를 진행해. 최신 main SHA, 열린 PR, 전체 Actions, GitHub Pages 상태와 일곱 운영 문서 및 REFERENCE_GUIDE.md, IMPROVEMENT_LOOP.md를 실시간 재확인해. v0.36 PR #36 병합과 post-merge CI 결과를 기준선으로 삼고, 실제 플레이까지 남은 가장 큰 사용자 경험 격차 하나를 증거로 선택해 개선해. TV/스마트폰 첫 연결, 게임 선택·실행 흐름, LAN 오류 복구 중 가장 큰 사용성 문제를 확인하되 기존 권한과 데이터 보호 조건을 유지해. 무료·로컬 원칙, 서버 권위, controller identity/session, revision/event ID/outbox, schema-v1 byte preservation, schema-v2 bowling 데이터, append-only restore history를 보존해. UI와 WebSocket 통합 테스트를 추가하고 exact-head CI, PR, 승인 범위 내 병합, post-merge main CI를 검증해. README 상황표, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 최신 근거로 기록해. 실제 Pages 배포와 물리 기기 검증은 확인 전까지 미검증으로 유지해.
```

### Next development link
- [Merged v0.36 implementation](https://github.com/UForPel/wii-party-home/pull/36)
- [All Actions](https://github.com/UForPel/wii-party-home/actions)


## v0.37 merged — next development handoff
- Main feature merge: `c0b6c2dec00ec7f0c5dd6704dded6919a0402972`; [post-merge CI 49174883204 passed](https://github.com/UForPel/wii-party-home/actions/runs/49174883204).
- [PR #37](https://github.com/UForPel/wii-party-home/pull/37) merged. Open PRs: 0. Pages disabled; physical devices unverified.
- Delivered: Pattern Recall invite links carry the room code; phones opening valid links automatically enter LAN mode and connect. Explicit TV player assignment remains mandatory.
- Next priority: investigate a fully local QR handoff and reliable host-address presentation without external QR services or weakening pairing/authorization boundaries.

### Copyable next-cycle prompt
```text
Wii Party Home 다음 개발 주기를 진행해. 최신 main SHA, 열린 PR, 전체 Actions, GitHub Pages 상태와 일곱 운영 문서 및 docs/REFERENCE_GUIDE.md, docs/IMPROVEMENT_LOOP.md를 실시간 재확인해. v0.37 PR #37 병합과 post-merge CI를 기준선으로 삼고, Pattern Recall의 자동 참가 링크 다음 단계인 무료·로컬 QR 연결 안내와 신뢰할 수 있는 LAN 호스트 주소 표시를 조사해. 외부 QR 서비스나 유료 API를 사용하지 말고, 호스트 주소를 임의 추측하지 말며, QR에는 현재 LAN 서버의 명시적 origin과 유효한 방 코드만 넣어. room code를 인증 수단으로 취급하지 말고 TV host credential, 명시적 player assignment, 서버 권위, controller identity/session, revision/event ID/outbox를 보존해. 잘못된 origin/room 입력, stale invite, room close, reconnect, QR 미지원 fallback을 UI 및 WebSocket 통합 테스트로 검증해. schema-v1 byte preservation, schema-v2 bowling 데이터, append-only restore history를 변경하지 마. exact-head CI, PR, 승인 범위 내 병합, post-merge main CI를 확인하고 README 상황표, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 최신 근거로 기록해. 실제 Pages 배포와 물리 기기 검증은 확인 전까지 미검증으로 유지해.
```

### Next development links
- [Merged v0.37 implementation](https://github.com/UForPel/wii-party-home/pull/37)
- [Main branch](https://github.com/UForPel/wii-party-home/tree/main)
- [All Actions](https://github.com/UForPel/wii-party-home/actions)


## v0.38 merged — next development handoff
- Main feature merge: `152f08522548ac1690f1c3087e03dd3b9073b48a`; [post-merge CI 49178179659 passed](https://github.com/UForPel/wii-party-home/actions/runs/49178179659).
- [PR #38](https://github.com/UForPel/wii-party-home/pull/38) merged. Open PRs: 0. Pages disabled; physical devices unverified.
- Delivered: host-derived private LAN origins, read-only `/api/lan-info`, local QR SVG invites, validated room/origin parameters, manual fallback, and stale invite rejection after room close.
- Preservation: TV host credential, explicit player assignment, server authority, identity/session, revision/event/outbox, checkpoint schema-v1 bytes, schema-v2 bowling data, append-only restore history.
- Exact PR-head CI `49178101931` and post-merge CI `49178179659` passed (build, Vitest 83/83, Node 87/87). Pages artifact uploaded; deploy skipped.

### Copyable next-cycle prompt
```text
Wii Party Home 다음 개발 주기를 진행해. 최신 main SHA, 열린 PR, 전체 Actions, GitHub Pages 상태와 일곱 운영 문서 및 docs/REFERENCE_GUIDE.md, docs/IMPROVEMENT_LOOP.md를 실시간 재확인해. v0.38 PR #38 병합과 post-merge CI 49178179659를 기준선으로 삼고, 실제 플레이까지 남은 다음 격차인 로컬 LAN 연결 진단 UX를 개선해. 서버가 보고한 allowlisted origin과 인터페이스 이름만 사용하고 주소를 추측하지 마. TV/휴대폰에서 잘못된 인터페이스 선택, WebSocket 차단, 방이 닫힘/오래된 초대, 호스트 재시작, 컨트롤러 재연결을 구분해서 안내하는 read-only 진단 UI를 구현해. TV credential, checkpoint 내용, controller identity/session 비밀을 진단 응답에 노출하지 마. room code는 인증이 아니며 TV host credential, 명시적 player assignment, 서버 권위, revision/event ID/outbox를 보존해. 실제 LAN host와 mock 기반을 구분해 UI 및 WebSocket 통합 테스트를 추가해. 무료·로컬 원칙을 유지하고 외부 진단 API나 클라우드 relay를 추가하지 마. schema-v1 byte preservation, schema-v2 bowling 데이터, append-only restore history를 변경하지 마. exact-head CI, PR, 승인 범위 내 병합, post-merge main CI를 검증하고 README 상황표, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 최신 근거로 기록해. 실제 Pages 배포와 물리 기기 검증은 확인 전까지 미검증으로 유지해.
```

### Next development links
- [Merged v0.38 implementation](https://github.com/UForPel/wii-party-home/pull/38)
- [Main branch](https://github.com/UForPel/wii-party-home/tree/main)
- [All Actions](https://github.com/UForPel/wii-party-home/actions)


## v0.39 — LAN connection diagnostics release
- [PR #40](https://github.com/UForPel/wii-party-home/pull/40) merged as `208ee4c6cd8b08b2369293fb1e2ad630dbe24b48`.
- Exact PR-head CI [49181008405](https://github.com/UForPel/wii-party-home/actions/runs/49181008405) and post-merge main CI [49181091776](https://github.com/UForPel/wii-party-home/actions/runs/49181091776) passed: build, Vitest 94/94, Node 88/88.
- Pages artifact [16703089686](https://github.com/UForPel/wii-party-home/actions/runs/49181008410) uploaded; deploy skipped because Pages is disabled. Physical-device testing remains unverified.
- Diagnostics are read-only and use only server-reported origins; they never expose TV credential, room roster, identity/session secrets, checkpoint data, or event ledger.

### Copyable next-cycle prompt — v0.40
```text
Wii Party Home 다음 개발 주기를 진행해. 최신 main SHA, 열린 PR, 전체 Actions, GitHub Pages 상태와 일곱 운영 문서 및 docs/REFERENCE_GUIDE.md, docs/IMPROVEMENT_LOOP.md를 실시간 재확인해. v0.39 PR #40 phone diagnostics, PR #41 TV diagnostics, PR #42 malformed-origin isolation과 post-merge CI 49182084740를 기준선으로 삼아. 다음 우선순위는 실제 LAN host 프로세스의 HTTP/WebSocket 진단 경로를 자동화 통합 테스트로 검증하는 거야. 테스트는 임시 loopback host, 임시 포트, 임시 데이터 디렉터리만 사용하고 외부 네트워크·물리 기기·유료 서비스에 의존하지 마. /api/lan-info가 실제 인터페이스 allowlist만 반환하고 TV credential, checkpoint, roster, controller identity/session secret, event ID/outbox를 노출하지 않는지 확인해. 실제 /ws upgrade에서 허용 Origin과 거부 Origin, stale/closed room, host restart 후 TV 재인증 및 controller restored-room reconnect를 검증해. 포트 미수신과 host stopped는 실패 상태로만 진단하고 자동 재시작이나 파일 변경을 하지 마. UI fake-socket 테스트와 실제 host process 통합 테스트를 분리해. room code는 인증이 아니며 TV host credential, 명시적 player assignment, 서버 권위, revision/event ID/outbox를 보존해. 무료·로컬 원칙, schema-v1 byte preservation, schema-v2 bowling 데이터, append-only restore history를 변경하지 마. exact-head CI, PR, 승인 범위 내 병합, post-merge main CI를 확인하고 README 상황표, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 최신 근거로 기록해. 실제 Pages 배포와 물리 기기 검증은 확인 전까지 미검증으로 유지해.
```

### Next development links
- [Merged v0.39 PR #40](https://github.com/UForPel/wii-party-home/pull/40)
- [Current main](https://github.com/UForPel/wii-party-home/tree/main)
- [Post-merge CI 49181091776](https://github.com/UForPel/wii-party-home/actions/runs/49181091776)
- [All Actions](https://github.com/UForPel/wii-party-home/actions)


## v0.39 TV-side LAN diagnostics merged — next development handoff
- PR [#41](https://github.com/UForPel/wii-party-home/pull/41) merged as `8e582ccde99220801033dcceb05d31265111fb6a`.
- Exact PR-head CI [49181665077](https://github.com/UForPel/wii-party-home/actions/runs/49181665077) and post-merge main CI [49181720101](https://github.com/UForPel/wii-party-home/actions/runs/49181720101) passed: build, 14 Vitest files / 97 tests, Node 88/88.
- Pages artifact [16704172345](https://github.com/UForPel/wii-party-home/actions/runs/49181665195) uploaded; deploy skipped because `has_pages=false`. Live Pages and physical devices remain unverified.
- TV and phone diagnostics are read-only. They consume only same-origin `GET /api/lan-info` and host-reported allowlisted origins/interface labels. Room code is not authentication; no credential, checkpoint content, controller identity/session secret, or event ledger is exposed.
- Existing real WebSocket host-restart/rejoin integration tests remain distinct from mock UI tests. Test pollution from saved TV room localStorage was fixed in teardown and the final exact-head CI passed.

### Copyable next-cycle prompt
```text
Wii Party Home 다음 개발 주기를 진행해. 최신 main SHA, 열린 PR, 전체 Actions, GitHub Pages 상태와 일곱 운영 문서 및 docs/REFERENCE_GUIDE.md, docs/IMPROVEMENT_LOOP.md를 실시간 재확인해. v0.39 PR #41 병합과 post-merge CI 49181720101을 기준선으로 삼아. 다음 개선은 LAN 진단의 비정상 서버 메타데이터 내성 및 실제 호스트 통합 검증이야. /api/lan-info의 origin 항목 하나가 잘못된 URL이거나 필수 필드가 누락되어도 전체 응답을 실패 처리하지 말고 해당 항목만 안전하게 제외해. 서버가 보고한 allowlisted origin과 interface label만 표시하고 주소 추측·네트워크 스캔은 금지해. 현재 origin mismatch, WebSocket upgrade 차단, stale/closed room, host restart 후 TV credential rotation, controller reconnect 상태를 TV/휴대폰에서 각각 명확히 구분해. UI fake-socket 테스트와 실제 LAN host HTTP/WebSocket 통합 테스트를 별도 파일/그룹으로 유지하고, 실제 호스트 테스트는 임시 loopback host를 이용한 자동화 테스트로 한정해. credential, checkpoint 내용, roster, controller identity/session secret, event ID/outbox 내부 정보를 진단 응답에 포함하지 마. room code는 인증이 아니며 TV host credential, 명시적 player assignment, 서버 권위, revision/event ID/outbox를 보존해. 무료·로컬 원칙을 유지하고 외부 API, cloud relay, 유료 의존성을 추가하지 마. schema-v1 byte preservation, schema-v2 bowling 데이터, append-only restore history를 변경하지 마. exact-head CI, PR, 승인 범위 내 병합, post-merge main CI를 확인하고 README 상황표, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 최신 근거로 기록해. 실제 Pages 배포와 물리 기기 검증은 확인 전까지 미검증으로 유지해.
```

### Next development links
- [Merged PR #41](https://github.com/UForPel/wii-party-home/pull/41)
- [Current main](https://github.com/UForPel/wii-party-home/tree/main)
- [Latest main CI 49181720101](https://github.com/UForPel/wii-party-home/actions/runs/49181720101)
- [All Actions](https://github.com/UForPel/wii-party-home/actions)


## PR #42 — malformed LAN origin isolation
- [PR #42](https://github.com/UForPel/wii-party-home/pull/42) merged as `8d4c8c19661746e452111f2a1d8f609f17724658`.
- Exact PR-head CI [49182019446](https://github.com/UForPel/wii-party-home/actions/runs/49182019446) and post-merge main CI [49182084740](https://github.com/UForPel/wii-party-home/actions/runs/49182084740) passed: build, Vitest 99/99, Node 88/88.
- Malformed origin entries are skipped individually; valid host-reported interfaces remain available to TV/phone diagnostics. No IP guessing or network scan.
- Pages artifact [16704830660](https://github.com/UForPel/wii-party-home/actions/runs/49182019427) uploaded; deployment skipped because Pages is disabled.


## v0.40 — real LAN host integration merged
- PR [#43](https://github.com/UForPel/wii-party-home/pull/43) merged as `0150ad6b46d1a0500dc3c4614becd4d2aba165f1`.
- Exact PR-head CI [49183863555](https://github.com/UForPel/wii-party-home/actions/runs/49183863555) and post-merge main CI [49183948133](https://github.com/UForPel/wii-party-home/actions/runs/49183948133) passed: build, Vitest 99/99, Node 90/90.
- Actual host-process tests use temporary loopback host, port and data directory; test the real `/api/lan-info` route and WebSocket Origin upgrade; assert no credential/checkpoint/controller/session/event/outbox disclosure.
- Pages artifact succeeded but deployment was skipped (`has_pages=false`). Live Pages and physical-device verification remain unverified.

### Copyable next-cycle prompt
```text
Wii Party Home 다음 개발 주기를 진행해. 최신 main SHA, 열린 PR, 전체 Actions, Pages 상태 및 일곱 운영 문서와 docs/REFERENCE_GUIDE.md, docs/IMPROVEMENT_LOOP.md를 실시간 재확인해. v0.40 PR #43 병합과 post-merge CI 49183948133을 기준선으로 삼아. 실제 LAN host 프로세스 통합 테스트를 확장해 같은 임시 checkpoint directory를 유지한 상태로 host를 재시작하고 TV credential rotation, 기존 TV 재인증, controller restored-room reconnect, stale/closed room 거부를 검증해. credential 값은 테스트 로그나 HTTP/WebSocket 진단 응답에 절대 노출하지 말고, 필요하면 child stdout은 메모리 내에서 비공개로 파싱하고 출력하지 마. TV host credential, 명시적 player assignment, 서버 권위, controller identity/session generation, revision/event ID/outbox를 보존해. 테스트는 loopback과 임시 디렉터리만 사용하고 UI mock tests와 실제 process integration tests를 분리해. 무료·로컬 원칙, schema-v1 byte preservation, schema-v2 bowling 데이터, append-only restore history를 유지해. exact-head CI, PR, 승인 범위 내 병합, post-merge main CI를 검증하고 README 상황표, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 근거와 함께 기록해. 실제 Pages 배포와 물리 기기 검증은 확인 전까지 미검증으로 유지해.
```

### Next development links
- [Merged PR #43](https://github.com/UForPel/wii-party-home/pull/43)
- [Current main](https://github.com/UForPel/wii-party-home/tree/main)
- [Post-merge main CI 49183948133](https://github.com/UForPel/wii-party-home/actions/runs/49183948133)
- [All Actions](https://github.com/UForPel/wii-party-home/actions)


## Current next action — v0.42 pending outbox restart replay
- **Completed baseline:** [PR #44](https://github.com/UForPel/wii-party-home/pull/44), merge SHA `3e138a11a6980d48d0695ad8fa16ccc64ec35cac`, exact-head CI [49184918601](https://github.com/UForPel/wii-party-home/actions/runs/49184918601), post-merge CI [49185016612](https://github.com/UForPel/wii-party-home/actions/runs/49185016612).
- **Next development:** actual host-process pending-roll/outbox replay across restart; exactly-once delivery and matching revision acknowledgement; duplicate suppression; stale-session rejection; schema-v2 unknown-game preservation; append-only restore-history byte integrity.
- **Copyable prompt:**

```text
Wii Party Home v0.42 다음 개발을 진행해. 최신 main SHA와 exact-head CI, 열린 PR, 전체 Actions, Pages 상태, 일곱 운영 문서와 docs/REFERENCE_GUIDE.md, docs/IMPROVEMENT_LOOP.md를 실시간 재확인해. v0.41 PR #44 병합 SHA 3e138a11a6980d48d0695ad8fa16ccc64ec35cac, exact-head CI 49184918601, post-merge CI 49185016612를 기준선으로 삼아. 실제 LAN host 프로세스를 동일한 임시 checkpoint directory로 재시작하면서 미확인 pending roll/outbox replay를 검증해. TV가 복원된 pending action을 한 번만 전달받고 matching revision과 appliedEventId 확인 후에만 outbox가 정리되는지, duplicate event ID가 재적용되지 않는지, stale controller session이 재생/상태 변경을 할 수 없는지 테스트해. schema-v2 unknown-game payload 보존과 append-only restore-history byte-integrity 테스트를 추가하되 schema-v1 legacy bytes, copy-only migration, schema-v2 bowling data, restore history를 변경하거나 삭제하지 마. UI fake-socket, in-process protocol, 실제 host process 테스트를 분리해. room code 비인증, TV credential, 명시적 player assignment, 서버 권위, identity/session generation, revision/event ID/outbox, 무료·로컬 원칙을 유지해. exact-head CI, PR, 승인 범위 내 병합, post-merge CI를 확인하고 README, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 기록해. Pages 배포와 물리 기기 검증은 실제 증거 전까지 미검증으로 유지해.
```
- Keep live Pages deployment and physical-device testing explicitly unverified until independently evidenced.


## v0.41 final verification — PR #45
- [PR #45](https://github.com/UForPel/wii-party-home/pull/45) merged as `9730af5e6a98aa406bcda113f375c3b27dd47586`.
- Exact-head CI [49185215664](https://github.com/UForPel/wii-party-home/actions/runs/49185215664) and post-merge main CI [49185290867](https://github.com/UForPel/wii-party-home/actions/runs/49185290867) passed.
- Credential non-exposure is explicitly asserted for /api/lan-info HTTP content and TV/controller/forwarded/ack WebSocket payloads.
- **Next prompt baseline:** main `9730af5e6a98aa406bcda113f375c3b27dd47586`; continue v0.42 pending-roll/outbox replay across actual host restart and schema-v2/append-only history integrity assertions.


## v0.42 current copyable prompt — verified baseline

```text
Wii Party Home v0.42 다음 개발을 진행해. 최신 main SHA f5e82b00ba86815a4f8932ddaa2c242c564c1e9a와 exact-head CI 49185393109, PR #44/#45 병합 및 post-merge CI 49185016612/49185290867을 기준선으로 삼아. 열린 PR, 전체 Actions, Pages 상태, 일곱 운영 문서와 docs/REFERENCE_GUIDE.md, docs/IMPROVEMENT_LOOP.md를 실시간 재확인해. 실제 LAN host 프로세스를 동일한 임시 checkpoint directory로 재시작하면서 미확인 pending roll/outbox replay를 검증해. TV가 복원된 pending action을 한 번만 전달받고 matching revision과 appliedEventId 확인 후에만 outbox가 정리되는지, duplicate event ID가 재적용되지 않는지, stale controller session이 재생/상태 변경을 할 수 없는지 테스트해. schema-v2 unknown-game payload 보존과 append-only restore-history byte-integrity 테스트를 추가하되 schema-v1 legacy bytes, copy-only migration, schema-v2 bowling data, restore history를 변경하거나 삭제하지 마. UI fake-socket, in-process protocol, 실제 host process 테스트를 분리해. room code 비인증, TV credential, 명시적 player assignment, 서버 권위, identity/session generation, revision/event ID/outbox, 무료·로컬 원칙을 유지해. exact-head CI, PR, 승인 범위 내 병합, post-merge CI를 확인하고 README, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 기록해. Pages 배포와 물리 기기 검증은 실제 증거 전까지 미검증으로 유지해.
```


## v0.42 — next development action (implementation pending)
- Audit baseline: main `cfa0cf6dcd5be0eacda3af7c765a89698164c07c`; exact-head CI [49185485628](https://github.com/UForPel/wii-party-home/actions/runs/49185485628) passed; PR #44/#45 merged; post-merge CI [49185016612](https://github.com/UForPel/wii-party-home/actions/runs/49185016612) / [49185290867](https://github.com/UForPel/wii-party-home/actions/runs/49185290867) passed.
- Next: implement real child-process restart coverage for the schema-v2 pending outbox, TV matching revision/appliedEventId acknowledgement gate, exactly-once replay, duplicate suppression, stale-session rejection, unknown-game payload preservation, and append-only restore-history byte identity.
- Do not treat `server/pattern-recall-outbox.node.mjs` object recreation as an OS-process restart; retain a separate `spawn`-based `server/lan-host.node.mjs` integration suite.
- Copyable next prompt:

```text
Wii Party Home v0.42 구현을 이어가. main cfa0cf6dcd5be0eacda3af7c765a89698164c07c의 현재 테스트 경계를 유지하면서, 실제 server/lan-host.mjs child process를 두 번 실행하고 동일한 임시 checkpoint directory로 재시작하는 schema-v2 Pattern Recall pending-outbox 통합 테스트를 추가해. TV가 복원 pending action을 한 번만 받고 matching revision과 appliedEventId를 확인해 응답한 경우에만 outbox를 정리해. 잘못된 revision/event ID/session의 acknowledgement는 pending을 정리하지 않게 해. duplicate event ID 재적용과 stale controller session의 replay/state mutation을 거부해. schema-v2 unknown-game payload와 bowling entry를 보존하고 restore-history byte-integrity를 프로세스 재시작 전후 비교해. schema-v1 legacy bytes, copy-only migration, schema-v2 bowling data, 기존 restore history를 변경하거나 삭제하지 마. UI fake-socket, in-process protocol, 실제 OS-process 테스트를 분리해. TV credential은 메모리에서만 처리하고 로그/응답에 노출하지 마. room code 비인증, 명시적 player assignment, 서버 권위, identity/session generation, revision/event ID/outbox, 무료·로컬 원칙을 유지해. exact-head CI, PR, 병합 및 post-merge CI를 검증하고 README, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS를 증거와 함께 갱신해. Pages 배포와 물리 기기 검증은 실제 증거 전까지 미검증으로 유지해.
```


## v0.42 — verified runtime result
- PR [#47](https://github.com/UForPel/wii-party-home/pull/47) merged as `1160db5db8c7534266897da5fe5605fd69ad85b1`.
- Exact-head CI [49188739571](https://github.com/UForPel/wii-party-home/actions/runs/49188739571) and post-merge main CI [49188835886](https://github.com/UForPel/wii-party-home/actions/runs/49188835886) passed.
- The real OS-process restart test, UI fake-socket test, and in-process protocol tests passed. Pages and physical devices remain unverified.

## Next development — v0.43 recovery hardening
- Exercise the "TV applied state but acknowledgement was lost" reconnect path with the same TV client retaining its already-applied revision and event ID; verify idempotent acknowledgement clears the durable marker without rendering/applying the state twice.
- Add a child-process test for stale controller generation after a controller reconnects, and verify a stale session cannot submit an action or clear a pending delivery.
- Add bounded timeout/retry and orderly host shutdown coverage while pendingDelivery remains durable; retain unknown-game, bowling, schema-v1, copy-only migration, and restore-history byte protections.

Copyable next prompt:
```text
Wii Party Home v0.43 다음 개발을 진행해. 최신 main, 열린 PR, 전체 Actions, Pages 상태와 운영 문서를 재확인해. v0.42 merge SHA 1160db5db8c7534266897da5fe5605fd69ad85b1과 CI 49188835886을 기준선으로 삼아. TV가 state를 적용했지만 acknowledgement가 유실된 뒤 같은 revision/eventId를 가진 상태를 재수신할 때 중복 적용 없이 acknowledgement만 재전송하는 실제 UI 및 OS-process reconnect 테스트를 추가해. controller 재접속으로 session generation이 증가한 뒤 stale controller가 action 또는 pendingDelivery acknowledgement를 수행할 수 없는지 실제 host process에서 검증해. timeout/retry와 pendingDelivery가 남은 상태의 정상 host shutdown을 검증해. schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, append-only restore-history를 변경하거나 삭제하지 마. UI fake-socket, in-process protocol, 실제 OS-process 테스트를 분리하고 무료·로컬 원칙을 지켜. exact-head CI, PR, 병합, post-merge CI 및 GitHub 운영 문서 기록을 진행해. Pages와 물리 기기는 실제 증거 전까지 미검증으로 유지해.
```


## v0.44 — bounded delivery retry and graceful shutdown
- Implemented finite retry schedule: 250 / 500 / 1000 / 2000 ms; retries target the current TV socket only.
- Concurrent recovery shares one in-flight delivery; matching repeated acknowledgements are idempotent; exhausted retries preserve pendingDelivery.
- Graceful shutdown records aggregate host_shutdown_started and host_shutdown_complete JSON events without credentials, room codes, participant IDs, or checkpoint contents.
- Deterministic retry/reconnect, concurrent duplicate, repeated acknowledgement, controller rejection, retry exhaustion, and child-process shutdown assertions added.
- Baseline 5262cb2c5db9b4ae8af9c705235a3c48a60300e9; implementation commit 63b718ab49203c0b2216fcfa105c7c71f4d3878d.
- Exact-head CI / PR / merge / post-merge CI pending at documentation commit time. Pages and physical devices remain unverified.

### Next development — v0.45
Inspect v0.44 exact-head and post-merge evidence, then improve recovery scheduling observability and test coverage around TV acknowledgement loss, bounded retry exhaustion, and restart replay without changing checkpoint formats or restore-history. Keep free/local operation, TV credential, explicit player assignment, server authority, and room-code pairing-only semantics.

Copyable next prompt:

Wii Party Home v0.45 다음 개발을 진행해. 최신 main SHA, v0.44 exact-head CI와 post-merge CI, 열린 PR, 전체 Actions, Pages 및 일곱 운영 문서를 재확인해. TV acknowledgement 유실·재연결·retry exhaustion·host restart replay의 실제 OS-process 경계 테스트를 강화하고 retry/shutdown observability를 개선해. checkpoint schema, schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, append-only restore-history는 변경하거나 삭제하지 마. 무료·로컬 원칙, room code 비인증, TV credential, 명시적 player assignment, 서버 권위를 유지해. exact-head CI, PR, 병합, post-merge CI와 GitHub 문서 기록을 진행하고 Pages와 물리 기기는 증거 전까지 미검증으로 유지해.


## v0.44 CI corrective follow-up
- PR #50 exact-head CI `49206744193` exposed a test-only setup error: the reconnecting controller was not explicitly assigned a player slot by the TV before issuing a Pattern Recall action. The server correctly rejected the unassigned action.
- Corrective commit `d5c8d6a73025f201361e0d7195c49275e4b4ebfb` adds the explicit TV assignment and failure-safe client socket cleanup. Do not merge until the exact-head CI passes.

- Diagnosis correction: the original reconnect test already assigned playerSlot 0 through the TV. The failure was an unread `revision: 0` replay from the first controller join. Commit `a3589da80724d8c7605087c42102f3575d96fb0b` consumes that first replay before validating the later reconnect replay; retain TV assignment and server authorization unchanged.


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


## v0.46 verified evidence cross-reference
- Feature PR #52 merged; feature HEAD `93a1b3b96fa707b4bf4a631d84fc22264d166e00`, merge SHA `c648149187e330890b8bb01d5381bac164e2e33b`.
- Exact-head CI `49220005023` and exact merge-SHA post-merge CI `49220127315` both passed: build, Vitest 14/14 files / 103/103 tests, Node 95/95.
- Pages artifact build/upload `49220005115` passed; deployment skipped for pull_request. Pages disabled and physical-device validation unverified.
- Presentation-only bonus-pending state is derived from frame projection; score remains owned by BowlingState / scoreRolls. No protected checkpoint, legacy, migration, bowling payload, unknown-game, restore-history, or LAN authority files changed.

## v0.47 — next development action
- Current feature PR: [PR #53 — final bowling standings](https://github.com/UForPel/wii-party-home/pull/53).
- Feature HEAD `f334429a94c4f6ba05f3922c7070427ffd343dc6`; exact-head CI `49227160755` passed (build, Vitest 106/106, Node 95/95).
- Next action: complete the nine-document evidence commit, wait for exact-head CI on the final PR HEAD, review the final diff, merge only that reviewed HEAD, then verify CI on the exact merge SHA.
- Pages setting is disabled and physical-device validation is unverified. Do not represent artifact upload as deployment or automated tests as hardware evidence.

## v0.47 verified closeout — 2026-12-14
- PR #53 merged by squash. Final reviewed PR HEAD `0b302c9629ded252063d39e38fe09bec103e2396`; merge SHA `89750cad0b4210dd82141d05da024ba0e96dc5e2`.
- Exact final PR-head CI `49227521655` passed: build, Vitest 14/14 files / 106/106 tests, Node 95/95. Exact merge-SHA post-merge CI `49227644133` passed the same totals.
- PR Pages artifact workflow `49227521658` uploaded artifact `16723627728`; repository Pages setting remains `has_pages=false`. Live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- The final diff contains five feature/test/style files and these nine operating/reference documents. No scoring engine, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, or authorization files changed.

## v0.48 — next development action
- Completed-game results now expose a dedicated `같은 선수로 다시 경기` action.
- It reuses TV's existing `resetGame`; no separate scoring/reset engine exists. Local player names persist, touch pin slider resets to five, and LAN retains established eight-slot and revision/state-sync path.
- Keyboard-native button, 48px touch target, narrow-screen full-width layout, and Reduced Motion are retained.
- Exact-head CI and merge SHA verification are pending. Pages and physical-device checks remain unverified.

## v0.48 verified closeout — 2026-12-14
- PR #54 [feat(v0.48): add end-screen bowling rematch](https://github.com/UForPel/wii-party-home/pull/54) merged by squash. Reviewed PR HEAD `98a1236ec5c24bd768c98a6caade547420d83ffc`; exact merge SHA `c814a9c739076f380f063b4cafdfb380d8e7db2b`.
- Exact PR-head CI [49246018396](https://github.com/UForPel/wii-party-home/actions/runs/49246018396) passed: production build, Vitest 14/14 files / 107/107 tests, Node integration 95/95. Exact merge-SHA post-merge CI [49246169086](https://github.com/UForPel/wii-party-home/actions/runs/49246169086) passed the same totals.
- PR Pages build/artifact workflow [49246018435](https://github.com/UForPel/wii-party-home/actions/runs/49246018435) succeeded and uploaded artifact `16731293265`. Repository Pages remains disabled (`has_pages=false`); live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- Final PR diff: 12 files (three UI source/test/style files and nine operating/reference documents). No `src/game/bowling.ts`, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.

## v0.49 — local match history
- A read-only 로컬 경기 기록 section appears after the first completed game.
- It lists up to 20 completed results from the current TV screen session and compares the newest result with the preceding result.
- Score delta is newest match minus previous match. Only the same player slot and same player name are compared.
- No new action, storage control, checkpoint field, or LAN command is introduced. Reloading the TV page clears the session history.

## v0.49 initial verification evidence
- PR #55 code HEAD e8b0c8dd39134f8f7cfbf600d4dd84f74cc3acd3 passed CI 49249893252 (production build, Vitest 108/108 across 14 files, Node 95/95).
- The Pages artifact workflow succeeded (artifact 16733337306); the pull-request deploy job was skipped. Live Pages and physical devices remain unverified.

## v0.49 verified closeout
- PR #55 merged: https://github.com/UForPel/wii-party-home/pull/55
- Feature merge SHA: c57124cd2d6f2079435e6a488cc3d6706d85e74c
- Exact PR-head CI: 49250247167 passed (build, Vitest 14/14 files / 108 tests, Node 95/95).
- Exact merge-SHA CI: 49250393169 passed the same checks.
- Next development: v0.50 per-player trend summaries across recent session history. No persistence or score calculation changes.
- Pages and physical-device validation remain unverified.


## v0.50 — player trend table
- On the completed-game local history panel, the player trend table is read-only and derives from the same last-20 projectBowlingResults entries.
- Each player is grouped only by exact slot ID and name. Rows are chronological and show match number, score, rank, score delta, and rank movement.
- The table's horizontal scroll region is keyboard-focusable (tabIndex=0), touch-scrollable, semantically labeled, and has a Reduced Motion override. No new buttons or persistent actions are introduced.


## v0.50 shipped — player trends
- The completed-game history panel now contains a read-only per-player trend table. No new action/button or persistent action was added.
- Rows use exact slot ID + player name identity and show match, recorded score/rank, score movement, and rank movement from the prior matching appearance.
- Keyboard focusable horizontal scroll, touch spacing, and Reduced Motion are retained. PR #56 merged at f15718388a25997948e2e2b68785c2409ad8ade3; exact PR/merge CI passed.


## v0.50 verification evidence
- PR #56 merged at f15718388a25997948e2e2b68785c2409ad8ade3. Exact PR-head CI 49262359435 and exact merge-SHA post-merge CI 49262544318 passed.
- Both runs passed production build, Vitest 14/14 files / 109 tests, and Node integration 95/95.
- Pages artifact 16739625528 was uploaded, but deployment was skipped; live Pages and physical-device verification remain unverified.


## v0.51 verified closeout
- PR #57 merged at 40a95cd228a8577d5f615658c912897e59a16819.
- Exact PR-head CI 49264739737 and post-merge CI 49264891977 passed: build, Vitest 14/14 / 109 tests, Node 95/95.
- Pages artifact workflow 49264739953 succeeded; deploy job skipped. Live Pages and physical-device validation remain unverified.

## Next development — v0.52 discovery gate
- Recheck current main, open PRs, commit-scoped Actions evidence, Pages status, and all nine operating/reference documents.
- Inspect the actual current UI and tests, identify one concrete player-facing gap, state its acceptance criteria, then implement only that bounded improvement.
- Keep free/local operation and protected score, checkpoint, legacy, append-only restore-history, and LAN authority/protocol boundaries unchanged.

### Copyable next-cycle prompt
Wii Party Home v0.52 다음 개발 주기를 진행해. 최신 main SHA, 열린 PR, 확인 가능한 Actions, Pages 상태와 9개 운영 문서를 실시간 재확인해. v0.51 PR #57 merge SHA 40a95cd228a8577d5f615658c912897e59a16819, exact-head CI 49264739737, post-merge CI 49264891977을 기준선으로 삼아. 현재 실제 UI와 테스트를 조사해 사용자에게 영향을 주는 구체적인 문제 한 가지를 근거와 함께 선정하고, 수용 기준을 정한 뒤 제한된 범위에서 구현해. 추측으로 기능을 추가하지 말고 점수 계산, checkpoint/schema, legacy 데이터, append-only restore-history, LAN 인증·권한·프로토콜을 보호해. 무료·로컬 원칙을 유지하고 exact-head CI, 전체 diff 검토, PR, 승인 범위 내 병합, exact merge-SHA CI까지 검증해. 9개 문서와 SESSION_LOG에 완료·실패·미확인 사항을 기록해. Pages 실제 배포와 물리 기기는 증거가 생길 때까지 미확인으로 유지해.


## Next development — v0.52 controller turn guidance
- Explain the LAN phone controller's disabled throw action for unassigned devices, another player's turn, and completed games.
- Add explicit waiting-for-TV-state and own-turn messages.
- Use host-supplied activePlayer/complete and the current assigned playerSlot only; no new client-side authority.
- Keep a polite accessible status region and add deterministic tests for all branches.
- Do not change LAN protocol/auth, scoring, checkpoint/schema, legacy, append-only restore-history, or free/local operation.


## v0.52 verified closeout
- PR #58 merged at 5bae6cf75cf8ba70648e4b4b15195f427d995180.
- Exact PR-head CI 49268203740 and exact merge-SHA CI 49268398859 passed: build, Vitest 14/14 / 113, Node 95/95.
- Pages artifact uploaded; deploy skipped because has_pages=false. Live Pages and physical devices remain unverified.

## Next development — v0.53 discovery gate
- Recheck current main SHA, open PRs, available Actions evidence, Pages state, and all nine operating/reference documents.
- Inspect the current UI and test coverage, identify one concrete user-facing gap, define acceptance criteria, then implement only that bounded improvement.
- Keep free/local operation and protected score, checkpoint/schema, legacy, append-only restore-history, and LAN authority/protocol boundaries unchanged.

### Copyable next-cycle prompt
Wii Party Home v0.53 다음 개발 주기를 진행해. 최신 main SHA 5bae6cf75cf8ba70648e4b4b15195f427d995180, 열린 PR, 확인 가능한 Actions, Pages 상태와 9개 운영 문서를 실시간 재확인해. v0.52 PR #58 exact-head CI 49268203740 및 merge-SHA CI 49268398859를 기준으로 현재 UI와 테스트를 직접 조사해. 실제 사용자에게 영향을 주는 문제 한 가지를 근거와 함께 선정하고 수용 기준을 정한 뒤 제한된 범위에서 구현해. 추측으로 기능을 추가하지 말고 무료·로컬 원칙, 점수 계산, checkpoint/schema, legacy 데이터, append-only restore-history, LAN 인증·권한·프로토콜을 보호해. exact-head CI, 전체 diff 리뷰, PR, 승인 범위 내 병합, exact merge-SHA CI까지 확인하고 9개 운영 문서와 SESSION_LOG에 증거 기반으로 기록해. Pages와 물리 기기는 실제 검증 전까지 미확인으로 유지해.


## v0.53 shipped — controller remaining-pin preview
- Controller top preview and roll request now share a projection capped by host-reported remaining pins. Touch and motion are both bounded; the host remains authoritative.
- PR #59 merged at c4c3e41ea4952a26f438198a1bcc926afbb8e114. Exact-head CI 49279276338 and merge-SHA CI 49279423550 passed.
- Pages is disabled; live deployment and physical devices remain unverified.

## Next development — v0.54

### Copyable next-cycle prompt
Wii Party Home v0.54 다음 개발 주기를 진행해. 최신 main SHA, 열린 PR, 확인 가능한 Actions, Pages 상태와 9개 운영 문서를 실시간 재확인해. v0.53 PR #59 merge SHA c4c3e41ea4952a26f438198a1bcc926afbb8e114, exact-head CI 49279276338, merge-SHA CI 49279423550를 기준으로 현재 UI와 테스트를 직접 조사해. 실제 사용자에게 영향을 주는 문제 한 가지를 근거와 함께 선정하고 수용 기준을 정한 뒤 제한된 범위에서 구현해. 무료·로컬 원칙, 점수 계산, checkpoint/schema, legacy 데이터, append-only restore-history, LAN 인증·권한·프로토콜을 보호해. exact-head CI, 전체 diff 리뷰, PR, 승인 범위 내 병합, exact merge-SHA CI까지 확인하고 9개 운영 문서와 SESSION_LOG에 결과를 기록해. Pages와 물리 기기는 실제 검증 전까지 미확인으로 유지해.

## Next development — v0.54 Wii-like motion audit
Wii Party Home v0.54 다음 개발을 진행해. 최신 main, 열린 PR, 전체 Actions, Pages 및 9개 운영 문서를 실시간 재확인해. 2026-12-14에 확정된 핵심 요구사항(휴대폰 우측 모서리를 얼굴 쪽으로 향해 쥐고 실제 스윙으로 라켓/주먹/도구를 움직이는 Wii형 조작, TV 2인 독립 시점 분할 화면, 원격 참가자별 1인칭 화면과 LAN 동기화)을 기준으로 현재 소스와 테스트를 조사해. 캘리브레이션, 자이로+가속도, 기울기와 동적 스윙 구분, 게임별 도구 매핑, 임팩트 피드백, 로컬 split-screen, 원격 first-person을 각각 implemented/partial/planned/unverified로 증거와 함께 표기해. 확인된 가장 작은 사용자 영향 개선을 구현하고 결정론적 테스트를 추가해. 기존 bowling controller pin normalization을 완성된 Wii 모션 인식으로 과장하지 마. 무료·로컬 원칙, touch/keyboard fallback, Reduced Motion, LAN 인증·권한·프로토콜, checkpoint/legacy/append-only history 보호를 유지해. exact-head CI, diff 리뷰, PR, 승인 범위 내 병합, exact merge-SHA CI를 검증하고 9개 문서와 SESSION_LOG에 기록해. 물리 기기/TV 검증은 승인된 실제 테스트 전까지 미확인으로 유지해.

## Next development — v0.55 game-specific motion tool mapping
Audit the merged v0.54 calibrated motion classifier and its CI evidence. Build a capability matrix from source/tests for browser sensor support, calibration, gyro/acceleration swing classification, and existing bowling action dispatch. Next, design a bounded per-game motion action contract that preserves the host as authority and does not alter checkpoint/legacy/append-only history or LAN authentication/protocol. Start with one visible tool response only if the current renderer can support it without inventing a new scoring authority; otherwise implement a deterministic motion-to-tool projection and UI test as an isolated foundation. Tennis racket/boxing fist, local independent split-screen, and remote first-person must remain explicitly planned until source/tests exist. Preserve touch/keyboard, Reduced Motion, free/local operation; physical device validation remains unverified.

## v0.54 closeout state
PR #60 code HEAD `f30a429bb886556cb0dc4b2399c9cc08feb4b2a0` passed exact-head CI `49299148912` (build, Vitest 15/15 files / 125/125 tests, Node 95/95). Earlier CI failures `49298644581` (test helper scope/type) and `49299001553` (floating-point exact equality) were diagnosed and corrected. Pages artifact workflow `49299149033` passed build/upload; deployment skipped because `has_pages=false`. The documentation closeout commit requires a new exact-head CI before merge.

## v0.54 closeout
- PR #60 merged at `f7366f0b5b2bcda57f37acfcfe3ac125b326586e`; exact PR-head CI `49299499957` and exact merge-SHA CI `49299711286` passed.
- v0.54 only adds calibrated swing classification and dispatches the existing bowling roll action. No tennis/boxing tracking or independent camera views are shipped.
- Pages remains disabled and physical device validation remains unverified.


## Next development — v0.56 independent player perspectives
Wii Party Home v0.56 다음 개발을 진행해. 최신 main SHA, 열린 PR, 전체 Actions, Pages 및 9개 운영 문서를 실시간 재확인해. v0.55의 game-scoped motion action contract와 bowling/tennis adapter를 기준으로 실제 TV 2인 독립 카메라 split-screen의 최소 렌더링을 조사하고 구현해. 원격 참가자별 first-person은 기존 LAN 권한과 프로토콜을 바꾸지 않는 별도 설계/검증 단계로 분리해. 실제 렌더링 테스트가 없으면 계획/미확인으로 유지해. 점수 권한, LAN 호스트 권한, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard, Reduced Motion, 무료·로컬 원칙을 보호해. exact-head CI, 전체 diff, PR, 승인 범위 내 병합, exact merge-SHA CI, 최종 main CI와 9개 문서 기록을 완료해. 실제 기기/TV 테스트는 미확인으로 유지해.

## v0.55 closeout state
- Baseline afc0cc90b4c0150f9b459aaa57308578f5c7d2db; open PR search: 0; Pages disabled (has_pages=false); SHA-targeted main push CI 49300016827 success. Full Actions history pagination was not available through the current connector.
- Feature branch: feat/v0.55-motion-tool-contract. Bowling tool preview is local/presentation-only; existing host-authoritative roll request unchanged. Tennis adapter/collision helper is pure foundation, not a playable scene. Combat/fist mapping excluded. Split-screen and remote first-person remain planned/unverified.
- Exact-head CI, PR, merge, post-merge CI and final main CI remain pending until checked.

## v0.55 verified closeout
- PR #61 merged at 2fa5accd5bd55688b891f83151b92e2891c94d8d.
- Exact PR-head CI 49413145958 and exact merge-SHA CI 49413403926 both passed: build, Vitest 16/16 files / 134/134 tests, Node 95/95.
- Pages artifact build/upload passed; deployment skipped because has_pages=false. Physical device/TV and live Pages remain unverified.
- No open PRs remained. Full historical Actions pagination was not available in this cycle.
- v0.56 prompt above is the next development entry point.

## Next development — v0.57 remote participant view architecture
Wii Party Home v0.57 개발을 진행해. 최신 main SHA, 열린 PR, 전체 Actions, Pages 및 9개 운영 문서를 실시간 재확인해. v0.56 TV 2인 독립 DOM/CSS 카메라 뷰를 기준으로 원격 참가자별 first-person 화면을 설계하되, 현재 LAN 프로토콜과 호스트 권한을 바꾸지 않는 read-only view model 계약부터 정의해. 원격 참가자별 실제 화면이 현재 구조에서 불가능하면 이유와 필요한 별도 승인 경계를 문서화하고 구현 완료로 표시하지 마. checkpoint/schema, legacy payload, append-only restore-history, LAN 인증·권한·프로토콜, 점수 권한, touch/keyboard, Reduced Motion, 무료·로컬 원칙을 보호해. exact-head CI, 전체 diff, PR, 승인 범위 내 병합, exact merge-SHA CI, 최종 main CI와 문서 기록을 검증해. 실제 기기/TV 테스트는 미확인으로 유지해.

## v0.56 current implementation status
- Branch: feat/v0.56-tv-split-screen-cameras; base main 993dd787902516cd0b70c6d9815f8f4f2296e398.
- Two independently projected player viewports are implemented in the TV DOM/CSS renderer; 2.5D only, not a full 3D engine.
- Remote participant first-person is still planned/unverified. Exact-head CI and PR workflow are pending. Physical device/TV testing remains unverified.

## v0.56 CI repair note
- Initial PR CI #609 failed one existing UI test due to a generic `.frame-tag` selector choosing the new DUAL VIEW badge. The test now scopes to `.bowling-scoreboard .frame-tag`.
- PR Pages artifact upload passed; deploy skipped. Corrected exact-head CI is still required.

## v0.56 verified closeout
- PR #62 merged at 65eda439051ca9b2c49ed9f75fc757091f54ed99.
- Exact PR-head CI #613 and exact merge-SHA CI #614 both passed: build, Vitest 17/17 files / 137/137 tests, Node 95/95.
- PR Pages artifact build/upload passed; deploy skipped for pull_request. No live Pages or physical TV/mobile claim.
- Open PR search returned 0. Full historical Actions pagination is not exposed by the connector.
- v0.57 remote participant view architecture prompt above is the next development entry point.

## v0.57 development action — remote first-person renderer
- **Next:** implement a participant-scoped first-person scene component that consumes `ParticipantFirstPersonViewModel` only; keep the existing LAN state-sync and host authority unchanged.
- Acceptance: component tests prove each controller renders only its assigned slot, status text remains available, Reduced Motion disables decorative movement, and no action/persistence/protocol writes originate from the view.
- Current status: view-model contract exists; actual remote first-person rendering is not implemented or verified.

## v0.57 verified next action
- PR #63 merged at `9f60c0448f551e080580e601ddab7c63ad6dab76`; exact PR-head CI #626 and merge-SHA CI #627 passed (141 Vitest + 95 Node tests).
- Next: implement the separate participant-scoped first-person scene component over the read-only view model. Preserve LAN protocol and host authority; prove per-participant isolation and Reduced Motion behavior.
- Do not mark remote first-person as shipped until an actual rendered component and its tests exist. Physical phone/TV validation remains a separate unverified gate.
- Final closeout Actions inventory: 968/968 unique runs retrieved across CI (636) and Deploy GitHub Pages (332); 294 push and 674 pull_request events; 408 success, 428 cancelled, 132 failure; 0 still running.

## v0.58 next development action
- Current scene renderer: `src/ui/ParticipantFirstPersonScene.tsx`, mounted in `src/ui/App.tsx` for an active LAN controller room.
- Next: verify physical phone/TV rendering and two-controller participant isolation using the existing LAN flow. Do not add protocol messages or local slot assignment.
- Keep the touch slider and throw button available independently; verify keyboard focus and Reduced Motion on the actual target browser when device testing is authorized/performed.

## v0.58 next action
- PR #64 merged at `2e5689fda243edd3f09423a011f328cd5a860ba3`; exact PR-head CI #642 and merge-SHA CI #643 passed.
- Next: validate the integrated first-person component on actual phone/TV devices and a real LAN session. Confirm two-controller isolation and reconnect behavior.
- Do not claim hardware completion from JSDOM tests. Keep host assignment and LAN protocol unchanged.


## Next development — v0.60
Continue from the merged v0.59 participant first-person roll-feedback implementation. Recheck latest main, open PRs, all available Actions, Pages and all nine operating/reference documents. Inspect the participant scene and acceptance tests for any remaining state-transition ambiguity (initial snapshot, reconnect, same-player consecutive balls, other-player turns, game completion and Reduced Motion). Improve only a concrete user-facing gap supported by current source/tests. Keep the animation driven exclusively by host-synchronized state and the already-assigned slot. Do not change LAN authority/protocol, scoring, checkpoint/schema, legacy payloads, append-only restore-history, touch/keyboard fallback, or free/local operation. Physical phone/TV and multi-device LAN validation remain unverified until actual tests.

### Copyable next-cycle prompt
Wii Party Home v0.60 개발을 진행해. 최신 main SHA, 열린 PR, 전체 Actions, Pages와 9개 운영 문서를 실시간 재확인해. v0.59 participant first-person roll-feedback의 실제 구현과 테스트를 기준으로 초기 동기화, 재연결, 같은 참가자의 연속 투구, 다른 참가자 차례, 경기 종료, Reduced Motion 경계를 점검해. 실제 소스와 테스트로 입증되는 사용자 영향 문제 한 가지를 선정해 제한적으로 개선해. host-synchronized BowlingState와 이미 배정된 playerSlot만 신뢰하고 client authority, LAN 프로토콜, 점수 계산, checkpoint/schema, legacy payload, append-only restore-history를 변경하지 마. touch/keyboard fallback과 무료·로컬 원칙을 유지해. exact-head CI, 전체 diff 리뷰, PR, 승인 범위 내 병합, exact merge-SHA CI와 최종 main CI를 검증하고 GitHub 문서에 증거 기반으로 기록해. 실제 휴대폰·TV·다중 기기 LAN 검증은 미확인으로 유지해.



## v0.59 verified closeout
- PR #65 merged at `c8f9d65fe29bbe082fd87a38a28423afae719a17`; exact reviewed HEAD `4da18a7598c13c221999a98b9444ecb9b3fc7c15`.
- Exact-head CI #655 / run `49438532111` and exact merge-SHA CI #656 / run `49438654942` passed build, Vitest 19/19 / 149, Node 95/95.
- PR Pages artifact workflow #339 succeeded; deploy skipped. Physical phone/TV, real multi-device LAN, and live Pages remain unverified.
- Next cycle remains v0.60 as specified above; do not treat synthetic tests as device evidence.



## v0.60 current development
- Branch: `feat/v0.60-participant-feedback-identity-guard`.
- Fix: roll feedback state is scoped to `participant.id:playerSlot` and count; display is gated in render to prevent stale cross-participant flashes.
- Regression coverage: equal-count identity replacement, equal-count slot reassignment, final roll that completes the game, Reduced Motion CSS and accessible status.
- Exact-head CI/PR review/merge are pending. Pages is disabled and physical devices remain unverified.

### Next development — v0.61
Recheck current main, all open PRs, all Actions, Pages, and the nine operating documents. Continue from the merged v0.60 identity-scoped feedback fix. Inspect the participant scene for a concrete user-visible gap in lifecycle cleanup, accessible announcements, focus/scroll behavior, and participant changes during reconnect. Add only a narrowly scoped fix supported by source and deterministic tests. Preserve host-synchronized BowlingState, the existing playerSlot, LAN authority/protocol, scoring, checkpoint/schema, legacy payloads, append-only restore-history, touch/keyboard, Reduced Motion, and free/local operation. Verify exact-head CI, PR diff/reviews, exact merge-SHA CI, final main CI and all nine GitHub document records. Keep physical phone/TV and real multi-device LAN validation unverified until actually performed.



## v0.60 verified closeout
- PR #66 merged at `a1604678b081781b30b3c0fcdf88904c6324fb40`; exact reviewed HEAD `510793034a560e64d25e15156ae771042efafc03`.
- Exact-head CI #671 / run `49440194783` and exact merge-SHA CI #672 / run `49440321456` passed build, Vitest 19/19 / 152, Node 95/95.
- Pages artifact #342 / artifact `16831904431` uploaded; deploy skipped. Pages is disabled.
- CI #669 and #670 failures were corrected and remain recorded as failed attempts; do not count them as passes.
- Phone/TV and real multi-device LAN remain unverified. Final documentation-main CI is pending.



## v0.60 final documentation CI checkpoint
- Merge-SHA CI #672 passed on `a1604678b081781b30b3c0fcdf88904c6324fb40`.
- Main documentation checkpoint `93c8c2c42ec789eb07bec3596d32179ac5b66345` passed CI #681 (build, Vitest 19/19 / 152, Node 95/95).
- The final atomic nine-document synchronization is pending exact-main CI. Next development remains v0.61.



## v0.60 final verified handoff
- PR #66 merged at `a1604678b081781b30b3c0fcdf88904c6324fb40`.
- Exact PR-head CI #671, exact merge-SHA CI #672, and final atomic documentation main CI #682 all passed: build, Vitest 19/19 / 152, Node 95/95.
- Final documentation closeout main SHA: `593d3c312f4485a059f5225ee628f705b3ac0f28`.
- Open PRs: 0. Pages disabled. Phone/TV and real multi-device LAN remain unverified.
- Next cycle: v0.61 prompt above.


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


## v0.69 LAN bowling flow (2026-12-16)
- **LAN 방 만들기** opens a lobby; the room code remains pairing convenience only.
- Join from each controller using **Wi-Fi LAN 연결** and the displayed code. TV shows each connected participant and its server-assigned PLAYER slot.
- **N명으로 경기 시작** starts only when at least two controllers are connected and all current slots are contiguous from PLAYER 1. Assignment controls lock for the duration of the match.
- After final results, **같은 선수로 다시 경기** creates a new match with the same match roster. A newly joined controller waits for the next match.


## v0.69 verified action status (2026-12-16)
- **LAN 방 만들기 → 세 컨트롤러 연결 → PLAYER 1~3 배정 → 3명으로 경기 시작 → 투구 → 최종 결과 → 같은 선수로 다시 경기** flow is implemented.
- Feature PR #75 is merged. Exact-head CI `49677264613` and merge-SHA CI `49677471194` passed (Vitest 158/158, Node 96/96).
- The Pages artifact uploaded successfully in run `49677264606`, but the deploy job was skipped. Real browser, physical phone/TV, household Wi-Fi, and live Pages remain unverified.


## v0.69 documentation-main CI verified (2026-12-16)
- Documentation closeout commit `667ae7b0108a1f6c9bf68b617060c492d0f51fd7` passed exact-main CI run `49677850046`: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- This confirms the nine-document closeout tree builds and tests successfully. Real browser/physical-device/household Wi-Fi and live Pages deployment remain unverified; PR Pages deploy job was skipped.


## v0.70 TV gameplay display (2026-12-16)
- During a bowling match, the TV now presents a dedicated first-person panel for every active game player, including PLAYER 3 and beyond; it no longer truncates the view list to two.
- The current player is labelled **현재 차례** and receives a stronger outline/badge. Other players remain visible as **대기 중**. Scores and roll feedback are derived from the existing host game state.
- No new button, controller command, LAN message, or permission is introduced. This is a read-only TV presentation change.


## v0.70 verified TV screen behavior (2026-12-16)
- During a match, every player receives a separate first-person TV panel. The current player is labelled **현재 차례** and highlighted; other panels show **대기 중**.
- Wide displays use three columns, medium displays two, and narrow mobile displays one. The viewport retains keyboard focusability and visible score/turn text when Reduced Motion is enabled.
- PR #76 is merged; exact-head CI `49680880934` and merge-SHA CI `49681044541` passed. Pages deployment and physical-device play remain unverified.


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


## v0.73 current development action (2026-12-16)
- [Open v0.73 PR #79](https://github.com/UForPel/wii-party-home/pull/79) — inspect current exact HEAD, CI, Pages artifact, and full diff before merge.
- Current experience: TV and LAN phone show the authoritative roll outcome, exact pins, and next action. No protocol or score authority changes.
- Next development prompt after closeout: “Wii Party Home v0.74 개발을 시작해. 최신 main SHA, 열린 PR, 전체 Actions, Pages, 9개 운영 문서를 재확인해. v0.73 결과 피드백 이후 실제 플레이에서 가장 큰 남은 UX 공백을 찾고, 무료·로컬 원칙과 LAN/점수/복구 보호 경계를 유지해 개선·검증해.”


## v0.73 verification action
- [PR #79](https://github.com/UForPel/wii-party-home/pull/79) code/test HEAD `c47b89643a10600c6b00842c25548da50c031886` passed CI `49688140361` (build + Vitest 162/162 + Node 96/96).
- The nine operating/reference documents have been updated on the PR branch; the new documentation-inclusive HEAD must complete its own exact-head CI before merge.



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

## Next development — v0.74 (2026-12-16)
Phone LAN controller now shows a dedicated live roll-availability explanation tied to the same connection, accepted game state, player assignment, turn, completion, and pending-roll conditions that govern the disabled roll button. The button references the explanation with `aria-describedby`; the text tells the player the next action. Keep this projection display-only. Physical TV/phone play remains separate from browser verification.

## v0.74 merge closeout — 2026-12-16
- PR #80 merged as `fae25986bac0f14687a179e5292ad8549048251a` from exact reviewed HEAD `d23306435905f4494f6307610c95cd410a9c5cc2`.
- Exact PR-head CI `49691281508` passed Production build, Vitest 19/19 files / 163/163 tests, and Node integration 96/96. Exact merge-SHA CI `49691436476` passed the same gates.
- PR Pages workflow `49691281480` built and uploaded the artifact successfully; deploy job was skipped because it is PR-only and repository Pages is disabled (`has_pages=false`). No live Pages deployment is claimed.
- Physical TV/phone and household Wi-Fi play remain unverified. LAN permissions/protocol, TV-owned scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation were preserved.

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

- Controller behavior: the existing **연결 해제** button remains the explicit room-exit action. Transient disconnect does not clear the last confirmed roster/slot/turn/result; LAN throw remains disabled until rejoin. No new button or manual recovery action was added.


## v0.77 — active-player controller connectivity guidance (2026-12-16)
- Baseline main: `7bf85f6fa416a94983a5feabf962e5c74d52e14e`; runtime PR #83 code HEAD: `bae8b94baffe3ed86afc19623607e88558e939e2`.
- TV and phone show the connection state of the host-authoritative active player's assigned controller: connected, disconnected (wait for reconnect; TV game/score remain), transport reconnecting (last-confirmed state explicitly stale), missing roster entry, and completed game.
- Presentation-only projection of existing BowlingState.activePlayer, participant roster/playerSlot/connected fields, and LanClient status. No permission, turn, score, payload, or input-queue changes.
- Runtime diff limited to `src/ui/App.tsx` and `src/ui/App.test.tsx`. LAN permission/protocol, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and free/local-only architecture unchanged.
- Exact runtime-code HEAD CI `49700005998` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96. First attempt `49699838836` exposed a missing test-only stub for the local TV credential prompt; corrected without changing production credential/security flow.
- Pages run `49700006049` built and uploaded artifact `16954681833`; deploy skipped. Repository metadata `has_pages=false`; no live publication claimed. Physical TV/phone play remains unverified.
- Documentation-inclusive PR HEAD, merge SHA, post-merge CI, and final-main CI are recorded at closeout.

- No new action button: connection status appears beside the turn and existing roster. **연결 해제** remains explicit room exit; status guidance never authorizes a roll or changes active player.


## v0.77 verified merge closeout (2026-12-16)
- PR #83 merged from documentation-inclusive exact HEAD `5326136d1d5faf5d8f1350ea863ba567535a641b` as merge/main SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`.
- Exact PR-head CI `49700388420` and exact merge-SHA main CI `49700501973` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96.
- PR #83 diff: 12 files, 201 additions / 9 deletions; two runtime/test files, nine operating docs, and README dashboard. No unrelated production files or protected architecture boundaries changed.
- Pages artifact build/upload passed in `49700388537`, artifact `16955057391`; deploy skipped. Repository `has_pages=false`; no live Pages deployment. Physical TV/phone play remains unverified.
- Open PRs after merge: 0. The next main commit is a documentation-only closeout; its exact-main CI is a separate release check.

- v0.77 adds no button. Existing **연결 해제** remains explicit room exit; the connection cue is informational only.


## v0.78 — verified handoff and dashboard drift correction (2026-12-16)
### Copy-ready next development prompt
Use after this documentation PR is merged and its exact merge-SHA CI passes. Refresh main SHA and all nine docs before acting.

```text
Wii Party Home v0.79 개발을 시작해. 최신 main SHA, 열린 PR, 전체 Actions(모든 페이지), Pages, README 대시보드와 docs/ 아래 9개 운영 문서를 실시간 재확인해. v0.78 handoff 동기화 결과를 기준으로 Pages 활성화 및 실제 TV·스마트폰 LAN 공동 플레이의 남은 출시 관문을 확인하되, 로컬 기기 접근이나 외부 연락은 하지 마. 실제 플레이 증거가 없는 게임 기능을 임의로 만들지 말고, 코드 변경은 관찰 가능한 사용자 문제에 한정해. 기존 LAN 권한/프로토콜, TV 점수 권한, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, 무료·로컬 원칙을 보존해. 변경 전후 테스트와 exact-head CI, diff, PR, merge SHA, post-merge CI를 검증하고 9개 문서와 README 대시보드를 같은 기준으로 갱신해. 완료/실패/미확인을 분리하고 다음 작업 복사 버튼과 진행사항을 반드시 제공해.
```


## v0.78 verified handoff — merged
- PR #84 merged as `57aaea41f12c10f615ce90e13f92e05cec24717d`; exact PR CI `49704607496`, Pages artifact workflow `49704607629`, and exact merge-SHA main CI `49704689850` passed.
- Next action: owner-run Pages enablement and LAN-01–LAN-12. Do not start speculative gameplay code before real play evidence.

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


## Next development — v0.80 release-gate verification
Recheck current main, all open PRs, all Actions pages, README, and all nine operating documents. Confirm the v0.79 Pages workflow contract and exact-main CI. The remaining Pages step requires the owner to enable GitHub Pages with GitHub Actions as source and verify the real deployment URL. The remaining LAN step requires owner-run LAN-01–LAN-12 on a trusted private network. Do not access local devices or contact anyone; do not invent gameplay features without actual play evidence. Preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.



## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Main-push Pages run `49707555828` exposed the disabled-Pages 404 after a successful artifact upload.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall with preflight/build/artifact success and deploy skipped while `has_pages=false`.
- Current main `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone play remain unverified.
- No runtime/gameplay, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.80 next action and copy-ready handoff (2026-12-16)
- Current main `8af9c7151cf330a9dcb3561392e2f0325528c0c9`; exact-main CI 49708389207 passed; Pages run 49708389220 preflight/build/artifact passed and deploy skipped (`has_pages=false`); open PRs 0.
- **Owner action 1:** enable GitHub Pages with GitHub Actions as source in [Settings → Pages](https://github.com/UForPel/wii-party-home/settings/pages), then confirm the actual public URL. No public URL is currently verified.
- **Owner action 2:** run LAN-01–LAN-12 on trusted private Wi-Fi and fill only non-sensitive device-class/software-major-version results in [LAN_DEVICE_TEST_CHECKLIST.md](../LAN_DEVICE_TEST_CHECKLIST.md).
- **Next development button:** wait for the real test record; implement only a concrete observed failure. No speculative gameplay work.

### Copy-ready next development prompt
```text
Wii Party Home v0.81 개발을 시작해. 최신 main, README, docs/ 아래 9개 운영 문서, 전체 Actions, 열린 PR, Pages를 실시간 재확인해. v0.80의 정확한 main CI와 Pages preflight/build/artifact/deploy 상태를 구분해. owner가 제공한 Pages 활성화 및 실제 공개 URL 증거와 LAN-01~LAN-12의 실제 결과를 확인해. 실기기 결과가 없다면 게임 기능을 임의로 만들지 말고 미확인 상태와 owner 관문을 기록해. 구체적인 플레이 문제만 개선하고 LAN 권한, 점수 권한, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, 무료·로컬 원칙을 보존해. 테스트, PR, exact-head CI, 병합, post-merge CI를 검증하고 README와 9개 운영 문서를 동기화해. 완료/실패/미확인을 분리해.
```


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

## v0.82 next actions and owner gates (2026-12-16)
- **Current main:** `21cfc1331ddedb17bdd83bda2c7e8dad963573f8`; exact-main CI [49711669323](https://github.com/UForPel/wii-party-home/actions/runs/49711669323) passed.
- **v0.81 PR #88:** merged as `90f5ca8a445c5bd70b86803738b18416bafc99c2`; PR-head CI 49711097967, merge-SHA CI 49711231295, final docs checkpoint CI 49711502992 passed.
- **Pages owner action:** repository `has_pages=false`, `homepage=null`; Pages workflow 49711669456 built and uploaded artifact, but deploy was skipped. Owner must enable Pages with GitHub Actions and verify the actual URL. No URL is currently claimable.
- **LAN owner action:** LAN-01–LAN-12 checklist has no results. Run on the trusted private LAN; record only non-sensitive outcomes as pass/fail/blocked/not-run. Do not share room codes, network identifiers, or personal device identifiers.
- **Next development action:** hold gameplay/runtime changes until an observed player/device defect is provided. Preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local operation.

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
