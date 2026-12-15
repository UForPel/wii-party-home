## v0.61 — implementation in review
- Implemented one atomic polite live region for the participant scene footer, combining turn, game/remaining-pin state and accepted-roll confirmation without nested status regions.
- Regression test asserts exactly one status region and verifies polite/atomic semantics and confirmation content.
- No host-state authority, playerSlot, LAN, scoring, persistence, checkpoint/schema, legacy payload, restore-history, touch/keyboard, Reduced Motion or free/local changes.
- Exact-head CI, PR review, merge-SHA CI and final-main CI pending. Pages disabled; phone/TV and real multi-device LAN unverified.
