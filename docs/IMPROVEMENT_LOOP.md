## v0.61 improvement measurement — participant accessibility announcements
- Hypothesis: two independently live status nodes for turn and accepted-roll feedback can create separately queued announcements when one accepted roll also changes turn.
- Intervention: use one existing visible footer as a single atomic polite status region; remove nested live semantics without removing visible text.
- Measurement: DOM test asserts exactly one role=status inside the ready participant scene, aria-live=polite, aria-atomic=true, and presence of accepted-roll confirmation.
- Guardrails: no change to host-synchronized BowlingState, playerSlot, LAN permissions/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, touch/keyboard, Reduced Motion or free/local operation.
- Device/assistive-technology behavior requires real-device validation and remains unverified.
