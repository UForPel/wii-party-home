## 2026-12-15 — v0.61 implementation and audit
- Rechecked main at edc2fe98afb6f40100ff590ae2b2133685aca382; no open PRs. Repository metadata reports has_pages=false.
- Paginated Actions inventory: 1,025/1,025 runs across CI (683) and Deploy GitHub Pages (342): 430 success, 459 cancelled, 136 failure, 0 in progress; events: 331 push and 694 pull_request.
- Read all nine operating/reference documents and audited ParticipantFirstPersonScene, its tests, participant projection, controller integration, and Reduced Motion CSS.
- Confirmed reconnect clears the scene projection and resets the accepted-roll baseline; participant feedback is local component state and does not survive unmount. Existing focusable viewport has :focus-visible styling and touch-action:pan-y.
- Found two independent live status regions in the ready scene: turn label and accepted-roll feedback. A host-accepted roll can also change the turn, creating multiple announcements for one scene update.
- Changed the existing footer into one role=status / aria-live=polite / aria-atomic=true region; nested role=status semantics removed. Added DOM assertion for exactly one status region and atomic polite attributes.
- Scope limited to participant scene, its test, and this documentation. No LAN permission/protocol, scoring, checkpoint/schema, legacy payload, append-only restore-history, motion, touch/keyboard or paid dependency changes.
- PR/CI/merge gates pending. Physical phone/TV and real multi-device LAN remain unverified.
