# Wii Party Home

Turn a TV into a shared party-game screen and smartphones into motion + touch controllers.

## Project principles
- Free-first: no paid APIs, subscriptions, ads, or required paid infrastructure.
- Progressive enhancement: touch controls always work; motion controls are optional and permission-gated.
- TV compatibility: support modern TV browsers where possible; offer HDMI / streaming-device fallback where direct browser support is unavailable.
- Privacy: process motion locally and transmit only game inputs needed for a session.
- Honest limits: never promise unlimited players or permanent free hosting; measure capacity and degrade gracefully.

## v0.1 status
Foundation scaffold. The first playable milestone is a local browser bowling prototype; networked multiplayer and QR pairing follow after compatibility tests.

## Development
```bash
npm install
npm run dev
npm test
npm run build
```

## Architecture
- `src/game`: deterministic game rules and state.
- `src/controller`: touch and device-motion input adapters.
- `src/ui`: TV and controller interfaces.
- `docs/`: operating memory, decisions, roadmap, and session records.
- `.github/workflows/ci.yml`: pull-request and main-branch verification.

## Operating memory
Read `docs/PROJECT_MEMORY.md`, `docs/OPERATING_RULES.md`, `docs/DECISIONS.md`, `docs/PROJECT_STATUS.md`, `docs/ROADMAP.md`, `docs/SESSION_LOG.md`, and `docs/BUTTONS_AND_ACTIONS.md` before each substantial development cycle.

## Safety and scope
This is an original, Wii-inspired project, not an emulator and not affiliated with Nintendo. Do not copy Nintendo assets, branding, game code, or proprietary protocols.
