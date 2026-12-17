## v0.84 live operations dashboard (2026-12-17)

| Live item | Verified status | Evidence |
|---|---|---|
| Current main | `5160e78a725e93b3876869b16759eba8656c7fe7` | [main commit](https://github.com/UForPel/wii-party-home/commit/5160e78a725e93b3876869b16759eba8656c7fe7) |
| Exact-main CI | **PASS** | [run 49929983772](https://github.com/UForPel/wii-party-home/actions/runs/49929983772) |
| Pages workflow | Preflight/build/artifact **PASS**; deploy **SKIPPED** | [run 49929983720](https://github.com/UForPel/wii-party-home/actions/runs/49929983720) |
| Pages public URL | **Not verified**; owner gate retained | [Settings → Pages](https://github.com/UForPel/wii-party-home/settings/pages) |
| Open PRs | **0** | [pull requests](https://github.com/UForPel/wii-party-home/pulls) |
| LAN-01–LAN-12 physical results | **Not submitted / unverified**; all result boxes blank | [owner checklist](LAN_DEVICE_TEST_CHECKLIST.md) |

> v0.84 decision: no runtime/gameplay changes without a concrete owner-observed physical-play failure. Preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.

---

## Live operations dashboard

[![Main CI](https://github.com/UForPel/wii-party-home/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/UForPel/wii-party-home/actions/workflows/ci.yml) [![Open PRs](https://img.shields.io/github/issues-pr/UForPel/wii-party-home?label=open%20PRs)](https://github.com/UForPel/wii-party-home/pulls) [![Main commit](https://img.shields.io/github/last-commit/UForPel/wii-party-home/main?label=main)](https://github.com/UForPel/wii-party-home/commits/main)

| Live item | Status | Evidence |
|---|---|---|
| Current main branch | [live main branch](https://github.com/UForPel/wii-party-home/tree/main) | [latest main CI history](https://github.com/UForPel/wii-party-home/actions/workflows/ci.yml?query=branch%3Amain) |
| v0.81 PR merge SHA | `90f5ca8a445c5bd70b86803738b18416bafc99c2` | [exact merge-SHA CI PASS 49711231295](https://github.com/UForPel/wii-party-home/actions/runs/49711231295) |
| v0.81 documentation closeout checkpoint | `4ed144ab38794b01e55bf0baf7fc0e37b7a80a94` | [exact-main CI PASS 49711502992](https://github.com/UForPel/wii-party-home/actions/runs/49711502992) |
| v0.80 runtime merge baseline | `9ca86df368e70bba499b113cc0030f4e0dddbacf` · [exact merge-SHA CI PASS](https://github.com/UForPel/wii-party-home/actions/runs/49709588652) | [merge commit](https://github.com/UForPel/wii-party-home/commit/9ca86df368e70bba499b113cc0030f4e0dddbacf) |
| v0.78 runtime merge baseline | `57aaea41f12c10f615ce90e13f92e05cec24717d` · [exact CI PASS](https://github.com/UForPel/wii-party-home/actions/runs/49704689850) |
| v0.78 documentation closeout checkpoint | `c01027f5c3553a86e3d0a577feb8898c3413f7fc` · [exact main CI PASS](https://github.com/UForPel/wii-party-home/actions/runs/49704846373) | [commit](https://github.com/UForPel/wii-party-home/commit/c01027f5c3553a86e3d0a577feb8898c3413f7fc) |
| v0.77 | **Merged** | [PR #83](https://github.com/UForPel/wii-party-home/pull/83) · [merge commit](https://github.com/UForPel/wii-party-home/commit/f14a6deee42627cbb538ac21b0ae4f17658c67f9) |
| Open pull requests | **0** | [all pull requests](https://github.com/UForPel/wii-party-home/pulls) |
| GitHub Pages | **Disabled (`has_pages=false`)** — latest preflight/build/artifact passed; deploy skipped | [v0.81 merge Pages workflow 49711231280](https://github.com/UForPel/wii-party-home/actions/runs/49711231280) · [Settings → Pages](https://github.com/UForPel/wii-party-home/settings/pages) |
| Physical TV / phone play | **Not verified** | [device test checklist](LAN_DEVICE_TEST_CHECKLIST.md) |

**v0.81 cycle baseline:** main `e92b41da7e046760d5953d66ed1cbbdd82fb0530`; exact-main CI [49709909577](https://github.com/UForPel/wii-party-home/actions/runs/49709909577) passed; Pages [49709909535](https://github.com/UForPel/wii-party-home/actions/runs/49709909535) passed preflight/build/artifact and skipped deploy; baseline open PRs 0. The final closeout inventory is 1,321 Actions runs (CI 869, Pages 452; 575 success, 163 failure, 583 cancelled). LAN-01–LAN-12 remain unrun/unverified.

**v0.80 live audit:** audit baseline main `8af9c7151cf330a9dcb3561392e2f0325528c0c9`; exact-main CI [49708389207](https://github.com/UForPel/wii-party-home/actions/runs/49708389207) passed; Pages workflow [49708389220](https://github.com/UForPel/wii-party-home/actions/runs/49708389220) passed preflight/build/artifact and skipped deploy because `has_pages=false`; open PRs at baseline 0; Actions inventory 1,303/1,303 (860 CI, 443 Pages; 562 success, 163 failure, 578 cancelled). LAN-01–LAN-12 remain unrun/unverified. Historical totals are not a health score.

**v0.79 release-gate correction:** `.github/workflows/pages.yml` now builds pull requests and deploys automatically on pushes to `main` (manual `workflow_dispatch` on `main` remains available). The deploy job is still conditional on the repository's Pages environment being enabled; this code change does not enable Pages or prove a public deployment. See [workflow](.github/workflows/pages.yml) and [workflow contract test](server/pages-workflow.node.mjs).

**v0.79 disabled-Pages follow-up:** the first main-push deployment attempt after PR #85 built and uploaded the artifact, but deployment returned `404 Not Found` because repository metadata reports `has_pages=false` ([run 49707555828](https://github.com/UForPel/wii-party-home/actions/runs/49707555828)). The workflow now checks `has_pages` first and skips only the deploy job while Pages is disabled; once the owner enables Pages, main pushes will deploy automatically. This preflight does not suppress deployment errors when Pages is enabled.

The v0.77 Pages artifact build/upload passed ([run 49700388537](https://github.com/UForPel/wii-party-home/actions/runs/49700388537), artifact `16955057391`), but deployment was skipped because repository metadata reports `has_pages=false`. Artifact creation is not a live website.

**Operating records:** [Project status](docs/PROJECT_STATUS.md) · [Session log](docs/SESSION_LOG.md) · [Roadmap](docs/ROADMAP.md) · [Buttons and actions](docs/BUTTONS_AND_ACTIONS.md) · [Decisions](docs/DECISIONS.md) · [Operating rules](docs/OPERATING_RULES.md) · [Project memory](docs/PROJECT_MEMORY.md) · [Reference guide](docs/REFERENCE_GUIDE.md) · [Improvement loop](docs/IMPROVEMENT_LOOP.md)

---

## v0.43 merged — 2026-12-14
- PR #49 merged as `7934e5297314b7c7657ae0d5c9ac73370efb5473`; main now points to this merge commit.
- Passing PR-head exact CI: `49197948919` on `b58643d78108ff1fb58be5e6e6b835a70533f0f6` (build, Vitest 14/14 files + 101/101 tests, Node 92/92 tests).
- Passing PR-head Pages workflow `49197948949`: build/artifact upload succeeded; deploy skipped because `has_pages=false`.
- Post-merge main CI `49198055154` is still running at the time of this record. Do not call it successful until its final conclusion is checked.
- Live Pages deployment and physical-device validation remain unverified.

## v0.43 verification update — 2026-12-14
- Verified code HEAD: `8568f3b4bd8999a4799ae6b970c1483ae935738f`.
- Exact-head CI run `49197753176`: build passed; Vitest 14/14 files and 101/101 tests passed; Node integration 92/92 passed. The real `server/lan-host.mjs` child-process restart test passed.
- UI test: first TV applied-state acknowledgement is deliberately dropped; TV transport reconnects; the server replays identical revision/eventId/payload; the replacement socket re-acknowledges and the rendered state remains unchanged.
- OS-process test: five-second TV acknowledgement timeout leaves `pendingDelivery` durable; graceful SIGTERM exits with code 0; second host process on the same checkpoint directory retries the same event. Controller acknowledgement attempts are rejected; reconnect advances server generation; the old socket is closed; a valid action from generation 3 is recorded by the server reducer.
- Schema-v2 bowling data, opaque unknown-game payload, and append-only restore-history bytes remained unchanged. Existing schema-v1 legacy-byte and copy-only migration backup tests passed in the same CI run.
- Pages workflow `49197753188`: build and Pages artifact upload succeeded; deploy was skipped because repository metadata reports `has_pages=false`. No live Pages deployment or physical-device validation is claimed.
- Earlier CI attempts exposed test-fixture issues (incorrect UI assertion/state reset, missing socket-close helper, serialized recovery replay expectations, and an invalid reducer action). Each was corrected before the passing exact-head run. No production data or migration policy was changed.

## Latest development — v0.43 TV replay and process recovery
- Baseline: `3b70d0b6208018f3cc803ed809996a3045eca8f4`; v0.42 runtime merge: `1160db5db8c7534266897da5fe5605fd69ad85b1`; v0.42 post-merge CI: `49188835886`.
- UI fake-socket coverage forces a dropped first TV acknowledgement, closes the TV transport, allows `LanClient` to reconnect, and has the fake host replay the identical revision/eventId/payload. The replacement socket re-acknowledges it while the rendered state remains unchanged.
- The real `server/lan-host.mjs` child-process test verifies TV acknowledgement timeout leaves `pendingDelivery` durable, SIGTERM exits cleanly, the next process on the same checkpoint directory retries the event, controller-role acknowledgement attempts are rejected, and a controller reconnect receives a higher server-owned session generation.
- The prior disconnected controller socket is closed and cannot submit an action; the new generation is recorded by the authoritative reducer. Schema-v2 bowling data, unknown-game payload, and append-only restore-history bytes remain protected; schema-v1/copy-only migration regression tests remain in place.
- Current v0.43 exact-head CI, PR, merge, and post-merge evidence will be recorded after final validation. Repository `has_pages=false`; live Pages and physical-device validation remain unverified.

# Wii Party Home

## Latest development — v0.42 TV-acknowledged durable replay complete
- Runtime PR [#47](https://github.com/UForPel/wii-party-home/pull/47) merged as `1160db5db8c7534266897da5fe5605fd69ad85b1`.
- Exact PR HEAD `d2dfcffe8254dc7989bed5e8fbd6858379f66d5f` passed [CI 49188739571](https://github.com/UForPel/wii-party-home/actions/runs/49188739571): production build, Vitest 14 files / 100 tests, Node 92/92. The initial exact-head run [49188629125](https://github.com/UForPel/wii-party-home/actions/runs/49188629125) exposed a missing controller replay acknowledgement after TV-confirmed recovery; the controller socket is now acknowledged only after the TV ack.
- Post-merge main CI [49188835886](https://github.com/UForPel/wii-party-home/actions/runs/49188835886) passed on the exact merge SHA with Vitest 14 files / 100 tests and Node 92/92.
- Pattern Recall now persists `pendingDelivery` before broadcast and clears it only after a TV member acknowledges the exact `revision` and `appliedEventId`. Mismatched acknowledgements leave it durable; later actions are blocked until delivery is acknowledged. Controller completion acknowledgement follows TV confirmation.
- Unknown schema-v2 game payloads remain opaque and checksum-protected. The `spawn`-based real-process test launches `server/lan-host.mjs` twice against the exact same temporary checkpoint directory, verifies restart delivery, mismatch rejection, duplicate event ID non-reapplication, unknown-game/bowling preservation, and byte-identical binary restore-history. UI fake-socket, in-process protocol, and OS-process tests remain separate.
- PR Pages artifact build [49188739617](https://github.com/UForPel/wii-party-home/actions/runs/49188739617) passed; deploy job skipped because `has_pages=false`. Live Pages and physical-device testing remain unverified. Free/local-only operation and schema-v1/copy-only migration protections remain in force.

## v0.42 start-of-cycle verification audit (2026-12-14)
- Rechecked main `cfa0cf6dcd5be0eacda3af7c765a89698164c07c`; exact-head CI [49185485628](https://github.com/UForPel/wii-party-home/actions/runs/49185485628) passed install, production build, and tests. PRs #44/#45 and post-merge CI [49185016612](https://github.com/UForPel/wii-party-home/actions/runs/49185016612) / [49185290867](https://github.com/UForPel/wii-party-home/actions/runs/49185290867) are merged/passing.
- Full Actions audit: 666 runs / 7 pages (275 success, 99 failure, 292 cancelled; 186 push, 480 pull_request). These are historical totals, not current main failures. Open PRs: 0 at audit.
- **Important test-boundary finding:** `server/pattern-recall-outbox.node.mjs` covers durable outbox restart/replay by constructing a second store/registry/WebSocket server in the same Node test process; it does not spawn a second OS host process. The actual child-process restart suite in `server/lan-host.node.mjs` covers the earlier registry/bowling credential/session path, not the schema-v2 Pattern Recall pending outbox path.
- The current outbox restart test observes a recovered committed state and controller replay acknowledgement; it does not establish a TV-side matching `revision` + `appliedEventId` acknowledgement gate before clearing the durable pending action. A schema-v2 unknown-game payload preservation assertion is also not evidenced by the inspected checkpoint tests. Restore-history fixture byte equality is covered in the in-process outbox test, but must be repeated across the real child-process boundary.
- No v0.42 implementation is claimed in this audit-only documentation change. Next code gate: add a child-process test that seeds a durable unacknowledged schema-v2 action, starts/stops/restarts `server/lan-host.mjs` against the exact same temporary directory, captures credentials only in memory, verifies TV acknowledgement gating, one-time delivery, duplicate suppression, stale-session rejection, unknown-game payload preservation, and restore-history byte identity. Keep UI fake-socket, in-process protocol, and OS-process tests distinct.
- Repository metadata reports `has_pages=false`; live Pages deployment and physical-device validation remain unverified.


## Latest development — v0.41 LAN host restart recovery
- PR [#44](https://github.com/UForPel/wii-party-home/pull/44) merged as `3e138a11a6980d48d0695ad8fa16ccc64ec35cac`.
- Exact PR-head CI [49184918601](https://github.com/UForPel/wii-party-home/actions/runs/49184918601) and post-merge main CI [49185016612](https://github.com/UForPel/wii-party-home/actions/runs/49185016612) passed: npm ci, production build, and full test suite.
- Actual LAN host process restart reuses the same temporary checkpoint directory. Tests verify old TV credential rejection, new credential authentication, restored bowling state and revision, controller identity/player-slot restoration, monotonic session generation, and closed-room rejection.
- The host bootstrap credential is captured only in memory by the integration harness; child logs are not retained or printed. UI fake-socket tests remain separate from real host-process tests.
- Session generation is now an optional participant field in the existing schema-v1 registry snapshot. Legacy snapshots without the field remain accepted. Checkpoint migration/byte-preservation code, schema-v2 game payload handling, and append-only restore-history code were not changed.
- Full Actions audit: 660 runs across 7 pages (268 success, 99 failure, 292 cancelled, 1 in progress at audit time); 182 push and 478 pull_request events. Open PRs: 0.
- Repository metadata reports `has_pages=false`. Artifact upload is not deployment; live Pages and physical PC/NAS/TV/phone validation remain unverified.

## Live project status — 2026-12-14

**Current main:** [live main branch](https://github.com/UForPel/wii-party-home/tree/main) · [main CI history](https://github.com/UForPel/wii-party-home/actions/workflows/ci.yml?query=branch%3Amain) · latest feature post-merge CI: [49183948133](https://github.com/UForPel/wii-party-home/actions/runs/49183948133) on `0150ad6b46d1a0500dc3c4614becd4d2aba165f1`.

| Area | Current state | Evidence / next gate |
|---|---|---|
| Bowling game and score authority | Complete | Existing build and regression suite |
| Pattern Recall engine and LAN protocol | Complete | v0.35 PR #34 merged; [post-merge CI](https://github.com/UForPel/wii-party-home/actions/runs/49165818533) |
| Explicit controller identity assignment | Complete | TV-owned slots, turn authorization, reconnect and host restart replay |
| v0.36 assignment lifecycle | Merged and verified | [PR #36](https://github.com/UForPel/wii-party-home/pull/36) · [main CI](https://github.com/UForPel/wii-party-home/actions/runs/49173999504) |
| Pattern Recall quick join | v0.37 merged and verified | [PR #37](https://github.com/UForPel/wii-party-home/pull/37) · [post-merge CI](https://github.com/UForPel/wii-party-home/actions/runs/49174883204) |
| LAN origin discovery + offline QR | v0.38 merged and verified | [PR #38](https://github.com/UForPel/wii-party-home/pull/38) · [post-merge CI](https://github.com/UForPel/wii-party-home/actions/runs/49178179659) |
| Read-only LAN connection diagnostics | v0.39 diagnostics + v0.40 real-host integration merged | [PR #40](https://github.com/UForPel/wii-party-home/pull/40) · [PR #41](https://github.com/UForPel/wii-party-home/pull/41) · [PR #42](https://github.com/UForPel/wii-party-home/pull/42) · [PR #43](https://github.com/UForPel/wii-party-home/pull/43) · [post-merge CI](https://github.com/UForPel/wii-party-home/actions/runs/49183948133) |
| Weighted acceptance progress | 90 / 100 | [PROJECT_PROGRESS.json](docs/PROJECT_PROGRESS.json); 90% is not physical-release readiness |
| GitHub Pages live site | Blocked | Repository metadata: `has_pages=false`; artifact upload is not deployment |
| PC/NAS + TV + two-phone LAN test | Unverified | [Owner-run checklist](LAN_DEVICE_TEST_CHECKLIST.md) |

### Live operations

- [Main branch](https://github.com/UForPel/wii-party-home/tree/main) · [Open pull requests](https://github.com/UForPel/wii-party-home/pulls) · [All Actions](https://github.com/UForPel/wii-party-home/actions)
- [v0.40 real-host diagnostics PR #43](https://github.com/UForPel/wii-party-home/pull/43) · [post-merge main CI 49183948133](https://github.com/UForPel/wii-party-home/actions/runs/49183948133) · Open PRs: 0
- Full Actions audit: 653 unique runs across seven pages — 263 success, 99 failure, 291 cancelled (179 push / 474 pull_request). These are historical run conclusions, not current failing checks.

### v0.36 final verification

- PR [#36](https://github.com/UForPel/wii-party-home/pull/36) merged as `9b1f323dd02968e00fdae51ac3d3749414d59161`; Issue #35 closed. Open PR count: 0.
- Exact PR HEAD `4bb23678e26c52b6c677cd2f0ff3a6beea0a7e00` passed [CI 49173915972](https://github.com/UForPel/wii-party-home/actions/runs/49173915972); post-merge main HEAD passed [CI 49173999504](https://github.com/UForPel/wii-party-home/actions/runs/49173999504): build, 12 Vitest files / 77 tests, Node 83/83.
- [Pages artifact run 49173916015](https://github.com/UForPel/wii-party-home/actions/runs/49173916015) succeeded; deploy job skipped because `has_pages=false`. No live site is claimed.
- Physical PC/NAS/TV/two-phone testing remains unverified.

### Current v0.36 implementation

- PR [#36](https://github.com/UForPel/wii-party-home/pull/36) exact HEAD `7864b50326d241223c79791b2877655eb09f700e` passed [CI 49173767973](https://github.com/UForPel/wii-party-home/actions/runs/49173767973): build, 77/77 Vitest, Node 83/83.
- [Pages artifact run 49173767981](https://github.com/UForPel/wii-party-home/actions/runs/49173767981) uploaded artifact `16701640647`; deploy skipped because Pages is disabled.

- TV can explicitly reassign an identity to an unoccupied player slot or release its assignment.
- A disconnected known identity can be released; a newly reset browser identity appears as unassigned and requires deliberate TV assignment.
- Assignment changes update only mapping metadata; game revision, processed event ledger, bowling data, and append-only restore history remain unchanged.
- v0.36 exact-head CI, PR review, and post-merge CI passed. Live Pages and physical-device compatibility remain separate gates.



## Latest development — v0.39 complete
- PR [#40](https://github.com/UForPel/wii-party-home/pull/40) merged as `208ee4c6cd8b08b2369293fb1e2ad630dbe24b48`; current main CI [49181091776](https://github.com/UForPel/wii-party-home/actions/runs/49181091776) passed on the exact merge SHA. Open PRs: 0.
- Exact PR HEAD `e808b7c33f8e3d57e6be21860a40fce29dbd7e5d` passed [CI 49181008405](https://github.com/UForPel/wii-party-home/actions/runs/49181008405): build, Vitest 14 files / 94 tests, Node 88/88.
- Phone controller now probes only same-origin read-only `GET /api/lan-info`, compares its exact current origin with host-reported allowlisted origins, and lists only host-reported shareable local interfaces. It does not scan, infer addresses, or call an external service.
- Diagnostics distinguish stale/closed invites, malformed codes, duplicate browser-profile identity, full room, unavailable host HTTP endpoint, unlisted origin, WebSocket upgrade/reachability failure, and a room restored after host restart. Controller join acknowledgement reports only the recovery state; it does not add credentials or checkpoint internals.
- Real WebSocket tests cover restored room join after host restart and verify no TV credential or seen-event ledger is sent to the controller. Existing Origin rejection, stale-room close, identity/session, revision, and reconnect tests remain.
- Pages artifact [16703089686](https://github.com/UForPel/wii-party-home/actions/runs/49181008410) uploaded (100,836 bytes); deployment skipped because `has_pages=false`. Physical PC/NAS/TV/two-phone validation remains unverified.
- No schema migration or change to schema-v1 bytes, schema-v2 bowling data, or append-only restore history.



## v0.39 origin parsing hardening — PR #42
- PR [#42](https://github.com/UForPel/wii-party-home/pull/42) merged as `8d4c8c19661746e452111f2a1d8f609f17724658`; exact PR HEAD `d0c9884055468fcce9cfb4eb54d3b02e7f2f1971` passed [CI 49182019446](https://github.com/UForPel/wii-party-home/actions/runs/49182019446).
- Post-merge main CI [49182084740](https://github.com/UForPel/wii-party-home/actions/runs/49182084740) passed on the exact merge SHA: build, Vitest 14 files / 99 tests, Node 88/88.
- Server-reported LAN origin metadata is parsed entry-by-entry. Malformed, non-canonical, path-bearing, duplicate, or incomplete entries are ignored without discarding valid host-reported interfaces. TV and phone use the same parser.
- Pages artifact [16704830660](https://github.com/UForPel/wii-party-home/actions/runs/49182019427) uploaded (101,502 bytes); deploy skipped because `has_pages=false`. Live Pages and physical-device tests remain unverified.

### Operating records

- [Project status](docs/PROJECT_STATUS.md) · [Roadmap](docs/ROADMAP.md) · [Next actions and copyable prompt](docs/BUTTONS_AND_ACTIONS.md)
- [Project memory](docs/PROJECT_MEMORY.md) · [Operating rules](docs/OPERATING_RULES.md) · [Decisions](docs/DECISIONS.md) · [Session log](docs/SESSION_LOG.md)
- [Reference guide](docs/REFERENCE_GUIDE.md) · [Auditable improvement loop](docs/IMPROVEMENT_LOOP.md)

## Latest development — v0.37 complete
- PR [#37](https://github.com/UForPel/wii-party-home/pull/37) merged as `c0b6c2dec00ec7f0c5dd6704dded6919a0402972`.
- Exact PR HEAD `ef5c2415b3123b1f976becb5291e897649e5acf7` passed [CI 49174812779](https://github.com/UForPel/wii-party-home/actions/runs/49174812779): production build, 12 Vitest files / 77 tests, Node 83/83.
- Post-merge main CI [49174883204](https://github.com/UForPel/wii-party-home/actions/runs/49174883204) passed on the exact merge commit with the same test totals.
- Pattern Recall TV controller link now carries the active room code. Opening that invite on a phone preselects Wi-Fi LAN mode, fills the code, and connects automatically. Invalid room query values are ignored.
- TV-owned explicit player assignment remains required; room code is only a pairing hint, not authentication. Server authority, session identity, revision/event IDs, and outbox behavior are unchanged.
- Pages PR artifact run [49174812809](https://github.com/UForPel/wii-party-home/actions/runs/49174812809) uploaded artifact `16701682345` (89,345 bytes; SHA-256 `1ed07cd772143d19f4ed9d8417e7fe93c04fcdeb52b660a41807c7037e4d3bdb`). Deploy job skipped because `has_pages=false`.
- Physical PC/NAS/TV/two-phone testing remains unverified. A QR-based handoff and reliable local-host address presentation remain future UX opportunities.

## Latest development — v0.39 complete
- PR [#40](https://github.com/UForPel/wii-party-home/pull/40) merged as `208ee4c6cd8b08b2369293fb1e2ad630dbe24b48`; exact PR-head CI [49181008405](https://github.com/UForPel/wii-party-home/actions/runs/49181008405) and post-merge main CI [49181091776](https://github.com/UForPel/wii-party-home/actions/runs/49181091776) passed.
- The phone displays read-only LAN diagnostics from same-origin `/api/lan-info`, comparing exact current browser origin against host-reported shareable origins and interface labels. It distinguishes probe failure, origin mismatch, WebSocket reconnect/upgrade, stale/closed room, duplicate controller, room full, and restored-room recovery.
- The server exposes only coarse restored status to the controller join acknowledgement; no TV credential, checkpoint contents, roster, event IDs, or session secrets are included.
- Pages artifact [16703089686](https://github.com/UForPel/wii-party-home/actions/runs/49181008410) uploaded; deployment skipped because `has_pages=false`. Physical-device testing remains unverified.

## Latest development — v0.38 complete
- PR [#38](https://github.com/UForPel/wii-party-home/pull/38) merged as `152f08522548ac1690f1c3087e03dd3b9073b48a`.
- Exact PR-head CI [49178101931](https://github.com/UForPel/wii-party-home/actions/runs/49178101931) passed: build, Vitest 13/13 files / 83 tests, Node 87/87. Follow-up [PR #39](https://github.com/UForPel/wii-party-home/pull/39) adds a UI test for QR-renderer-unavailable fallback; exact-head CI [49178741221](https://github.com/UForPel/wii-party-home/actions/runs/49178741221) and post-merge main CI [49178798285](https://github.com/UForPel/wii-party-home/actions/runs/49178798285) passed with Vitest 84/84 and Node 87/87.
- The LAN host discovers its own non-internal RFC1918 IPv4 interface addresses, adds exact origins to the default WebSocket allowlist, prints interface labels, and exposes read-only `/api/lan-info` without secrets.
- Pattern Recall generates QR SVG locally from an explicitly selected allowlisted local origin and validated room code. No external QR service, CDN, API, or paid dependency. Invalid/public/loopback origins and malformed invites are rejected; manual fallback remains.
- Explicit room close invalidates stale controller invites. Existing TV credential, player assignment, server authority, session/revision/event/outbox and checkpoint protections remain.
- Pages artifact [16701934307](https://github.com/UForPel/wii-party-home/actions/runs/49178101926) uploaded; deploy skipped because `has_pages=false`. Physical device testing remains unverified.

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

See [docs/LAN_HOST.md](docs/LAN_HOST.md) for the prototype protocol and limitations. See [docs/REFERENCE_GUIDE.md](docs/REFERENCE_GUIDE.md) for browser, accessibility, WebSocket security, testing, and delivery references. The current product roadmap prioritizes a complete bowling score grid and presentation before adding more games. The TV and phone browser screens are integrated with the LAN relay. The TV displays participants and connection state, assigns player slots, validates turns through the LAN host, and synchronizes game state to controllers. Controllers reconnect using an anonymous browser-profile ID. The optional LAN host atomically checkpoints room participants, player slots, game state, event deduplication, and an in-flight roll to local disk; a restart restores them when the checkpoint is valid. Local QR pairing is implemented for Pattern Recall; TLS and physical device testing are not complete. Do not expose the unauthenticated prototype port to the public internet.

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
- [Next development handoff and copyable prompt](docs/BUTTONS_AND_ACTIONS.md).


## Latest development — v0.39 TV-side LAN diagnostics complete
- PR [#41](https://github.com/UForPel/wii-party-home/pull/41) merged as `8e582ccde99220801033dcceb05d31265111fb6a`; open PRs: 0.
- Exact PR HEAD `84d1fddb11ba17415f4c6ee4071ecae6f0a36d76` passed [CI 49181665077](https://github.com/UForPel/wii-party-home/actions/runs/49181665077): build, 14 Vitest files / 97 tests, Node 88/88. Post-merge main CI [49181720101](https://github.com/UForPel/wii-party-home/actions/runs/49181720101) passed on the exact merge commit with the same totals.
- TV diagnostics query only same-origin read-only `GET /api/lan-info`, compare the exact TV browser origin with host-reported allowlisted origins, and display server-reported shareable interface labels. They distinguish an unavailable HTTP probe, unlisted current origin, WebSocket reconnect/upgrade failure, and rotated TV bootstrap credential; the credential value is never rendered.
- The first PR CI [49181506379](https://github.com/UForPel/wii-party-home/actions/runs/49181506379) exposed test pollution: newly created TV room state remained in localStorage and contaminated later UI cases. The test teardown now calls `clearSavedTvRoomCode()`; final exact-head CI passed.
- Pages artifact [16704172345](https://github.com/UForPel/wii-party-home/actions/runs/49181665195) uploaded (101,171 bytes; SHA-256 `4118d2e8ace04641fc67261ad427500c5cc99299ec1be39f20ac8384a2bbb6ba`). Deploy job skipped because repository `has_pages=false`; live Pages remains unverified.
- Real WebSocket host-restart/rejoin integration coverage remains separate from the new TV UI fake-socket tests. Physical PC/NAS/TV/two-phone testing remains unverified.
- Preserved room-code-as-pairing-only semantics, TV host credential, explicit player assignment, server authority, identity/session, revision/event ID/outbox, schema-v1 byte preservation, schema-v2 bowling data, and append-only restore history.


## Latest development — v0.40 real LAN host diagnostics integration
- Current feature merge: PR [#43](https://github.com/UForPel/wii-party-home/pull/43) merged as `0150ad6b46d1a0500dc3c4614becd4d2aba165f1`; open PRs: 0.
- Exact PR HEAD `2718a59409eace5e93abe429b34d327c5a56396b` passed [CI 49183863555](https://github.com/UForPel/wii-party-home/actions/runs/49183863555): production build, Vitest 14 files / 99 tests, Node 90/90. Post-merge main [CI 49183948133](https://github.com/UForPel/wii-party-home/actions/runs/49183948133) passed on the exact merge SHA with the same totals.
- New `server/lan-host.node.mjs` starts the actual LAN host process on loopback with a temporary port and temporary data directory. It tests the real `GET /api/lan-info` response, no-store/nosniff headers, exact host-reported origin shape, and absence of TV credential, checkpoint, participant/controller identity/session, event ID, and outbox fields.
- The same real process test verifies the exact configured WebSocket Origin succeeds while unlisted and absent Origins are rejected. Existing UI fake-WebSocket tests remain separate; existing lower-level real WebSocket/RoomRegistry protocol tests remain separate too.
- The first two exact-head attempts exposed test-source syntax mistakes (over-escaped regular expressions). CI logs identified them; assertions now use a content-type string check and the platform URL parser. Final exact-head CI passed; no failure was concealed.
- Pages artifact run [49183863573](https://github.com/UForPel/wii-party-home/actions/runs/49183863573) succeeded; deploy job skipped because `has_pages=false`. Live Pages and physical PC/NAS/TV/two-phone validation remain unverified.
- PR #42's defensive origin parser remains in place: malformed entries are discarded individually while valid host-reported origins survive.
- Preserved room-code-as-pairing-only semantics, TV host credential, explicit player assignment, server authority, identity/session, revision/event ID/outbox, schema-v1 byte preservation, schema-v2 bowling data, and append-only restore history. No external API, cloud relay, paid dependency, IP guessing, or network scanning.

- Follow-up PR [#45](https://github.com/UForPel/wii-party-home/pull/45) adds explicit assertions that the actual captured TV credential is absent from /api/lan-info HTTP content and TV/controller/forwarded/ack WebSocket payloads. It merged as `9730af5e6a98aa406bcda113f375c3b27dd47586`; exact-head CI [49185215664](https://github.com/UForPel/wii-party-home/actions/runs/49185215664) and post-merge main CI [49185290867](https://github.com/UForPel/wii-party-home/actions/runs/49185290867) passed.


## v0.78 — verified operations and handoff (documentation-only)
- Live baseline verified 2026-12-16: main `0a8a9c39772db4373e41da2f38c25025a055ebf4`; exact-main CI [49700765480](https://github.com/UForPel/wii-party-home/actions/runs/49700765480) passed; open PRs 0; Pages disabled.
- All nine canonical operating docs are under `docs/`. Full Actions inventory was paginated: 1,263/1,263 records (545 success, 162 failure, 556 cancelled). Historical counts are not a current health score.
- Real TV/phone play remains unverified. The next gameplay slice is gated on a concrete owner-observed LAN playthrough issue; Pages enablement and hardware checks remain owner-run.
- [Copy-ready next development prompt](docs/BUTTONS_AND_ACTIONS.md#copy-ready-next-development-prompt).


## v0.78 verified merge closeout (2026-12-16)
- PR #84 merged from exact reviewed HEAD `227058696e214633eaf62ff092741244adfb1f9c` as main merge SHA `57aaea41f12c10f615ce90e13f92e05cec24717d`.
- Exact PR-head CI `49704607496` passed; Pages artifact build/upload `49704607629` passed. Exact merge-SHA main CI `49704689850` passed.
- PR #84 changed 10 files (+73/-2): README dashboard plus all nine operating records. A final review caught and corrected a stale CI hyperlink before merge; the corrected exact-head CI passed.
- README now identifies the current main SHA and exact-main CI. Open PRs after merge: 0. Repository Pages remains disabled (`has_pages=false`); artifact generation is not live publication. Physical TV/phone LAN play remains unverified.
- No runtime/gameplay code, LAN authority/protocol, score authority, checkpoint/schema, legacy payload, append-only restore history, Reduced Motion, dependencies, paid services, or Pages settings were changed.


- Dashboard semantics clarified: the branch link always opens live main; the displayed v0.78 SHA is explicitly the runtime merge baseline, while the docs closeout checkpoint and its CI are separately identified. No stale SHA is presented as the live branch head.


## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Its first main-push Pages deployment failed with 404 because `has_pages=false` (run `49707555828`); artifact upload had succeeded.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall: metadata preflight and build/artifact succeeded, deploy was skipped because `has_pages=false`.
- Current main is `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone LAN play remain unverified.
- All nine operating documents and README record the diagnosis, decision, recovery, and remaining owner gates. No gameplay/LAN authority, scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.80 live release-gate audit (2026-12-16)
- Verified baseline main: `8af9c7151cf330a9dcb3561392e2f0325528c0c9`; exact-main CI [49708389207](https://github.com/UForPel/wii-party-home/actions/runs/49708389207) passed.
- Main-push Pages workflow [49708389220](https://github.com/UForPel/wii-party-home/actions/runs/49708389220): `pages-status` passed, `build` and `upload-pages-artifact` passed, `deploy` was skipped. Repository metadata is `has_pages=false`; no live Pages deployment or public URL is claimed. Owner gate: enable GitHub Pages in Settings → Pages with GitHub Actions as source, then verify the real deployment URL.
- Open PRs: 0. Full Actions inventory paginated across all pages: 1,303/1,303 unique runs (CI 860, Deploy GitHub Pages 443; push 435, pull_request 868; success 562, failure 163, cancelled 578). These cumulative outcomes are history, not current-main health.
- `LAN_DEVICE_TEST_CHECKLIST.md` was read: LAN-01–LAN-12 have procedures but no actual result entries. Physical TV/phone/LAN behavior remains unverified; no local devices were accessed and no external contacts were made.
- No gameplay/runtime code was changed because no owner-observed LAN failure or player-friction evidence exists. Preserve LAN and score authority, checkpoint/schema compatibility, legacy payloads, append-only restore-history, Reduced Motion, and free/local-only operation.
- Next gate: owner enables Pages and records the real public URL; owner runs LAN-01–LAN-12 on a trusted private LAN and records pass/fail/blocked/not-run. Only then select a gameplay change from a concrete observed issue.


## v0.80 verified merge closeout (2026-12-16)
- PR [#87](https://github.com/UForPel/wii-party-home/pull/87) merged from final reviewed HEAD `258b357468c26c464651db7a2056a93b18c32c0e` as `9ca86df368e70bba499b113cc0030f4e0dddbacf`.
- Exact PR-head CI [49709413060](https://github.com/UForPel/wii-party-home/actions/runs/49709413060) passed: production build, Vitest 19 files / 165 tests, Node integration 98/98. PR Pages workflow [49709412966](https://github.com/UForPel/wii-party-home/actions/runs/49709412966) passed build/artifact and skipped deploy as expected for a pull request.
- Exact merge-SHA main CI [49709588652](https://github.com/UForPel/wii-party-home/actions/runs/49709588652) passed. Main-push Pages workflow [49709588585](https://github.com/UForPel/wii-party-home/actions/runs/49709588585) passed preflight/build/artifact; deploy skipped because repository metadata remains `has_pages=false`.
- Open PRs after merge: 0. Pages public URL: not available / not verified. LAN-01–LAN-12 physical play: not run / unverified.
- Documentation-only change across README and nine canonical operating docs. No gameplay/runtime, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependency, Pages setting, local-device access, or external contact change.


## v0.81 live evidence closeout (2026-12-16)
- Verified main at cycle start: `e92b41da7e046760d5953d66ed1cbbdd82fb0530`; exact-main CI [49709909577](https://github.com/UForPel/wii-party-home/actions/runs/49709909577) passed on that exact SHA (dependency install, production build, and `npm test`).
- Main-push Pages workflow [49709909535](https://github.com/UForPel/wii-party-home/actions/runs/49709909535): Pages preflight passed, build passed, artifact upload passed, deploy skipped. Repository metadata: `has_pages=false`, homepage unset; no public URL or live deployment is verified. Owner must enable Pages in Settings → Pages using GitHub Actions, then verify the actual deployed URL.
- Open PRs: 0. Actions inventory: 1,313/1,313 across 14 pages (CI 865, Pages 448; success 570, failure 163, cancelled 580). These are cumulative historical outcomes, not a current health score.
- LAN checklist review: LAN-01–LAN-12 procedures are present, but every result remains blank. Physical TV + two-phone LAN play is unrun/unverified. No local device access or external contact occurred.
- No runtime/gameplay change is justified by current evidence. Preserve LAN and score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.
- Next owner gates: enable Pages and verify its actual URL; perform LAN-01–LAN-12 on trusted private LAN and record pass/fail/blocked/not-run. Implement a player-facing change only after a concrete observed issue is supplied.


## v0.81 verified merge closeout (2026-12-16)
- Documentation PR [#88](https://github.com/UForPel/wii-party-home/pull/88) merged from exact reviewed HEAD `e009c38fa3a7fd28eca201192706d29c64ede1fe` as `90f5ca8a445c5bd70b86803738b18416bafc99c2`.
- Exact PR-head CI [49711097967](https://github.com/UForPel/wii-party-home/actions/runs/49711097967) passed (dependency install, production build, and `npm test`). PR Pages workflow [49711097966](https://github.com/UForPel/wii-party-home/actions/runs/49711097966) passed preflight/build/artifact; deploy skipped because Pages is disabled.
- Exact merge-SHA post-merge CI [49711231295](https://github.com/UForPel/wii-party-home/actions/runs/49711231295) passed. Main-push Pages workflow [49711231280](https://github.com/UForPel/wii-party-home/actions/runs/49711231280) passed preflight/build/artifact; deploy skipped because repository metadata remains `has_pages=false`.
- Final main: `90f5ca8a445c5bd70b86803738b18416bafc99c2`; open PRs: 0. Actions inventory reconciled to 1,321 runs across 14 pages (CI 869, Pages 452; success 575, failure 163, cancelled 583). Cumulative history only.
- Pages homepage remains unset and no public URL/live deployment is verified. LAN-01–LAN-12 result fields remain blank; physical TV + two-phone play remains unverified.
- Documentation-only changes. No gameplay/runtime, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, Pages settings, local-device access, or external contact changes.

## v0.82 live audit and owner gates (2026-12-16)
- Rechecked current main `21cfc1331ddedb17bdd83bda2c7e8dad963573f8`; exact-main CI [49711669323](https://github.com/UForPel/wii-party-home/actions/runs/49711669323) passed. Main-push Pages workflow [49711669456](https://github.com/UForPel/wii-party-home/actions/runs/49711669456): `pages-status` and `build` passed, artifact upload passed, `deploy` skipped.
- GitHub repository metadata was read live: `has_pages=false`, `homepage=null`. Pages is disabled and no actual public URL exists/is verified. Do not infer a URL from the repository name.
- Open PRs: 0. All Actions pages were fetched: 1,327 runs across 14 pages (CI 872, Pages 455; success 579, failure 163, cancelled 585; push 449, pull_request 878). These are cumulative historical totals, not a health score.
- v0.81 PR [#88](https://github.com/UForPel/wii-party-home/pull/88) is merged: reviewed HEAD `e009c38fa3a7fd28eca201192706d29c64ede1fe`, merge SHA `90f5ca8a445c5bd70b86803738b18416bafc99c2`; exact-head CI [49711097967](https://github.com/UForPel/wii-party-home/actions/runs/49711097967), merge-SHA CI [49711231295](https://github.com/UForPel/wii-party-home/actions/runs/49711231295), and final documentation checkpoint CI [49711502992](https://github.com/UForPel/wii-party-home/actions/runs/49711502992) passed.
- LAN_DEVICE_TEST_CHECKLIST.md was re-read. LAN-01–LAN-12 each has an empty result cell; no owner-supplied device evidence exists. Physical TV + two-phone LAN play remains not run / unverified.
- No runtime/gameplay issue is evidenced. This cycle is a bounded documentation-only audit; preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation. No local device access, external contact, or Pages setting change.
- Next owner gates: enable Pages in Settings → Pages with GitHub Actions and verify the actual deployed URL; execute LAN-01–LAN-12 on a trusted private LAN and record pass/fail/blocked/not-run. Runtime work remains gated on a concrete observed issue.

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
