# Wii Party Home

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

## Architecture
- `src/game`: deterministic ten-frame bowling and scoring.
- `src/controller`: touch and optional device-motion adapters.
- `src/ui`: TV and controller interfaces.
- `docs/`: project memory and operating records.
- `.github/workflows/ci.yml`: reproducible read-only CI using the committed lockfile.
- `.github/workflows/pages.yml`: static GitHub Pages build/deploy workflow.

GitHub Pages, if enabled, hosts static files only and does not provide a real-time game server. The next multiplayer experiment is an optional PC/NAS LAN host serving the app and WebSocket room relay. That design is not implemented or device-tested yet. TV/device compatibility and cross-device transport remain unverified.
