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
