# Operating Rules

1. At each substantial session, inspect GitHub main HEAD, open PRs, recent Actions, deployment status, and the seven operating documents.
2. Treat this repository as the durable project ledger; record decisions, changes, failures, unknowns, and next steps in Markdown.
3. Before changes, identify protected files, user constraints, and the exact base SHA.
4. Implement the smallest independently testable improvement; never claim work that was not performed.
5. Run tests and production build; inspect exact-head CI before declaring success.
6. Use pull requests for reviewable changes. Merge only when checks pass and scope is authorized.
7. Do not access the user's local device or contact external people.
8. Do not add paid services, API keys, secrets, telemetry vendors, or accounts.
9. Keep runtime secrets out of source and logs. Do not collect phone motion streams beyond transient input.
10. Report completed, failed, and unverified items separately.

## Bounded improvement loop
Observe repository evidence -> identify one concrete defect/opportunity -> propose a small change -> implement -> test -> review CI -> record result -> select next task. The loop is finite and human-auditable; it does not recursively rewrite its own rules or deploy unreviewed changes.


## Restore safety
- Require an explicit room selection plan before selective restore; replace only selected room codes and preserve all others.
- Bind confirmation to the exact pre-restore checkpoint digest; abort if the live checkpoint changed after planning.
- Keep append-only, hash-chained local restore history. Verify rollback bytes after any write/verification failure; report rollback failure distinctly and never claim recovery.


## Restore audit recovery
- Verify the append-only restore history before any new restore. Unresolved `prepared` records block further imports.
- Recovery inspection is read-only. Reconcile a prepared record only when the current checkpoint bytes still match its recorded beforeDigest and the operator supplies that exact digest; never infer success from a prepared record alone.
- If checkpoint bytes differ, do not automatically roll back or clear the record. Preserve the file, compare it with an independent backup, and perform a deliberate manual recovery before any further restore.

## Restore history retention and CLI verification
- Treat the canonical restore-history JSONL as append-only for the entire checkpoint lineage. Do not automatically prune, compact, rotate in place, truncate, delete, or reset sequence/digest links.
- Keep the history beside the checkpoint and include both in independent backups. Any archive is a separate read-only copy; it never replaces or clears the canonical ledger.
- If storage pressure occurs, block new restores and preserve both files; do not trade audit continuity for automatic cleanup.
- Diagnose partial final lines, blank/invalid JSON, duplicate/discontinuous sequences, previousDigest mismatches, and recordDigest mismatches with line context. Inspection and recovery diagnosis must remain read-only.


## Product completion discipline
- Prefer player-visible gameplay completeness over repeated infrastructure expansion once the local multiplayer foundation is stable.
- Every UI feature must derive from the authoritative game state; never fork scoring or turn rules into presentation code.
- Animation is decorative only, honors `prefers-reduced-motion`, and cannot alter gameplay outcomes.
- Keep a stable reference guide for browser APIs, accessibility, WebSocket safety, and test tooling; link references to the requirement they support.
- Separate automated CI evidence from physical-device evidence. Never promote mocked tests into hardware-compatibility claims.
