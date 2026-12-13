# Wii Party Home

## Live project status
- **v0.32 merge:** [ae5f561e](https://github.com/UForPel/wii-party-home/commit/ae5f561e77980829c62f9c905d89e5854fc12f93) · PR [#31 merged](https://github.com/UForPel/wii-party-home/pull/31) · exact PR CI [49110048038](https://github.com/UForPel/wii-party-home/actions/runs/49110048038) passed (11 Vitest files / 72 Node tests); post-merge main CI [49110196161](https://github.com/UForPel/wii-party-home/actions/runs/49110196161) passed.
- **Latest main docs checkpoint:** [7801524d](https://github.com/UForPel/wii-party-home/commit/7801524d3cd481e24341145f4e1c58437beae738) · CI [49110393518](https://github.com/UForPel/wii-party-home/actions/runs/49110393518) passed after the v0.32 operating-record updates.
- **v0.33 merge:** [PR #32](https://github.com/UForPel/wii-party-home/pull/32) · main `63353f7e` · exact PR CI [49112974017](https://github.com/UForPel/wii-party-home/actions/runs/49112974017) passed · post-merge CI [49113093224](https://github.com/UForPel/wii-party-home/actions/runs/49113093224) passed.
- **Pages artifact:** [run 49112974045](https://github.com/UForPel/wii-party-home/actions/runs/49112974045) uploaded `16675867182`; deploy skipped.
- **Open PRs:** 0. Issue #26 remains open for the Pattern Recall LAN client UI; production LAN remains disabled.
- **Actions:** exact-head and post-merge CI passed; inspect the live [Actions page](https://github.com/UForPel/wii-party-home/actions) for all workflows and later runs.
- **Pages artifact:** [run 49110048129](https://github.com/UForPel/wii-party-home/actions/runs/49110048129) uploaded artifact `16674188840` (86,501 bytes; SHA-256 `acb1d764410aa65ab92dc391fffd9f7a0440ae99bf52b9192d29a3454f5c3293`). Deploy job skipped; live Pages deployment remains unverified.
- **Weighted project progress:** 90 / 100 points (8 / 10 criteria complete). This is weighted acceptance progress, not a count of all possible game content.
- **v0.29 merged:** [PR #20](https://github.com/UForPel/wii-party-home/pull/20) merged as `f344e6ab`; exact feature-head CI [49077838201](https://github.com/UForPel/wii-party-home/actions/runs/49077838201) passed (10 files / 61 Vitest + 44 Node tests). Main CI [49077920107](https://github.com/UForPel/wii-party-home/actions/runs/49077920107) also passed on the merge commit.
- **Next milestone:** finish [Issue #26](https://github.com/UForPel/wii-party-home/issues/26) by integrating the real Pattern Recall game reducer and client state protocol. Production LAN outbox remains disabled.
- **Unverified:** public Pages activation and physical PC/NAS + TV + multi-phone compatibility.
- **Next development:** [Issue #26](https://github.com/UForPel/wii-party-home/issues/26) · [Actions](https://github.com/UForPel/wii-party-home/actions) · [Project status](docs/PROJECT_STATUS.md) · [Next-action prompt](docs/BUTTONS_AND_ACTIONS.md).


Turn a TV into a shared party-game screen and smartphones into motion + touch controllers.

## Live project progress — v0.28

**90% weighted acceptance criteria complete** (90 / 100 points; eight of ten criteria complete). This is a weighted delivery-readiness measure, not a claim that 75% of all possible game content exists. Only evidence-backed `complete` criteria count.

| Area | Weight | State |
|---|---:|---|
| Free/local app foundation | 10 | Complete |
| Bowling rules and scoring authority | 15 | Complete |
| Ten-frame scorecard | 10 | Complete |
| Roll feedback and reduced motion | 10 | Complete |
| LAN room, checkpoint, backup and restore history | 15 | Complete (automated evidence; devices unverified) |
| Tenth-frame guidance and accessible scorecard | 10 | Complete — exact-head CI passed |
| Original party-game collection beyond bowling | 15 | Complete — Pattern Recall exact-head CI passed |
| GitHub Pages public deployment | 5 | Blocked / not verified |
| TV + PC/NAS + two-phone physical LAN test | 5 | Unverified |
| Evidence-backed dashboard and next-action handoff | 5 | Complete |

**v0.29 code status:** Pattern Recall exact feature HEAD `eb1fceac8a39210b20076000a6aec54fef76f7a6` passed [CI 49077680912](https://github.com/UForPel/wii-party-home/actions/runs/49077680912): production build, 10 Vitest files / 61 tests, Node 44/44. [Pages artifact run 49077680940](https://github.com/UForPel/wii-party-home/actions/runs/49077680940) uploaded artifact `16660484409` (86,383 bytes; SHA-256 `5479d777b139a3cab6dcebdbffe18a2d2588605507cb7f9a3842cf4e2c6adb17`); deployment skipped for pull_request. Live Pages remains unverified.

**v0.28 code status:** final feature HEAD `5dffa1c8032acc5a778e68816b6d9c83b8a62292` passed build + 44 Vitest + 44 Node tests in [CI 49060791131](https://github.com/UForPel/wii-party-home/actions/runs/49060791131). Pages artifact uploaded by [run 49060791116](https://github.com/UForPel/wii-party-home/actions/runs/49060791116); PR deployment is skipped by design.

**ETA:** v0.28 code is complete; merge/verification closeout is expected this cycle if checks remain green. First public LAN-ready release: 1–2 weeks after code closeout, low confidence; Pages enablement and owner-run hardware verification are separate dependencies with no confirmed date.

Source of truth: [weighted criteria JSON](docs/PROJECT_PROGRESS.json) · [Project status](docs/PROJECT_STATUS.md) · [Roadmap](docs/ROADMAP.md) · [Next development action](docs/BUTTONS_AND_ACTIONS.md) · [LAN threat matrix](docs/PATTERN_RECALL_LAN_BOUNDARY.md).


## Principles
- Free-first: no paid APIs, subscriptions, ads, or required paid infrastructure.
- Touch always works; motion is optional and permission-gated.
- Do not claim unlimited players, universal TV compatibility, or permanent free hosting without evidence.
- Process motion locally; keep only necessary game inputs.
- Original assets and mechanics only; no Nintendo proprietary assets or code.

## Current v0.2 preview
The ten-frame bowling rules engine is playable in the browser. TV and controller interfaces are separate query-string views: `?screen=tv` and `?screen=controller`. Pattern Recall preview is available on `main` at `?game=pattern-recall` and `?game=pattern-recall&screen=controller`; its BroadcastChannel bridge is same-device only and does not connect a separate phone over LAN.

## Development
```bash
npm ci
npm run dev
npm test
npm run build
```

## Optional PC/NAS LAN prototype
An optional Node.js 22+ PC/NAS host can serve the built app and a WebSocket room relay on the same trusted home LAN:

```bash
npm ci
npm run lan:serve
```

See [docs/LAN_HOST.md](docs/LAN_HOST.md) for the prototype protocol and limitations. See [docs/REFERENCE_GUIDE.md](docs/REFERENCE_GUIDE.md) for browser, accessibility, WebSocket security, testing, and delivery references. The current product roadmap prioritizes a complete bowling score grid and presentation before adding more games. The TV and phone browser screens are integrated with the LAN relay. The TV displays participants and connection state, assigns player slots, validates turns through the LAN host, and synchronizes game state to controllers. Controllers reconnect using an anonymous browser-profile ID. The optional LAN host atomically checkpoints room participants, player slots, game state, event deduplication, and an in-flight roll to local disk; a restart restores them when the checkpoint is valid. QR pairing, TLS, and physical device testing are not complete. Do not expose the unauthenticated prototype port to the public internet.

## Architecture
- `src/game`: deterministic ten-frame bowling and scoring.
- `src/controller`: touch-first and optional device-motion adapters.
- `server/`: optional local WebSocket room relay.
- `src/ui`: TV and controller interfaces.
- `docs/`: project memory and operating records.
- `.github/workflows/ci.yml`: reproducible read-only CI using the committed lockfile.
- `.github/workflows/pages.yml`: static GitHub Pages build/deploy workflow.

GitHub Pages hosts static files only and does not provide a real-time game server. TV/device compatibility and cross-device transport remain unverified.


## v0.31 development status
- **Issue:** [#23 — multi-game checkpoint compatibility and LAN host trust](https://github.com/UForPel/wii-party-home/issues/23).
- **Design contract:** [Multi-game checkpoint and LAN trust](docs/MULTI_GAME_CHECKPOINT_LAN_CONTRACT.md).
- **Safety gate:** Pattern Recall remains same-device-only; no LAN host/client wiring is included. Bowling checkpoint schema v1 and append-only restore history remain unchanged.
- **PR #22:** merged as `e05217b66d9a0dc738cd237d20d685899976cbaa`; exact PR CI [49080126059](https://github.com/UForPel/wii-party-home/actions/runs/49080126059) and post-merge main CI [49105145461](https://github.com/UForPel/wii-party-home/actions/runs/49105145461) passed. Pages artifact run [49080126058](https://github.com/UForPel/wii-party-home/actions/runs/49080126058) uploaded; deployment skipped and live Pages remains unverified.
- **Current implementation branch:** `feat/v0.31-multigame-lan-contract-mainline`; exact-head CI pending. See [next action](docs/BUTTONS_AND_ACTIONS.md).


## v0.31 verified result — Issue #23
- PR [#25](https://github.com/UForPel/wii-party-home/pull/25) merged as `371b42b059490bf10e807dc3c381f4b3b8623aa8`.
- Exact PR HEAD `172b5e4c0da4c5232da5288ce35ff66d5c36bcd6` CI [49105358877](https://github.com/UForPel/wii-party-home/actions/runs/49105358877) passed: production build, 11 Vitest files / 71 tests, Node 55/55.
- Pages artifact run [49105358882](https://github.com/UForPel/wii-party-home/actions/runs/49105358882) uploaded artifact `16671744384` (86,382 bytes; SHA-256 `03b7a9ec65f3880ef7e7de2bc6ec4f4adfc5828fdfbbbf3092ae79b6af93b003`). PR deploy skipped; live Pages deployment remains unverified.
- Post-merge main CI [49105439335](https://github.com/UForPel/wii-party-home/actions/runs/49105439335) passed on merge commit `371b42b059490bf10e807dc3c381f4b3b8623aa8`.
- **Next issue:** [#26 — Real LAN host integration gate](https://github.com/UForPel/wii-party-home/issues/26). Pattern Recall remains same-device-only until real host/auth/origin/outbox/checkpoint/lock integration tests pass.


## v0.32 — Real LAN host integration (Issue #26)
- **Baseline main:** `a418b98436f98392343dcdd5bff4c2517824c202`; latest commit-scoped push CI [49105584490](https://github.com/UForPel/wii-party-home/actions/runs/49105584490) passed.
- **Current branch:** `feat/v0.32-real-lan-host-integration`.
- **Implementation record:** [V0_32_LAN_HOST_INTEGRATION.md](docs/V0_32_LAN_HOST_INTEGRATION.md).
- **Host protections:** ephemeral TV bootstrap credential; exact WebSocket Origin allowlist; membership-derived actor and reconnect generation; exclusive checkpoint-directory lock.
- **Checkpoint:** v1/v2 dual reader; explicit copy-only migration with source validation and preserved v1 bytes; bowling updates preserve other v2 game entries; downgrade rejected.
- **Recovery:** filesystem-backed pending/commit/replay tests and restore-history byte-preservation checks.
- **Safety:** Pattern Recall LAN remains disabled and unsupported actions are explicitly rejected. No local device or paid/cloud service used.
- **Pending:** final exact-head CI, Pages artifact workflow, post-merge CI. Live Pages deployment and physical devices are not verified.


- **Security refinements:** TV bootstrap credential is bound to one active room until that room is explicitly closed; failed persistence rolls back membership slot changes and the bounded duplicate-event cache. v1 migration refuses unknown legacy fields rather than dropping them.


- **Verification note:** the first final-branch test run exposed regression-test issues around wildcard Origin parsing, message ordering, and reconnect assertions. Those were corrected; a fresh exact-head PR run is required. The production Pattern Recall outbox remains disabled.


- **Test harness correction:** real WebSocket integration tests now buffer frames per socket so roster/join/ack messages cannot be lost between sequential listeners. Fresh exact-head CI is still required.


## v0.32 verified — Issue #26 host integration
- PR [#31](https://github.com/UForPel/wii-party-home/pull/31) merged as `ae5f561e77980829c62f9c905d89e5854fc12f93`.
- Exact PR HEAD `59594a8cb6f3165ea4db8eafcec4ff8fbd4b9a7e` CI [49110048038](https://github.com/UForPel/wii-party-home/actions/runs/49110048038) passed: production build, 11 Vitest files, Node 72/72.
- Post-merge main CI [49110196161](https://github.com/UForPel/wii-party-home/actions/runs/49110196161) passed.
- Pages artifact [16674188840](https://github.com/UForPel/wii-party-home/actions/runs/49110048129) uploaded successfully; PR deploy skipped. No live Pages deployment is claimed.
- Host authentication, Origin policy, membership-derived actor/session, process lock, v1/v2 checkpoint preservation, and Pattern Recall outbox crash/reconnect transport tests are merged.
- Production Pattern Recall LAN remains disabled because the real game-engine reducer/client protocol is not yet wired. Continue Issue #26; do not enable it based on the test-only reducer.


### v0.34 Pattern Recall LAN
- [PR #33](https://github.com/UForPel/wii-party-home/pull/33) · TV/controller LAN UI, host-owned scoring, revision-bound actions, reconnect replay, durable v2 initialization.
- **Merged:** commit `1f08835cef64ab1edda2a5c57b828157013baa12`; final PR CI [49115192115](https://github.com/UForPel/wii-party-home/actions/runs/49115192115) and post-merge main CI [49115281405](https://github.com/UForPel/wii-party-home/actions/runs/49115281405) passed (Vitest 77/77, Node 80/80).
- **Pages artifact:** [run 49115192114](https://github.com/UForPel/wii-party-home/actions/runs/49115192114) uploaded `16676990966`; deploy skipped. Physical devices and live Pages remain unverified.
- PatternRecallOutbox is enabled after exact-head CI. Schema-v1 auto-migration remains fail-closed.


- **Issue #26:** [closed as completed](https://github.com/UForPel/wii-party-home/issues/26) after final PR, post-merge, and docs CI passed. The closure-note docs commit has a fresh main CI run pending.


- **Latest docs/main CI:** [49115546903](https://github.com/UForPel/wii-party-home/actions/runs/49115546903) passed on main 17c3c213e351a2f797cff54736e365df692904b1 (Vitest 77/77, Node 80/80). This dashboard follow-up is a docs-only commit and its CI is pending.

## v0.35 — Pattern Recall multiplayer authorization
- Current branch: [feat/v0.35-pattern-recall-player-assignments](https://github.com/UForPel/wii-party-home/tree/feat/v0.35-pattern-recall-player-assignments).
- TV host explicitly assigns connected controller identities to Pattern Recall player slots; unassigned and duplicate-slot identities are rejected.
- Server validates current session membership, active turn, and expected revision. The client sends input only; scoring remains server-authoritative.
- Real WebSocket tests cover two-player turn progression, reconnect, stale sessions, and pending-outbox replay after host restart.
- [Acceptance issue #21](https://github.com/UForPel/wii-party-home/issues/21) · [Actions](https://github.com/UForPel/wii-party-home/actions) · [Pull requests](https://github.com/UForPel/wii-party-home/pulls).
- Schema-v1 byte preservation, schema-v2 bowling data, append-only restore history, and free/local-only operation remain mandatory.
- Pages artifact creation, live Pages deployment, and physical PC/NAS/TV/phone validation are tracked separately.

## Latest development — v0.35 complete
- PR [#34](https://github.com/UForPel/wii-party-home/pull/34) merged as bb459832e67439f9443d84e7a62b9167283e2ef8.
- Exact-head CI [49165716246](https://github.com/UForPel/wii-party-home/actions/runs/49165716246) and post-merge main CI [49165818533](https://github.com/UForPel/wii-party-home/actions/runs/49165818533) passed.
- TV-owned explicit controller-to-player assignment, two-player turn authorization, stale-session rejection, reconnect, and host-restart outbox replay are covered by real WebSocket tests.
- Pages artifact uploaded; deploy skipped and Pages disabled. Live deployment and physical-device verification remain unverified.
- [Next: v0.36 Issue #35](https://github.com/UForPel/wii-party-home/issues/35).
