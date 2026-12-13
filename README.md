# Wii Party Home

## Live project status
- **Main:** [116ca935](https://github.com/UForPel/wii-party-home/commit/116ca93529d4350210e453fdbdc49970661fcd6d) · **Open PRs:** 0 · **Actions:** 217 total (latest 100 inspected) · **Latest main CI:** [49054979993 — success](https://github.com/UForPel/wii-party-home/actions/runs/49054979993)
- **Next milestone:** [v0.28 — issue #18](https://github.com/UForPel/wii-party-home/issues/18): tenth-frame bonus guidance, accessible scorecard navigation, and live progress dashboard.
- **Last verified tests:** 35 Vitest + 44 Node tests (79 total) at v0.27; not a project completion percentage.
- **Unverified:** live GitHub Pages deployment and physical PC/NAS + TV + multi-phone compatibility. Artifact upload is not deployment.
- **Progress percentage / ETA:** withheld until weighted acceptance criteria and measured estimates exist.
- **Next development:** [Issue #18](https://github.com/UForPel/wii-party-home/issues/18) · [Actions](https://github.com/UForPel/wii-party-home/actions) · [Status](docs/PROJECT_STATUS.md) · [Next actions](docs/BUTTONS_AND_ACTIONS.md).
Turn a TV into a shared party-game screen and smartphones into motion + touch controllers.

## Principles
- Free-first: no paid APIs, subscriptions, ads, or required paid infrastructure.
- Touch always works; motion is optional and permission-gated.
- Do not claim unlimited players, universal TV compatibility, or permanent free hosting without evidence.
- Process motion locally; keep only necessary game inputs.
- Original assets and mechanics only; no Nintendo proprietary assets or code.

## Current v0.2 preview
The ten-frame bowling rules engine is playable in the browser. TV and controller interfaces are separate query-string views: `?screen=tv` and `?screen=controller`. BroadcastChannel links tabs only within the same device/browser profile; it is not cross-device multiplayer or QR pairing.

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
