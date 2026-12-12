# Project Status

Updated: 2026-12-13

## Verified current main
- Main HEAD: `0d2ca2e69ab74c845b905b08e661dae8473881fd`.
- PR #6 merged by squash; open PRs: 0.
- Main exact-head CI `49037367888` passed on the merge commit.
- PR #6 final feature HEAD `5d3ad39b6c72e67f513af6506531635170f48657`; exact-head CI `49037284587` passed.
- PR #6 Pages artifact build `49037284626` passed; deploy was skipped on `pull_request`.
- Latest Actions listing at verification: 86 runs.
- All seven operating documents were reviewed at cycle start; SESSION_LOG, PROJECT_STATUS, ROADMAP, DECISIONS, PROJECT_MEMORY, BUTTONS_AND_ACTIONS, and README were updated in this cycle.

## LAN participant management (merged PR #6)
- Anonymous controller identity uses sessionStorage; reconnect in the same browser tab restores the participant ID and player slot while the in-memory room remains alive.
- TV displays connected/disconnected participants and controls player-slot assignment.
- LAN rooms support up to eight controllers and initialize an eight-player bowling state.
- Server accepts controller rolls only from the assigned active player, validates integer pins against the remaining rack, deduplicates event IDs, and permits only one pending roll until host state sync.
- TV is authoritative for player assignment and game state. Controllers receive synchronized game state; reset and assignment remain host-only.
- BroadcastChannel remains isolated to same-device/same-browser-profile preview mode.
- Tests: Vitest 22/22 plus Node room-registry tests 9/9 (31 total).

## Not yet verified
- Physical PC/NAS, TV, and phone LAN connection; real browser compatibility, firewall/Wi-Fi reachability, latency, reconnect under real network loss, and motion permissions.
- Recovery after LAN host process restart; participant identity, room assignments, state, and dedupe are intentionally in-memory/session-scoped.
- GitHub Pages deployment URL and public response. Pages artifact builds are not deployments.
- No claim of durable identity, authentication, public-internet safety, or unlimited capacity.
