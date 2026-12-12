# Auditable Improvement Loop

## Purpose
Use repository evidence and tests to imitate disciplined iterative improvement. This is a project workflow, not model self-training, autonomous self-modification, or an unbounded recursive agent.

## One cycle
1. **Observe:** inspect main HEAD, open PRs, Actions, deployment state, and operating Markdown.
2. **Diagnose:** identify one reproducible defect, missing test, compatibility gap, or user-facing improvement.
3. **Bound:** define scope, acceptance criteria, affected files, and protected constraints.
4. **Implement:** make the smallest coherent change on a branch.
5. **Verify:** run unit tests, type-check/build, and exact-HEAD GitHub Actions.
6. **Review:** inspect diff, permissions, dependency changes, and free-tier implications.
7. **Record:** append decisions and outcomes to SESSION_LOG; update STATUS and ROADMAP without erasing history.
8. **Continue:** select the next evidence-backed task. Stop when blocked, uncertain, or a user decision is required.

## Autonomy boundaries
- Routine code, tests, docs, CI, and free static hosting work may proceed within the agreed scope.
- Never access the user's local device, contact people, spend money, create paid accounts, or add paid dependencies.
- Never expose secrets, collect unnecessary personal data, or silently change privacy behavior.
- Never make the improvement loop rewrite its own governance or broaden permissions.
- Human approval is required for paid infrastructure, external contact, sensitive data collection, and destructive repository operations.

## Quality gates
A task is complete only when the exact changed commit is identified, tests/build are run, CI is checked, and docs record evidence. If any check cannot run, mark it unverified and state why.
