# Project Memory

## Mission
Make a household TV a shared party-game display and smartphones optional motion + touch controllers, using a free-first browser architecture.

## Non-negotiable principles
- No paid APIs, subscriptions, ads, or required paid services.
- No paid upgrade as an automatic response to quotas; degrade gracefully or use local play.
- Touch control must remain available when motion sensors are unsupported or denied.
- Do not claim unlimited participants, universal TV compatibility, or permanent free hosting without measured evidence.
- Minimize data collection; motion samples stay on-device until converted into necessary game input.
- Keep this project independent from Haewon Archive.
- Use original assets and mechanics; no Nintendo proprietary assets or code.

## Product direction
TV host screen + QR/manual room code + phone controller + party-game collection. First game: original bowling prototype.

## LAN host boundary
- Optional existing PC/NAS serves static files and a WebSocket room relay on a trusted private LAN.
- Browser TV/controller screens use the LAN WebSocket relay; TV creates a room and phones join by manual code.
- Anonymous controller IDs are kept in sessionStorage and reconnect to the same participant/player slot while the in-memory room remains alive.
- TV owns player-slot assignment and authoritative game-state synchronization; only the assigned active player can submit a valid roll.
- The relay validates remaining pins, turn ownership, duplicate event IDs, and one pending roll at a time. Roster and game state are broadcast to connected controllers.
- Participant identity, assignments, deduplication, and game state are in-memory only; a host/server restart loses the room. This is not durable account identity.
- BroadcastChannel remains same-device/same-browser-profile only.
- No paid runtime, cloud dependency, secrets, or public unauthenticated exposure.


## LAN participant management status (2026-12-13)
- Participant identity is anonymous and tab-scoped; it is not an account or security credential.
- TV is the authority for assignments and game state. Controllers cannot reset the game or submit out-of-turn rolls.
- Maximum room size remains eight controllers; capacity and reconnect behavior are unit-tested, not physically measured.
