# Wii Party Home

## Live project status
- **v0.28 merge:** [966c1e09](https://github.com/UForPel/wii-party-home/commit/966c1e0905e4390890ed0f6c78490c4f7a1b5673) · PR [#19 merged](https://github.com/UForPel/wii-party-home/pull/19) · **Open PRs:** 0.
- **Latest verified merge CI:** [49060949334 — success](https://github.com/UForPel/wii-party-home/actions/runs/49060949334) on merge commit 966c1e09; build + 44 Vitest + 44 Node tests.
- **Actions:** 251 total at post-merge check; inspect the live [Actions page](https://github.com/UForPel/wii-party-home/actions) for subsequent runs.
- **Pages artifact:** [run 49060892047](https://github.com/UForPel/wii-party-home/actions/runs/49060892047) uploaded artifact 16653942066; PR deploy was skipped. Live Pages deployment remains unverified.
- **Weighted project progress:** 75 / 100 points (7 / 10 criteria complete). This is weighted acceptance progress, not a count of all possible game content.
- **v0.29 implementation:** [PR #20 — Pattern Recall](https://github.com/UForPel/wii-party-home/pull/20) is open; exact-head CI and Pages artifact verification are pending.
- **v0.29 implementation:** [PR #20 — Pattern Recall](https://github.com/UForPel/wii-party-home/pull/20) is open; exact-head CI and Pages artifact verification are pending.
- **Next milestone:** [Issue #20 — v0.29 Pattern Recall](https://github.com/UForPel/wii-party-home/issues/20), the second original party-game prototype.
- **Unverified:** public Pages activation and physical PC/NAS + TV + multi-phone compatibility.
- **Next development:** [Issue #20](https://github.com/UForPel/wii-party-home/issues/20) · [Actions](https://github.com/UForPel/wii-party-home/actions) · [Project status](docs/PROJECT_STATUS.md) · [Next-action prompt](docs/BUTTONS_AND_ACTIONS.md).


Turn a TV into a shared party-game screen and smartphones into motion + touch controllers.

## Live project progress — v0.28

**75% weighted acceptance criteria complete** (75 / 100 points; seven of ten criteria complete). This is a weighted delivery-readiness measure, not a claim that 75% of all possible game content exists. Only evidence-backed `complete` criteria count.

| Area | Weight | State |
|---|---:|---|
| Free/local app foundation | 10 | Complete |
| Bowling rules and scoring authority | 15 | Complete |
| Ten-frame scorecard | 10 | Complete |
| Roll feedback and reduced motion | 10 | Complete |
| LAN room, checkpoint, backup and restore history | 15 | Complete (automated evidence; devices unverified) |
| Tenth-frame guidance and accessible scorecard | 10 | Complete — exact-head CI passed |
| Original party-game collection beyond bowling | 15 | In progress — Pattern Recall PR #20; exact-head CI pending |
| GitHub Pages public deployment | 5 | Blocked / not verified |
| TV + PC/NAS + two-phone physical LAN test | 5 | Unverified |
| Evidence-backed dashboard and next-action handoff | 5 | Complete |

**v0.28 code status:** final feature HEAD `5dffa1c8032acc5a778e68816b6d9c83b8a62292` passed build + 44 Vitest + 44 Node tests in [CI 49060791131](https://github.com/UForPel/wii-party-home/actions/runs/49060791131). Pages artifact uploaded by [run 49060791116](https://github.com/UForPel/wii-party-home/actions/runs/49060791116); PR deployment is skipped by design.

**ETA:** v0.28 code is complete; merge/verification closeout is expected this cycle if checks remain green. First public LAN-ready release: 1–2 weeks after code closeout, low confidence; Pages enablement and owner-run hardware verification are separate dependencies with no confirmed date.

Source of truth: [weighted criteria JSON](docs/PROJECT_PROGRESS.json) · [Project status](docs/PROJECT_STATUS.md) · [Roadmap](docs/ROADMAP.md) · [Next development action](docs/BUTTONS_AND_ACTIONS.md) · [Issue #20](https://github.com/UForPel/wii-party-home/issues/20).


## Principles
- Free-first: no paid APIs, subscriptions, ads, or required paid infrastructure.
- Touch always works; motion is optional and permission-gated.
- Do not claim unlimited players, universal TV compatibility, or permanent free hosting without evidence.
- Process motion locally; keep only necessary game inputs.
- Original assets and mechanics only; no Nintendo proprietary assets or code.

## Current v0.2 preview
The ten-frame bowling rules engine is playable in the browser. TV and controller interfaces are separate query-string views: `?screen=tv` and `?screen=controller`. Pattern Recall preview is available on the PR branch at `?game=pattern-recall` and `?game=pattern-recall&screen=controller`; its BroadcastChannel bridge is same-device only and does not connect a separate phone over LAN. Pattern Recall preview is available on the PR branch at `?game=pattern-recall` and `?game=pattern-recall&screen=controller`; its BroadcastChannel bridge is same-device only and does not connect a separate phone over LAN. BroadcastChannel links tabs only within the same device/browser profile; it is not cross-device multiplayer or QR pairing.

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
