## v0.61 accessibility acceptance — single participant live region (2026-12-15)
- Ready participant scene must expose exactly one live status region for turn and accepted-roll feedback.
- The footer status region uses aria-live=polite and aria-atomic=true; nested text nodes must not define additional live regions.
- Preserve reconnect baseline, identity/slot isolation, Reduced Motion, keyboard focus, touch fallback, and read-only host-state authority. No LAN, scoring, checkpoint/schema, legacy, restore-history or paid-service changes.
- Hardware and real multi-device LAN remain unverified; automated DOM tests do not establish device behavior.
