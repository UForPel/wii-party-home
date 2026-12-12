# Project Status

Updated: 2026-12-13

## Current main baseline before participant-management cycle
- Main HEAD: `b770ad0a09d9ed80acffa7dc0c01e03a19e1077e`.
- Open PRs: 0.
- Latest Actions collection: 79 runs; exact-main CI `49036346483` succeeded on the baseline SHA.
- PR #5 LAN browser integration is merged; TV creates a six-character room and phones join by manual code.
- BroadcastChannel preview is separate and same-device/same-browser-profile only.
- Seven operating documents were reviewed before this cycle.

## Participant management implementation (PR pending verification)
- Anonymous controller identity uses sessionStorage; reconnect within the same browser tab restores the participant ID and assigned player slot while the room process remains alive.
- TV displays connected/disconnected participants and controls player-slot assignment.
- LAN rooms support up to eight controllers and use an eight-slot bowling game when created.
- Server accepts controller rolls only from the assigned active player, validates integer pins against the remaining rack, deduplicates event IDs, and permits only one pending roll until host state sync.
- TV is authoritative for game state and assignment. Controllers receive synchronized game state; reset remains host-only.
- BroadcastChannel remains isolated to same-device preview mode.

## Verification
- New deterministic tests cover participant identity restoration, duplicate live identity rejection, roster status, player assignment, turn ownership, pin validation, duplicate and overlapping rolls, host-only state sync, malformed payloads, capacity, and cleanup.
- Exact-head PR CI and main CI results will be added after workflow completion.

## Not yet verified
- Physical PC/NAS, TV, and phone LAN connection; real browser compatibility, firewall/Wi-Fi reachability, latency, reconnect under real network loss, and motion permissions.
- Recovery after LAN host process restart; participant identity, room assignments, state, and dedupe are intentionally in-memory/session-scoped.
- GitHub Pages deployment URL and public response. Pages artifact builds are not deployments.
- No claim of durable identity, authentication, public-internet safety, or unlimited capacity.
