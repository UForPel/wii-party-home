

## v0.81 verified merge closeout (2026-12-16)
- Documentation PR [#88](https://github.com/UForPel/wii-party-home/pull/88) merged from exact reviewed HEAD `e009c38fa3a7fd28eca201192706d29c64ede1fe` as `90f5ca8a445c5bd70b86803738b18416bafc99c2`.
- Exact PR-head CI [49711097967](https://github.com/UForPel/wii-party-home/actions/runs/49711097967) passed (dependency install, production build, and `npm test`). PR Pages workflow [49711097966](https://github.com/UForPel/wii-party-home/actions/runs/49711097966) passed preflight/build/artifact; deploy skipped because Pages is disabled.
- Exact merge-SHA post-merge CI [49711231295](https://github.com/UForPel/wii-party-home/actions/runs/49711231295) passed. Main-push Pages workflow [49711231280](https://github.com/UForPel/wii-party-home/actions/runs/49711231280) passed preflight/build/artifact; deploy skipped because repository metadata remains `has_pages=false`.
- Final main: `90f5ca8a445c5bd70b86803738b18416bafc99c2`; open PRs: 0. Actions inventory reconciled to 1,321 runs across 14 pages (CI 869, Pages 452; success 575, failure 163, cancelled 583). Cumulative history only.
- Pages homepage remains unset and no public URL/live deployment is verified. LAN-01–LAN-12 result fields remain blank; physical TV + two-phone play remains unverified.
- Documentation-only changes. No gameplay/runtime, LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, Pages settings, local-device access, or external contact changes.


## v0.81 live evidence closeout (2026-12-16)
- Verified main at cycle start: `e92b41da7e046760d5953d66ed1cbbdd82fb0530`; exact-main CI [49709909577](https://github.com/UForPel/wii-party-home/actions/runs/49709909577) passed on that exact SHA (dependency install, production build, and `npm test`).
- Main-push Pages workflow [49709909535](https://github.com/UForPel/wii-party-home/actions/runs/49709909535): Pages preflight passed, build passed, artifact upload passed, deploy skipped. Repository metadata: `has_pages=false`, homepage unset; no public URL or live deployment is verified. Owner must enable Pages in Settings → Pages using GitHub Actions, then verify the actual deployed URL.
- Open PRs: 0. Actions inventory: 1,313/1,313 across 14 pages (CI 865, Pages 448; success 570, failure 163, cancelled 580). These are cumulative historical outcomes, not a current health score.
- LAN checklist review: LAN-01–LAN-12 procedures are present, but every result remains blank. Physical TV + two-phone LAN play is unrun/unverified. No local device access or external contact occurred.
- No runtime/gameplay change is justified by current evidence. Preserve LAN and score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only operation.
- Next owner gates: enable Pages and verify its actual URL; perform LAN-01–LAN-12 on trusted private LAN and record pass/fail/blocked/not-run. Implement a player-facing change only after a concrete observed issue is supplied.
## 2026-12-14 — final state snapshot before documentation follow-up
- Current main at this snapshot: `51db451e9233e0c862541bd9054fa5a84acbe32c`. v0.43 PR #49 was merged at `7934e5297314b7c7657ae0d5c9ac73370efb5473`.
- Passing exact PR-head CI `49197948919`: build, Vitest 14/14 files and 101/101 tests, Node 92/92 tests.
- Pages artifact workflow `49197948949` passed build/upload; deployment skipped because `has_pages=false`.
- The merge-SHA push CI `49198055154` was cancelled by subsequent documentation-only commits. Latest exact-main CI at this snapshot is `49198641484`, still in progress; no post-merge success is claimed yet.
- Full Actions history: 729 runs across 8 pages (303 success, 112 failure, 313 cancelled, 1 in progress).
- Open PRs: 0. Pages disabled. Physical-device validation unverified.

## 2026-12-14 — post-merge CI follow-up
- v0.43 runtime PR #49 remains merged at `7934e5297314b7c7657ae0d5c9ac73370efb5473`.
- PR-head exact CI `49197948919` passed (14 Vitest files / 101 tests, Node 92/92). Pages artifact build `49197948949` passed; deploy skipped because `has_pages=false`.
- The first post-merge CI `49198055154` was cancelled when subsequent documentation-only commits advanced main.
- Latest documentation-updated main: `e26b211c1b0d6e3c8634eb35755d0828c9e08ae4`. Its exact-head push CI `49198408346` remains in progress at this log revision; do not mark post-merge CI complete until its final conclusion is checked.
- Pages and physical-device validation remain unverified.

## 2026-12-14 — v0.43 merged
- PR #49 merged successfully; merge commit/main SHA: `7934e5297314b7c7657ae0d5c9ac73370efb5473`.
- Passing exact PR-head CI: `49197948919` on `b58643d78108ff1fb58be5e6e6b835a70533f0f6`: build success, Vitest 14/14 files and 101/101 tests, Node 92/92 tests.
- Passing Pages artifact workflow: `49197948949`; deploy skipped because repository `has_pages=false`.
- Post-merge CI for merge SHA `7934e5297314b7c7657ae0d5c9ac73370efb5473` is run `49198055154`, still in progress at this log revision.
- Pages and physical-device validation remain unverified.

## 2026-12-14 — v0.43 code verification result
- Passing code HEAD: `8568f3b4bd8999a4799ae6b970c1483ae935738f`.
- Exact-head CI `49197753176`: build success; Vitest 14 files / 101 tests passed; Node 92/92 passed, including the real OS-process pendingDelivery restart test.
- Pages workflow `49197753188`: build + artifact upload success; deploy skipped because `has_pages=false`.
- The UI fake-socket reconnect test proves an intentionally dropped first acknowledgement is resent after transport reconnect on the exact same revision/eventId/payload, with no second visible state transition.
- The real host-process test proves timeout durability, clean SIGTERM exit, same-directory restart replay, TV-only pendingDelivery acknowledgement, controller reconnect generation 2→3, closed stale socket, and a committed generation-3 action.
- Preservation assertions passed for schema-v2 bowling data, opaque unknown-game payload, and byte-identical append-only restore-history. Schema-v1 legacy-byte and copy-only migration tests also passed.
- Test-harness failures encountered during development were fixed and recorded in PR history; the final exact-head run is green. PR #49 and post-merge CI are still pending at this document revision.

## 2026-12-14 — v0.43 TV replay and process recovery
- Baseline rechecked: main `3b70d0b6208018f3cc803ed809996a3045eca8f4`; v0.42 runtime merge `1160db5db8c7534266897da5fe5605fd69ad85b1`; post-merge CI `49188835886`.
- At cycle start: 677 Actions runs across seven pages; 0 open PRs; latest main CI `49189061763` passed; Pages disabled (`has_pages=false`). PR #49 is the current v0.43 implementation review.
- UI fake-socket test now drops the first applied-state acknowledgement, closes the TV transport, lets `LanClient` reconnect, and verifies an identical replay receives a second acknowledgement without changing the visible state.
- Actual OS child-process test adds TV-ack timeout, durable pending marker, graceful SIGTERM exit, same-directory restart replay, controller-role acknowledgement rejection, reconnect generation increment, closed stale-socket rejection, and persistence of the new generation in the authoritative reducer.
- Preservation checks remain for schema-v2 bowling, opaque unknown-game payload, and byte-identical append-only restore-history; schema-v1/copy-only migration tests were not modified.
- Exact-head CI and Pages artifact results, PR merge, and post-merge CI will be appended after final checks. Pages and physical devices remain unverified.

# Session Log

## 2026-12-13 — Initial repository bootstrap
- Confirmed public repository `UForPel/wii-party-home` exists and authenticated account has admin/push permissions.
- Repository default branch is `main`; repository was empty (size 0) at inspection.
- Added initial app scaffold, CI workflow, README, and seven operating documents.
- No local device access, external contact, paid service, secrets, or runtime deployment used.
- Pending evidence: workflow result, Pages configuration/deployment, TV/device compatibility, and playable bowling loop.

## 2026-12-13 — First playable scaffold and improvement governance
- Added React/TypeScript/Vite app shell, responsive TV/controller preview, initial bowling state module, optional motion permission adapter, and 3 unit tests.
- Added bounded, auditable improvement-loop policy and PR template. The loop is not model self-training or unbounded self-modification.
- CI workflow was present; initial exact-head lookup did not establish a successful run.
- No local npm install, tests, hardware test, Pages deployment, WebSocket service, or paid runtime was performed.
- Process improvement: future multi-file changes should use a single tree/commit.

## 2026-12-13 — Ten-frame bowling and split-screen preview
- Rechecked main HEAD `52737a52bf0c49158469eded8a84c4fd7b3118fe`, open PR search (none), and all seven operating documents.
- Exact-head main CI run `49029497031` failed before dependency installation because setup-node npm caching required a lockfile that was absent. Build/tests were skipped. Removed the cache prerequisite; no lockfile was fabricated.
- Implemented ten-frame bowling scoring, strike/spare bonuses, tenth-frame bonus-ball handling, multi-player progression, and expanded deterministic tests.
- Separated TV and controller interfaces; BroadcastChannel is same-device/same-browser-profile preview only, not cross-device multiplayer.
- Added optional motion input, safe feature detection, effect cleanup, and touch fallback.
- Main implementation used one Git tree and one commit; two focused follow-up commits fixed build typing and corrected the perfect-game test expectation.
- First PR CI run exposed a TypeScript narrowing issue and a Vitest/Vite type mismatch; fixed both.
- Second PR CI run confirmed build success and 9/10 tests; remaining assertion expected 200 but correct 10-frame perfect score is 300.
- Final exact-head PR CI run `49031189372` passed: npm install, production build, and all 10 tests.
- PR #1 merged via squash as `2dfd507fae99aa8c6034c9e81e24b197feb2a26f`.
- Main push CI run `49031341269` passed on the merge commit: install, build, and 10/10 tests.
- Local npm install/build/tests were not run because the execution environment could not resolve GitHub/npm hosts; GitHub Actions supplied the verification evidence.
- Pages configuration/deployment, physical TV/device compatibility, and cross-device pairing remain unverified. Available integration did not expose repository-wide Actions listing or Pages settings API.
- No paid services, secrets, local device access, or external contact were used.

## 2026-12-13 — Reproducible npm install and free-network architecture investigation
- Rechecked main HEAD `b3c4be325358353cbdef08bfda30a0cdabef8169`, repository metadata, open PR search (none), exact-main push CI run `49031418852`, and all seven operating documents.
- Confirmed package.json had semver ranges but no committed lockfile; CI used `npm install`, so dependency resolution was not reproducible.
- Opened PR #2 for a temporary lockfile artifact bootstrap; Actions run `49032850533` passed install/build/tests and uploaded a 131,357-byte package-lock artifact. PR #2 was closed without merge after switching to a safer branch-scoped generation workflow.
- Opened PR #3. A temporary `generate-lockfile` job is restricted to the same-repository branch `feat/npm-ci-lockfile-bootstrap`, uses `npm install --package-lock-only --ignore-scripts`, and commits only `package-lock.json` using a narrowly scoped contents:write job. The ordinary verify job remains contents:read.
- Lockfile commit `48e80f75ed4d6a1be2874b5122d689693c8d0fed` succeeded. Bootstrap run `49033014870` completed successfully: lock generation, npm install, build, and tests all passed.
- Changed normal CI to `npm ci` and enabled npm cache after the lockfile exists. Added a GitHub Pages static build/deploy workflow, but the Pages source setting and public deployment are still unverified.
- Official WebRTC guidance confirms that peers need an out-of-band signaling exchange for offer/answer and ICE candidates. QR signaling without a server is possible in principle but is not a good default for TVs lacking cameras or easy two-way data entry.
- Preferred no-cloud design for evaluation: an optional existing PC/NAS on the home LAN serves both static app and WebSocket room coordination; clients join by LAN QR URL. It requires local host availability and browser testing. A Pages-hosted HTTPS app cannot be assumed to connect to a local insecure WebSocket endpoint; mixed-content and secure-context constraints need a prototype before committing.
- GitHub integration exposes no Pages settings or repository-wide Actions listing. Direct Pages API/site checks were not verifiable. No deployment is claimed.
- Tooling did not expose a Git tree lookup endpoint, so this cycle's branch updates used focused contents commits rather than fabricating a base tree SHA. No paid services, secrets, local-device access, or external contact were used.

## 2026-12-13 — Exact-head reproducible CI and Pages boundary
- Lockfile bootstrap PR #3 generated and committed `package-lock.json` (lockfileVersion 3, 131,357 bytes) using Node 22 / npm 10 and `--ignore-scripts`.
- Exact-head PR run `49033308170` passed `npm ci`, production build, and tests.
- Exact-head Pages PR run `49033308171` passed `npm ci`, production build, and Pages artifact upload; deploy was correctly skipped for pull_request.
- Earlier Pages run `49033216783` failed at `actions/configure-pages@v5` with `Get Pages site failed` / `Not Found`, proving the repository has no enabled/configured Pages site available to that action.
- Official `actions/configure-pages` metadata states automatic enablement requires a token other than `GITHUB_TOKEN`; no suitable Pages settings API or extra token is exposed by the connected integration. Do not create/share secrets or claim Pages enabled.
- Revised Pages workflow to build on PR and deploy only via manual workflow_dispatch on main, avoiding repeated PR failures and preventing an unconfigured deployment attempt on merge.
- Updated README and operating docs to use `npm ci`, record the Pages setup requirement, and define the optional PC/NAS LAN WebSocket host as the preferred no-cloud transport experiment.
- Remaining manual step: repository Settings -> Pages -> Source = GitHub Actions, then Actions -> Deploy GitHub Pages -> Run workflow on main. Public URL remains unverified until a successful deployment.

## 2026-12-13 — PR #3 merged and main npm ci verified
- PR #3 merged by squash as `9ea4701b0ab2e9212cb5e7353962f78da247e509`; open PR search returned none.
- Main push CI run `49033466916` completed successfully on the merge commit: `npm ci --no-audit --no-fund`, production build, and tests all passed.
- PR exact-head run `49033408885` passed the same checks. PR Pages build `49033408874` also passed build and artifact upload; deploy was skipped by design on pull_request.
- Actual Pages deployment remains blocked pending repository Settings -> Pages -> Source = GitHub Actions and a manual workflow_dispatch run on main. The initial Pages probe run `49033216783` failed with a missing Pages site; no public URL is claimed.
- Preferred cross-device experiment remains an optional PC/NAS LAN host with app + WebSocket room relay. Not implemented; no device/browser testing performed.
- No paid services, secrets, local-device access, or external contact.
- Process note: GitHub connector exposes create_tree but no operation to retrieve the current base tree SHA. To avoid inventing a tree SHA, final documentation updates used the contents API as focused commits rather than a fabricated tree operation.

## 2026-12-13 — Final documentation-head verification
- Latest docs snapshot before this note: `8353bdc047e4badcb04feb9700bb720d99ca3fce`.
- Main push CI run `49033547141` completed successfully on that exact SHA: `npm ci`, build, and tests passed.
- Open PR search remained empty after PR #3 merge.
- Pages remains intentionally manual-dispatch only until the owner enables GitHub Pages with Source = GitHub Actions. No deployment URL has been fabricated or claimed.


## 2026-12-13 — Pages recheck and optional LAN WebSocket prototype
- Rechecked repository metadata, main HEAD `587843a3cf5a1e1c10ab54866a4484dc2748feb6`, open PR list (0), and the seven operating documents.
- Main exact-head CI run `49033611763` succeeded. The Actions runs collection returned 56 records; none had event `workflow_dispatch` for Pages. The Pages workflow `451581383` is active, but the repository metadata still reports `has_pages: false`.
- Owner reported Pages Source = GitHub Actions. This setting is not confirmed by repository metadata. The connected GitHub integration has no workflow dispatch action (its fetch action is GET-only); therefore no manual deployment could be started from this session. The expected URL `https://uforpel.github.io/wii-party-home/` did not return a verifiable response through the available web check. No `page_url` is claimed.
- Implemented an optional Node.js 22+ PC/NAS host prototype: static `dist` server plus WebSocket `/ws` relay, one TV per room, up to eight controllers, strict room/payload validation, message size/rate limits, and empty-room cleanup.
- Promoted existing lockfile-pinned `ws@8.23.2` to a direct runtime dependency; no new network package version, paid service, secret, or cloud runtime was added.
- Added pure tests for LAN room join/relay/capacity/cleanup and controller touch fallback. Existing BroadcastChannel behavior remains unchanged and same-device/same-browser-profile only.
- LAN browser UI integration, QR pairing, TLS, physical PC/NAS/phone/TV tests, actual sensor permission behavior on devices, reconnect, and latency remain unverified.
- Next: run exact-head CI on this PR; after merge, trigger Pages deployment manually in Actions and verify `page_url` plus public HTTP response.


### PR #4 validation correction
- Exact-head CI for `696bbb072a8e4f2cb6e03694f002c8f35e75b41e`: `npm ci` passed, but TypeScript build failed because `pinsFromTilt` remained imported after the controller switched to the tested `resolveControllerPins` helper.
- Removed the unused import. Re-run exact-head CI before merge; test and Pages build outcomes remain pending.


## 2026-12-13 — LAN relay prototype and exact-head verification
- PR #4 branch head `b054405d2b4225b89ba246704b173ee4bde0fc88`; the PR exact-head CI run `49034852284` passed: `npm ci`, TypeScript/Vite production build, Vitest 3 files / 16 tests, and Node test runner 4/4 room-registry tests.
- PR Pages build run `49034852278` passed `npm ci`, production build, and Pages artifact upload. The deploy job was skipped as expected for `pull_request`.
- CI failures during implementation were fixed and retained in this log: stale unused import after input helper refactor; then Vitest auto-discovered Node's built-in test file. Renamed the Node test file to `.node.mjs` and separated the runner. The final exact-head run is green.
- Motion permission tests cover unavailable API, denied permission, and explicit grant; touch fallback selection is covered independently. These are mocked/unit tests, not real sensor tests.
- LAN relay tests cover valid TV/controller join and roll relay, invalid room/role payloads, duplicate TV rejection, invalid pin counts, eight-controller capacity, and empty-room cleanup.
- No real PC/NAS, phone, or TV was accessed; no cross-device session, latency, TLS, Wi-Fi isolation, or reconnect test is claimed.
- Pages deployment remains unverified: no `workflow_dispatch` run among the 56 runs inspected, repository metadata says `has_pages: false`, and the available GitHub integration exposes only GET for Actions. No `page_url` is available.


## 2026-12-13 — PR #4 merged and main CI verified
- PR #4 `feat: add optional LAN WebSocket host prototype` merged by squash as `0d4ec77297bc34b81cacbb2abd8525868e69a231`.
- Final PR head `7af8db839f61b94b6614379b3f982bd1093b7189` exact-head CI `49034930844` passed. Pages PR build `49034930849` passed artifact upload; deploy skipped because event was `pull_request`.
- Main merge commit CI `49034996943` completed successfully: `npm ci`, build, and tests.
- Test totals on final PR head: Vitest 16/16 (bowling 10, input fallback 3, motion permission 3) plus Node room-registry 4/4.
- LAN host prototype is merged but not yet integrated into browser TV/controller screens. BroadcastChannel remains same-device/same-browser-profile only.
- Pages deployment remains blocked/unverified despite owner-reported source setting: repository API still reports `has_pages: false`; inspected Actions collection has no Pages `workflow_dispatch` run; current GitHub integration offers no dispatch action; no `page_url` or public response was verified.


## 2026-12-13 — PR #5 browser LAN integration
- Rechecked main `fc8c380c689e36d73b70036d967bf3426a953ec3`, open PRs (0 at cycle start), latest Actions (68 runs), and all seven operating documents before implementation.
- PR #5 branch `feat/lan-browser-controller`, final feature-code HEAD `1258e75ffc08ee19e2aa04460351162eedcb80fa`.
- Exact-head PR CI `49036050394` passed `npm ci`, TypeScript/Vite production build, Vitest 4 files / 20 tests, and Node room-registry 5/5 tests (25 tests total).
- PR Pages build `49036050375` passed `npm ci`, production build, and Pages artifact upload. Deploy job skipped as expected for `pull_request`.
- Implemented TV room creation and visible six-character code; phone manual code entry; explicit preview-vs-LAN mode; same-origin WebSocket URL; reconnect with bounded exponential backoff and room rejoin; server acknowledgements; bounded event-ID deduplication in the room and TV UI.
- BroadcastChannel is only used in the explicit same-device preview mode and remains same-device/same-browser-profile only.
- Motion remains opt-in after user action; permission denied/unavailable leaves touch input usable. Existing motion and touch fallback tests remain green.
- Initial CI attempts found TypeScript errors in WebSocket event typings and callback payload typing. Fixed both before the green final exact-head CI. Earlier failed CI/build run IDs `49035947022`, `49036001126` and Pages build runs `49035947011`, `49036001110`; they are superseded by final successful runs above.
- No paid service, API, secret, token, cloud runtime, or physical device access was used. No cross-device hardware session, actual TV browser, local-network firewall, or sensor behavior has been verified.
- Pages deployment remains separately unverified; PR artifact upload is not a deployment.
- Next: physical PC/NAS + phone + TV test on the same trusted LAN; verify real browser reachability, reconnect, touch fallback, and motion permissions.


## 2026-12-13 — PR #5 merged and main verification
- PR #5 merged by squash as `efcdeced935d7021c0d8d176986e3eb8b3427855`; merged feature head was `b6a1c9dd783458a8c506ee24cc3ac2bfa481721b`.
- Final PR exact-head CI `49036149173` passed `npm ci`, build, Vitest 20/20, and Node room-registry 5/5. PR Pages artifact build `49036149189` passed; deploy was correctly skipped for pull_request.
- Main merge commit exact-head CI `49036192310` passed `npm ci`, TypeScript/Vite build, and all tests.
- Main now contains TV room creation/code display, phone manual room-code join, explicit BroadcastChannel preview vs LAN transport modes, reconnect/rejoin, bounded event deduplication and server acknowledgements.
- Remaining unverified: physical PC/NAS startup, phone-to-TV LAN browser compatibility, Wi-Fi/firewall reachability, real motion sensor permissions, latency and reconnect behavior on devices. Do not expose unauthenticated LAN host outside a trusted private network.
- Pages deployment remains separately unverified; PR artifact upload is not a Pages deployment.
- Documentation snapshot `7124409d8b724a85044e80c8cf9c6f946999b4e6` exact-head CI `49036268787` passed; this follow-up corrects stale next-step wording in the operational status.


## 2026-12-13 — LAN participant management implementation
- Rechecked repository metadata, main HEAD `b770ad0a09d9ed80acffa7dc0c01e03a19e1077e`, open PRs (0), latest 79 Actions runs, and all seven operating documents.
- Found the browser LAN flow lacked stable participant identity, TV roster/connection status, host-controlled player assignment, server-side active-turn validation, and controller game-state synchronization.
- Implemented anonymous tab-scoped controller identity, stable participant slot restoration on reconnect, TV-visible participant roster, host-controlled slot assignment, and server-side roll validation.
- Added authoritative TV state sync to controllers; controller reset is no longer accepted. Invalid pin counts, out-of-turn rolls, duplicate event IDs, overlapping pending rolls, malformed game state, and duplicate live identity connections are rejected.
- Kept BroadcastChannel exclusively for the explicit same-device preview. LAN continues to use same-origin WebSocket on the optional trusted private LAN host.
- Added registry tests for identity restoration, live-identity collision, roster disconnect status, slot assignment, turn validation, pin bounds, duplicate/overlapping rolls, host state sync, malformed payloads, capacity and cleanup. Added client tests for stable tab identity and reconnect.
- No paid service, cloud runtime, secret, account, token, local-device access, or external contact was used.
- Physical TV/phone/browser tests, LAN firewall reachability, motion behavior, latency, and server-restart recovery remain unverified. Identity and room state are intentionally in-memory/session-scoped, not durable.
- PR and exact-head CI results are recorded after GitHub Actions completes.


## 2026-12-13 — PR #6 merged: LAN participant management
- PR #6 `feat: manage LAN participants and synchronize game state` merged by squash as `0d2ca2e69ab74c845b905b08e661dae8473881fd`; final feature head `5d3ad39b6c72e67f513af6506531635170f48657`.
- Exact-head PR CI `49037284587` passed: `npm ci`, TypeScript/Vite production build, Vitest 22/22, and Node room-registry tests 9/9 (31 total).
- PR Pages artifact build `49037284626` passed build and artifact upload; deploy was skipped for `pull_request`. This is not a Pages deployment.
- Main merge commit CI `49037367888` passed `npm ci`, production build, and tests on `0d2ca2e69ab74c845b905b08e661dae8473881fd`.
- Two intermediate exact-head attempts failed before final validation: runs `49037089971` / `49037089942` and `49037172568` / `49037172558`. TypeScript reported that the controller action union still included host-only reset. Removed controller reset action; final exact-head PR and Pages builds passed.
- Current main recheck: main HEAD `0d2ca2e69ab74c845b905b08e661dae8473881fd`, open PRs 0, latest Actions listing 86 runs.
- Participant identity is sessionStorage-scoped; reconnect restores the same player slot while the in-memory room exists. Server restart or room removal loses identity mapping, roster, assignments, game state, and deduplication.
- No paid services, secrets, tokens, cloud runtime, local-device access, or external contact. Physical PC/NAS, TV, and phone testing remains unverified.


## 2026-12-13 — LAN host checkpoint recovery implementation (verification pending)
- Rechecked main `c9e264560009dc7cef9a4340d79e2465cb0e90cb`, open PRs (0), all 87 listed Actions runs, and all seven operating documents before implementation.
- Identified the restart-loss boundary: participant IDs/slots, room roster, bowling state, dedupe history, and in-flight roll existed only in the in-memory RoomRegistry; TV room code and controller ID were not retained across browser restart.
- Implemented local schema-v1 checkpoint store with SHA-256 integrity envelope, bounded file size, restrictive file permissions, temporary-file write + fsync + atomic rename, and quarantine of malformed/unsupported/corrupt files.
- RoomRegistry now exports/restores room state, anonymous participant IDs/names/slots, monotonic state revision, last 512 event IDs, and a durable pending-roll outbox. Socket connections are always restored as disconnected.
- Controller IDs and TV room code now persist in browser localStorage. Same-profile simultaneous controller tabs intentionally share an identity and the server rejects the second live connection. Clearing site data loses browser-side IDs/codes.
- Rolls are checkpointed before relay to TV. On restart, a pending roll is replayed and only cleared by a matching monotonic revision + appliedEventId state sync. Stale syncs are rejected; local TV input and host reset use the same revision sequence. Explicit room close removes the checkpoint entry.
- Added Node tests for checkpoint atomicity/mode, missing/malformed/tampered/unsupported checkpoints, participant/game/outbox restore, replay/deduplication, persistence-before-forward, checkpoint write failure, and stale state-sync races.
- BroadcastChannel remains separate and same-device/same-browser-profile only. No paid service, cloud runtime, API key, secret, external contact, or local-device access was used.
- CI/PR/merge evidence and test totals will be appended after exact-head workflows complete. Physical PC/NAS, TV, phone, disk-failure, and real power-loss behavior remain unverified.


## 2026-12-13 — PR #7 merged: LAN host checkpoint and restart recovery
- Rechecked main baseline `c9e264560009dc7cef9a4340d79e2465cb0e90cb`, open PRs (0), all 87 listed Actions runs, and all seven operating documents before implementation.
- PR #7 `feat: recover LAN rooms from local checkpoints` final exact feature HEAD `dd71a32e5b17244bb327fee7ccf36c649c008531`; squash merged as `1be74cd9cb99361041a13d432fffe160de1191eb`.
- Final exact-head PR CI `49039290902` passed `npm ci`, TypeScript/Vite production build, Vitest 24/24, and Node checkpoint/registry tests 18/18 (42 total).
- PR Pages artifact build `49039290927` passed build and artifact upload; deploy was skipped for `pull_request`. This is not a Pages deployment.
- Main merge commit CI `49039370801` passed `npm ci`, production build, and all tests on `1be74cd9cb99361041a13d432fffe160de1191eb`.
- CI defects found and fixed before merge: missing required state revision in host-sync test payloads; FakeSocket close-event typing; explicit-room-close test initially disconnected peers before asserting the server closed them. The final exact-head CI is green.
- Checkpoint schema v1 uses local JSON + SHA-256 integrity, 8 MB cap, restrictive file modes where supported, temp-file write, file fsync, atomic rename, and quarantine for malformed/unsupported/tampered checkpoints.
- Saved state includes room code, anonymous browser-profile participant IDs/names/player slots, bowling state and monotonic revision, last 512 event IDs, and a pending-roll outbox. Live socket connections are always restored as disconnected.
- Roll delivery is checkpoint-before-forward. On restart the TV replays a pending roll and commits it only with the matching next revision and `appliedEventId`. Stale syncs are rejected; storage failures fail closed and avoid an automatic retry storm.
- TV room code and controller identity persist in browser localStorage. Clearing site data loses browser-side identity. One active controller connection per browser profile is supported; a second tab is rejected without an endless reconnect loop.
- Explicit **LAN 방 닫기** removes a room from the checkpoint. Ordinary disconnect and host process restart preserve the room. Corrupt checkpoint warning is scoped to the affected room/startup recovery.
- BroadcastChannel remains a separate same-device/same-browser-profile preview. No paid service, cloud runtime, secret, API key, local-device access, or external contact was used.
- Post-merge recheck: main merge commit `1be74cd9cb99361041a13d432fffe160de1191eb`, open PRs 0, Actions listing 108 runs.
- Still unverified: actual PC/NAS process restart, TV/phone browser reconnect, disk-full/power-loss behavior, LAN reachability, and motion sensor compatibility. GitHub Pages deployment remains unverified; PR artifact build is not deployment.


## 2026-12-13 — LAN checkpoint backup/import and stale-room safety
- Rechecked main `be4f8d276e0705fdbccf4102b67a43f37546bcf6`, open PRs (0), all 109 Actions records (100 + 9), and all seven operating documents.
- Added portable local checkpoint backup format v2 with SHA-256 envelope checksum and nested schema-v1 checkpoint checksum. Verified format-v1 backup envelopes migrate to v2 during read-only preview.
- Added CLI export/preview/import. Export refuses overwrite and source/destination aliasing; preview is read-only; import validates both integrity layers and full registry data before writing, verifies after save, and restores the original checkpoint bytes on post-write failure.
- Added conservative 30-day stale-room pruning for disconnected rooms with no pending roll; legacy rooms lacking activity timestamps are retained. Added participant ID/slot collision and cleanup tests.
- BroadcastChannel remains isolated to same-device/same-browser-profile preview. No paid service, secret, cloud runtime, local device access, or external contact used.
- PR #8 merged by squash as `13b2ed3c2a230cbd2b34297acc9fc6a27f6c6f6b`; final feature HEAD `1b1f2dc712928102072e13bb269599c39acd7ccd`.
- Exact-head PR CI `49040376621` passed: `npm ci`, TypeScript/Vite build, Vitest 24/24, Node checkpoint/registry/backup tests 28/28 (52 total).
- PR Pages artifact build `49040376565` passed build and artifact upload; deployment job was skipped for `pull_request`.
- Main merge CI `49040436809` passed on `13b2ed3c2a230cbd2b34297acc9fc6a27f6c6f6b`. Open PRs after merge: 0; Actions listing after merge: 116 records (100 + 16).
- Hardware restart, browser compatibility, disk-full and power-loss behavior remain unverified; no actual Pages deployment is claimed.


## 2026-12-13 — PR #8 merged and backup/import implementation recorded
- PR #8 `feat: add safe LAN checkpoint backup and restore` merged by squash as `13b2ed3c2a230cbd2b34297acc9fc6a27f6c6f6b`.
- Portable backup v2 uses outer SHA-256 integrity plus the original nested checkpoint SHA-256. Format-v1 backup envelopes migrate in memory to v2 during preview; import revalidates and writes the room schema-v1 snapshot.
- Invalid import files are quarantined as `.rejected-*` when possible; invalid preflight never writes the live checkpoint. Import verifies after write and restores original checkpoint bytes on post-write failure. Export refuses overwrite and uses exclusive creation.
- Stale disconnected rooms older than 30 days are pruned only when there is no pending roll; legacy rooms without timestamps are retained. Slot collisions and simultaneous duplicate/overlapping roll and stale revision races are covered.
- BroadcastChannel remains same-device/same-browser-profile preview only. No paid runtime, Secret, external contact or local-device access was used.
- Exact-head PR CI `49040376621` passed (Vitest 24/24 + Node 28/28 = 52/52). PR Pages artifact build `49040376565` passed; deployment skipped for pull_request. Main merge CI `49040436809` passed on merge commit `13b2ed3c2a230cbd2b34297acc9fc6a27f6c6f6b`.
- Still unverified: physical PC/NAS, TV/phone, real process restart, LAN/firewall, disk-full/power-loss and actual Pages deployment.


## 2026-12-13 — Post-merge operational documentation
- Updated `SESSION_LOG.md`, `PROJECT_STATUS.md`, `ROADMAP.md`, and `BUTTONS_AND_ACTIONS.md` with the PR #8 implementation and CLI operation steps.
- Main merge commit CI `49040436809` passed. Documentation snapshot commit: `1413764c32b742c2b81d80557ddee186ca112bd4`; its exact-head CI is being checked separately.
- Actions listing now contains 117 runs across pages 1 and 2; open PRs remain 0.


## 2026-12-13 — LAN backup preview diagnostics (PR pending)
- Base main rechecked: `b9edca9ee3dc97759c59b495ba823d06e3e4ad98`; open PRs 0; Actions 118 (100 + 18); all seven operating docs re-read.
- Backup preview now reports per-room participant IDs/names/player slots, state revision, concise game state, and any unacknowledged roll (event, participant, slot, pins, acknowledgement state).
- Restore preflight returns structured conflict causes (duplicate room code, participant ID/slot collision, missing pending-roll participant, slot mismatch, pending roll without game state, unsupported schema/checksum) and a v1-to-v2 envelope migration explanation. Preview remains read-only; import still performs its own validation, quarantines invalid source, verifies the write, and rolls back existing checkpoint bytes on post-write failure.
- Tests added for detailed room preview, collision diagnostics, migration report, pending-roll mismatch, and preservation of the existing live checkpoint.
- PR exact-head CI and merge evidence pending. No device access, external contact, paid service, Secret, or BroadcastChannel boundary change.


## 2026-12-13 — PR #9 merged: detailed LAN backup preview
- PR #9 `feat: explain LAN backup contents and restore conflicts` merged by squash as `7383fc32781559314520b54144e3bdc6e6ec7e42`; exact feature HEAD `22531ade73b1330912444cc247efac394e02927d`.
- Preview now lists each room's code, participant ID/name/player slot, state revision, compact game-state summary, and pending-roll event/participant/slot/pins with awaiting-TV-acknowledgement status.
- Structured preflight diagnostics explain duplicate room code, participant ID/slot collision, missing pending-roll participant, slot mismatch, missing game state, checksum and schema errors. Preview is read-only and does not quarantine or mutate files.
- Migration report states v1-to-v2 backup-envelope migration and clarifies nested room checkpoint schema remains v1. Import repeats validation, quarantines invalid files when possible, verifies saved state, and rolls back previous checkpoint bytes on post-write failure.
- Initial exact-head CI `49040942208` failed only because an existing test still expected the old English checksum error text after Korean diagnostics were introduced. Updated the assertion to the stable Korean diagnostic; rerun exact-head CI `49040998561` passed. Vitest 24/24; Node 32/32; total 56/56. Pages artifact build `49040998464` passed; deployment skipped for pull_request.
- Main merge CI `49041040804` queued at this log update. Open PRs: 0. Actions reviewed: 123 (100 + 23).
- Free/local LAN only; no Secrets, paid services, external contact or local-device access. BroadcastChannel boundary unchanged.
- Still unverified: physical PC/NAS + TV + phone restart, actual LAN/firewall/browser behavior, power-loss/disk-full and actual Pages deployment.


## 2026-12-13 — LAN room-selective restore implementation
- Rechecked main at 8ca75411da5441daa02a26d1dacb307a9a3d072d, open PRs 0, Actions 124 (100 + 24), and all seven operating documents.
- Implemented explicit room-code selective restore: selected rooms are added/replaced while unselected live rooms are retained. Read-only restore plan summarizes the change and CLI import is bound to the checkpoint digest observed before confirmation.
- Added append-only SHA-256 hash-chained local restore history (prepared/committed/rolled_back/rollback_failed), fail-closed history integrity validation, byte-for-byte rollback verification, and tests for selection, preservation, conflicts, and failure recovery.
- Existing backup outer/inner checksum validation, v1-to-v2 envelope migration, invalid-backup quarantine, atomic checkpoint writes, and BroadcastChannel same-device boundary remain unchanged.
- Exact-head CI and merge evidence pending. No physical devices, local user files, paid services, Secrets, or external contacts were accessed.


## 2026-12-13 — Selective restore validation correction
- First PR CI exposed a test-only JSONL parsing defect: the test split on the literal backslash-n sequence instead of line breaks. The history implementation itself wrote newline-delimited records correctly. Corrected the test parser.
- Additional safety review changed restore planning to validate the existing checkpoint envelope directly without invoking the startup quarantine path. Invalid existing live checkpoints are now preserved byte-for-byte and block planning.
- Added tests for invalid-live-checkpoint preservation and stale confirmation digest rejection. Latest feature HEAD: 6135b6c98190dca860a21ef11c03f0b19b71d06a; exact-head CI pending.

- Second exact-head CI identified that the history writer escaped the newline delimiter, causing adjacent JSON records to be concatenated. Corrected writer and reader to use actual newline-delimited JSONL records; tests now parse one record per line. A final exact-head run is pending.

## 2026-12-13 — PR #10 merged: room-selective LAN restore
- PR #10 merged by squash as cd8b52792fd19692384f31552fb7cb8b0c478a3e. Final feature HEAD before merge: 2fdf06abf070fc494b2c77ac31ee9442e2d9fdb6.
- Final exact-head PR CI run 49041982270 passed: npm ci, TypeScript/Vite build, Vitest 24/24, Node tests 37/37 (61/61 total). Pages artifact build 49041982144 passed; artifact upload succeeded and deploy was skipped for pull_request.
- Main merge commit CI 49042030443 passed on cd8b52792fd19692384f31552fb7cb8b0c478a3e.
- CI caught a test JSONL parser defect and a history-writer newline-escaping defect. Both were corrected; final exact-head CI passed. Restore planning was hardened to preserve invalid existing checkpoint bytes rather than invoke the startup quarantine path.
- Selective restore replaces/adds only selected room codes and preserves all other live rooms. The read-only plan reports added/replaced/preserved rooms; CLI import binds to the observed live checkpoint SHA-256. Append-only JSONL history is SHA-256 hash-chained; write/verification failure triggers byte-for-byte rollback verification and a distinct rollback_failed record when history remains writable.
- Open PRs after merge: 0. Actions count before final documentation updates: 138. No physical devices, local user files, paid services, Secrets, or external contacts were accessed. Actual Pages deployment and hardware/LAN behavior remain unverified.


## 2026-12-13 — Restore plan/import CLI confirmation binding (PR #11 pending)
- Final review after PR #10 found that the CLI plan command had been documented but not wired, and import did not require the digest from the prior plan. Added the plan CLI output, exposed checkpointDigest, and made import require --confirm-digest with the previously displayed digest (or missing for no checkpoint).
- This binds the human confirmation to the actual preflight snapshot and prevents a checkpoint change between plan and import from being silently accepted. Added a test that verifies the plan digest against exact checkpoint bytes. Exact-head CI pending.


## 2026-12-13 — PR #11 merged: plan-bound restore confirmation
- PR #11 merged by squash as 9f3395ed3371c7d0ddc6fa177cf1cc49b61325ab; feature HEAD d61c366a0e1f03667aa8a2352df87a54b3116964.
- Final exact-head PR CI 49042214686 passed npm ci, TypeScript/Vite build, Vitest and Node test suites; Pages artifact build 49042214712 passed upload and correctly skipped deploy for pull_request.
- Main merge CI 49042258353 passed on 9f3395ed3371c7d0ddc6fa177cf1cc49b61325ab.
- Added the previously missing CLI plan command, exact checkpointDigest output, comma-separated room selection, and mandatory --confirm-digest on import. Import now rejects absent/malformed/stale confirmation instead of silently accepting a newly computed digest. Test verifies plan digest against the exact checkpoint bytes.
- PR #10 selective restore and PR #11 confirmation binding are both merged. Actual Pages deployment and physical LAN/device behavior remain unverified.


## 2026-12-13 — LAN restore history verification and interrupted-operation recovery CLI (PR pending)
- Starting main: 2153eb28fbb8e6b186b215218414d4a8b808141b. Initial open PRs 0; Actions 151 (100 + 51); main CI 49042320611 success. Re-read all seven operating docs.
- Added strict JSONL framing and hash-chain verification, `history` / `history:verify` reporting (latest 100 entries plus total count), transactionId for new restores, and unresolved prepared-operation detection.
- New restores fail closed while prepared work is unresolved. `recover` reports current checkpoint digest against beforeDigest. Explicit `--resolve-unchanged <sequence> --confirm-digest <digest|missing>` appends a reconciliation record only if the checkpoint is byte-for-byte at the pre-restore digest; it does not write checkpoint data.
- Changed/missing checkpoint state is not auto-rolled-back because the history ledger does not contain the prior checkpoint bytes. The CLI provides manual recovery guidance and preserves the unresolved marker until safe resolution. Added tests for detection, import blocking, successful unchanged reconciliation, refusal when bytes changed, and tampered hash history.
- Exact-head tests/CI pending. No local device, external contact, paid service, Secret, cloud runtime, or BroadcastChannel behavior change.

- First exact-head CI `49046425513` caught a malformed-history test fixture that wrote the two-character escape instead of a real JSONL line terminator. Production build succeeded; 2 new recovery tests passed and the malformed-chain assertion exposed the fixture issue. Corrected the fixture to append an actual LF byte; rerun exact-head CI is required.

- A second exact-head CI `49046514226` showed the same fixture still contained a literal escaped delimiter because the first textual replacement did not match the source line. Replaced that line directly with `String.fromCharCode(10)`; the next exact-head CI must confirm the fix.


## 2026-12-13 — PR #12 merged: restore history verification and interrupted-operation recovery
- PR #12 merged by squash as `de2b3868b35fe72725f06984e3e03c5d35bfef08`; feature exact HEAD `1bab8f83e71d47a16e2bc93a43446f019b960af2`.
- Final exact-head PR CI `49046589411` passed: npm ci, TypeScript/Vite build, Vitest 24/24, Node 40/40 (64/64). PR Pages artifact build/upload `49046589404` succeeded; artifact `16647467827` created; deploy step skipped for pull_request.
- Main merge CI `49046645726` passed on `de2b3868b35fe72725f06984e3e03c5d35bfef08`.
- Main after merge: `de2b3868b35fe72725f06984e3e03c5d35bfef08`; open PRs 0; Actions records reviewed 162 (100 + 62). Seven operating documents re-read at this SHA.
- Two intermediate exact-head CI attempts failed on the malformed-history test fixture line ending; the fixture was corrected to use an actual LF byte. Final exact-head CI passed.
- Added history/history:verify commands, strict JSONL and hash-chain verification, transaction IDs, prepared-operation detection and import blocking, read-only recovery diagnosis, and digest-confirmed reconciliation only when checkpoint bytes match beforeDigest. Changed/missing checkpoint state remains manual recovery only; no automatic rollback is attempted without preserved pre-operation bytes.
- No local device access, external contact, paid service, Secret, cloud runtime, or BroadcastChannel scope change. Repository Pages is disabled (`has_pages=false`); actual LAN/device and deployment behavior remain unverified.

## 2026-12-13 — LAN restore history CLI integration and retention hardening (PR pending)
- Starting main rechecked: `e968a52f21692bb02a354de581f3de848c5782d3`; open PRs 0; Actions 166 (100 + 66); latest main CI `49046714920` succeeded. All seven operating documents were re-read.
- Added real child-process integration coverage for `history`, `history:verify`, and `recover`, including unresolved prepared exit codes, exact `--confirm-digest` reconciliation, and proof that checkpoint bytes remain unchanged.
- Improved fail-closed JSONL diagnostics for partial final records, empty/blank/invalid JSONL entries, duplicate/discontinuous sequence values, previousDigest link failures, and recordDigest SHA-256 failures with line/sequence context.
- Adopted permanent append-only retention for the canonical history: no automatic pruning, compaction, in-place rotation, deletion, or sequence reset. Independent backups must retain a separate copy; disk pressure blocks new restores rather than removing audit history.
- Exact-head CI and PR/merge results will be recorded after Actions completes. No local device access, external contact, paid service, Secret, cloud runtime, or BroadcastChannel scope change.

## 2026-12-13 — PR #13 merged: restore history CLI process tests and permanent retention
- PR #13 merged by squash as `22f9fad1040bec59e0683785b001e8cec35615a0`; feature exact HEAD `954116dc68e0ddc824f16681d813175a8d4a1066`.
- Final exact-head CI `49048738605` passed: TypeScript/Vite build, Vitest 24/24, Node 44/44 (68/68). Pages artifact build/upload `49048738604` succeeded; deploy was skipped for pull_request.
- Main merge CI `49048805581` passed on merge SHA `22f9fad1040bec59e0683785b001e8cec35615a0`.
- Added real child-process integration coverage for `history`, `history:verify`, and `recover`, including unresolved prepared exit codes, exact digest-confirmed reconciliation, and proof that checkpoint bytes remain unchanged.
- JSONL diagnostics now distinguish partial final records, empty/blank/invalid entries, duplicate/discontinuous sequences, previousDigest link failures, and recordDigest SHA-256 failures with line/sequence context.
- Canonical restore history retention is append-only for the full checkpoint lineage: no automatic pruning, compaction, in-place rotation, deletion, or sequence reset. Separate archives never replace the canonical ledger.
- Three exact-head CI attempts exposed parser/fixture LF handling and assertion escaping (runs 49048463070, 49048576253, 49048659451); all defects were corrected and the final exact-head and merge CI passed.
- No local-device access, external contact, paid service, Secret, cloud runtime, or BroadcastChannel scope change. Actual PC/NAS/TV/phone testing and Pages deployment remain unverified.


## 2026-12-13 — Gameplay-first roadmap and reference guide (PR pending)
- Rechecked repository metadata, current main `702b3931f764bd1a38d7875209b7b0c4aac8adbc`, open PRs (0), and exact-main push CI `49048952355` (success: npm ci, production build, tests). The seven operating documents and additional improvement/LAN references were reviewed.
- Confirmed PR #13's real child-process history/history:verify/recover tests and permanent append-only JSONL retention are merged; main is green.
- Identified a product-level gap: the TV UI shows player totals/roll counts but lacks a standard per-frame bowling score grid. The core bowling rules and local/LAN input path exist, but this presentation gap makes the first game feel less complete.
- Added `docs/REFERENCE_GUIDE.md` with primary browser, accessibility, WebSocket security, test, and Pages references.
- Added gameplay-first milestones v0.25 (frame score grid and reduced-motion feedback), v0.26 (real-device verification), v0.3 (free/local session reliability), and v1.0 (party collection), each with acceptance gates.
- Updated PROJECT_MEMORY, DECISIONS, OPERATING_RULES, ROADMAP, PROJECT_STATUS, and BUTTONS_AND_ACTIONS to make the product-first direction and next code task durable. README links to the reference guide.
- Next code task: implement a ten-frame score-grid projection from existing `BowlingState`, including strike/spare/open-frame/tenth-frame bonus and cumulative totals; add deterministic tests and responsive TV presentation. Do not create a second scoring engine or alter LAN authority.
- This PR is documentation/governance only; no game code changed. No local device access, external contact, paid service, secret, cloud runtime, or BroadcastChannel scope change. Physical LAN/TV/phone and Pages deployment remain unverified.


## 2026-12-13 — PR #14 merged: gameplay-first roadmap and reference guide
- PR #14 merged by squash as `0773a1ff57c17de4dda770796a9c5e2e5a669b8e`; feature exact HEAD `55b196bad5a3216eb710e64472b00e75197f7680`.
- PR exact-head CI run `49050063651` passed: npm ci, production build, and tests. Pages PR artifact run `49050063657` passed build and artifact upload; deploy was skipped as expected for pull_request.
- Post-merge main push CI run `49050111198` passed on the merge SHA, including npm ci, production build, and npm test.
- Open PR search after merge returned 0. Full Actions run listing was reviewed across 2 pages: 186 total records at the time; older failed/cancelled runs correspond to earlier intermediate commits, while PR #14 exact-head and post-merge main runs passed.
- Added `docs/REFERENCE_GUIDE.md` with stable MDN, W3C, OWASP, Node.js, Vitest, GitHub Actions, and Pages references. Updated README and operating records.
- Roadmap now prioritizes a BowlingState-derived ten-frame score grid, reduced-motion presentation, then real-device LAN verification before new party games. This PR was documentation-only; the next planned PR is gameplay code.
- Repository metadata still reports `has_pages=false`; no public Pages deployment is claimed. Physical PC/NAS + TV + phone, motion permission, LAN recovery, and TV compatibility remain unverified.


## 2026-12-13 — Final documentation-head verification
- After PR #14, appended the merge outcome and next code milestone to PROJECT_STATUS, ROADMAP, and BUTTONS_AND_ACTIONS.
- Final documentation main HEAD: `597582e8ec09168a5d69ced38925ec03b677343d`.
- Exact-head main push CI run `49050165504` completed successfully: npm ci, TypeScript/Vite production build, and npm test all passed.
- Actions history was reviewed across both pages (190 total runs); the latest exact-head run is green. Open PRs: 0.
- Next work remains the v0.25 ten-frame bowling score grid. No game code was changed in this planning/documentation cycle; the product gap is explicit and tracked.


## 2026-12-13 — v0.25 bowling scorecard implementation started
- Revalidated main at `f0c2d40c7c47abd1747d7479514e110e26733d9a`; previous run `49050201036` completed successfully. Rechecked 191 Actions records across two pages, zero open PRs, all seven operating docs, and `REFERENCE_GUIDE.md`.
- Created `feat/bowling-frame-scoreboard` from the exact main SHA.
- Added `src/game/scoreboard.ts` and `scoreboard.test.ts`. The projection delegates all numeric score calculation to existing `scoreRolls` and only formats roll marks/frame display state. Tests cover strike/spare bonuses, open frames, zero-pin notation, tenth-frame spare bonus, perfect game, and active player/frame state.
- Updated `src/ui/App.tsx` and `styles.css`: TV score display is now a semantic ten-frame table per player, with roll marks, settled cumulative scores, total, active turn, game completion, narrow-screen horizontal scrolling, and presentation-only roll animation disabled under reduced-motion preferences.
- Added `src/ui/App.test.tsx` for score table structure and local-roll display regression.
- Attempted local `git clone` + `npm ci` + build/test, but the isolated execution container could not resolve github.com. No local test result is claimed; exact-head GitHub Actions CI and Pages artifact build are the validation gates.
- No LAN host, client, scoring engine, turn validation, checkpoint, restore-history, or BroadcastChannel boundary was changed. No device access or external contact occurred. Physical TV/phone verification remains unverified.
- Pending: inspect PR diff, wait for exact-head CI and Pages artifact build, fix any failures, merge only if checks pass, verify main CI, and record final SHA/results.


## 2026-12-13 — PR #15 merged: v0.25 bowling scorecard
- PR #15 merged by squash; feature HEAD `9199f1a9c2f3a3393babdf7ac7523b9cc60ae720`; merge commit `ca423c0cdee2010e65e6e32b21b35fb1b9fb9036`.
- Exact-head PR CI `49051001877` succeeded: npm ci, production build, and full test suite.
- Exact-head Pages artifact run `49051001866` succeeded: build and upload artifact. Deployment was skipped because this was a pull_request event; this is not a live Pages deployment.
- Post-merge main CI `49051048297` succeeded on the merge commit.
- PR diff reviewed: 9 files, 315 additions, 5 deletions. Open PR search after merge returned 0.
- Added `scoreboard.ts` display projection, unit tests, TV UI regression tests, responsive frame score table, active turn/game-complete status, and reduced-motion-aware decorative ball movement.
- Scoring remains delegated to existing `bowling.ts` `scoreRolls`; no duplicate scoring engine or LAN/backup/restore authority changes.
- Local dependency install was unavailable in the isolated container due DNS/network restrictions; GitHub Actions supplied exact-head successful install/build/test evidence.
- Physical PC/NAS + TV + smartphone testing and live Pages deployment remain unverified.
- Next: v0.26 real-device test checklist and then visual lane/pinfall feedback plus expanded multi-player/final-state UI regression coverage.


## 2026-12-13 — Autonomous improvement and conversation-record policy
- User asked that material conversations about operating principles and self-improvement be recorded in GitHub, and authorized broad autonomous development of this public repository.
- Scope clarified: routine code/documentation/test/CI/PR/merge and free publishing work may proceed autonomously when safeguards pass. Exclusions: local-device access, external contact, and activities involving collection, exposure, or processing of the user's personal/private information or weakening privacy/security protections.
- Recursive improvement is defined as evidence-based improvement to the repeatable workflow, task methods, test quality, efficiency, and handoffs. It is not model self-training or a claim of changing model weights; governance boundaries cannot be silently self-modified.
- Live baseline rechecked: main `f30a50e059c3ceb77763ac0ee055e228fbeab8ac`; repository public; open PRs 0; Actions history 198 runs across two pages. Previously pending docs CI `49051132524` is now completed/successful on the exact main SHA. Three intermediate docs-only runs were cancelled as newer commits superseded them.
- No product code changed in this governance-recording cycle. Physical device testing and live Pages deployment remain unverified; the prior Pages artifact build is not a deployment.
- Improvement opportunity: keep a compact per-cycle quality/effectiveness record (test coverage/result, exact-head CI, failures/retries, repeated manual steps removed, open risks) and avoid creating many serial documentation commits that trigger redundant CI. This policy update is consolidated into one Git commit.


## v0.26 — LAN readiness checklist and bowling presentation (2026-12-13)
- Rechecked main baseline `d0bca6d5ca307c5c11c3e14d6a4224430457fd1e`, repository visibility (public), open PRs (0), Actions history (199 runs across two pages), and all seven operating docs plus `REFERENCE_GUIDE.md` and `IMPROVEMENT_LOOP.md`.
- Implemented `LAN_DEVICE_TEST_CHECKLIST.md`; added UI-only pinfall feedback and expanded `src/ui/App.test.tsx` to cover two-player turn changes, scorecard totals, tenth-frame spare bonus rolls, and completed game state.
- First exact-head CI `49052024399` failed one new UI assertion: the completed-game badge correctly renders `FINAL`, not `FRAME 10 / 10`. Logs also exposed duplicate React keys because pin rack and ball shared the same numeric key. Fixed the assertion to check the final badge and F10 column, and namespaced the pin-rack key. This removed the warning source and made the test assert the actual UI contract.
- Final PR head `1ff1bd22c1691b4b0ccbd7d1cdde7475ef384b79`; exact-head CI `49052145241` passed: `npm ci`, `npm run build`, 6 Vitest files / 33 tests passed, and Node test runner 44/44 passed.
- Pages artifact run `49052145257` passed `npm ci`, build, and `upload-pages-artifact`; deploy was skipped because the event was `pull_request`.
- PR #16 merged. Merge commit `a2545736528f267ef3d5050ac78d27f86d89e9ac`; post-merge main CI `49052191343` passed. Open PR search after merge returned 0.
- No physical devices were accessed. No personal identifiers, external contacts, paid services, or cloud relays were used. `bowling.ts` / `scoreRolls`, LAN authorization, BroadcastChannel scope, checkpoint and append-only JSONL history were not changed.
- Improvement found while reviewing the checklist: a clean room close would invalidate the room before a host-restart recovery test. Corrected LAN-08 to leave the room active and restart the host without pressing the TV's close-room control.
- Remaining unverified: actual PC/NAS + TV + two-phone LAN behavior, host-restart recovery on real hardware, and live Pages deployment. Artifact success is not deployment evidence.


## 2026-12-13 — LAN checklist recovery-step correction
- Follow-up review caught that the initial LAN-08 table row still described closing the room before host restart, which would remove the recovery precondition. Corrected the row to keep the room active while restarting the host and reconnecting via the saved room code. This is a documentation correction only; no device was accessed and no recovery test is claimed.

## 2026-12-13 — v0.27 bowling outcome accessibility and Node 24 Actions
- Revalidated main `9f0a4054a9949779a4b258883b29748fde94dd95`, zero open PRs, and 206 Actions records across three API pages. Reviewed the seven operating documents, reference guide, and improvement loop.
- Added visible, polite-live outcome text for strike, spare, open frame, and tenth-frame bonus rolls. Feedback is derived from the pre-roll `BowlingState` and accepted pin count; it is not used by scoring or LAN/network authority.
- Added UI regressions for the three common frame outcomes and for continued accessible feedback when `prefers-reduced-motion: reduce` is requested. Reduced-motion styling suppresses decorative animation only.
- Confirmed official GitHub guidance: Node.js 20 was removed from Actions on 2026-09-23; Node 24 is the supported JavaScript Action runtime. Verified release metadata and `runs.using: node24` for checkout v5, setup-node v5, and deploy-pages v5. Pages artifact v5 is composite and internally uses upload-artifact v7.0.0 (node24).
- Updated CI/Pages workflow action versions to checkout v5, setup-node v5, upload-pages-artifact v5, and deploy-pages v5. The app build's Node version remains 22; this is distinct from the action runtime.
- PR #17 merged as `4cae1298af4dd2b055f795b7c591ddf734817350` from final feature HEAD `693687165612050efc34328533fc3a48ea2d419e`.
- Exact-head CI `49054748862` passed: `npm ci`, production build, Vitest 6 files / 35 tests, Node test runner 44/44. Pages artifact `49054748196` uploaded artifact `16651435272`; deploy skipped on `pull_request`.
- Post-merge main CI `49054813225` passed. Final Actions history: 215 records across 3 pages (100 + 100 + 15); open PRs: 0.
- Follow-up log inspection found the Node 20 warning nested inside `upload-pages-artifact@v4` -> `upload-artifact@v4.6.2`. Upgraded to `upload-pages-artifact@v5`, verified it pins `upload-artifact@v7.0.0` with `runs.using: node24`, and confirmed the final artifact run has no Node 20 runtime warning. Separate punycode and whatwg-encoding deprecation notices remain.
- Repository metadata reports `has_pages=false`; the PR deploy job was skipped. Live Pages deployment and physical-device compatibility remain unverified.
- No local device, external contact, personal data, paid service, or cloud relay was used.


## 2026-12-13 — v0.27 nested Pages artifact runtime follow-up
- The first passing Pages artifact run 49054582926 exposed a remaining Node.js 20 warning from the nested immutable actions/upload-artifact dependency inside upload-pages-artifact@v4; the wrapper's own composite status did not reveal this by itself.
- Verified upload-pages-artifact@v5 release metadata: it pins actions/upload-artifact@v7.0.0, whose action metadata declares runs.using: node24. Upgraded the Pages workflow to v5 so the entire nested artifact chain uses the supported runtime.
- This follow-up is intentionally included in the same PR; a fresh exact-head CI and artifact run must verify the warning is gone.


## 2026-12-13 — Progress reporting, button reliability, and recursive-improvement evaluation
- User feedback: progress and estimated completion are difficult to understand; readable status and a reliably visible next-development button are required. Chat is not a durable record; GitHub must contain material decisions and handoffs.
- Rechecked public repo UForPel/wii-party-home, default branch main, write/admin permissions. Main: 116ca93529d4350210e453fdbdc49970661fcd6d; open PRs: 0; Actions API total: 217 (latest 100-run page inspected; older pages not fully re-reviewed).
- Latest main push CI 49054979993 succeeded on current main; previous main CI 49054923921 also succeeded. Reviewed all seven operating docs plus REFERENCE_GUIDE and IMPROVEMENT_LOOP under docs/.
- Prior chat answer showed an illustrative 10/10 counter, not a verified metric. Correct v0.27 evidence is 35 Vitest + 44 Node tests (79 total), exact PR CI 49054748862, post-merge CI 49054813225.
- Created issue #18 for v0.28: tenth-frame bonus guidance, keyboard/screen-reader scorecard navigation, and evidence-backed progress dashboard. https://github.com/UForPel/wii-party-home/issues/18.
- Current Pages state was previously reported has_pages=false; no live deployment is claimed. Physical PC/NAS + TV + multi-phone compatibility remains unverified.
- Recursive improvement is useful only if measured: track first-pass exact-head CI rate, recurring failure causes, regression tests added, cycle time, redundant steps removed, unsupported claims, and handoff completeness. It improves project artifacts and methods, not model weights; authorization boundaries remain fixed.
- Next: implement issue #18 on a feature branch; define weighted acceptance criteria before publishing a percentage; sync README, STATUS, ROADMAP, SESSION_LOG, and BUTTONS; verify exact-head CI, artifact, Pages activation/deployment separately, merge, and post-merge main CI.


## 2026-12-13 — v0.28 implementation (Issue #18)
- Started from verified main `f80f4116a4978f9ff9124f803407863b8c62a8f0`; feature branch `feat/v0.28-accessible-bonus-progress`. Reviewed seven operating docs plus REFERENCE_GUIDE.md and IMPROVEMENT_LOOP.md.
- Implemented presentation-only tenth-frame bonus guidance derived from the active player's projected scorecard. Corrected the tenth-frame second-ball feedback so a second strike after a first-ball strike is not mislabeled as a spare. `bowling.ts` and `scoreRolls` remain unchanged.
- Improved scorecard accessibility with a named keyboard-focusable region, ArrowLeft/ArrowRight/Home/End horizontal navigation, instructions, a table caption, current-player semantics, and spoken roll-mark labels.
- Added regression tests for strike/spare bonus paths, consecutive tenth-frame strikes, no guidance before frame 10, keyboard instructions, and accessible table structure.
- Added a weighted 100-point progress model. Current verified completed weight remains 65/100 because v0.28 feature work is still in progress until exact-head CI passes. Planned games, blocked Pages, and unverified device checks count as zero.
- ETA estimate: v0.28 code/CI closeout 1–3 days (medium confidence); first public LAN-ready release 1–2 weeks after code closeout (low confidence), excluding unknown Pages enablement and owner-run hardware scheduling.
- Existing LAN authorization, BroadcastChannel same-device preview, checkpoint and append-only restore history, free/local architecture were not edited. No local devices accessed, no external contact, no paid services.
- Validation at this entry: exact-head CI and Pages artifact not yet run. Do not merge until exact feature-head CI passes and diff confirms invariants.


## 2026-12-13 — v0.28 exact-head validation
- PR [#19](https://github.com/UForPel/wii-party-home/pull/19), feature branch `feat/v0.28-accessible-bonus-progress`; validated feature HEAD `8b8d33dcf01d1bb38a9513dc987a1d8ff62b0763`.
- Exact-head CI [49060627397](https://github.com/UForPel/wii-party-home/actions/runs/49060627397) passed: production build, 7 Vitest files / 44 tests, Node test runner 44/44.
- Pages artifact workflow [49060627362](https://github.com/UForPel/wii-party-home/actions/runs/49060627362) passed and uploaded artifact `16653098290` (82,513 bytes; SHA-256 `8733d7caed2459ccef4af7021d5e64f8c3bd40b712e8027eb9049e14c61a08eb`). Deployment was skipped for pull_request; no live Pages deployment is claimed.
- Initial CI on earlier feature HEAD failed because appended UI test helpers were outside the original describe scope. Logs identified all missing names; helper setup/cleanup was scoped locally and the next exact-head CI passed. A follow-up added screen-reader image roles and explicit tests for the first and second strike bonus deliveries.
- Weighted project progress is 75/100 (7/10 acceptance criteria complete). Additional original games are planned (15 points); Pages deployment remains blocked/not verified (5); physical TV + PC/NAS + two-phone verification remains unverified (5).
- No scoring engine, LAN authority/protocol, BroadcastChannel boundary, checkpoint, append-only restore history, or free/local architecture changes. No local devices or external contacts used; no paid services added.
- Merge and post-merge main CI remain pending at this entry. Physical-device compatibility and live Pages deployment remain unverified.


## 2026-12-13 — Final v0.28 documentation HEAD verification
- After synchronizing the README dashboard, weighted JSON, and operating records, final feature HEAD is `5dffa1c8032acc5a778e68816b6d9c83b8a62292`.
- Exact-head CI [49060791131](https://github.com/UForPel/wii-party-home/actions/runs/49060791131) passed production build, 7 Vitest files / 44 tests, and Node test runner 44/44.
- Pages artifact run [49060791116](https://github.com/UForPel/wii-party-home/actions/runs/49060791116) succeeded; artifact `16654000819` (82,512 bytes; SHA-256 `022903ffdd804f224410b4a497093eb4897b7a22421ac520c363f4035fb46f80`). PR deployment skipped as designed; no live deployment is claimed.
- PR #19 remains open and mergeable at this HEAD. Review confirms no edits to `src/game/bowling.ts`, `src/network/**`, `server/**`, checkpoints, or restore-history files.
- README now exposes the current 75/100 weighted progress dashboard, verified CI/artifact links, outstanding Pages/hardware/game-collection criteria, ETA assumptions, and next action.


## 2026-12-13 — v0.28 closeout
- Merged PR #19 by squash as `966c1e0905e4390890ed0f6c78490c4f7a1b5673`.
- Final PR HEAD `7cce62fa0fb46bf34883558d1f0a66ede86a48a3` exact-head CI `49060891956` passed build + 44 Vitest + 44 Node tests. Pages artifact run `49060892047` uploaded artifact `16653942066`; deployment skipped for PR.
- Post-merge main CI `49060949334` passed on merge commit 966c1e09, including build and both test runners (44 + 44).
- PR #19 closed merged; open PR count 0. Actions API total 251 at post-merge check (subsequent docs commits may add runs).
- Weighted progress 75/100; additional game collection 15 points planned, Pages 5 blocked/not verified, physical devices 5 unverified.
- Created next task [Issue #20 — v0.29 Pattern Recall](https://github.com/UForPel/wii-party-home/issues/20): separate deterministic game engine, accessible color+shape cues, TV/phone UI, local preview first; LAN integration only after explicit boundary review.
- Preserve free/local design, bowling scoring authority, LAN authorization, checkpoint semantics, and append-only restore history. No local-device access, external contact, or paid services.


## 2026-12-13 — v0.29 Pattern Recall implementation
- Rechecked repository metadata and main SHA `3c52c22361acd7f1499bee804272e1d53f77bdbf`; it matched the requested base. Issue #20 was open and open PR count was zero before work.
- Reviewed the seven operating documents plus `REFERENCE_GUIDE.md` and `IMPROVEMENT_LOOP.md`. Confirmed the LAN host remains TV-authoritative with validated player slots, duplicate-event suppression, monotonic state revisions, durable pending-roll checkpoint/outbox, and append-only restore history.
- Created PR #20 on `feat/v0.29-pattern-recall`. Added a separate seeded deterministic Pattern Recall engine with explicit memorize/input/round/game phases, turn ownership, per-position scoring, perfect-sequence bonus, round progression, bounded player/round/sequence sizes, and invalid-action no-ops.
- Added TV presentation and a phone-sized controller view with touch buttons, keyboard 1–4, shape glyphs plus letters and text labels, live status feedback, and reduced-motion CSS. Preview communication is isolated to a new same-device BroadcastChannel; no LAN host/client, checkpoint, revision, dedupe, or restore-history files were edited.
- Added deterministic engine tests, UI tests, and route integration tests. Tests and build have not yet been verified locally or by exact-head CI at this log entry; record the CI result after it runs.
- Repository-wide paginated Actions listing is not exposed by the available GitHub integration. Exact-commit workflow-run lookup is available and will be used for PR HEAD verification; the live Actions page remains linked for the complete history.
- Weighted progress remains 75/100 while the game-collection criterion is in-progress pending exact-head CI. Pages deployment and physical-device verification remain unverified.


## 2026-12-13 — v0.29 exact feature-head verification
- Code-review pass found a controller reconnect edge case: a reloaded controller could reuse a low sequential intent ID that the TV's bounded duplicate cache had already seen. Controller intents now include a per-instance unique ID; the deterministic game engine remains free of ambient randomness.
- Added keyboard-input coverage while reduced motion is requested; essential progress/status text remains present. Removed duplicated README dashboard text found during diff review.
- Exact feature HEAD `eb1fceac8a39210b20076000a6aec54fef76f7a6` passed CI [49077680912](https://github.com/UForPel/wii-party-home/actions/runs/49077680912): `npm ci`, production build, 10 Vitest files / 61 tests, and Node test runner 44/44.
- Pages artifact workflow [49077680940](https://github.com/UForPel/wii-party-home/actions/runs/49077680940) succeeded and uploaded `github-pages` artifact `16660484409` (86,383 bytes; SHA-256 `5479d777b139a3cab6dcebdbffe18a2d2588605507cb7f9a3842cf4e2c6adb17`). Deploy job was skipped for `pull_request`; this is not a live deployment.
- Weighted progress moved from 75/100 to 90/100 after exact-head CI passed. Pages deployment remains blocked/unverified (5 points); physical TV + PC/NAS + multi-phone testing remains unverified (5 points).
- PR #20 remains open for final documentation-head CI and review. No Pattern Recall LAN integration, bowling scoring changes, checkpoint edits, or append-only restore-history edits were made.


## 2026-12-13 — v0.29 merge and main verification
- Merged PR #20 by squash as `f344e6abd9bffcbe1437d51059ff1068d7976446`; Issue #20 is closed as merged and open PR count is 0.
- Final PR HEAD `ca44c1039b9897948be1b31ed6e97c50355562df` exact-head CI 49077838201 passed: `npm ci`, production build, 10 Vitest files / 61 tests, Node 44/44.
- Pages artifact run 49077838192 uploaded artifact 16661041362 (86,358 bytes; SHA-256 `2145e5603900dcd8be2b4d06a119559d744d135d480c6877975dc86152ac1123`). Deploy job skipped for pull_request; live Pages remains unverified.
- Post-merge main CI 49077920107 passed on merge commit f344e6ab: production build, Vitest 61/61, Node 44/44.
- Weighted progress 90/100. Remaining Pages activation/deployment and physical TV + PC/NAS + multi-phone verification are separate unverified gates.
- Pattern Recall remains same-device preview only. Next Issue #21 reviews host authorization, turn ownership, deduplication, revision/state sync, checkpoint/outbox, and recovery before any LAN connection.
- Repository-wide all-pages Actions history could not be enumerated: the available GitHub integration exposes exact-commit workflow-run lookup but no repository-wide paginated Actions listing. Exact PR and main runs above were inspected directly.


## 2026-12-13 — v0.30 Pattern Recall LAN boundary review
- Reconfirmed main base `e89dd6127a2ad5307e5d5908374eef3078ecce14`, Issue #21 open, and zero open PRs. Inspected all 298 Actions runs across three pages: 138 success, 112 cancelled, 48 failure. Latest main run 49078101667 passed on the requested SHA.
- Read seven operating documents, `docs/REFERENCE_GUIDE.md`, `docs/IMPROVEMENT_LOOP.md`, `docs/LAN_HOST.md`, LAN host/registry/checkpoint/client source and existing tests.
- Threat review: TV role is first-join ownership when vacant, not authenticated; room code is pairing not authentication; controller localStorage IDs are client-supplied labels; WebSocket Origin is not checked; plain LAN mode is not TLS. Existing server bounds payload to 1 KiB and 20 messages/second/socket. Controller slot/turn is server-checked; duplicate IDs are retained in a bounded 512-entry cache; one pending roll is checkpointed before forwarding; TV sync requires exact next revision and matching pending event ID.
- Confirmed current LAN registry/checkpoint only accepts bowling-shaped state (`validBowlingState`), a `pendingRoll` outbox, and schema v1. Pattern Recall does not fit without a versioned multi-game schema and explicit replay/ack protocol. Decision: keep it disconnected from LAN.
- Added pure `src/network/pattern-recall-authority.ts` and tests. They validate actor ID/slot/active turn, expected monotonic revision, event-ID fingerprint dedupe, one in-flight action, deterministic replay, reconnect state, stale/out-of-turn/duplicate/concurrent rejection, and pending-action recovery from a serialized snapshot. The module has no socket/file I/O and is not wired to LAN.
- Persistence contract tested at reducer boundary: stage pending action -> caller persists -> deterministic commit -> caller persists committed revision -> caller broadcasts/acks. The test serializes/restores the snapshot; actual CheckpointStore/host integration and crash/power-loss behavior remain unverified.
- No changes to bowling `scoreRolls`, LAN host/client/registry, checkpoint-store schema, or append-only restore-history files. No LAN enablement, paid services, local-device access, or external contact.
- Full threat matrix and future gates: [PATTERN_RECALL_LAN_BOUNDARY.md](PATTERN_RECALL_LAN_BOUNDARY.md). Exact-head CI and PR/Pages artifact results to be appended after workflow completion.


## 2026-12-13 — v0.30 PR verification update
- PR [#22](https://github.com/UForPel/wii-party-home/pull/22) is open from `feat/v0.30-pattern-recall-lan-boundary`.
- Exact implementation HEAD `ff32256bb37cdf8e00dbd99d22352a96b696fe56` passed CI [49079738764](https://github.com/UForPel/wii-party-home/actions/runs/49079738764): production build, 11 Vitest files / 71 tests, Node 44/44.
- Latest Pages artifact run [49079866793](https://github.com/UForPel/wii-party-home/actions/runs/49079866793) succeeded and uploaded artifact `16661489049` (86,383 bytes; SHA-256 `78dbcd032ccdbf8b16d2f06014122fdb8525602c0c2a992e3fe3cd59d672a9c2`). Deploy job skipped for pull_request; no live deployment is claimed.
- Latest documentation HEAD at this entry `c92fcfee39c2b6298be3fcf4a2ae5412a05f5055` has CI run `49079866725` stuck in GitHub `pending` with zero jobs; exact-head CI is therefore not yet verified. An earlier documentation-only head was cancelled by superseding pushes. Do not merge until a successful CI is attached to the final PR HEAD.
- No LAN transport, host/registry/client, checkpoint store/schema, bowling scoring, or restore-history code was changed. Physical-device tests and actual Pages deployment remain unverified.


## 2026-12-13 — v0.30 final PR head and Actions queue
- Latest PR #22 head before this log update: `866dd4153b3a97601e30a9fe5e30525d92bd3c4f`. Implementation head `ff32256bb37cdf8e00dbd99d22352a96b696fe56` passed CI 49079738764 (build, 71 Vitest, 44 Node tests).
- Latest Pages artifact 16660988740 (86,383 bytes; SHA-256 `557338679a5a8c4038724c222c5fcb17c4d5f04c48558518b1801a5e9d57ff62`) uploaded by run 49080012302; deploy skipped. Repository metadata has `has_pages=false`.
- Latest-head CI 49080012245 remains pending with no jobs. Actions history shows an older CI run 49079827142 still in_progress with a job reporting no steps; this appears to be blocking the PR concurrency group. No cancel action is available in the connected GitHub integration. Do not merge while latest-head CI is pending.
- Actions history was fully paginated at 316 runs: 143 success, 123 cancelled, 48 failure, 1 pending, 1 in progress. Open PRs: 1 (#22). Main remains `e89dd6127a2ad5307e5d5908374eef3078ecce14`, whose CI 49078101667 passed.
- Pattern Recall remains LAN-disconnected. Physical-device verification and live Pages deployment remain unverified.


## 2026-12-13 — v0.31 Issue #23 design/test branch aligned after v0.30 merge
- Rechecked PR #22 exact final HEAD `8a850a18f42a16c55068c872fe1df7bc46bd0e54`; exact-head CI `49080126059` succeeded, Pages artifact `16661363083` uploaded, deploy skipped. Merged PR #22 by squash as `e05217b66d9a0dc738cd237d20d685899976cbaa`.
- Initial PR #24 was based on the pre-merge main and became non-mergeable after PR #22 merged. To avoid rewriting branch history or forcing a merge, preserved the work and recreated it on a fresh branch from the new main: `feat/v0.31-multigame-lan-contract-mainline`. PR #24 remains superseded pending closure after replacement PR creation.
- Added isolated checksummed schema-v2, v1 copy-only wrapping, exact Origin, TV credential, server membership actor identity, and outbox replay contracts. Regression tests include pending roll ID overlap with v1 seenEvents and preserve those legacy IDs opaquely.
- Previous PR #24 exact-head CI on `ca6907a9f00035517a6e6f096dca4b0bf9570552` passed: npm ci, production build, 10 Vitest files / 61 tests, Node 55/55. The replacement branch requires its own exact-head CI.
- Pattern Recall LAN remains disconnected. No existing host, RoomRegistry, CheckpointStore, bowling scoreRolls, or append-only restore-history code changed. Free/local only; no paid services, persisted secrets, device access, or external contact.


## v0.31 branch alignment follow-up
- PR #24 was closed unmerged after the v0.30 PR #22 merge made its old-base branch non-mergeable. Its implementation was ported without force-push to PR #25 from the new main baseline; prior PR #24 exact-head CI had passed, but PR #25 is the active acceptance target.
- PR #22 merge commit `e05217b66d9a0dc738cd237d20d685899976cbaa` post-merge main CI `49105145461` passed.
- Active PR #25 exact-head CI and Pages artifact are pending independently; no LAN integration is enabled.


## 2026-12-13 — v0.31 Issue #23 completed and merged
- PR #25 merged by squash as `371b42b059490bf10e807dc3c381f4b3b8623aa8`; final feature HEAD `172b5e4c0da4c5232da5288ce35ff66d5c36bcd6`.
- Exact-head PR CI `49105358877` passed: `npm ci`, production build, 11 Vitest files / 71 tests, Node 55/55. Post-merge main CI `49105439335` passed on the merge commit.
- Pages build `49105358882` succeeded and uploaded artifact `16671744384` (86,382 bytes; SHA-256 `03b7a9ec65f3880ef7e7de2bc6ec4f4adfc5828fdfbbbf3092ae79b6af93b003`). PR deploy skipped; live Pages deployment remains unverified.
- PR #22 v0.30 had already merged as `e05217b66d9a0dc738cd237d20d685899976cbaa`; its exact-head CI `49080126059`, Pages artifact run `49080126058`, and post-merge main CI `49105145461` passed. Superseded PR #24 was closed unmerged after its old base became non-mergeable; work was ported without force-push to PR #25.
- Issue #23 is complete as a design/test milestone. No Pattern Recall LAN connection was made. Next gate is Issue #26 for actual host integration, dual-reader persistence, durable crash recovery, and process locking.
- No edits to existing LAN host/client/RoomRegistry/CheckpointStore, bowling scoreRolls, or append-only restore-history implementation. No paid services, cloud relay, persisted secrets, local-device access, or external contact.


## 2026-12-13 — v0.32 Issue #26 real LAN host integration work
- Rechecked main `a418b98436f98392343dcdd5bff4c2517824c202`, open PR count 0, and Issue #26 open. Latest main push CI run `49105584490` succeeded (install, build, test). The available GitHub connector exposed commit-scoped runs; a complete historical Actions-page enumeration was not available in this session.
- Created branch `feat/v0.32-real-lan-host-integration`.
- Added `host-security.mjs`: 256-bit in-memory TV credential (8-hour expiry), exact bounded Origin parser, exclusive checkpoint-directory lock, ownership-token release, and manual-only stale-lock recovery.
- Added `lan-websocket.mjs` and real ws/http integration tests. Upgrade rejects missing/unlisted Origins; TV join requires credential; duplicate TV and expired credentials are rejected; controller reconnect gets a new session generation; actor/slot/room fields are derived from server membership; client overrides are rejected.
- Wired the real `lan-host.mjs` to acquire the lock before checkpoint load, generate/print the one-time TV credential, enforce configured Origins, and release the lock on shutdown. Updated browser TV client to prompt for the credential and reuse it only in memory for reconnect.
- Extended `RoomRegistry` with credential-gated TV ownership, server-derived actor fields, session-generation validation, and explicit rejection of `pattern_recall_action`.
- Extended `CheckpointStore` to read v1/v2, expose a validated bowling projection, merge bowling writes back into v2 without deleting other games, require explicit opt-in for v1->v2 conversion, validate source digest and exact bowling projection, preserve source v1 bytes, and prevent v1 downgrade writes.
- Added real filesystem tests for immutable v1 backup, v2 round-trip/projection, preserving Pattern Recall data during bowling updates, append-only history byte preservation, and pending/committed outbox crash/replay without duplicate apply. Added real WebSocket and process-lock tests.
- Pattern Recall LAN remains disconnected; no Pattern Recall action is accepted by the host. Free/local only. No local device, cloud service, paid dependency, or external contact used.
- Pending: run exact-head PR CI on final branch, inspect full diff and test logs, run Pages artifact workflow, and keep actual deployment/physical-device status separate.


### v0.32 corrective review
- First CI attempt on intermediate HEAD `549343141d951b79f77d9c514b2d0891fdd6d632` failed TypeScript build because the socket abstraction's `close` signature omitted the WebSocket policy code/reason arguments. Updated the type to match the actual WebSocket API; that failed run is not treated as final validation.
- Added a final-room binding for the ephemeral TV credential; the same token cannot claim a second room and is released only after successful explicit room close.
- Review found two rollback omissions in RoomRegistry: failed player reassignment could leave a stale membership slot, and failed pending-roll persistence could lose the oldest cached event ID after eviction. Both now restore the full prior in-memory state.
- Migration now refuses unknown legacy envelope/room/pending-roll fields instead of silently dropping data. Added regression coverage.
- Intermediate Pages run `49108304314` built and uploaded artifact `16673637166` (86,498 bytes; SHA-256 `54ad50543ef49936396a01f5de284e34dca36a4ca52f330eb8d52f728d95a2aa`) for HEAD `d60a7ab436145fefdde91a8b16e9b8af357d760f`; its deploy job was skipped. This artifact is not evidence for the later final HEAD.


### Pattern Recall outbox host integration
- Added `PatternRecallOutbox` and wired it into `lan-websocket.mjs` and `lan-host.mjs`. It resolves actor identity from `RoomRegistry.getActor`, persists pending v2 state, runs an injected deterministic reducer, persists committed revision/event metadata, broadcasts to TV, then acknowledges the controller.
- Added a real HTTP/WebSocket integration test with injected crash points after apply-before-commit and after commit-before-broadcast. Reconnect completes the pending action once, then replays the committed state without a third apply. Session generation is retained in the event ledger.
- Production `lan-host.mjs` sets `enabled: false` and provides no reducer; Pattern Recall LAN remains unavailable. The injected reducer is test-only and does not claim integration with the real game engine.


### Final verification test corrections
- The first PR #28 exact-head CI run passed the production build but found regression-test failures: stale expected crash message, wildcard Origin accepted by URL parsing, WebSocket frame-order assumptions, and a client socket incorrectly used as a server membership key.
- Corrected wildcard rejection, test expectations, message-type filtering, and reconnect assertions to inspect the forwarded server-derived session generation. Added a RoomRegistry unit test for stale close callbacks.
- Pattern Recall outbox integration test now filters roster/join frames and awaits WebSocket teardown before deleting the filesystem fixture.
- These corrections were committed to the verification branch. The previous PR #28 CI/Pages evidence is intermediate and must not be used as final evidence; final exact-head CI and Pages artifact are pending.


### WebSocket frame queue correction
- PR #30's test run showed the controller join assertions still timing out despite correct server behavior. Root cause was the test helper registering a new one-shot listener after awaiting a prior frame, allowing a second frame to arrive in the gap.
- Replaced sequential listeners with per-socket buffered message queues in both LAN host and Pattern Recall outbox integration tests. The queue preserves every frame, exposes close reasons, and supports typed message assertions. Fresh exact-head CI is required on the next verification PR.


## 2026-12-13 — v0.32 Issue #26 merged and verified
- Final verification PR #31 used HEAD `59594a8cb6f3165ea4db8eafcec4ff8fbd4b9a7e`; exact-head CI run `49110048038` passed: `npm ci`, production build, 11 Vitest files, Node 72/72.
- Pages run `49110048129` succeeded in build/upload and produced artifact `16674188840` (86,501 bytes; SHA-256 `acb1d764410aa65ab92dc391fffd9f7a0440ae99bf52b9192d29a3454f5c3293`). The deploy job was skipped on the PR. This is not evidence of a live Pages deployment.
- PR #31 merged by squash as `ae5f561e77980829c62f9c905d89e5854fc12f93`. Post-merge main CI `49110196161` passed. Open PR count after merge: 0.
- Merged host-side TV credential/room binding, exact Origin enforcement, server membership-derived actor/session generation, exclusive checkpoint lock, v1/v2 checkpoint migration/merge safeguards, and PatternRecallOutbox transport.
- Real WebSocket tests exercise the outbox order with a deterministic injected reducer, including crash after apply-before-commit and after commit-before-broadcast, then reconnect replay without duplicate apply. Production `PatternRecallOutbox` remains `enabled: false` and has no real game reducer.
- Issue #26 remains open for actual Pattern Recall game-engine reducer/client protocol integration. Do not enable Pattern Recall LAN until that gate and fresh exact-head CI pass.
- Live Pages deployment and physical PC/NAS/TV/phone compatibility remain unverified. Free/local only; no paid/cloud service, local-device access, or external contact.


## 2026-12-13 — v0.33 real Pattern Recall reducer/protocol cycle
- Reconfirmed main HEAD 96575c074fb2248ad958f060d3bc4b13b2c06dbc as the newest repository commit; its push CI 49110474138 succeeded. Open PRs were 0 and Issue #26 remained open.
- Created PR #32 from feat/v0.33-pattern-recall-engine-protocol, based on that exact main SHA. Current PR HEAD at implementation closeout: 47f1420cdcf53f09065987f3ed89294744ca226c.
- Replaced PatternRecallOutbox's injected reducer with the real Pattern Recall engine adapter; added strict runtime state/action validation, active-player authorization, action fingerprint conflict rejection, shared client/server message contracts, monotonic revision validation, and room-wide committed-state broadcast.
- Added deterministic reducer parity/schema tests and real WebSocket/RoomRegistry crash/reconnect tests. Crash hooks cover pending persistence, apply, committed persistence, broadcast, and acknowledgement. Integration fixtures assert the bowling v2 entry is unchanged and append-only restore-history fixture bytes are identical.
- PR #32 exact-head CI run 49112206060 and Pages artifact workflow 49112206080 were queued at the time of this log entry; no passing result is claimed yet.
- Production Pattern Recall LAN remains disabled. The controller UI still needs an actual LAN WebSocket connection flow; same-device preview is not equivalent. Live Pages deployment and physical PC/NAS/TV/phone checks remain unverified.
- Free/local only. No local-device access or external contact.


### v0.33 verification — code HEAD 71952158
- Exact code HEAD 719521582eba750b38dffaaaed5299aa5deec461 passed CI run 49112795651: npm ci, npm run build, Vitest 12 files / 73 tests, Node tests 77/77.
- Pages workflow run 49112795647 succeeded through build and upload, producing artifact 16674929226 (86,506 bytes; SHA-256 7add337bd06de7a91b7f2eb8576b8cac952acf5d502f55613e17de8c351c3d7a). Deploy job skipped; live deployment not verified.
- The first exact-head run exposed invalid legacy test fixtures and a test message-order assumption. Fixtures were changed to real PatternGameState values, and the integration test now consumes state frames before acknowledgements. The final code-head run above is green.
- Documentation updates are being appended after this code-head verification; the final PR HEAD must receive a fresh exact-head CI run. Pattern Recall LAN remains disabled because the UI connection flow and physical-device checks are not complete.


## 2026-12-13 — v0.33 merged and post-merge verification
- PR #32 merged by squash as main commit 63353f7e202df045d7b3b656cae31edbd69bc4ad.
- Final PR code HEAD 359e908ff800e07d70e48f89bff3ee17aa31af6c passed exact-head CI 49112974017: npm ci, production build, Vitest 12 files / 73 tests, Node 77/77.
- PR Pages run 49112974045 uploaded artifact 16675867182 (86,508 bytes; SHA-256 79511b575844c14bdf0dd2fadb219b01881bd649c6827a213e9fb40f1e126aa6). Deploy job skipped; no live Pages deployment is claimed.
- Post-merge main CI run 49113093224 passed on merge commit 63353f7e202df045d7b3b656cae31edbd69bc4ad.
- Issue #26 remains open for the actual Pattern Recall LAN TV/controller UI connection flow and browser-level integration. PatternRecallOutbox production flag remains disabled. Physical-device verification remains unperformed.


## 2026-12-13 — v0.34 Pattern Recall LAN UI
- Started from main f9f569d9e7078ddebf3b5993ed06e5de56d6bee1; Issue #26 remained open; no open PRs at start. PR #33 opened: https://github.com/UForPel/wii-party-home/pull/33.
- Implemented TV host room initialization and durable schema-v2 Pattern Recall state; the room code is hidden until server initialization is acknowledged. Existing schema-v1 checkpoint is rejected for implicit migration and tested byte-for-byte unchanged.
- Connected TV and controller UI through LanClient and src/game/pattern-recall-protocol.ts. Controller sends typed actions with expectedRevision, stores pending event ID + original revision, retries the same event after reconnect, and disables further actions until acknowledgement. Browser accepts only monotonic server revisions; scoring remains server-side.
- Added fresh-room real WebSocket/RoomRegistry tests, schema-v1 preservation, stale revision rejection, LAN browser integration, TV initialization role test, and reconnect event-ID retry tests. Existing bowling v2 game entry and append-only restore-history byte checks remain in regression coverage.
- Debugging evidence: early CI failures exposed an invalid client-test reducer import, UI status ordering assumptions, a literal newline typo in a protocol test, missing expectedRevision propagation, and test message-queue ordering. Each was corrected; these failures were not treated as passes.
- Code HEAD 972bdd8afa88f7d2e2e43e757f108903383a87a7 passed CI 49114977018: build, Vitest 12/12 files and 77/77 tests, Node 80/80. Pages run 49114977002 uploaded artifact 16676985744 (88,445 bytes; SHA-256 1b2a3a270a98e8937ed8cc87328da4824225c2e27fe303c1d40dd6fe8295c319); deploy job skipped.
- After that passing run, server/lan-host.mjs changed PatternRecallOutbox to enabled true in the PR branch. Main remains disabled until merge. Exact-head CI for this change and documentation is pending; do not merge before it passes.
- No live Pages deployment or physical PC/NAS/TV/phone validation was performed. Free/local only; no external contact or local-device access.


## 2026-12-13 — v0.34 merged, exact-head and main CI passed
- PR #33 merged: https://github.com/UForPel/wii-party-home/pull/33
- Main merge commit: 1f08835cef64ab1edda2a5c57b828157013baa12.
- Final PR HEAD: 54265dd072426eb3ac63fe58361668c5cdf23b3d. Exact-head CI 49115192115 passed: npm ci, production build, Vitest 12 files / 77 tests, Node 80/80.
- Post-merge main CI 49115281405 passed: build, Vitest 12/12 files and 77/77 tests, Node 80/80.
- Pages run 49115192114 uploaded artifact 16676990966 (88,445 bytes; SHA-256 408ac85157636e556a409e473c7f07547b01e7e2cba19b8f4c330e72c24d5686). Deploy job skipped; no live Pages deployment is claimed.
- PatternRecallOutbox is enabled in main after exact-head CI. LAN host still requires local startup, host bootstrap credential, and allowed Origin. Existing schema-v1 checkpoint files are refused for implicit migration; they remain unchanged.
- Issue #26 implementation acceptance is complete: host authentication/Origin/membership, actual reducer, typed TV/controller protocol, stale revision rejection, reconnect retry, outbox order, crash recovery, v1/v2 preservation, bowling regression, and append-only history tests are green.
- Physical PC/NAS/TV/phone validation remains unperformed; no local-device access was used. Free/local only.


### Issue #26 closure
- Issue #26 closed as completed after final PR exact-head CI 49115192115, post-merge main CI 49115281405, and final documentation/main CI 49115420429 all passed.
- Current main checkpoint before this closure note: e29d71129203cef7e4fa3fceeea852999ab835eb. The closure note itself triggers another main CI run; verify it before treating the documentation checkpoint as final.


### Final documentation checkpoint
- Main HEAD 17c3c213e351a2f797cff54736e365df692904b1 passed final docs/push CI 49115546903: build, Vitest 12 files / 77 tests, Node 80/80.
- Issue #26 is closed as completed; open PR count is 0. This is the latest verified main checkpoint at the time of this entry.


### Final main CI checkpoint
- Main HEAD 8af15a761fbc1b4f38339f7c9c92ea728976d6be passed push CI 49115663815: build, Vitest 12 files / 77 tests, Node 80/80. The following SESSION_LOG-only commit will receive its own CI run.

## 2026-12-14 — v0.35 implementation checkpoint
- Reconfirmed main at requested SHA 7d6495a35dca6b2f3c4e3c590b572d1a6253c9bd; open PR count 0; latest main CI 49115734468 passed.
- Enumerated all 576 Actions runs across six pages: 212 success, 278 cancelled, 86 failure; workflow names present were CI and Deploy GitHub Pages. These are historical run outcomes, not current failures.
- Open Issue #21 remains the LAN authorization/recovery acceptance record. v0.34 Issue #26 is already closed.
- Created branch feat/v0.35-pattern-recall-player-assignments.
- Implemented TV-only explicit controller identity-to-Pattern-Recall-playerSlot assignment, separate from the general LAN participant slot; assignments are persisted in the schema-v2 Pattern Recall game record.
- Server now requires a connected assigned identity and validates its assigned game slot against the active turn. Client-supplied identity/slot overrides remain rejected. Existing v2 records without assignment metadata remain valid but unassigned.
- Added real WebSocket integration scenarios for assignment, duplicate live identity, two-player turn progression, reconnect/stale session, and host restart with a durable pending outbox. Existing v1 byte-preservation, v2 bowling, and restore-history tests remain in the suite.
- No local test command was run because the remote GitHub repository is not mounted in this runtime and the network clone attempt could not resolve GitHub. Exact-head GitHub Actions CI is the verification gate; do not report tests passed until it completes.
- Pages artifact/deployment and physical-device verification remain pending and are separate claims.

## v0.35 final acceptance — 2026-12-14
- PR [#34](https://github.com/UForPel/wii-party-home/pull/34) merged by squash as main commit bb459832e67439f9443d84e7a62b9167283e2ef8.
- Exact PR-head CI [49165716246](https://github.com/UForPel/wii-party-home/actions/runs/49165716246) passed: production build, Vitest 12/12 files, Node 82/82.
- Post-merge main CI [49165818533](https://github.com/UForPel/wii-party-home/actions/runs/49165818533) passed on the merge commit with the same build and test totals.
- Initial CI attempts 49165443886 and 49165574334 exposed two test-harness issues (recovery broadcast ordering and an integration fixture that did not restore the existing bowling projection). Both were corrected; the final exact-head and post-merge runs passed.
- Pages artifact run [49165716244](https://github.com/UForPel/wii-party-home/actions/runs/49165716244) uploaded artifact 16697633843 (88,971 bytes; SHA-256 191851e7f30036c6500d429ce5abc35ea820288f494439ab580860391128398a). The deploy job was skipped; repository Pages is disabled (has_pages=false), so no live Pages deployment is claimed.
- Real WebSocket tests now cover TV assignment, unassigned rejection, duplicate live identity rejection, unique slot ownership, two-player turn rotation, disconnect/reconnect, stale-session rejection, and host-process restart replay of a durable pending action.
- Schema-v1 source bytes, schema-v2 bowling game record, and append-only restore-history fixture were preserved in regression tests. Client remains input-only; scoring is server-authoritative.
- Final Actions history at start of this cycle was fully paginated (576 runs: 212 success, 278 cancelled, 86 failure); latest main CI at that time was 49115734468. PR #34 is merged; open PR count is 0. Issue #21 was already closed; next work is tracked in [Issue #35](https://github.com/UForPel/wii-party-home/issues/35).
- Physical PC/NAS/TV/phone validation was not performed. Live Pages deployment was not performed. No local-device access, external contact, or paid service was used.

## Final documentation-head verification — 2026-12-14
- Documentation synchronization HEAD before this final log append: 71ff3d854cea40e51dfcc9a136eeaae0f00a169b; exact main CI [49165958850](https://github.com/UForPel/wii-party-home/actions/runs/49165958850) passed build, Vitest 12/12 files, Node 82/82.
- This final SESSION_LOG append is a documentation-only commit. Its resulting main HEAD still requires its own commit-scoped CI; do not substitute the preceding run as evidence for the new HEAD.


## 2026-12-14 — v0.36 live audit and implementation checkpoint
- Rechecked repository default branch: `main` HEAD `2991c9d99eee0ba34b5d2c8cf7d0f88238e70143`; open PRs: 0 before this feature branch was opened. Latest main exact-head CI `49166040485` passed on that exact SHA.
- Paginated all 589 Actions runs across six pages: 219 success, 88 failure, 282 cancelled. Workflow totals: CI 378 (120 success / 64 failure / 194 cancelled); Deploy GitHub Pages 211 (99 success / 24 failure / 88 cancelled). These are historical aggregate outcomes, not current failures. Latest main CI is green.
- Repository metadata confirms `has_pages=false`. Pages artifact success is not live deployment. Physical TV/PC/NAS/phone testing remains unverified and is not performed by this workflow.
- Documentation audit found README's live dashboard still described v0.32/v0.33, while main and current status docs had v0.35 results. The canonical operating document is `docs/OPERATING_RULES.md`; `docs/CHATGPT_OPERATING_RULES.md` does not exist. README/dashboard and operating handoff are being corrected to use actual paths and current evidence.
- Created `feat/v0.36-pattern-recall-assignment-lifecycle` from exact main SHA above.
- Implemented TV-only durable Pattern Recall unassignment for a known room identity, including a disconnected identity. The update changes only `playerAssignments`; game revision, processed event IDs, bowling state, and append-only restore history are not touched.
- Added WebSocket routing for the explicit unassignment command and TV UI controls for reassignment, release, disconnected identity cleanup, and new unassigned identities. Occupied slots remain fail-closed; no automatic identity inheritance or slot stealing.
- Added server-side regression coverage for occupied-slot rejection, disconnected identity release, reassignment, and preservation of bowling/game history. The feature branch's exact-head CI, PR review, and post-merge verification are pending; do not claim the new code passed until GitHub Actions confirms it.
- No local device access, external contact, paid service, live Pages deployment, or physical-device test was performed.
- Next: run exact-head CI, inspect failures and fix them; add any missing UI-level regression coverage; refresh the progress dashboard and handoff using the final PR SHA and CI evidence.


### v0.36 exact feature-head verification — 2026-12-14
- First PR CI on HEAD `6a4b41ddd2d87686237b120eba0bb46782502b0a` failed during TypeScript build because the new host unassignment command was missing from the `LanHostPayload` union. The job log identified `TS2820` at `src/ui/PatternRecall.tsx`; tests were skipped. The Pages build also failed before artifact upload.
- Added the missing payload type and a UI integration regression covering TV assignment, explicit release, and reassignment.
- Intermediate exact-head CI [49173736528](https://github.com/UForPel/wii-party-home/actions/runs/49173736528) passed on `8b294037be0706321a958c0d735694dcec0a9066`: build, 12 Vitest files / 77 tests, Node 83/83.
- Latest exact PR HEAD `7864b50326d241223c79791b2877655eb09f700e` passed [CI 49173767973](https://github.com/UForPel/wii-party-home/actions/runs/49173767973): production build, 12/12 Vitest files / 77/77 tests, Node 83/83.
- Matching Pages workflow [49173767981](https://github.com/UForPel/wii-party-home/actions/runs/49173767981) built and uploaded artifact `16701640647` (89,080 bytes; SHA-256 `b236b3502565734606a67c88db0fc3b9f14aa7d382fb5e17e73985cddcc0f0cb`). Deploy job was skipped; repository `has_pages=false`, so no live deployment is claimed.
- PR [#36](https://github.com/UForPel/wii-party-home/pull/36) remains open at the time of this checkpoint. Diff review confirms no edits to bowling scoring engine, checkpoint-store/restore history implementation, or existing checkpoint data. Post-merge main CI is still pending.
- Physical PC/NAS/TV/phone compatibility remains unverified. No local-device access, external contact, paid service, or live deployment occurred.


## v0.36 final closeout — 2026-12-14
- PR [#36](https://github.com/UForPel/wii-party-home/pull/36) squash-merged as main commit `9b1f323dd02968e00fdae51ac3d3749414d59161`; Issue #35 closed automatically. Open PR count after merge: 0.
- Final PR HEAD `4bb23678e26c52b6c677cd2f0ff3a6beea0a7e00` passed exact-head CI [49173915972](https://github.com/UForPel/wii-party-home/actions/runs/49173915972): build, Vitest 12/12 files / 77/77 tests, Node 83/83.
- Post-merge main HEAD `9b1f323dd02968e00fdae51ac3d3749414d59161` passed CI [49173999504](https://github.com/UForPel/wii-party-home/actions/runs/49173999504): build, Vitest 12/12 files / 77/77 tests, Node 83/83.
- Pages workflow [49173916015](https://github.com/UForPel/wii-party-home/actions/runs/49173916015) built and uploaded artifact `16701640647` (89,080 bytes; SHA-256 `b236b3502565734606a67c88db0fc3b9f14aa7d382fb5e17e73985cddcc0f0cb`). Deploy job skipped; repository `has_pages=false`; no live deployment claimed.
- Full Actions history rechecked after merge: 602 runs across seven pages — 225 success, 90 failure, 287 cancelled. CI: 385 runs (124 success / 65 failure / 196 cancelled); Deploy GitHub Pages: 217 (101 success / 25 failure / 91 cancelled). These are historical totals, not active failures.
- v0.36 acceptance is complete for code/CI. Physical PC/NAS/TV/two-phone compatibility remains unverified and requires owner-run device testing. No local-device access, external contact, paid service, or live Pages deployment occurred.
- Process improvement: sequential per-file documentation writes caused redundant/cancelled CI runs. Future multi-document closeout should stage blobs and create one atomic Git tree/commit, then verify one exact documentation-head CI.
- Next: re-audit the actual first-run TV/phone journey and select the highest-impact remaining player-facing usability gap; do not expand infrastructure without evidence.


## v0.37 final closeout — 2026-12-14
- Re-audited the live repository before work: baseline main `9489e0629dd60c97d054e3bafa281460ac4bd6f2`, open PRs 0, Pages `has_pages=false`, and 603 Actions runs across seven pages (226 success / 90 failure / 287 cancelled; CI 386, Pages 217).
- Read all seven operating documents plus `docs/REFERENCE_GUIDE.md` and `docs/IMPROVEMENT_LOOP.md`. The two reference files are under `docs/`; root-level paths do not exist.
- Evidence-backed UX gap: Pattern Recall's phone flow required manual LAN mode selection, room-code typing, and connect submission. The TV controller link did not carry the current room.
- PR [#37](https://github.com/UForPel/wii-party-home/pull/37) merged as `c0b6c2dec00ec7f0c5dd6704dded6919a0402972`; exact feature HEAD `ef5c2415b3123b1f976becb5291e897649e5acf7`.
- Implemented room-code invite deep links. A valid `?room=` value selects LAN mode, prefills the code, and auto-connects; invalid values are ignored. The TV host's explicit player assignment and all server-side authorization remain mandatory.
- UI/WebSocket integration test now exercises TV link → phone auto-join → explicit TV player assignment → server-scored Pattern Recall play.
- Exact PR-head CI [49174812779](https://github.com/UForPel/wii-party-home/actions/runs/49174812779) passed: build, Vitest 12/12 files / 77/77 tests, Node 83/83. Post-merge main CI [49174883204](https://github.com/UForPel/wii-party-home/actions/runs/49174883204) passed on the exact merge commit with the same totals.
- Pages PR workflow [49174812809](https://github.com/UForPel/wii-party-home/actions/runs/49174812809) uploaded artifact `16701682345` (89,345 bytes; SHA-256 `1ed07cd772143d19f4ed9d8417e7fe93c04fcdeb52b660a41807c7037e4d3bdb`). Deployment job skipped; repository Pages remains disabled.
- At v0.37 merge closeout, full Actions history contained 606 runs across seven pages — 229 success, 90 failure, 287 cancelled; CI 388 (127 success / 65 failure / 196 cancelled), Pages 218 (102 success / 25 failure / 91 cancelled). These are historical totals, not active failing checks.
- No changes to bowling scoring authority, schema-v1 checkpoint bytes, schema-v2 bowling data, or append-only restore history. No paid service, local-device access, external contact, or cloud relay used.
- Physical PC/NAS/TV/two-phone validation remains unverified. The new invite link is a software-level UX improvement, not evidence of physical-device compatibility. QR generation and host-address discovery remain open UX opportunities.
- Efficiency improvement: staged all documentation edits as one Git tree/commit rather than sequential file writes to avoid avoidable per-file CI cancellations.



## v0.38 — verified local LAN origins and offline QR pairing (2026-12-14)
- PR [#38](https://github.com/UForPel/wii-party-home/pull/38) merged as `152f08522548ac1690f1c3087e03dd3b9073b48a`; v0.37 PR #37 and post-merge CI were rechecked before implementation.
- Evidence-backed defect: the default WebSocket Origin allowlist included only loopback origins, while the LAN host instructions told phones/TVs to open the host's private LAN address. This could reject same-LAN browser connections unless users manually configured the environment.
- The host now discovers its own non-internal RFC1918 IPv4 interfaces, adds exact `http://address:port` origins to the default Origin allowlist, prints interface-labelled candidates, and exposes read-only `GET /api/lan-info` without credential/checkpoint data.
- Pattern Recall TV reads server-provided allowlisted origins and locally renders an SVG QR using the bundled MIT-licensed `qrcode-generator` package. No external QR service, CDN, API, or paid dependency. Multiple candidates require explicit selection; loopback, wildcard, public IP/domain, malformed origin/room, and duplicate/extra query parameters are rejected.
- Explicitly closed rooms are no longer recreated by controller-only stale invite links. Controllers must join an existing TV-created/restored room; checkpointed room restart/reconnect remains supported.
- Preserved TV bootstrap credential, explicit TV player assignment, server-authoritative state/scoring, controller identity/session generations, revision/event IDs/outbox, schema-v1 checkpoint bytes, schema-v2 bowling data, and append-only restore history.
- Added host-interface/allowlist tests, QR origin/room tests, UI QR and no-origin fallback tests, and real WebSocket stale-room-close coverage. Existing Origin rejection and reconnect/session-generation tests remain.
- First PR CI `49178011158` exposed an overly broad test assertion that rejected the word `localhost` even though the fallback correctly explains why localhost must not be used. The assertion was corrected; exact-head CI [49178101931](https://github.com/UForPel/wii-party-home/actions/runs/49178101931) passed: build, Vitest 13 files / 83 tests, Node 87/87.
- Post-merge main CI [49178179659](https://github.com/UForPel/wii-party-home/actions/runs/49178179659) passed on exact merge commit `152f08522548ac1690f1c3087e03dd3b9073b48a` with the same totals.
- Pages artifact run [49178101926](https://github.com/UForPel/wii-party-home/actions/runs/49178101926) uploaded artifact `16701934307` (99,505 bytes; SHA-256 `7d10bd697e71444f7954f3a5c56885b661fed81ee45c85ffe797abde3cb76919`). Deploy skipped because repository Pages is disabled.
- Full Actions audit at merge closeout: 612 runs across seven pages — 234 success, 91 failure, 287 cancelled. CI 392 (130 success / 66 failure / 196 cancelled); Pages 220 (104 success / 25 failure / 91 cancelled). Historical totals, not current failing checks.
- Live Pages deployment and physical PC/NAS/TV/two-phone testing remain unverified. Interface discovery reports host-local addresses only; the owner must choose the correct same-Wi-Fi interface and test actual reachability.


## v0.38 QR-renderer fallback test closeout — 2026-12-14
- Follow-up PR [#39](https://github.com/UForPel/wii-party-home/pull/39) added a UI regression that simulates the local QR renderer being unavailable and verifies the validated invite URL remains usable as a manual fallback.
- PR #39 merged as `951c0db4b3888213ab4462125037c5f090a3612c`; exact PR HEAD `ed5891b55f238bf5d88aaafee7216d89fb4a2565`.
- Exact PR-head CI [49178741221](https://github.com/UForPel/wii-party-home/actions/runs/49178741221) passed; post-merge main CI [49178798285](https://github.com/UForPel/wii-party-home/actions/runs/49178798285) passed. Build passed; Vitest 13 files / 84 tests; Node 87/87.
- Pages artifact [16703153050](https://github.com/UForPel/wii-party-home/actions/runs/49178741244) uploaded (99,690 bytes; SHA-256 `b40d299acdb64d564dee100fa853e107fa5f94b96944cd880a6ed65675cbc3c7`); deploy skipped because Pages is disabled.
- Full Actions audit at this test-only closeout: 617 runs / 7 pages — 239 success, 91 failure, 287 cancelled. CI 395 (133/66/196); Pages 221 (105/25/91). Historical totals.
- No production code or data schema changed in PR #39. Live Pages and physical device validation remain unverified.


## 2026-12-14 — v0.39 read-only LAN connection diagnostics
- Rechecked baseline main `16395836b7eec906c13077ddc55193b314b4941a`; exact main push CI [49179061042](https://github.com/UForPel/wii-party-home/actions/runs/49179061042) passed. PR #38 and #39 were merged; open PR count 0; Pages `has_pages=false`.
- Read all seven canonical operating documents plus `docs/REFERENCE_GUIDE.md` and `docs/IMPROVEMENT_LOOP.md`. Evidence-backed gap: phone UI did not compare its exact current origin with host-reported origins, generic reconnect status could not distinguish host HTTP outage from WebSocket upgrade failure, stale room rejection was not translated to user guidance, and controller join acknowledgements did not report restored-room state.
- PR [#40](https://github.com/UForPel/wii-party-home/pull/40) added a read-only phone diagnostics panel. It calls only same-origin `GET /api/lan-info`, compares exact origins reported by the host, and displays only shareable origins with server-supplied interface labels. No network scan, IP inference, new endpoint, cloud relay, external QR/API, or paid service was added.
- Guidance now distinguishes malformed room code, stale/closed room (`room_not_found` / `room_closed`), duplicate browser-profile identity, room full, host HTTP discovery unavailable, current origin not allowlisted, HTTP reachable but WebSocket not connected, and host-restart restoration. The panel exposes no host credential, room roster, controller identity/session secret, checkpoint content, or event ledger.
- `RoomRegistry.join` now includes only the non-sensitive `recoveryStatus` metadata in controller join results; existing WebSocket joined response carries it. A real WebSocket test restores a schema-v1 room snapshot, rejoins TV and phone, checks state revision and slot, and asserts that host credential and seen-event ledger are absent from the controller response.
- Added six pure diagnostic tests and three controller UI cases (origin mismatch, stale invite, host HTTP probe failure, plus host restart restoration); the real WebSocket restart test adds one Node test. Existing Origin rejection and reconnect tests remain.
- First PR HEAD `3d5be666d09b5fb4da897b43b78ec4b0a71ff871` CI [49180770347](https://github.com/UForPel/wii-party-home/actions/runs/49180770347) failed at TypeScript build because fake-socket test controls were not declared. Follow-up HEAD `a23cfa52c1fb5e87d5f996504be00592e0d5feb6` CI [49180856431](https://github.com/UForPel/wii-party-home/actions/runs/49180856431) exposed two incorrect UI diagnostic assertions/order assumptions. Both were fixed; no failure was concealed.
- Final exact PR HEAD `e808b7c33f8e3d57e6be21860a40fce29dbd7e5d` passed [CI 49181008405](https://github.com/UForPel/wii-party-home/actions/runs/49181008405): build, Vitest 14/14 files / 94/94 tests, Node 88/88. PR #40 squash-merged as `208ee4c6cd8b08b2369293fb1e2ad630dbe24b48`; post-merge exact-main CI [49181091776](https://github.com/UForPel/wii-party-home/actions/runs/49181091776) passed with the same totals.
- Pages artifact [16703089686](https://github.com/UForPel/wii-party-home/actions/runs/49181008410) uploaded (100,836 bytes); deploy skipped because `has_pages=false`. Physical PC/NAS/TV/two-phone validation remains unverified.
- Full Actions audit at v0.39 merge closeout: 625 unique runs across seven pages — 244 success, 94 failure, 287 cancelled. CI 401 (137 success / 68 failure / 196 cancelled); Pages 224 (107 success / 26 failure / 91 cancelled). Historical totals, not current failing checks.
- Preserved TV host credential, explicit player assignment, server authority, controller identity/session generation, revision/event ID/outbox, schema-v1 byte preservation, schema-v2 bowling data, and append-only restore history. No production data migration or external dependency.


## 2026-12-14 — v0.39 TV-side LAN diagnostics closeout
- Rechecked the live baseline before implementation: main `584af3e6328246ec73b67647b3ab2d6b7a9fdfdd`; the documentation-only baseline commit had exact-head push CI [49181388571](https://github.com/UForPel/wii-party-home/actions/runs/49181388571) completed successfully. PR #38 and #39 were merged; PR #40 was merged; PR #41 was the sole open PR.
- Read the seven canonical operating documents plus `docs/REFERENCE_GUIDE.md` and `docs/IMPROVEMENT_LOOP.md`. Confirmed that the canonical operating rules file is `docs/OPERATING_RULES.md`; there is no `CHATGPT_OPERATING_RULES.md` path.
- PR #41 extended read-only diagnostics to the TV host: same-origin `GET /api/lan-info), exact current-origin allowlist comparison, server-reported shareable interface labels, and TV credential-rotation guidance. It does not print the credential. QR generation remains gated on the existing Pattern Recall initialization and selected host-reported origin.
- First exact-head CI [49181506379](https://github.com/UForPel/wii-party-home/actions/runs/49181506379) failed after build because two pre-existing TV UI tests inherited the room code written to localStorage by the new TV diagnostics UI tests. The job log identified the exact cause. Added `clearSavedTvRoomCode()` to UI-test teardown; no product data or runtime behavior was changed to mask the failure.
- Corrected PR HEAD `84d1fddb11ba17415f4c6ee4071ecae6f0a36d76` passed exact-head CI [49181665077](https://github.com/UForPel/wii-party-home/actions/runs/49181665077): production build, 14/14 Vitest files (97 tests), Node 88/88. Pages artifact workflow [49181665195](https://github.com/UForPel/wii-party-home/actions/runs/49181665195) uploaded artifact `16704172345` (101,171 bytes; SHA-256 `4118d2e8ace04641fc67261ad427500c5cc99299ec1be39f20ac8384a2bbb6ba`); deploy job skipped because `has_pages=false`.
- PR [#41](https://github.com/UForPel/wii-party-home/pull/41) squash-merged as `8e582ccde99220801033dcceb05d31265111fb6a`. Post-merge main CI [49181720101](https://github.com/UForPel/wii-party-home/actions/runs/49181720101) passed on that exact merge commit: build, 14/14 Vitest files (97 tests), Node 88/88. Open PR count after merge: 0.
- README dashboard updated in commit `0ff1ac9c8108004bafdbddfde72bf7d462c7ca10`; this creates a new documentation-only main HEAD and requires its own exact-head push CI check.
- Existing real WebSocket host-restart/rejoin coverage from PR #40 remains distinct from the PR #41 fake-socket TV UI tests. No new production endpoint, external API, cloud relay, paid dependency, or network scanning was introduced.
- Preserved room-code-as-pairing-only semantics, TV host credential, explicit player assignment, server authority, controller identity/session, revision/event ID/outbox, schema-v1 byte preservation, schema-v2 bowling data, and append-only restore history.
- GitHub Pages remains disabled (`has_pages=false`); artifact upload is not deployment. Live Pages and physical PC/NAS/TV/two-phone verification remain unverified.
- Last fully recorded repository-wide Actions history audit remains 625 runs across seven pages at PR #40 closeout (historical totals); current exact PR and main runs were queried individually. Do not represent the historical total as a fresh complete Actions inventory.
- Next evidence-backed improvement: harden host-reported origin parsing so one malformed entry cannot abort the entire diagnostics list, and add isolated malformed-entry plus real-host HTTP/WebSocket integration coverage. Keep the real-host tests separate from mock UI tests.


## 2026-12-14 — v0.39 malformed LAN origin isolation (PR #42)
- Rechecked main after the TV diagnostics follow-up and found the same-origin `/api/lan-info` parser used `new URL(entry.origin)` inside a whole-array filter. A single malformed server-reported entry could throw and cause the complete valid origin list to be discarded as if the host were unavailable.
- PR [#42](https://github.com/UForPel/wii-party-home/pull/42) added `parseLanOriginOptions`: validate each entry independently, require a canonical HTTP(S) origin without credentials/path/query/fragment, require typed label/shareability/source metadata, bound label/source lengths, and deduplicate exact origins. Invalid entries are skipped individually; valid entries remain available to both TV and phone diagnostics.
- Added unit coverage for malformed, path-bearing, duplicate, and valid entries, plus a TV UI regression proving a malformed entry does not suppress a valid host-reported LAN interface or QR candidate.
- Exact PR HEAD `d0c9884055468fcce9cfb4eb54d3b02e7f2f1971` passed [CI 49182019446](https://github.com/UForPel/wii-party-home/actions/runs/49182019446): build, Vitest 14 files / 99 tests, Node 88/88. Pages artifact [16704830660](https://github.com/UForPel/wii-party-home/actions/runs/49182019427) uploaded; deploy skipped.
- PR #42 squash-merged as `8d4c8c19661746e452111f2a1d8f609f17724658`; post-merge main CI [49182084740](https://github.com/UForPel/wii-party-home/actions/runs/49182084740) passed on the exact merge SHA with 99/99 Vitest and 88/88 Node tests.
- Full Actions audit at PR #42 closeout: 643 unique runs / seven pages — 256 success, 96 failure, 291 cancelled. CI 415 (145/70/200); Pages 228 (111/26/91). Historical totals.
- Current open PR count: 0; Pages `has_pages=false`. Live Pages deployment and physical PC/NAS/TV/two-phone verification remain unverified.
- Next: actual local host-process HTTP/WebSocket integration tests using only temporary loopback host/port/data directory, separated from UI fake-socket tests. No external network or physical device dependency.


## 2026-12-14 — v0.40 real LAN host HTTP/WebSocket integration (PR #43)
- Rechecked baseline main `25b1087c3adb8c2553023f48d6d92c1d4d2aa664`, open PRs (0), seven operating documents, `docs/REFERENCE_GUIDE.md`, and `docs/IMPROVEMENT_LOOP.md`. Baseline docs-only main CI [49182292407](https://github.com/UForPel/wii-party-home/actions/runs/49182292407) passed.
- PR #42 had already completed malformed-origin isolation. Exact PR HEAD `d0c9884055468fcce9cfb4eb54d3b02e7f2f1971` CI [49182019446](https://github.com/UForPel/wii-party-home/actions/runs/49182019446), post-merge main CI [49182084740](https://github.com/UForPel/wii-party-home/actions/runs/49182084740): build, Vitest 14 files / 99 tests, Node 88/88. Parser is shared by TV and phone; malformed, noncanonical, path-bearing, duplicate, and incomplete entries are skipped individually.
- Added `server/lan-host.node.mjs`, a separate actual-process integration suite. Each test launches `server/lan-host.mjs` bound only to `127.0.0.1`, with a reserved temporary port and fresh temporary checkpoint directory. Child stdout/stderr are discarded because the host intentionally logs its ephemeral TV bootstrap credential; test output must not echo that credential.
- Real HTTP test verifies `GET /api/lan-info`, `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, exact host-reported origin fields, and absence of credential/checkpoint/participant/controller/session/event/outbox fields.
- Real WebSocket integration test verifies exact configured Origin upgrade succeeds and unlisted or absent Origin upgrades are rejected. This is separate from `src/ui/PatternRecall.test.tsx` fake-socket tests and from lower-level `server/lan-websocket.node.mjs` RoomRegistry protocol tests.
- Three exact-head attempts exposed test-source escaping mistakes, each diagnosed from the actual Node test log: `e0f5752dc011d28f8325b7f12b6d6d2ff707addf` and `c39ab24d4d3a7dbceb22ab73c9902b90331813d9` both still contained an over-escaped MIME regular expression; `7b682beec0276204bbdb8acb56d24c5306008875` then exposed the over-escaped `response.url` regular expression. The MIME assertion was replaced with a string inclusion check and URL extraction with `new URL(response.url).origin`. Final exact-head CI passed.
- Final PR HEAD `2718a59409eace5e93abe429b34d327c5a56396b` passed exact-head CI [49183863555](https://github.com/UForPel/wii-party-home/actions/runs/49183863555): build, Vitest 14 files / 99 tests, Node 90/90. Pages artifact workflow [49183863573](https://github.com/UForPel/wii-party-home/actions/runs/49183863573) succeeded; deploy skipped.
- PR [#43](https://github.com/UForPel/wii-party-home/pull/43) squash-merged as `0150ad6b46d1a0500dc3c4614becd4d2aba165f1`. Exact post-merge main CI [49183948133](https://github.com/UForPel/wii-party-home/actions/runs/49183948133) passed on the merge SHA: build, Vitest 14/14 files / 99/99 tests, Node 90/90.
- Full Actions audit after merge: 653 runs across seven pages — 263 success, 99 failure, 291 cancelled; 179 push and 474 pull_request events. Earlier failures are historical attempts; latest PR-head and main checks passed.
- GitHub repository metadata reports `has_pages=false`; Pages artifact creation is not a deployment. Live Pages and physical PC/NAS/TV/two-phone validation remain unverified.
- Preserved room code as pairing hint only, TV host credential authentication, explicit player assignment, server-authoritative state, controller identity/session generation, revision/event ID/outbox, schema-v1 byte preservation, schema-v2 bowling data, and append-only restore history. No external API, cloud relay, paid dependency, physical device, IP guessing, or network scan.
- Next automated gap: extend the real host-process suite across an actual host restart using the same temporary checkpoint directory, prove TV credential rotation and controller restored-room reconnect without logging credential material, and assert stale/closed room behavior at the process boundary. Keep physical device validation separate.


## 2026-12-14 — v0.41 real LAN host restart and credential rotation
- Rechecked baseline main `3ff273c2d06e43c19bedcbeeae1bd870b9acdc39`, exact-head CI `49184226970`, PR #43 merge `0150ad6b46d1a0500dc3c4614becd4d2aba165f1`, and post-merge CI `49183948133`. Reviewed seven operating docs plus `docs/REFERENCE_GUIDE.md` and `docs/IMPROVEMENT_LOOP.md`; open PRs were 0 at cycle start.
- Implemented PR [#44](https://github.com/UForPel/wii-party-home/pull/44), merged as `3e138a11a6980d48d0695ad8fa16ccc64ec35cac`. Exact PR-head CI `49184918601` and post-merge main CI `49185016612` passed; both ran `npm ci`, production build, and `npm test`.
- Added actual-process restart coverage using one unchanged temporary checkpoint directory. The test authenticates TV with the first bootstrap credential, persists a two-player bowling state and explicit controller slot assignment, disconnects, stops the real host, and starts a new host against the same directory.
- Verified the newly generated TV credential differs, the previous credential is rejected, the new credential re-authenticates the restored TV room, state/revision and controller identity/slot restore, and the next controller session generation increments from 1 to 2. A controller cannot rejoin after TV closes the room.
- The test harness reads only the bootstrap credential into an in-memory variable from child stdout; it discards the captured line immediately and never writes credential material to test output, HTTP, or WebSocket messages. UI fake-socket tests remain in Vitest and real host process tests remain in Node's test runner.
- Added optional `sessionGeneration` persistence to the existing schema-v1 registry participant snapshot. Older snapshots with no field remain valid. `checkpoint-store.mjs`, schema-v1 copy-only migration/byte-preservation logic, schema-v2 multi-game bowling conversion, and append-only restore-history implementation were not edited.
- Full Actions audit: 660 records / 7 pages, 268 success, 99 failure, 292 cancelled, 1 in progress at audit time; 182 push and 478 pull_request events. The failures are historical aggregate records; current exact-head and post-merge CI passed.
- Pages artifact workflow `49184918567` uploaded successfully; deploy job skipped for PR. Repository `has_pages=false`; live Pages deployment remains unverified. Physical PC/NAS/TV/two-phone verification remains unverified.
- Next: process-level pending-roll/outbox replay across restart, including duplicate-event suppression and checkpoint revision acknowledgement, while adding schema-v2 unknown-game preservation and restore-history byte-integrity assertions. Keep UI fake-socket and real host process tests separate.


## 2026-12-14 — v0.41 credential non-exposure assertions (PR #45)
- Added explicit runtime assertions that the in-memory TV bootstrap credential is absent from the actual process /api/lan-info HTTP body and the TV join acknowledgement, controller join acknowledgement, forwarded roll message, and controller roll acknowledgement.
- PR [#45](https://github.com/UForPel/wii-party-home/pull/45) merged as `9730af5e6a98aa406bcda113f375c3b27dd47586`. Exact-head CI `49185215664` and post-merge main CI `49185290867` passed; both ran install, build, and the full test suite.
- This follow-up closes the explicit credential-value non-exposure assertion gap in the v0.41 real-process test harness. Credentials remain memory-only and are not emitted in test logs.


- Final handoff correction: refreshed the v0.42 copyable prompt to the final verified main SHA `f5e82b00ba86815a4f8932ddaa2c242c564c1e9a` and exact-head CI `49185393109`; PR #44/#45 and both post-merge CI runs are included in its baseline.


## 2026-12-14 — v0.42 live audit and process-boundary gap (not implementation completion)
- Rechecked current main `cfa0cf6dcd5be0eacda3af7c765a89698164c07c`, exact-head CI [49185485628](https://github.com/UForPel/wii-party-home/actions/runs/49185485628), open PR search (0), PR #44/#45 merge records, and post-merge CI [49185016612](https://github.com/UForPel/wii-party-home/actions/runs/49185016612) / [49185290867](https://github.com/UForPel/wii-party-home/actions/runs/49185290867). Exact-head CI completed successfully with npm ci, production build, and npm test.
- Audited all seven Actions run pages: 666 runs total (275 success, 99 failure, 292 cancelled; 186 push, 480 pull_request). Repository metadata: `has_pages=false`.
- Read all seven operating docs plus `docs/REFERENCE_GUIDE.md` and `docs/IMPROVEMENT_LOOP.md`. The canonical operating-rules filename is `docs/OPERATING_RULES.md`, not `CHATGPT_OPERATING_RULES.md`.
- Found a test naming/evidence gap: `server/pattern-recall-outbox.node.mjs` has a test titled as host-process restart, but it restarts store/registry/WebSocket server objects within one Node process (no `spawn`). The separate real child-process suite `server/lan-host.node.mjs` exercises host restart/credential rotation for the registry/bowling checkpoint path, not the schema-v2 Pattern Recall pending outbox path.
- Existing outbox restart coverage asserts a committed state frame, controller replay acknowledgement, cleared pending action, preserved bowling entry, and unchanged restore-history fixture bytes. It does not prove a TV-side matching revision/appliedEventId acknowledgement gate, nor repeat unknown-game payload preservation across an OS-process restart. Do not claim these acceptance criteria complete.
- This cycle records the evidence and next acceptance gate only; no runtime source/test code was changed and no actual OS host process was launched in this execution environment. Live Pages and physical devices remain unverified.
- Next: implement the distinct child-process schema-v2 pending-outbox restart suite, TV acknowledgement gating, duplicate/stale-session tests, unknown-game payload round-trip, and restore-history byte-integrity checks; then run exact-head CI, review PR, merge only on green, and verify post-merge CI.


## 2026-12-14 — v0.42 TV-acknowledged outbox and real process restart (CI pending)
- Rechecked PR #46 exact-head CI [49186824680](https://github.com/UForPel/wii-party-home/actions/runs/49186824680) and [49186824701](https://github.com/UForPel/wii-party-home/actions/runs/49186824701): both completed successfully. Merged PR #46 as `13df1071e44a044a16969b2fbe60751a8a549c0a`; post-merge main CI [49188071762](https://github.com/UForPel/wii-party-home/actions/runs/49188071762) passed.
- Added schema-v2 Pattern Recall `pendingDelivery` state. The committed state and delivery marker are durable before broadcast. Only a TV member may clear the marker, and only when `revision` and `appliedEventId` exactly match. Wrong revision/event ID leaves it pending; new actions are rejected while delivery is unacknowledged.
- TV UI applies the matching state before sending `pattern_recall_state_applied`; repeated state delivery is acknowledged only if local state and revision already match. Controller `pattern_recall_ack` follows TV confirmation. Existing identity is still derived from server membership; client-supplied actor/session overrides are rejected.
- Schema-v2 validator now accepts unknown game IDs as opaque checksum-covered game payloads and skips normalization/projection of them. Pattern Recall persistence updates only that game, retaining bowling and unknown game objects.
- Added a UI fake-socket assertion, in-process harness TV auto-ack for positive protocol flow (negative ack cases remain in the OS-process suite), and a `spawn`-based `server/lan-host.mjs` test. The latter seeds an unacknowledged pending action, launches two real host processes against the exact same temporary checkpoint directory, checks mismatched and matching TV acknowledgements, duplicate event ID suppression, client identity/session override rejection, unknown-game and bowling preservation, and byte-identical binary restore-history content.
- Runtime branch `feat/v0.42-tv-acknowledged-outbox`; current recorded branch head at documentation update is pending final CI. The child-process test has not been executed in this assistant runtime; GitHub Actions exact-head CI is the execution evidence gate. No local device or external service used.
- Schema-v1 legacy bytes, copy-only migration backups, existing schema-v2 bowling payload, and restore-history bytes are not intentionally rewritten or deleted. Pages remains disabled/unverified; physical devices remain unverified. Free/local operation retained.


## 2026-12-14 — v0.42 runtime merged and post-merge verified
- PR #47 merged as `1160db5db8c7534266897da5fe5605fd69ad85b1`; feature HEAD `d2dfcffe8254dc7989bed5e8fbd6858379f66d5f`.
- Exact-head CI [49188739571](https://github.com/UForPel/wii-party-home/actions/runs/49188739571) passed: `npm ci`, TypeScript/Vite production build, Vitest 14 files / 100 tests, Node 92/92. Post-merge main CI [49188835886](https://github.com/UForPel/wii-party-home/actions/runs/49188835886) passed on the exact merge SHA with the same totals.
- First exact-head CI [49188629125](https://github.com/UForPel/wii-party-home/actions/runs/49188629125) failed one existing in-process reconnect case: recovery after a committed-but-unacknowledged delivery did not return the controller acknowledgement after TV confirmation. Fixed by passing the reconnecting controller socket through pending-delivery recovery and replying only after the TV acknowledgement. Fresh exact-head and post-merge CI passed.
- Real OS-process test passed in both PR and post-merge CI. It launches the actual `server/lan-host.mjs` twice with the exact same temporary checkpoint directory, persists a schema-v2 pending action, leaves the first process delivery unacknowledged, recovers the committed pending delivery in the second process, rejects wrong revision and wrong `appliedEventId`, accepts the exact TV acknowledgement, and confirms the marker is cleared only then.
- Verified duplicate event ID does not reapply the reducer; controller-supplied session identity override is rejected. Existing session-generation tests remain passing.
- Verified unknown schema-v2 game payload and known bowling game payload remain equal to their original fixture values; binary restore-history bytes remain identical across process restart. Existing schema-v1 byte-preservation/copy-only migration tests also pass.
- Pages artifact workflow [49188739617](https://github.com/UForPel/wii-party-home/actions/runs/49188739617) completed build and artifact upload; deploy skipped because repository `has_pages=false`. Live Pages deployment and physical PC/NAS/TV/phone testing remain unverified.
- No paid/cloud dependencies, local-device access, or external contact. Room code remains pairing-only, TV credential remains ephemeral, player assignment remains explicit, and the host remains authoritative. Free/local policy retained.


## 2026-12-14 — v0.44 bounded pendingDelivery retry and shutdown observability
- Start baseline: main 5262cb2c5db9b4ae8af9c705235a3c48a60300e9; prior post-merge CI 49198955683 was observed in progress during initial inspection (build passed; npm test still running). Open PR count was 0. Repository metadata reported has_pages=false.
- Reviewed the seven operating documents under docs/ plus docs/REFERENCE_GUIDE.md and docs/IMPROVEMENT_LOOP.md. docs/OPERATING_RULES.md is the operating-rules file; docs/CHATGPT_OPERATING_RULES.md does not exist.
- Identified that the prior delivery waiter used one fixed timeout without retransmitting to a reconnected TV. Added finite exponential retry delays (250, 500, 1000, 2000 ms), TV-only retransmission, pending-marker identity checks, single-flight delivery, idempotent repeated acknowledgement, and retry-exhaustion behavior that leaves durable state intact.
- Added deterministic short-delay tests for disconnect/reconnect during retry, concurrent duplicate recovery, repeated acknowledgement, controller acknowledgement rejection, and bounded retry exhaustion.
- Added aggregate-only host_shutdown_started / host_shutdown_complete JSON events with pending-delivery and retry counts, socket count, duration, and exit status; added a real child-process assertion that shutdown preserves one pending delivery and does not expose the TV credential.
- Implementation commit: 63b718ab49203c0b2216fcfa105c7c71f4d3878d (code/test changes). Documentation commit and PR/exact-head CI results are pending at this log revision.
- Local git clone was unavailable because the execution environment could not resolve github.com; local test execution is therefore unverified. GitHub exact-head CI is the authoritative next verification gate.
- Schema-v1 legacy bytes, copy-only migration backup, schema-v2 bowling data, unknown-game payload, and append-only restore-history are protected by unchanged code paths and regression assertions; final exact-head test evidence is pending.
- Pages and physical PC/NAS/TV/phone verification remain unverified. Free/local-only, pairing-only room code, TV credential, explicit player assignment, and server-authoritative state remain unchanged.

- Shutdown hardening follow-up: graceful shutdown now cancels scheduled in-memory delivery retry timers/waiters before socket closure, while retaining the durable pendingDelivery marker. The real child-process test stops with one retry scheduled, verifies cancellation telemetry, then restarts against the same checkpoint directory.

- Retry race hardening: added a final bounded acknowledgement grace window after the last TV retry. The deterministic reconnect test now withholds the first two retries and acknowledges asynchronously after the final send, proving the final response is not lost to a timer race.

- Additional CI reliability gap found: the CI verify job had no timeout, while baseline post-merge run 49198955683 remained in npm test with no status update since 02:31:21Z. Added a 15-minute job-level timeout on the feature branch to prevent future indefinite CI runs. The existing baseline run remains unresolved; timeout does not explain or repair its cause.


## v0.44 CI investigation and corrective commit
- Rechecked main SHA `5262cb2c5db9b4ae8af9c7052353a3c48a60300e9`, PR #50 HEAD `d76aac2dd5f29c2d18e8f0153ddd9f0730f6a72a`, exact-head CI `49206744193`, and baseline post-merge CI `49198955683`.
- Exact-head CI was `cancelled`, not successful. Its job log shows `real host controller reconnect race preserves the replacement socket after the stale socket closes` failed at `server/lan-host.node.mjs:457`: expected revision 1, got 0. The test had reconnected the controller but omitted the explicit TV `pattern_recall_assign_player` step, so the server correctly rejected the action under the existing authorization rule.
- The same test did not register cleanup for its client WebSockets on assertion failure. The workflow subsequently remained active until the 15-minute verify timeout cancelled it; the specific lingering handle was not independently identified, so record that causal detail as likely, not proven.
- Corrective commit `d5c8d6a73025f201361e0d7195c49275e4b4ebfb` adds explicit TV assignment after reconnect and unconditional test cleanup for replacement, old controller, and TV sockets. No server authorization behavior or checkpoint format was weakened.
- At the time of this entry, new exact-head CI had not yet appeared. Baseline run `49198955683` remained in progress with `npm test` active; its root cause remains unverified. PR #50 remains open and must not merge until exact-head CI passes.

- **Diagnosis correction:** after tracing message order, the test already had TV-authorized player assignment before disconnect. The actual failure was a queued `revision: 0` replay from the first controller join that was not consumed before the reconnect assertion. Commit `a3589da80724d8c7605087c42102f3575d96fb0b` consumes the first replay and validates the reconnect replay separately. The earlier hypothesis that assignment was missing was incorrect; no authorization relaxation was made.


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

## 2026-12-14 — v0.47 final bowling results
- Starting baseline rechecked: main `d5f5e255834fc115002ff30c08794671f5e2c6f9`; nine operating documents read; no open PRs; repository `has_pages=false`. The full Actions collection was reviewed across 8 pages (800 runs after PR creation).
- Added PR #53: [feat(v0.47): show final bowling standings](https://github.com/UForPel/wii-party-home/pull/53). Feature code HEAD: `f334429a94c4f6ba05f3922c7070427ffd343dc6`.
- Changed only `src/game/scoreboard.ts`, `src/game/scoreboard.test.ts`, `src/ui/App.tsx`, `src/ui/App.test.tsx`, and `src/ui/styles.css` for feature implementation.
- Added completed-game-only results projection. Totals come from existing scorecard projection / `Player.score`; no scoring engine or second score calculation was added. Competition ranking is deterministic (1, 1, 3), including multi-player ties.
- UI results use an accessible ordered list with rank/name/score text. The layout adapts for narrow screens and adds no essential animation; Reduced Motion disables any results animation/transition.
- Added tests for incomplete-state suppression, one-player completion, three-player results, two tied 300-point players plus a third-place player, and completed two-player TV results UI.
- Exact feature-head CI `49227160755` passed: production build; Vitest 14/14 files and 106/106 tests; Node integration suite 95/95. Pages artifact workflow `49227160721` succeeded and uploaded artifact `16723607214` (102,172 bytes); repository Pages is disabled (`has_pages=false`), so this is not a live deployment.
- Diff review found only the five presentation/projection/test files above. No checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payloads, append-only restore-history, LAN transport, credentials, or authorization files changed.
- PR #53 remains open while this nine-document evidence update is committed and its final exact-head CI is checked. Live Pages and physical-device validation remain unverified.

## v0.47 verified closeout — 2026-12-14
- PR #53 merged by squash. Final reviewed PR HEAD `0b302c9629ded252063d39e38fe09bec103e2396`; merge SHA `89750cad0b4210dd82141d05da024ba0e96dc5e2`.
- Exact final PR-head CI `49227521655` passed: build, Vitest 14/14 files / 106/106 tests, Node 95/95. Exact merge-SHA post-merge CI `49227644133` passed the same totals.
- PR Pages artifact workflow `49227521658` uploaded artifact `16723627728`; repository Pages setting remains `has_pages=false`. Live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- The final diff contains five feature/test/style files and these nine operating/reference documents. No scoring engine, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, or authorization files changed.

## 2026-12-14 — v0.48 rematch implementation (verification pending)
- Rechecked baseline main `ab37cde58059e10ef8365551e6068d598127e9a1`; open PRs: 0; all nine operating documents fetched; repository Pages disabled (`has_pages=false`). Reviewed all 804 Actions runs across nine pages: 181 CI successes, 90 CI failures, 240 CI cancellations, 163 Pages workflow successes, 26 Pages workflow failures, 104 Pages workflow cancellations. Historical failure/cancelled totals are not current-main status.
- Identified a user-facing gap: the existing `resetGame` action was only in the lower manual-input panel, so completed-game results did not offer an immediate rematch.
- v0.48 implementation adds a native rematch button to the final results panel, reuses `resetGame`, preserves local player names, resets the local pin slider to five, and keeps the existing LAN eight-slot reset/revision-sync behavior.
- Planned regression coverage: action hidden until game completion; button is keyboard-operable; complete two-player game returns to frame 1 with same roster; touch slider resets. No scoring engine, checkpoint, legacy data, append-only restore-history, or LAN protocol/authentication/authorization files are in scope.
- Exact-head CI, PR review, merge, merge-SHA CI, and final Pages/device evidence are pending. Do not mark these complete before direct GitHub evidence.

## v0.48 verified closeout — 2026-12-14
- PR #54 [feat(v0.48): add end-screen bowling rematch](https://github.com/UForPel/wii-party-home/pull/54) merged by squash. Reviewed PR HEAD `98a1236ec5c24bd768c98a6caade547420d83ffc`; exact merge SHA `c814a9c739076f380f063b4cafdfb380d8e7db2b`.
- Exact PR-head CI [49246018396](https://github.com/UForPel/wii-party-home/actions/runs/49246018396) passed: production build, Vitest 14/14 files / 107/107 tests, Node integration 95/95. Exact merge-SHA post-merge CI [49246169086](https://github.com/UForPel/wii-party-home/actions/runs/49246169086) passed the same totals.
- PR Pages build/artifact workflow [49246018435](https://github.com/UForPel/wii-party-home/actions/runs/49246018435) succeeded and uploaded artifact `16731293265`. Repository Pages remains disabled (`has_pages=false`); live Pages deployment is unverified.
- Physical-device validation remains unverified. No local device was accessed.
- Final PR diff: 12 files (three UI source/test/style files and nine operating/reference documents). No `src/game/bowling.ts`, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payload, append-only restore-history, LAN transport, credentials, authentication, or authorization files changed.

## 2026-12-14 — v0.49 local match history (implementation in CI)
- Starting main verified at c28046df6d0084ab03459910b59ab1b3bfb885db; open PRs: 0; all nine operating/reference documents fetched; 808 Actions runs reviewed across nine pages. Main CI 49246396530 succeeded. The Pages API endpoint was unavailable through the repository connector; the latest operating record says has_pages=false, so live Pages remains unverified.
- Added a TV-only session history containing the latest 20 completed projectBowlingResults snapshots. It is in React memory only and clears on reload; it does not write localStorage, IndexedDB, checkpoints, LAN messages, or restore-history.
- Added latest-vs-previous score comparison by exact player slot ID and name, with visible latest-minus-previous delta and explicit no-match state.
- Added UI integration coverage for a 300-point player, a zero-point opponent, rematch retention, second-game capture, and -300 / ±0 comparisons.
- Scope is limited to src/ui/App.tsx, src/ui/App.test.tsx, src/ui/styles.css, and nine operating/reference documents. No scoring engine, checkpoint, legacy, restore-history, or LAN auth/protocol file is changed.
- Exact-head CI, PR review, merge, and merge-SHA CI remain pending. Physical devices and live Pages remain unverified.

## 2026-12-14 — v0.49 initial exact-head verification
- PR #55: https://github.com/UForPel/wii-party-home/pull/55. Initial code/test/style HEAD e8b0c8dd39134f8f7cfbf600d4dd84f74cc3acd3.
- Exact-head CI 49249893252 completed successfully: production build succeeded; Vitest 14/14 files and 108/108 tests passed; Node integration 95/95 passed.
- Pages artifact workflow 49249893185 succeeded and uploaded github-pages artifact 16733337306 (103,231 bytes); the deploy job was skipped for pull_request. This is not live Pages evidence.
- Final PR scope review at this stage: 12 files (three UI source/test/style files and nine operating/reference documents); no scoring engine, checkpoint/schema, legacy payload, append-only restore-history, LAN transport, credential, authentication, or authorization path changed. PR mergeable; zero review threads and zero submitted reviews.
- The Pages settings endpoint could not be fetched in this cycle; the last recorded repository metadata says has_pages=false. Live Pages and physical-device validation remain unverified. A final documentation commit and its exact-head CI are still pending.

## 2026-12-14 — v0.49 verified closeout
- PR #55 [feat(v0.49): add session-local match history comparison](https://github.com/UForPel/wii-party-home/pull/55) merged by squash. Final reviewed PR HEAD: e8f56ee8078fcc16dad37d3ce0fbaf8d9d65d3c1. Exact merge SHA and main at feature closeout: c57124cd2d6f2079435e6a488cc3d6706d85e74c.
- Initial code-head CI 49249893252 passed; final PR-head CI 49250247167 passed; exact merge-SHA post-merge CI 49250393169 passed. Each successful run built production, passed Vitest 14/14 files / 108/108 tests, and Node integration 95/95.
- PR Pages artifact workflow 49250247151 succeeded and uploaded github-pages artifact 16733233262 (103,230 bytes); deploy job was skipped for pull_request. This does not establish live deployment.
- Final PR diff: 12 files (src/ui/App.tsx, src/ui/App.test.tsx, src/ui/styles.css, and all nine operating/reference documents). Review confirmed no changes to src/game/bowling.ts, checkpoint/schema, schema-v1 legacy bytes, schema-v2/unknown-game payloads, append-only restore-history, LAN transport, credentials, authentication, or authorization. PR mergeable; zero review threads and zero submitted reviews.
- Match history is a TV-only in-memory snapshot of projectBowlingResults, capped at 20, with exact player-slot/name comparison and latest-minus-previous deltas. It clears on reload and does not write localStorage, IndexedDB, checkpoint, LAN, or restore-history.
- Pages API could not be queried in this cycle; last verified repository setting was has_pages=false. Live Pages deployment and physical-device validation remain unverified. No local device was accessed.
- Next development opportunity: v0.50 multi-match player trend comparison across the retained session history, with accessible text summaries and no persistence or scoring changes.


## 2026-12-14 — v0.50 implementation
- Starting main: 131bfc486035e3d4343d91d1c88668eba451b439; confirmed current main and zero open PRs before work. Last baseline CI 49250945715 succeeded.
- Read all nine operating documents and reviewed the v0.49 TV history implementation. Added a read-only chronological per-player trend projection keyed by exact player slot ID plus player name.
- Trend table exposes recorded score, rank, score delta, and rank movement; the existing history cap of 20 and reload-clears behavior remain unchanged.
- Added UI coverage for trend rendering across the existing two-match rematch flow, plus synthetic multi-entry tests proving exact slot/name identity separation and chronological deltas. Verification and merge evidence will be added after the exact-head and post-merge gates.
- Scope exclusions: no src/game/bowling.ts, checkpoint, legacy payload, append-only restore-history, LAN authentication/authorization/protocol, or persistent history changes.


## 2026-12-14 — v0.50 verified closeout
- Baseline: main 131bfc486035e3d4343d91d1c88668eba451b439; zero open PRs; baseline CI 49250945715 succeeded. Read all nine operating documents and reviewed the v0.49 recent-20 session history.
- Implemented exact (playerId, playerName) grouping and chronological score/rank trend rows in src/ui/App.tsx. Added a semantic table with score/rank changes, keyboard-focusable horizontal scrolling, mobile spacing, and Reduced Motion override. History remains session memory only.
- PR #56 final head 342aa6c9f4ed02df3fd79dc83c9915c7014da8e1; diff 12 files / +156 -3. Final diff review found no protected scoring, checkpoint, legacy, append-only restore-history, or LAN auth/protocol files changed.
- Intermediate CI failures were investigated from complete logs: 49261247581, 49261387256, 49261608242, 49261773010, 49261954716, 49262068009, and 49262215482. They exposed test-selector scope, incomplete tenth-frame bonus fixtures, and incorrect tied-rank expectations; the fixtures/assertions were corrected. Run 49261184799 was cancelled by a newer PR head.
- Final exact PR-head CI 49262359435 passed: production build, Vitest 14/14 files / 109 tests, Node integration 95/95. PR #56 squash-merged to main at f15718388a25997948e2e2b68785c2409ad8ade3.
- Exact merge-SHA post-merge CI 49262544318 passed the same checks: build, Vitest 14/14 / 109, Node 95/95.
- Pages PR workflow 49262359426 built and uploaded artifact 16739625528; deployment job was skipped. The Pages API was unavailable in this cycle, so live Pages status remains unverified. Physical-device validation was not performed and remains unverified.
- No local device was accessed; no scoring, persistence, checkpoint, legacy, restore-history, or LAN authority/protocol changes were made.


## 2026-12-14 — v0.51 first-appearance trend clarity (implementation started)
- Baseline main: ecaa667612272664ed94e177cd4f73e60511b1f5; baseline push CI 49263354697 succeeded; open PR count was 0.
- Re-read all nine operating/reference documents. v0.50 is complete: PR #56 merge f15718388a25997948e2e2b68785c2409ad8ade3; exact PR CI 49262359435 and merge-SHA CI 49262544318 passed (Vitest 109, Node 95/95).
- v0.51 scope: make the first appearance of each exact player-slot/name trend explicit, then remove the explanatory state when a second matching appearance exists.
- Changes are limited to TV presentation, UI tests, CSS, and nine operating/reference documents. Protected score, checkpoint, legacy, append-only restore-history, and LAN protocol/authorization paths remain excluded.
- Branch: feat/v0.51-trend-empty-state. Exact-head CI and PR review are pending; no merge or device/Pages claim is made.



## 2026-12-14 — v0.51 verified closeout
- Baseline main: ecaa667612272664ed94e177cd4f73e60511b1f5; baseline push CI 49263354697 passed; open PRs 0. All nine operating/reference documents were read before implementation.
- PR #57 (feat(v0.51): clarify first player trend appearances) merged by squash. Final PR head: e67ca26751609a32eb2cb80d2f9d40750519d375; merge/main SHA: 40a95cd228a8577d5f615658c912897e59a16819.
- Exact PR-head CI 49264739737 passed: npm ci, production build, Vitest 14/14 files / 109 tests, Node integration 95/95. Exact merge-SHA post-merge CI 49264891977 passed the same checks.
- Pages artifact workflow 49264739953 completed successfully and uploaded the build artifact; deploy job was skipped. This does not establish a live Pages URL or deployment. Physical-device validation was not performed.
- Final PR diff: 12 files / 87 additions / 0 deletions: three TV UI/test/style files plus nine operating/reference documents. The feature shows an explicit no-prior-match explanation for one exact slot/name appearance and hides it after the second matching appearance.
- Protected score calculation, checkpoint/schema, legacy payloads, append-only restore-history, LAN authentication/authorization/protocol, and free/local operation were unchanged.
- Actions evidence in this cycle is commit-scoped for the baseline, exact PR head, Pages artifact workflow, and exact merge SHA. The connected GitHub reader did not expose a repository-wide historical Actions listing endpoint; no claim is made that every historical run was re-enumerated.
- Live Pages deployment and physical TV/phone behavior remain unverified.


## 2026-12-14 — v0.52 controller turn guidance (implementation started)
- Baseline main: db42c8bdd6154b4088b615726fc058708f243d8d; latest commit search confirmed this is the newest commit. Document CI 49265219470 completed successfully; verify job passed npm ci, production build, and tests.
- Open PRs: 0. PR #57 is merged at 40a95cd228a8577d5f615658c912897e59a16819; its exact-head CI 49264739737 and merge-SHA CI 49264891977 passed (Vitest 109/109, Node 95/95).
- Re-read all nine operating/reference documents. Available Actions evidence is commit-scoped; this connector exposes commit-specific workflow runs but not a repository-wide historical Actions enumeration endpoint. Baseline push CI passed; no pull_request, workflow_dispatch, or schedule runs were returned for the baseline SHA.
- Pages: README and project records report has_pages=false; pages.yml only deploys on explicit workflow_dispatch to main and prior artifact workflows skipped deployment. Live Pages is not available/verified. Physical devices remain unverified.
- Evidence-backed gap: ControllerScreen disabled the LAN throw button when it was not the assigned player's turn or the game was complete, but its status text only said whose turn it was and gave no explicit explanation for unassigned or completed states. The controller UI had no regression tests.
- v0.52 scope: add a pure display-only controller turn-status projection for awaiting game state, unassigned slot, own turn, another player's turn, and completed game; expose the LAN status as role=status / aria-live=polite and test every branch.
- Protected boundaries: no LAN protocol/auth/authorization, scoring, checkpoint/schema, legacy, append-only restore-history, or paid-service changes.
- Branch: feat/v0.52-controller-turn-guidance. Exact-head CI and PR review pending.


## 2026-12-14 — v0.52 verified closeout
- Baseline main db42c8bdd6154b4088b615726fc058708f243d8d confirmed as newest commit; document CI 49265219470 passed. No open PRs at cycle start. All nine operating/reference documents were re-read.
- v0.51 PR #57 remained merged at 40a95cd228a8577d5f615658c912897e59a16819; exact-head CI 49264739737 and merge-SHA CI 49264891977 passed (Vitest 109/109, Node 95/95).
- Evidence-backed gap: controller LAN UI disabled throwing for unassigned/waiting/completed states without a clear explanation, and had no dedicated controller turn guidance tests.
- Implemented pure display projection describeControllerTurnStatus for five states: no game state, no slot assignment, own turn, another player's turn, completed game. LAN status is announced via role=status / aria-live=polite. A final diff review caught that the no-state message was initially hidden behind a conditional; the UI was corrected to always show it before exact-head CI.
- PR #58 merged by squash. Final reviewed HEAD a9649626327d0397c081fbe2e406dd4a3e813c79; exact merge/main SHA 5bae6cf75cf8ba70648e4b4b15195f427d995180.
- Exact PR-head CI 49268203740 passed npm ci, production build, Vitest 14/14 files / 113 tests, Node integration 95/95. Exact merge-SHA post-merge CI 49268398859 passed the same checks.
- Pages artifact workflow 49268203691 succeeded and uploaded artifact 16740869382 (104,225 bytes; SHA-256 b283bf2b218fb34e059f673d7f09a6a5703dad60ac1a298afa6b3d7d05fff0fa). Deploy job skipped because has_pages=false. Live Pages and physical-device validation remain unverified.
- Final PR diff: 12 files / +113 -2 (three UI/test/style files plus nine operating/reference documents). No LAN protocol/auth/authorization, scoring engine, checkpoint/schema, legacy data, append-only restore-history, or paid-service changes.
- Available Actions evidence: baseline commit CI 49265219470, PR-head CI 49268203740, PR Pages artifact workflow 49268203691, and merge-SHA CI 49268398859 checked. The connected reader provides commit-scoped runs, not a repository-wide historical Actions enumeration endpoint; do not claim all historical runs were enumerated.
- Open PRs after merge: 0. Main at closeout: 5bae6cf75cf8ba70648e4b4b15195f427d995180.
- Next cycle should inspect the current product and tests afresh before choosing a new bounded issue; no speculative v0.53 feature has been preselected.


## 2026-12-14 — v0.53 verified closeout
- Baseline main SHA verified: 4da2ad5e650e26bf9a9a8cffc583e0f1a1f14685. The requested v0.52 exact-head CI 49268203740, merge-SHA CI 49268398859, and final docs CI 49268668673 were rechecked; all succeeded. Nine operating/reference documents were read. Open PRs at baseline: 0.
- Repository Actions history was inspected across all 9 pages (865 runs at the time of inspection): 378 success, 123 failure, and 364 cancelled. The only workflows in the returned history were CI and Deploy GitHub Pages. The latest baseline main CI was 49268668673 success.
- Current UI inspection found that ControllerScreen's top expected-pin display used the raw resolved input while the slider and send path independently clamped to the host-reported remaining pins. This could show 5 expected pins with only 3 remaining while sending 3.
- Acceptance: visible and requested values share one projection capped by BowlingState.pins; touch and motion both obey the cap; invalid limits normalize safely; no authority/scoring/persistence changes.
- PR #59: https://github.com/UForPel/wii-party-home/pull/59. Initial feature head 2cb64ff4a220311497be36eca09c041e96609e7e failed CI 49279144858 at production build because an obsolete resolveControllerPins import remained unused under noUnusedLocals. Removed that import; final reviewed head d22b2f19948d01d3f472e41fc973768e313983e2 passed exact-head CI 49279276338 (build and full test command success).
- Full PR diff reviewed: 3 files, +30/-3. Changes limited to src/controller/input.ts, its tests, and the ControllerScreen import/use. No score engine, checkpoint/schema, legacy payload, append-only restore-history, LAN auth/authorization/protocol, or paid-service files changed.
- PR #59 squash-merged. Exact merge/main SHA: c4c3e41ea4952a26f438198a1bcc926afbb8e114. Exact merge-SHA post-merge CI 49279423550 passed production build and full test command. Open PRs after merge: 0.
- Pages metadata reports has_pages=false. The PR Pages workflow artifact build succeeded but did not establish a live deployment; live Pages remains unverified. Physical-device behavior was not tested and remains unverified.
- Next: v0.54 must begin with live main/PR/Actions/Pages/doc recheck, then inspect current UI/tests for one evidence-backed improvement. Maintain free/local operation and all protected data/protocol boundaries.


## v0.53 documentation verification addendum
- All nine operating/reference documents were updated on main. The documentation batch ended at 77ac3a0d51fa1c91f70a3d721360dfe7b508fcb9.
- Exact-main documentation CI 49279893352 passed: npm ci, production build, and the full npm test command.
- The nine-document batch preserves the verified v0.53 outcome, the first corrected CI failure, protected boundaries, Pages/device unverified status, and the v0.54 handoff prompt. The current follow-up SESSION_LOG commit is separately checked by its own main CI after this update.

## 2026-12-14 — Wii-like motion product requirement recorded
- User clarified the core experience: phone held with right edge toward player; actual swing should drive tennis racket/ball interaction or boxing fist/tool.
- Local two-player TV play requires independent split-screen views; remote participants each require first-person views with LAN-synchronized match state.
- Gap found: this requirement was absent from the v0.53 operating record. v0.53 itself only fixed bowling remaining-pin preview/request consistency; it did not implement swing recognition.
- Requirement is now recorded as a target, not as shipped functionality. Next cycle must audit source/tests and classify each capability with evidence. Touch/keyboard, Reduced Motion, free/local, and LAN security boundaries remain. No physical device access performed.

## 2026-12-14 — v0.54 calibrated swing input
- Live baseline verified: main `4c18016d0d8ce46e31f9faf5e1ff7af5657e931c`; no open PRs; baseline CI `49296520100` success; repository `has_pages=false`; 889 total Actions runs reported by GitHub (latest 100 inspected).
- Read all nine operating/reference documents and audited motion controller, UI, CSS, bowling and Pattern Recall source/tests.
- Finding: previous controller only read gravity tilt and linear acceleration magnitude; it had no ready-pose calibration or dynamic swing classifier. No independent TV split-screen camera or remote first-person renderer was found in the audited UI.
- Added normalized acceleration/rotationRate sample extraction, neutral-pose calibration, pure swing classification, and a controller flow that triggers the existing bowling roll request after a detected movement. A 700ms local cooldown limits repeated triggers. Manual touch throw remains available.
- Added deterministic tests for sample normalization, minimum calibration samples, learned bias, quiet/static-tilt rejection, gyro direction, acceleration-only fallback, and bias subtraction.
- Current capability boundary: calibrated software classification and bowling action trigger are code-level only; thresholds and physical behavior are not validated on devices. Tennis/boxing tool mapping, independent split-screen, remote first-person and motion-pose sync remain future/unverified.
- Await exact PR-head CI before merge. No physical device/TV access performed. Protected checkpoint/schema, legacy payload, append-only restore-history, LAN authority/security/protocol, and paid-service boundaries remain untouched.

## 2026-12-14 — v0.54 CI failure diagnosis and correction
- PR #60 first exact-head CI `49298644581` failed during TypeScript build because the new controller UI test referenced a mount helper scoped inside another describe block; test typing errors followed from the missing helper. Added a locally scoped React root/host and typed button lookup.
- Second exact-head CI `49299001553` passed build and 14/15 Vitest files but failed one of 125 tests: arithmetic mean produced `0.19999999999999998` / `-0.09999999999999999`, while the test expected exact decimal values. Changed only the floating-point assertions to `toBeCloseTo`.
- Corrected code HEAD `f30a429bb886556cb0dc4b2399c9cc08feb4b2a0`; exact-head CI `49299148912` passed build, Vitest 15/15 files / 125/125 tests, and Node 95/95.
- Pages workflow `49299149033` passed build and artifact upload; deploy skipped because `has_pages=false`. No live Pages deployment claimed.
- Full Actions pagination now reports 891 runs across 9 pages: CI 205 success / 99 failure / 275 cancelled; Pages 179 success / 28 failure / 105 cancelled.
- Documentation closeout below will advance the PR HEAD; rerun exact-head CI before merge. No protected data/LAN authority files changed; physical phone/TV remains unverified.

## 2026-12-14 — v0.54 merged and post-merge verified
- PR #60 [feat(v0.54): add calibrated phone swing input](https://github.com/UForPel/wii-party-home/pull/60) squash-merged.
- Final PR HEAD: `58076d479d8f76288375b74d2fceddd31a022f83`; exact-head CI `49299499957` passed: build, Vitest 15/15 files / 125/125 tests, Node 95/95.
- Exact merge SHA: `f7366f0b5b2bcda57f37acfcfe3ac125b326586e`; post-merge CI `49299711286` passed build and full test job.
- Pages artifact `49299500019` passed build/upload; deploy was skipped because `has_pages=false`. Live Pages and physical phone/TV behavior remain unverified.
- PR validation failures preserved: `49298644581` test helper scope/type errors fixed; `49299001553` float exact-equality test fixed with tolerance; final PR-head and merge-SHA runs green.
- 9 operating/reference documents now contain the product requirement, source-audit matrix, implementation scope, failed CI learnings, and final verification.
- Final implementation: calibrated sensor bias + gyro/acceleration swing classifier, 700ms local cooldown, detected swing dispatches the existing bowling roll request; touch fallback and host authority retained.
- Remaining: continuous tennis racket/boxing fist/tool tracking, ball trajectory/impact physics, local TV split-screen, remote participant first-person, motion-pose LAN sync, and physical-device testing.

## 2026-12-15 — v0.55 game-specific motion action contract (implementation in review)
- Rechecked baseline main commit afc0cc90b4c0150f9b459aaa57308578f5c7d2db; recent commit search returned this as the newest commit. Repository metadata confirms default branch main, public visibility, and has_pages=false.
- Start-of-cycle open PR search returned 0. SHA-targeted push workflow query returned CI run 49300016827 with conclusion success. The connector exposes commit-targeted workflow runs but not full historical Actions pagination; do not represent the whole Actions inventory as rechecked in this cycle.
- Read the nine operating/reference documents: PROJECT_MEMORY, OPERATING_RULES, DECISIONS, SESSION_LOG, PROJECT_STATUS, ROADMAP, BUTTONS_AND_ACTIONS, REFERENCE_GUIDE, IMPROVEMENT_LOOP. Re-audited v0.54 source: src/controller/motion.ts, src/controller/swing.ts, src/ui/App.tsx, controller and classifier tests, and styles.
- Implemented src/controller/motion-action.ts: deterministic game-scoped direction/speed/intensity contract; isolated bowling-ball and tennis-racket projections; pure tennis ball-contact/collision helper. Added seven deterministic adapter/collision tests.
- Integrated a controller-local bowling tool preview. Direction controls offset, intensity controls scale/opacity, speed controls transition duration. Existing roll message is unchanged; no motion pose is sent over LAN and the TV host remains authoritative. Touch fallback remains available; Reduced Motion removes the decorative transition while status text remains.
- Added controller UI assertions for visible tool response, speed/intensity labels, transform projection, and touch fallback.
- Combat/fist motion mapping is excluded from this increment. TV split-screen independent cameras and remote participant-specific first-person rendering remain planned/unverified. Tennis is adapter/collision foundation only, not a playable scene.
- Protected checkpoint/schema, legacy payload, append-only restore-history, LAN authentication/authorization/protocol, free/local operation were not targeted. Physical phone/TV testing remains unverified; Pages remains disabled.
- Validation status at log creation: exact feature-head CI, full diff review, PR, merge, exact merge-SHA CI and final main CI pending. Record failures and final evidence in a subsequent append; do not claim completion before checks.

## v0.55 initial CI failure and correction (2026-12-15)
- First PR-head CI run 49412731778 on the earlier head 0fb2e66dd7dc308033e3702eb439e60e1e030b49: production build passed; Vitest failed 3 assertions (131/134 passed). Full job log identified: binary floating-point output 10.799999999999999 vs expected 10.8; tennis adapter duration formula produced 456ms while test incorrectly expected 463ms; UI assertion inspected the previous inline transform representation after the preview moved to CSS-variable animation.
- Pages workflow 49412731775 built/uploaded the artifact successfully; deploy job skipped because repository Pages is disabled (has_pages=false). This is not live deployment evidence.
- Corrections: round deterministic screen projections to three decimal places; correct the tennis adapter duration expectation to 456ms; inspect CSS custom properties with tolerance comparisons; replay identical-direction movement using a keyed animation from neutral pose.
- These fixes advance the PR beyond the failing head. That failure is retained as a learning record, not counted as a pass. Exact final-head CI remains required.

## v0.55 merged and verified (2026-12-15)
- PR #61 squash-merged: https://github.com/UForPel/wii-party-home/pull/61.
- Final PR head: 3de6326fc2797fb3200fe5b5aa130ac728347800. Exact-head CI run 49413145958 passed: production build, Vitest 16/16 files and 134/134 tests, Node 95/95.
- Merge SHA / main at verification: 2fa5accd5bd55688b891f83151b92e2891c94d8d. Exact merge-SHA push CI run 49413403926 passed: production build, Vitest 16/16 files and 134/134 tests, Node 95/95.
- Pages PR artifact build/upload run 49413145830 passed; deploy skipped because has_pages=false. Live Pages remains disabled/unavailable.
- Open PR search after merge returned 0. The current connector allowed SHA-targeted workflow checks but not a complete historical Actions pagination in this cycle; full Actions history is therefore not claimed as re-audited.
- v0.55 delivers the game-scoped direction/speed/intensity contract, local bowling tool preview, and isolated tennis racket/collision foundation. Tennis is not yet a playable scene. Existing bowling scoring authority and LAN host authority/protocol remain unchanged.
- Combat/fist mapping is excluded. TV independent split-screen and remote participant-specific first-person rendering remain planned/unverified. Physical phone/TV testing remains unverified.
- Touch/keyboard fallback, Reduced Motion, free/local operation, checkpoint/schema, legacy payloads, append-only restore-history, and LAN authentication/authorization/protocol remain protected.

## 2026-12-15 — v0.56 TV two-player independent camera viewports (implementation in review)
- Rechecked repository UForPel/wii-party-home. Latest main matched requested baseline exactly: 993dd787902516cd0b70c6d9815f8f4f2296e398. Repository is public, default branch main, and write permissions are available.
- Open PR search returned 0. Main SHA-targeted Actions: push run 49413680914 (CI #608) completed success; pull_request, schedule and workflow_dispatch queries returned no runs for this SHA. The available connector has commit/event-targeted workflow lookup but no complete repository-wide Actions history pagination, so the entire historical Actions inventory cannot be certified as read in this cycle.
- Re-read all nine operating/reference documents: PROJECT_MEMORY.md, OPERATING_RULES.md, DECISIONS.md, SESSION_LOG.md, PROJECT_STATUS.md, ROADMAP.md, BUTTONS_AND_ACTIONS.md, REFERENCE_GUIDE.md, IMPROVEMENT_LOOP.md. Also reviewed the current BowlingState shape, TV renderer, App UI tests, styles and v0.55 motion contract.
- Pages: the latest recorded repository setting in the v0.55 closeout is has_pages=false. Current repository metadata response omits the Pages setting and no Pages workflow file was returned by the available code search. Retain the last verified disabled state; do not claim live deployment.
- Created branch feat/v0.56-tv-split-screen-cameras from the exact main baseline.
- Added SplitScreenCameras with two separately clipped player render viewports and deterministic, symmetric camera projection values (slot 0 yaw/pan -11deg/-4%; slot 1 +11deg/+4%; pitch 48deg; perspective 720px). Each view renders its own lane/pins/ball subtree and reads only existing player identity/score, active turn, frame, ball and roll sequence.
- Mounted the two-view component in TvScreen and added CSS responsive layout plus Reduced Motion suppression for decorative ball travel. Added deterministic projection/component tests and an App integration assertion for two distinct camera yaw values.
- Authority boundary: no game reducer, score logic, LAN client/server protocol, authentication/authorization, checkpoint/schema, legacy payload, restore-history or persistence code changed. The renderer never sends messages or applies rolls. Touch/keyboard fallback and free/local operation remain unchanged.
- Honest scope: this is a real DOM/CSS 2.5D independent-view rendering proof in the current renderer, not a full 3D engine camera or physical TV compatibility proof. Only the first two player slots are shown. Remote participant-specific first-person remains planned/unverified. Physical phone/TV test remains unverified.
- Current feature branch code HEAD before documentation: 03c46d3855174d4cc17ba50a1e7df331c56fbf21. Exact-head CI, full PR diff review, PR creation, merge, exact merge-SHA CI and final main CI are pending.

## v0.56 first PR CI finding and correction (2026-12-15)
- Initial PR-head CI run 49414734719 (#609) passed TypeScript/production build and the new SplitScreenCameras suite (3/3), but failed one existing App UI test. The completed-game test used a generic `.frame-tag` selector; the new DUAL VIEW badge became the first match instead of the existing FINAL scorecard badge.
- The failure was a test-selector collision, not a scoring/state regression. Corrected the assertion to scope the selector to `.bowling-scoreboard .frame-tag`.
- PR Pages artifact workflow 49414734769 completed build and upload successfully; deploy job was skipped. This is not live Pages deployment evidence.
- The fix is on a newer branch head than the failing run. Re-run full exact-head CI before merge; the failed run remains recorded as a failure.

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

## v0.57 session — read-only remote participant view model (2026-12-15)
- Baseline rechecked: main started at `dc6a3bc994ee4c998f69597047b5c65d0afc3805`; open PR search returned 0. Recent Actions API reports 952 total historical runs and latest main CI #623 / `49415377477` success. Full historical Actions pagination was not audited.
- Read all nine operating/reference documents from `docs/`; inspected CI and Pages workflow definitions plus current LAN client, TV state-sync, BowlingState, and v0.56 split-screen renderer.
- Implemented `src/ui/participant-first-person-view.ts` and deterministic tests. The contract distinguishes waiting, unassigned, invalid slot, and ready participant-scoped state; it reads existing host game state and does not mutate it.
- No remote first-person scene was mounted. The view model explicitly marks rendering as not implemented; remote first-person rendering and real phone/TV tests remain planned/unverified.
- Protected scoring, LAN auth/authorization/protocol, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard, Reduced Motion, and free/local boundaries were not modified. No paid dependency/service added.
- Pages setting lookup was not available through the connector's supported endpoint; Pages workflow only builds/uploads an artifact for PRs and deploys solely on manual workflow_dispatch on main. Live Pages remains unverified.
- At this initial log entry, exact-head CI and PR closeout were pending; the verified merge, post-merge CI, and final main CI evidence are recorded in the v0.57 closeout section below.

## v0.57 CI correction — bowling turn fixture (2026-12-15)
- First exact PR CI #624 / run `49416804842` passed dependency install and production build, then failed 1 of 141 Vitest tests. The assertion expected PLAYER 2 to be active after PLAYER 1's first roll, but the bowling engine correctly keeps PLAYER 1 active for the second ball.
- Corrected the deterministic fixture to apply both first-frame balls (7 + 2), then assert PLAYER 1's score is 9 and PLAYER 2 owns the next turn. This changes only test setup; no scoring logic or authority was changed.
- Re-run the entire suite on the new exact PR HEAD; the initial failure remains recorded and is not counted as a successful validation.

## v0.57 verified closeout — PR #63 (2026-12-15)
- PR #63 [read-only remote participant first-person view model](https://github.com/UForPel/wii-party-home/pull/63) squash-merged at `9f60c0448f551e080580e601ddab7c63ad6dab76`; final reviewed feature HEAD `7fe63ff46adf3d256fe78f472b6ea39b864e83ec`.
- Exact PR-head CI #626 / [run 49416933477](https://github.com/UForPel/wii-party-home/actions/runs/49416933477) passed production build, Vitest 18/18 files / 141/141 tests, and Node 95/95. Exact merge-SHA CI #627 / [run 49417095198](https://github.com/UForPel/wii-party-home/actions/runs/49417095198) passed the same totals.
- The first exact PR CI #624 failed one new test because its fixture expected a turn change after only one bowling ball. The BowlingState engine correctly retained the active player for ball two. The fixture was corrected to apply 7 + 2, the failure was retained in this log, and final exact-head CI passed. Intermediate run #625 was cancelled by the subsequent head update.
- Full Actions run inventory was paginated and retrieved: 959/959 unique runs across CI (627) and Deploy GitHub Pages (332); 408 success, 428 cancelled, 132 failure, 0 still running at audit time. This is a historical aggregate, not a claim that every past failed run was individually debugged.
- Pages workflow #332 / [run 49416933476](https://github.com/UForPel/wii-party-home/actions/runs/49416933476) built and uploaded artifact `16819907895`; deploy job skipped. Pages settings endpoint was not available through the connector, so live Pages remains unverified.
- Diff review: 11 files, +190/-0; two new source/test files and nine operating documents. No score reducer, LAN client/server/auth/authorization/protocol, checkpoint/schema, legacy payload, append-only restore-history, or dependency files changed.
- Remote first-person scene is not rendered; the model explicitly says `rendering: 'not-implemented'`. Actual participant first-person rendering and physical phone/TV tests remain planned/unverified. Free/local and accessibility boundaries remain unchanged.
- Final closeout Actions inventory: 968/968 unique runs retrieved across CI (636) and Deploy GitHub Pages (332); 294 push and 674 pull_request events; 408 success, 428 cancelled, 132 failure; 0 still running.

## v0.58 implementation record — participant first-person scene
- Baseline main verified: `e74d7fab11aa0e6b7e6dde26e6fc68d29c38268c`; no open PRs; repository Pages setting `has_pages=false`; full Actions inventory at start: 970/970 runs (CI 638, Pages 332), 410 success, 428 cancelled, 132 failure, 0 running.
- Added `ParticipantFirstPersonScene.tsx` and deterministic JSDOM tests. Integrated it into `ControllerScreen` only while LAN mode has a room code. It consumes the existing gameState, participant ID/name from the existing roster, playerSlot assigned by the host, and connection status.
- Scene shows participant-scoped lane perspective, remaining pins, ball, frame/ball, score, turn status, and completed-game status. On reconnect it hides stale host state and returns to a waiting panel.
- Added responsive CSS, keyboard focus semantics, `touch-action: pan-y`, and explicit `prefers-reduced-motion` suppression. Touch slider/throw controls are not replaced or intercepted.
- Updated the v0.57 projection marker to `rendering: 'component-renderer'` now that the React scene exists. This marker does not mean physical remote-device behavior is validated.
- No LAN transport/client/server, protocol, scoring engine, host authority, checkpoint/schema, legacy payload, append-only restore-history, or dependency files were changed.
- At initial log time, PR review, merge and final CI evidence were pending; see the v0.58 verified closeout section below. Physical phone/TV tests remain unverified.
### v0.58 first CI findings and correction
- Exact PR CI #640 / run `49420357131` passed dependency install and production build, then failed 2 of 147 Vitest assertions. One waiting-state fixture expected wording for a connected-but-not-yet-synchronized TV state; the component used the generic disconnected message. The second expected 8 visible pins after a completed two-ball frame, but BowlingState had correctly reset the next player's rack to 10.
- Corrected the connected/no-state message to explicitly say it is waiting for the TV-synchronized state, and changed the pin assertion to compare against the actual host-reported `game.pins`. No gameplay state, scoring, or LAN behavior changed.
- The initial run is retained as a failed validation; rerun the complete suite on the corrected exact PR HEAD.

## v0.58 verified closeout — PR #64
- PR [#64](https://github.com/UForPel/wii-party-home/pull/64) squash-merged from exact reviewed HEAD `11e92ae680c7b2502579b12de8c94cf0d1bef288` at merge SHA `2e5689fda243edd3f09423a011f328cd5a860ba3`.
- Exact PR-head CI [#642](https://github.com/UForPel/wii-party-home/actions/runs/49420541000) passed production build, Vitest 19/19 files / 147/147 tests, and Node 95/95. Exact merge-SHA post-merge CI [#643](https://github.com/UForPel/wii-party-home/actions/runs/49420732517) passed the same totals.
- First full CI #640 failed two test assertions: the connected-but-unsynchronized waiting message and an incorrect expectation that a completed frame retained eight pins. The UI now distinguishes connected/no-state from disconnected; the pin test compares with host-reported `game.pins`. Final exact-head CI passed. Earlier superseded runs #639 and #641 were cancelled after branch updates.
- Pages workflow [#336](https://github.com/UForPel/wii-party-home/actions/runs/49420541060) successfully built and uploaded artifact `16822577609`; deploy was skipped. Repository Pages setting is `has_pages=false`; live Pages is not deployed.
- Full PR diff review: 16 files, +382/-4; seven UI source/test/style files and nine operating docs. No scoring engine, LAN client/server/protocol/auth, checkpoint/schema, legacy payload, append-only restore-history, or dependency files changed.
- Automated DOM tests render two isolated participant views, waiting/reconnecting, unassigned/invalid, completed, score/turn and remaining-pin state. App integration test feeds existing LAN join/state events through a fake socket and verifies the controller screen. This is automated rendering evidence only.
- Touch slider and throw action remain present; the scene itself is keyboard focusable, vertically touch-scrollable, responsive, static by default, and has a Reduced Motion override.
- Physical phone/TV rendering, real two-phone LAN isolation, and live Pages deployment remain unverified. No local device was accessed.


## v0.59 implementation — host-accepted participant roll feedback (2026-12-15)
- Baseline main: `c5cefe7cac541c878d9dff3ac8706a81cea9d100`. Final main CI #652 / run `49420990540` was pending at initial inspection but subsequently completed successfully. Its verify job completed install, production build, and Node test runner 95/95; the complete run log also reports the full test suite passed (19 Vitest files / 147 tests, 95 Node tests). #650 / run `49420974927` was cancelled; its job-log endpoint returned 404, so no detailed cancellation log is claimed.
- Implemented participant-only ball travel feedback when connected host-synchronized state shows that assigned player's roll count increasing. First connection/reconnect establishes a baseline to avoid replaying historical actions; another player's roll clears the feedback.
- Added accessible text confirmation and Reduced Motion suppression. The feature does not submit actions, change score calculations, or modify LAN messages/protocol, checkpoint/schema, legacy payloads, or append-only restore-history.
- Added deterministic DOM tests for own-roll animation, other-player isolation, and no replay on initial connection/reconnect. Exact-head CI and PR review/merge remain pending at this entry; do not mark tests as passed before CI evidence.
- Nine operating/reference documents are being updated in this PR. Pages and physical phone/TV/multi-device LAN validation remain unverified.



## v0.59 verified closeout — PR #65 (2026-12-15)
- Initial main `c5cefe7cac541c878d9dff3ac8706a81cea9d100`: CI #652 / run `49420990540` completed successfully after the initial pending observation. Job log verifies `npm ci`, production build, Vitest 19/19 files / 147/147 tests, and Node 95/95.
- Older run #650 / `49420974927` finished cancelled. Its job-log endpoint returned 404; detailed cause remains unavailable and is not represented as a passing validation.
- PR #65 reviewed across 12 files (3 implementation/test/style files + 9 operating/reference documents); no review threads. Exact feature HEAD `4da18a7598c13c221999a98b9444ecb9b3fc7c15`.
- Exact PR-head CI #655 / run `49438532111` passed: build, Vitest 19/19 files / 149/149 tests, Node 95/95. Pages workflow #339 / run `49438532159` built and uploaded artifact; deploy job skipped for pull_request.
- PR #65 squash-merged at `c8f9d65fe29bbe082fd87a38a28423afae719a17`. Exact merge-SHA CI #656 / run `49438654942` passed the same build and test totals.
- No LAN client/server/auth/authorization/protocol, scoring engine, checkpoint/schema, legacy payload, append-only restore-history, or dependency files changed. Touch/keyboard fallback, Reduced Motion, and free/local operation were preserved.
- Pages: last recorded repository setting `has_pages=false`; the current settings endpoint was unavailable. Artifact upload is not live deployment evidence.
- Physical phone/TV, actual multi-device LAN rendering, and live Pages deployment remain unverified. Full historical Actions pagination was not exposed by the available connector; only the identified SHA-targeted runs and PR Pages run were verified.



## v0.59 main documentation CI follow-up
- Documentation closeout commit `3d54abe244405c5a219badd03278a4fc67d7972d` passed final-main CI #665 / run `49438958558`: `npm ci`, production build, Vitest 19/19 files / 149/149 tests, Node 95/95.
- The follow-up status/roadmap wording is being synchronized with that evidence; the newest documentation-only main commit receives its own exact-SHA CI check.



## v0.60 implementation — participant feedback identity isolation (2026-12-15)
- Baseline main: `68b99015f91cd282da57abcd87de768c3c6be7b8`. Initial open PR search: 0. Repository Pages metadata: `has_pages=false`.
- Paginated the repository Actions API: 1,007/1,007 run records across 11 pages; all were completed at audit time. Historical outcomes: 423 success, 451 cancelled, 133 failure, 0 in progress. These are historical totals, not the current main CI result.
- Read the nine operating/reference docs and inspected the v0.59 participant scene, DOM tests, projection, styles, and bowling reducer.
- Found that accepted-roll UI state stored only a count. A new participant/slot with the same count could render the previous participant's feedback for one render before the effect reset it.
- Changed feedback state to carry `participant.id:playerSlot` plus roll count and gate display synchronously during render. Corrected stale projection API documentation from `not-implemented` to `component-renderer`, without implying device validation.
- Added tests for identity and slot changes with equal counts, a final accepted roll completing the game, and Reduced Motion CSS suppression while accessible text remains.
- Branch: `feat/v0.60-participant-feedback-identity-guard`. Exact-head CI, PR review/merge and merge/main CI are pending. No local device access; physical phone/TV and multi-device LAN remain unverified.



## v0.60 verified closeout — PR #66 (2026-12-15)
- Baseline main: `68b99015f91cd282da57abcd87de768c3c6be7b8`; no open PRs at start. Repository metadata confirmed `has_pages=false`.
- Actions inventory paginated across 11 pages: 1,007/1,007 records; 423 success, 451 cancelled, 133 failure, 0 in progress at audit time.
- PR #66 changed 12 files: participant scene, scene tests, projection API comment, and nine operating/reference documents. Review threads: 0; review submissions: 0; mergeable true.
- CI #669 / run `49439996426` failed at build because the test imported `node:fs` without available Node type declarations. Removed that import and kept the Reduced Motion test browser-only.
- CI #670 / run `49440089121` built successfully but one new completion test failed because its tenth-frame fixture omitted the first nine frames. Corrected the fixture to contain nine strikes plus two tenth-frame strikes before the final delivery.
- Exact PR-head CI #671 / run `49440194783` passed: build, Vitest 19/19 / 152, Node 95/95. PR Pages #342 / run `49440194739` built and uploaded artifact `16831904431`; deploy skipped.
- PR #66 squash-merged at `a1604678b081781b30b3c0fcdf88904c6324fb40` from exact reviewed HEAD `510793034a560e64d25e15156ae771042efafc03`.
- Exact merge-SHA CI #672 / run `49440321456` passed: build, Vitest 19/19 / 152, Node 95/95.
- Reduced Motion CSS source rule was inspected; DOM test verifies the accessible acceptance message and the scene's reduced-motion-safe marker. It does not emulate a physical OS motion preference.
- No LAN client/server/auth/authorization/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, dependency, touch/keyboard, or free/local behavior changed.
- Physical phone/TV and real multi-device LAN remain unverified. Final documentation-main CI is pending.



## v0.60 final documentation CI checkpoint
- Documentation checkpoint main SHA `93c8c2c42ec789eb07bec3596d32179ac5b66345` passed CI #681 / run `49440630760`: `npm ci`, production build, Vitest 19/19 files / 152/152 tests, Node 95/95.
- After PR #66 merge and docs closeout, Actions total increased to 1,023; open PR search returned 0; repository Pages remains disabled.
- A final atomic docs synchronization is being committed across all nine operating documents; exact-main CI for that resulting SHA is the final gate.



## v0.60 final atomic documentation CI — verified
- The nine-document atomic closeout commit `593d3c312f4485a059f5225ee628f705b3ac0f28` passed final main CI #682 / run `49440878136`.
- Exact log evidence: `npm ci` success, production build success, Vitest 19/19 files / 152/152 tests, Node 95/95, zero failures.
- Current main at that verification point: `593d3c312f4485a059f5225ee628f705b3ac0f28`; open PRs 0; Actions API total 1,024; Pages disabled (`has_pages=false`).
- v0.60 PR #66 merged at `a1604678b081781b30b3c0fcdf88904c6324fb40`; exact PR-head #671 and exact merge-SHA #672 passed.
- Physical phone/TV and real multi-device LAN remain unverified. No device access was performed.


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


## v0.66 — concurrent multi-controller reconnect audit (2026-12-15)
- PR #72 merged by squash as `719bad0d043a9ee469e352bcc18b885a7ca41f1a`; implementation scope is one real OS LAN-host integration test file only.
- Exact PR HEAD `349fa6233fd3fe475842764bde5e4ef025cd29b3`, CI run `49506309993`: production build passed, Vitest 19/19 files and 155/155 tests passed, Node integration 96/96 passed.
- Pages artifact run `49506309820`: build and artifact upload passed; deploy job skipped because repository Pages is disabled (`has_pages=false`). No live Pages deployment is claimed.
- Exact merge-SHA CI run `49506478237` passed the same build, Vitest, and Node integration gates.
- The OS child-process test covers two controllers reconnecting concurrently, a third replacement identity taking only a free slot, stable original participant IDs and reassigned slots, per-connection `roster` then `joined` ordering, later roster convergence, revision-2 broadcast to all connected controllers, stale revision rejection, and persisted session generations.
- Existing browser UI integration coverage continues to verify that reconnect clears stale turn state and older `game_state` revisions cannot overwrite the current view.
- First test attempt `49506154365` failed because the test incorrectly expected every concurrent `joined` snapshot to include a participant whose join had not yet been processed. The test was corrected to assert per-connection snapshots followed by roster convergence. This was a test expectation error, not a reproduced product defect.
- No production behavior defect was proven, so no production code or LAN protocol was changed. No scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, or paid/local policy changed.
- Actual OS LAN host integration is automated on loopback; physical phones, TVs, household Wi-Fi, keyboard, and touch behavior remain unverified.


## v0.66 final documentation-head verification (2026-12-15)
- Nine-document closeout commit `0fdb7315448d8cef42273bdf8ecd1be56c107299` passed exact-main CI run `49506815722`: production build, Vitest 19/19 files / 155/155 tests, Node integration 96/96.
- At this inventory snapshot, all 1,071 Actions runs were enumerated across 11 pages: CI 714, Deploy GitHub Pages 357; 470 success, 142 failure, 459 cancelled, 0 in progress; 347 push and 724 pull_request events. These are lifetime totals, not current-main health metrics.
- Main matched the documentation commit; open PRs: 0. Repository Pages remains disabled (`has_pages=false`). Physical-device verification remains unverified.

## 2026-12-15 — v0.67 independent browser-profile reconnect verification
- Baseline main: `fca1dbf04a93f71b841640555192bba448b27879`; no open PRs; repository Pages disabled. Read all nine operating/reference documents and enumerated all Actions history.
- Added one file only: `src/ui/App.test.tsx` (+141 lines). Two React controller roots use independent profile-scoped storage contexts and the shipped `LanClient`.
- Covered distinct participant IDs, per-connection `roster` then `joined`, different point-in-time joined snapshots, roster convergence, slot reassignment, simultaneous reconnect, ID retention, stale turn-state clearing, accepted newer revision, rejected older revision, and ignored callback from a superseded socket.
- Existing OS child-process LAN integration tests remain the source of host-process evidence for concurrent reconnect, slot ownership, session generation, and stale revision behavior. This cycle's added browser test uses a simulated WebSocket; it is not physical-device evidence.
- First CI iteration caught a nullable optional React root reference; corrected with optional chaining. A subsequent UI assertion expected the wrong active-player label; corrected to match the actual current state. A temporary attempt to import the TypeScript class into Node's strip-only test runner was removed; final UI test stays in Vitest. No temporary Node test or production file change remains in the PR diff.
- PR #73 full diff review: exactly one changed file, `src/ui/App.test.tsx`, 141 additions, no deletions. No runtime behavior changed because no user-visible defect reproduced.
- Exact PR-head CI `49510035155` passed build, Vitest 19/19 files / 156/156 tests, Node 96/96.
- PR Pages artifact `49510035144` passed build and upload; deploy skipped because `has_pages=false`.
- PR #73 merged after exact-head CI as `6e2d955785d15bf6b1d906f8ae969b7dd5500006`; exact merge-SHA CI `49510182366` passed the same gates.
- At the closeout Actions snapshot, 1,093 runs were enumerated across 11 pages: CI 726, Deploy GitHub Pages 367; 480 success, 151 failure, 462 cancelled, 0 in progress; 349 push and 744 pull_request events. Lifetime totals only.
- Open PRs: 0. `has_pages=false`; no live Pages deployment. Physical phone/TV, household Wi-Fi, keyboard/touch on physical devices, and screen-reader validation remain unverified.

## 2026-12-15 — v0.68 three-profile reconnect interleavings
- Baseline: `main` `e48677dd508d578a11406a460350199ca471617b`; baseline main CI #727 / run `49510873580` passed. Start-of-cycle open PRs: 0. All nine operating/reference documents were read.
- Enumerated all 1,094 Actions runs across 11 pages: CI 727, Deploy GitHub Pages 367; 481 success, 151 failure, 462 cancelled, 0 in progress; 350 push and 744 pull_request events. Lifetime snapshot, not a current-main health score.
- Repository metadata confirms `has_pages=false`. Pages deployment is unavailable; physical devices and household Wi-Fi remain unverified.
- Added one test-only file change in `src/ui/App.test.tsx`: three independent profile-storage contexts, initial joined snapshots of sizes 1/2/3, three repeated reconnect rounds with distinct close/open/join permutations, three slot permutations, identity retention, roster convergence, accepted newer revision, rejected older revision, and old-socket callback fencing.
- First exact PR CI #728 / run `49540787863` failed only because the test incorrectly expected all roster names to appear on every controller screen. The actual UI shows participant count and the current profile's own name. No product defect was demonstrated; the assertion was corrected.
- Final exact PR HEAD: `7cb7e6f12c14fbc57392a8672331306f8b3c304c`. Exact-head CI #729 / run `49540978870` passed production build, Vitest 19/19 files / 157/157 tests, and Node integration 96/96.
- Pages artifact workflow run `49540978833` passed build and artifact upload; deploy job was skipped because `has_pages=false`. No live Pages deployment is claimed.
- Full PR diff at this checkpoint: one file, 188 additions, zero deletions. Production code, LAN permissions/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and paid-service configuration are unchanged.
- PR #74 remains open pending documentation-inclusive exact-head CI, final diff review, merge, exact merge-SHA CI, and final main verification. Physical-device/household Wi-Fi validation remains unverified.

## 2026-12-15 — v0.68 merge and closeout
- PR #74 merged successfully after reviewing the complete 10-file diff: `src/ui/App.test.tsx` plus all nine operating/reference documents; 262 additions, 8 deletions. No production runtime or LAN protocol files changed.
- Final reviewed PR HEAD: `3bf4ae6a9a504be44d18bb539d78f1252885d16e`. Exact PR-head CI #730 / run `49541507689` passed production build, Vitest 19/19 files / 157/157 tests, Node integration 96/96.
- Merge commit and main SHA: `70bf917c452870ff2568d708039ea37dd329f1fb`. Exact merge-SHA CI #731 / run `49541719266` passed the same gates.
- Pages artifact workflow `49541507801` passed build and upload; deploy was skipped because repository metadata confirms `has_pages=false`. No live deployment is claimed.
- Post-merge state: main equals the merge SHA; PR #74 is closed/merged; open PRs: 0.
- Complete Actions inventory: 1,101 runs across 12 pages (CI 731, Deploy GitHub Pages 370); 487 success, 152 failure, 462 cancelled; 351 push, 750 pull_request. These are lifetime counts, not current-main health indicators.
- Physical phone/TV, household Wi-Fi, and live Pages remain unverified. Free/local-only operation and all protected LAN/data boundaries remain unchanged.
- Nine-document closeout commit `a8ddc048f1790c390597ddf34f6afc99c563be32` passed exact-main CI #732 / run `49542155274`: production build, Vitest 19/19 files / 157/157 tests, Node integration 96/96.

## 2026-12-15 — v0.68 final documentation-main CI and Actions snapshot
- Exact-main documentation commit `a8ddc048f1790c390597ddf34f6afc99c563be32` passed CI #732 / run `49542155274`: build, Vitest 19/19 files / 157/157, Node 96/96.
- Main matched the verified documentation commit; open PRs: 0; Pages disabled (`has_pages=false`).
- Final Actions inventory: 1,102 runs across 12 pages (CI 732, Deploy GitHub Pages 370); 488 success, 152 failure, 462 cancelled; 352 push, 750 pull_request. Lifetime totals only.
- Physical devices and household Wi-Fi remain unverified.


## v0.69 first exact-head CI failure and correction (2026-12-16)
- First documentation-inclusive PR-head CI run `49676967802` built successfully but failed two existing controller UI assertions because the new waiting-state sentence replaced the established `TV 게임 상태를 기다리는 중입니다.` wording.
- Preserved the existing wording and appended the new lobby/start guidance in code commit `f59cb8371404229ce9fd5d5c404e6b16e477a3ee`. No tests were removed or weakened. Re-run exact-head CI is required.


## 2026-12-16 — v0.69 merge and verification closeout
- PR #75 full 12-file diff reviewed: `src/ui/App.tsx`, one focused acceptance test, CSS, and all nine operating/reference documents. No LAN host/client/server protocol, scoring engine, checkpoint/schema, legacy payload, restore-history, Reduced Motion, or dependency files changed.
- First exact-head CI `49676967802` failed two existing UI assertions because a waiting-state phrase had been replaced. Restored the established phrase and appended lobby guidance in `f59cb8371404229ce9fd5d5c404e6b16e477a3ee`; no tests were removed or weakened.
- Final reviewed feature HEAD `70d268a9bdd1b9fdf06e6fa4cb8d0a2d4aa58cf8`; exact-head CI `49677264613` passed production build, Vitest 19/19 files / 158/158, Node integration 96/96.
- PR #75 merged as `9b87ba7462970612834f7b2fdc2c6e106d99f68f`; exact merge-SHA CI `49677471194` passed the same checks. Main matched the merge SHA; open PRs: 0.
- Pages run `49677264606` built/uploaded the PR artifact; deploy job skipped. No live Pages deployment is claimed. Real browser, physical phone/TV, and household Wi-Fi play remain unverified.
- Full Actions inventory snapshot: 1,110 runs across 12 pages (CI 737, Pages 373); 493 success, 464 cancelled, 153 failure. Lifetime totals only; current main CI passed.


## v0.69 documentation-main CI verified (2026-12-16)
- Documentation closeout commit `667ae7b0108a1f6c9bf68b617060c492d0f51fd7` passed exact-main CI run `49677850046`: production build, Vitest 19/19 files / 158/158 tests, Node integration 96/96.
- This confirms the nine-document closeout tree builds and tests successfully. Real browser/physical-device/household Wi-Fi and live Pages deployment remain unverified; PR Pages deploy job was skipped.


## 2026-12-16 — v0.70 implementation (CI pending)
- Reconfirmed main `63c4884d18a0ea5cdb21af27b314b9f1c7e5f5a7`, open PR count 0, all 1,114 Actions runs (CI 741, Pages 373; 495 success, 466 cancelled, 153 failure), workflow files `ci.yml` and `pages.yml`, and repository metadata `has_pages=false`.
- Read all nine operating/reference documents. Product defect: TV rendered only `game.players.slice(0, 2)` using the older dual-camera component, despite the participant first-person renderer already existing.
- Implemented on `feat/v0.70-three-player-first-person-tv`: replace the two-camera block with `TvFirstPersonViews` mapping every authoritative player to a distinct participant-scoped first-person viewport; show player-specific score, turn, roll confirmation, unique accessible IDs, and current-turn emphasis. Layout adapts 3/2/1 columns across wide/medium/narrow screens. Reduced Motion still suppresses decorative animation/transition.
- No LAN protocol/permission, scoring engine, checkpoint/schema, legacy payload, append-only restore-history, dependency, or free/local files changed. Exact-head CI, PR review/merge, merge-SHA CI, final main CI, and live browser/device/Pages evidence pending.


## 2026-12-16 — v0.70 merge and verification closeout
- PR #76 full 15-file diff reviewed: nine operating docs and six UI/component/style/test files. The old TV `game.players.slice(0, 2)` block was removed and replaced with all-player `TvFirstPersonViews`.
- Final feature HEAD `cdb54553635a104832b3b7560e587df0297ee0d7`; exact-head CI `49680880934` passed Production build, Vitest 19/19 files / 159/159 tests, Node integration 96/96.
- PR #76 merged as `be30a3a9bd2a1fc04cbdd78b7d46a845326ac7cf`; exact merge-SHA CI `49681044541` passed the same checks. Main matched merge SHA at closeout; open PRs 0.
- PR Pages artifact run `49680881038` built and uploaded successfully; deploy job skipped. Repository metadata reports `has_pages=false`; no live Pages deployment is claimed.
- No actual browser session, physical TV/phones, or household Wi-Fi run was performed. These remain unverified. LAN permissions/protocol, scoring engine, checkpoint/schema, legacy payload, append-only restore-history, and free/local constraints unchanged.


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


## v0.73 — roll result and next-turn feedback (2026-12-16)
- Baseline rechecked: main `f96b11bb7de3be3c6d0d4542741815573a535ecd`; previous final-main CI `49686060457` completed successfully (install, Production build, Vitest, Node integration); open PRs at start: 0.
- Full Actions inventory snapshot before this PR: 1,185 runs across 12 pages — CI 788, Deploy GitHub Pages 397; events push 381 / pull_request 804; conclusions success 514 / cancelled 515 / failure 156. Lifetime totals only, not current-main health.
- Improvement found: after a roll, the TV displayed a result label but not a clear next action; phones only showed a generic sync confirmation. Players had to infer the pin count and who should act next from separate score/turn areas.
- Implemented presentation-only result and next-action projection on TV and LAN phone. Phone requires a newer revision and exactly one player's roll delta with stable player ID; it does not trust ack alone. Reset/reconnect/disconnect clears stale feedback.
- Added UI tests for strike/turn rotation, spare/next-player, accepted pin count on phone, state-delta validation, and clearing stale feedback after an authoritative reset. No production scoring, LAN protocol/permission, checkpoint/schema, legacy payload, restore-history, or dependency changes.
- First exact PR CI `49687690754`: install and Production build passed; Vitest 18/19 files and 161/162 tests. One new expectation incorrectly assumed a strike would leave the same player active; existing bowling engine correctly advanced to PLAYER 2. Corrected the assertion to the existing rotation without weakening or removing tests.
- The subsequent exact code/test head is `e035c4f572c062d4e9dd602751c7ec3772a35aea`; CI run `49687862286` was pending at this documentation update. Do not claim the corrected run passed until rechecked.
- PR Pages run `49687690732` built and uploaded artifact `16949926364` (112,193 bytes; SHA-256 `bfc2e1da70cd4a8230d7cd57586205464c457b7cf7d68727f50486151d062574`); deploy job was skipped. This is not a live deployment. Repository Pages had previously been confirmed disabled; physical TV/phone and household Wi-Fi remain unverified.
- PR #79: https://github.com/UForPel/wii-party-home/pull/79. Nine-document update and final exact-head CI/merge gates remain outstanding.


### v0.73 exact code/test CI closeout
- First run `49687690754`: build passed; 18/19 Vitest files and 161/162 tests. The test incorrectly expected the same player after a strike; actual engine state correctly moved to PLAYER 2.
- Second run `49688031564`: build passed; 18/19 files and 161/162 tests. A follow-up expectation still had the strike/spare player order reversed; the observed state was PLAYER 2, frame 1, ball 1. Corrected both turn-cue assertions to the actual two-player sequence (strike → PLAYER 2 frame 1; spare → PLAYER 1 frame 2).
- Exact code/test HEAD `c47b89643a10600c6b00842c25548da50c031886` passed CI `49688140361`: install and Production build; Vitest 19/19 files / 162/162 tests; Node integration 96/96.
- This is code/test-head evidence only. The nine-document-inclusive PR HEAD must run CI again; then review and merge, verify exact merge-SHA CI, update main docs, and verify final main CI.
- PR Pages run `49688140355` was still pending without jobs/artifacts at this note. Prior artifact `16949926364` was for earlier code head `d8f6651c82d452a4b104c455813b5e3b7edd8a81`; it is not a live deployment. Physical devices remain unverified.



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

## 2026-12-16 — v0.74 phone turn guidance implementation
- Baseline main `466281172135dc506cb1cf0fdff7bdba4d71b0e5` rechecked; v0.73 final main CI `49689062418` passed; open PR count 0. Current Actions inventory at start: 1,233 runs; latest main CI success. Repository metadata reports `has_pages=false`.
- Read all nine operating/reference documents: `BUTTONS_AND_ACTIONS.md`, `DECISIONS.md`, `IMPROVEMENT_LOOP.md`, `OPERATING_RULES.md`, `PROJECT_MEMORY.md`, `PROJECT_STATUS.md`, `REFERENCE_GUIDE.md`, `ROADMAP.md`, `SESSION_LOG.md`.
- Improvement: disabled phone throw button had no immediate explanation beside the action, even though turn ownership was shown elsewhere. Added a dedicated live reason/next-action message for disconnected, waiting for host state, pending roll, unassigned player, another player's turn, completed match, and own turn. The button references the explanation with `aria-describedby`; shared `rollUnavailable` state keeps UI explanation and disabled predicate aligned.
- Tests added for each reason and UI linkage/wait status. Existing v0.73 coverage already exercises multi-player rotation, strike/spare, tenth-frame bonus, reconnect, stale revision rejection, and Reduced Motion.
- No LAN protocol/permission, scoring engine, checkpoint/schema, legacy payload, append-only restore-history, or dependency changes. Browser test/CI, Pages workflow, and physical device verification are tracked separately.

## 2026-12-16 — v0.74 merge and final verification
- PR #80 merged after review of all 12 changed files (nine operating/reference documents plus `src/ui/App.tsx`, `src/ui/App.test.tsx`, `src/ui/styles.css`), 79 additions / 2 deletions. Reviewed PR HEAD: `d23306435905f4494f6307610c95cd410a9c5cc2`; merge SHA: `fae25986bac0f14687a179e5292ad8549048251a`.
- Exact PR-head CI `49691281508` passed: Production build, Vitest 19/19 files / 163/163 tests, Node integration 96/96. Exact merge-SHA push CI `49691436476` passed the same gates.
- PR Pages run `49691281480` successfully built and uploaded its artifact; deploy job was skipped. Repository metadata reports `has_pages=false`; no live Pages deployment is claimed.
- All nine operating/reference docs were updated with v0.74 findings, decisions, implementation, verification, and next-step handoff. The documentation-inclusive final main CI is the remaining automated gate.
- Physical TV/phone, household Wi-Fi, and actual multi-device play remain unverified. LAN permissions/protocol, TV-owned scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local-only constraints were preserved.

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

### v0.76 work record
- Baseline main: `ba85aecf448b82386fa6bba89050496ccb5ccd0b`; open PRs: 0; Actions inventory at start: 1,244 runs. The repository had Pages disabled before the work began.
- PR #82 changed only `src/ui/App.tsx` and `src/ui/App.test.tsx`; final diff: 28 additions / 14 deletions. Review confirmed no protocol, permission, scoring, persistence, schema, dependency, or restore-history changes.
- Exact final PR-head CI and exact merge-SHA CI both passed. Pages artifact build/upload succeeded, deployment skipped. The main branch is now at the v0.76 merge SHA; this documentation commit receives a separate exact-main CI.


## v0.77 — active-player controller connectivity guidance (2026-12-16)
- Baseline main: `7bf85f6fa416a94983a5feabf962e5c74d52e14e`; runtime PR #83 code HEAD: `bae8b94baffe3ed86afc19623607e88558e939e2`.
- TV and phone show the connection state of the host-authoritative active player's assigned controller: connected, disconnected (wait for reconnect; TV game/score remain), transport reconnecting (last-confirmed state explicitly stale), missing roster entry, and completed game.
- Presentation-only projection of existing BowlingState.activePlayer, participant roster/playerSlot/connected fields, and LanClient status. No permission, turn, score, payload, or input-queue changes.
- Runtime diff limited to `src/ui/App.tsx` and `src/ui/App.test.tsx`. LAN permission/protocol, TV score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, dependencies, and free/local-only architecture unchanged.
- Exact runtime-code HEAD CI `49700005998` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96. First attempt `49699838836` exposed a missing test-only stub for the local TV credential prompt; corrected without changing production credential/security flow.
- Pages run `49700006049` built and uploaded artifact `16954681833`; deploy skipped. Repository metadata `has_pages=false`; no live publication claimed. Physical TV/phone play remains unverified.
- Documentation-inclusive PR HEAD, merge SHA, post-merge CI, and final-main CI are recorded at closeout.

### v0.77 implementation notes
- Full Actions inventory paged across 13 pages: 1,259 runs at refreshed check (CI 835, Pages 424; 539 success, 162 failure, 556 cancelled, 2 in progress). Historical totals are not a current health score. Initial baseline total_count was 1,253.
- Review caught an incorrect feature-tree base that would have removed v0.76 docs/dashboard; rebuilt against the exact main tree. Final runtime PR diff contains only the two intended UI files.
- First exact runtime CI failed because the test omitted the local TV credential prompt; test-only stub fixed it, and final exact code-head CI passed.


## v0.77 verified merge closeout (2026-12-16)
- PR #83 merged from the documentation-inclusive exact HEAD `5326136d1d5faf5d8f1350ea863ba567535a641b` as merge/main SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`.
- Exact PR-head CI `49700388420` and exact merge-SHA main CI `49700501973` passed: Production build, Vitest 19/19 files / 165/165 tests, Node integration 96/96.
- PR #83 diff: 12 files, 201 additions / 9 deletions; two runtime/test files, nine operating docs, and README dashboard. No unrelated production files or protected architecture boundaries changed.
- Pages artifact build/upload passed in `49700388537`, artifact `16955057391`; deploy skipped. Repository `has_pages=false`; no live Pages deployment. Physical TV/phone play remains unverified.
- Open PRs after merge: 0. The next main commit is a documentation-only closeout; its exact-main CI is a separate release check.

### Final verification notes
- The initial runtime CI attempt failed only because the mocked TV WebSocket test did not stub the existing local host-credential prompt. The test-only stub was added; exact runtime CI, docs-inclusive PR CI, and merge-SHA CI all passed. No production authentication behavior was modified.
- Full Actions inventory was paged across all 13 pages during baseline recheck (1,259 records at that point); recent runs were separately checked by exact SHA. This inventory count is historical and not a pass-rate claim.


## v0.78 — verified handoff and dashboard drift correction (2026-12-16)
- Audited `UForPel/wii-party-home` from live GitHub. Current main: `0a8a9c39772db4373e41da2f38c25025a055ebf4`; latest main push CI `49700765480` passed; open PRs: 0; repository `has_pages=false`.
- Read all nine canonical docs under `docs/`. Root-path fetches returned 404 because the paths are nested, not because records are absent. The improvement loop prohibits model-self-training claims and requires bounded evidence-based iteration.
- Paginated all 13 Actions pages: 1,263/1,263 records; historical outcomes: 545 success, 162 failure, 556 cancelled, 0 in progress. This is cumulative history, not a current pass-rate metric.
- Found README first-screen dashboard stale at v0.77 merge SHA `f14a6deee42627cbb538ac21b0ae4f17658c67f9`, while live main had advanced to `0a8a9c39772db4373e41da2f38c25025a055ebf4`. Handoff also lacked a concise copy-ready next-cycle prompt.
- Corrective scope: documentation-only synchronization and handoff reliability. No gameplay code, LAN authority/protocol, scoring, checkpoint/schema, legacy payload, append-only restore history, dependencies, paid services, Pages settings, or physical devices changed.
- Next product work remains gated on owner-run Pages enablement and real TV/phone LAN playthrough; do not fabricate a player-facing issue before evidence exists.


## v0.78 verified merge closeout (2026-12-16)
- PR #84 merged from exact reviewed HEAD `227058696e214633eaf62ff092741244adfb1f9c` as main merge SHA `57aaea41f12c10f615ce90e13f92e05cec24717d`.
- Exact PR-head CI `49704607496` passed; Pages artifact build/upload `49704607629` passed. Exact merge-SHA main CI `49704689850` passed.
- PR #84 changed 10 files (+73/-2): README dashboard plus all nine operating records. A final review caught and corrected a stale CI hyperlink before merge; the corrected exact-head CI passed.
- README links dynamically to the live main branch and separately identifies the v0.78 runtime merge baseline and documentation closeout checkpoint. Open PRs after merge: 0. Repository Pages remains disabled (`has_pages=false`); artifact generation is not live publication. Physical TV/phone LAN play remains unverified.
- No runtime/gameplay code, LAN authority/protocol, score authority, checkpoint/schema, legacy payload, append-only restore history, Reduced Motion, dependencies, paid services, or Pages settings were changed.

- Dashboard wording correction: the live-main link is dynamic; SHA labels are explicitly scoped to runtime merge and documentation checkpoint to avoid claiming an older documentation commit is the current branch HEAD.


## v0.78 final dashboard audit checkpoint (2026-12-16)
- Dashboard semantics were corrected so the README links dynamically to live main and labels immutable SHAs as runtime-merge / docs-checkpoint records rather than pretending an earlier commit is the current branch HEAD.
- Verified baseline at this checkpoint: main `8b421e04dcf9d34752092d52db2b75549948ceb3`; exact-main CI `49705030870` passed; open PRs 0; Actions inventory total 1,270; repository Pages disabled (`has_pages=false`).
- PR #84 is merged; PR-head CI `49704607496`, Pages artifact workflow `49704607629`, runtime merge-SHA CI `49704689850`, and docs closeout CI `49704846373` passed.
- No runtime/gameplay changes were made. Real TV/phone LAN play remains unverified; Pages enablement remains owner-controlled. Next gameplay work is gated on actual LAN-01–LAN-12 results.


## v0.79 start audit and Pages trigger correction (2026-12-16)
- Revalidated `main` at `ad22d462bcb89411ee3ee4a1b8b4c31249f98d74`; latest main CI `49705178199` succeeded. Open PRs: 0.
- Fetched all 13 Actions pages: 1,271 runs total (844 CI, 427 Deploy GitHub Pages; 407 push, 864 pull_request; 553 success, 162 failure, 556 cancelled). Historical failures/cancellations are not current-main failures.
- Found `.github/workflows/pages.yml` had no `push` trigger. Added main-push deployment while retaining PR build-only and manual main dispatch; added `server/pages-workflow.node.mjs` contract tests. Pages enablement/public deployment and physical TV/phone play remain unverified.
- v0.79 changes are limited to Pages release automation, its regression test, README, and operating records. Protected game authority and persistence constraints remain unchanged.


## v0.79 post-merge deployment failure and guarded recovery (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`. Exact merge-SHA CI `49707555807` passed. Main-push Pages workflow `49707555828` built and uploaded artifact `16958377231`, then deploy failed with `404 Not Found`.
- Inspected the deploy job log: `actions/deploy-pages@v5` failed creating a Pages deployment; the log explicitly says to ensure GitHub Pages has been enabled. Repository metadata confirms `has_pages=false`.
- Follow-up branch `fix/v0.79-pages-disabled-preflight` adds a read-only `has_pages` preflight and conditions deployment on `true`; it preserves main-push auto-deploy once Pages is enabled and skips the deploy job in the disabled state. Added regression assertions and will verify exact-head CI and Pages workflow before merge.
- This is not a public deployment. Physical TV/phone LAN play remains unverified; no local device or external contact was used.


## v0.79 final verified closeout (2026-12-16)
- PR #85 merged as `ba4fba8e9658e298d93a09658a675d09a15bc707`; exact merge-SHA CI `49707555807` passed. Its first main-push Pages deployment failed with 404 because `has_pages=false` (run `49707555828`); artifact upload had succeeded.
- PR #86 merged as `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; exact merge-SHA CI `49708054573` passed. Pages workflow `49708054565` passed overall: metadata preflight and build/artifact succeeded, deploy was skipped because `has_pages=false`.
- Current main is `22451000611cf18cda4f1fe3b4b241d81bd15d0f`; open PRs 0; Actions inventory 1,279; Pages disabled. Public deployment and physical TV/phone LAN play remain unverified.
- All nine operating documents and README record the diagnosis, decision, recovery, and remaining owner gates. No gameplay/LAN authority, scoring, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, or free/local policy changed.


## v0.79 documentation dashboard semantics (2026-12-16)
- Keep the README's current-main link dynamic. Label immutable `22451000611cf18cda4f1fe3b4b241d81bd15d0f` as the v0.79 runtime merge baseline, not as the current main HEAD; the subsequent closeout documentation commits advance main without changing runtime code.
- The latest verified runtime-merge Pages workflow is `49708054565` (build/artifact success; deploy skipped because `has_pages=false`). Public publication remains owner-gated.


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

## v0.82 live audit session (2026-12-16)
- Revalidated requested baseline `21cfc1331ddedb17bdd83bda2c7e8dad963573f8` against live `main`; exact-head CI [49711669323](https://github.com/UForPel/wii-party-home/actions/runs/49711669323) completed successfully.
- Rechecked all 1,327 Actions runs across 14 pages: CI 872 / Pages 455; success 579 / failure 163 / cancelled 585; push 449 / pull_request 878. These are lifetime repository run totals and not current-main health.
- Open PR inventory returned 0. v0.81 PR #88 is merged from HEAD `e009c38fa3a7fd28eca201192706d29c64ede1fe` to merge SHA `90f5ca8a445c5bd70b86803738b18416bafc99c2`; exact-head CI 49711097967, merge CI 49711231295, docs checkpoint CI 49711502992 passed.
- Pages run [49711669456](https://github.com/UForPel/wii-party-home/actions/runs/49711669456): pages-status and build passed, artifact upload passed, deploy skipped. Repository API confirms `has_pages=false` and `homepage=null`; public URL unavailable/unverified.
- Re-read LAN_DEVICE_TEST_CHECKLIST.md: LAN-01–LAN-12 are procedures with blank pass/result cells. No owner-supplied physical test result. Do not treat CI or browser tests as device proof.
- Decision: no runtime change. Keep owner gate and preserve LAN/score authority, checkpoint/schema, legacy payload, append-only restore-history, Reduced Motion, and free/local operation. No local-device access or external contact.
- Next: owner enables Pages and confirms real URL; owner executes LAN-01–LAN-12 and records non-sensitive results. Reopen gameplay scope only for a concrete observed failure.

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
