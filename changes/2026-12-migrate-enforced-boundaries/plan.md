---
change: migrate-enforced-boundaries
status: approved
author: ufawkes-bot@users.noreply.github.com
approved_by: phil.ruff@gmail.com
approved_at: 2026-12-07
approved_sha: 057256f
---
# Enforced agent boundaries (planner/builder/verifier/operator): plan

Risk: `risk: tier-3` (permissions and enforcement). Two PRs, both under this change.

## Files to Change

PR 1 — branch `chore/migrate-enforced-boundaries`:

1. `.claude/agents` → `../.agents/agents` (new symlink). R1
2. `.agents/agents/planner.md` — frontmatter (primary, opus, permission, disallowedTools); Scope labels; tier-1 skip. R3 R8
3. `scripts/check-agents.sh` — key regex `^[A-Za-z]+:`, allow `disallowedTools`. R9
4. `docs/risk-tiers.md` — new. R8
5. `.agents/agents/builder.md` — primary; bash denies push/`gh pr`; >3-file stop restated from AGENTS.md. R4
6. `.agents/agents/verifier.md` — subagent; edit deny; bash allowlist; VERIFIED/INFERRED/UNKNOWN; APPROVED = cleared for operator (not "merged"). R5
7. `.agents/agents/operator.md` — subagent; edit only `CHANGELOG.md`; push/tag/`gh pr create` allowed; merge and force-push denied; 400-line refusal. R6
8. `scripts/hooks/agent-boundary.js` (new), `scripts/test-agent-boundary.sh` (new), `scripts/run-unit-tests.sh` (register), `.claude/settings.json` (one PreToolUse entry). R3–R6
   Deviation (recorded in the commit that made it): the hook also refuses the operator's `gh pr merge` and force-push, so R6 holds in Claude Code too; the original design listed four rules. It also applies the verifier's bash allowlist (read from `verifier.md`'s own `permission.bash`) and refuses output redirection, because a live run showed the Claude Code verifier writing a file with `echo x > src/v.txt`.

PR 2 — branch whose last segment is `migrate-enforced-boundaries` (the seam maps branch → change by it):

9. `.agents/commands/{plan,implement,tdd,verify}.md` — thin routers naming their artifact.
10. Remove `.agents/commands/ship.md`; add `ship-check.md`, `commit.md`, `push.md`, `open-pr.md`. R7
    Deviation: `pr.md` became `open-pr.md` because a user-level `pr` skill shadows a project `/pr` command in Claude Code.
    Deviation: Claude Code routes a command to its `agent:` only with `context: fork` (live probe), and a forked subagent or opencode subtask cannot ask mid-run; so verifier and operator commands fork, and `/commit`, `/push`, `/open-pr` confirm in two steps (no argument previews, `yes` acts). Planner and builder commands stay in the session; their boundary applies when the session runs as that agent.
12. Follow-up (approved 2026-12-07): retire the baked global `opencode/commands/ship.md` (same chained commit/push/PR) and remove it from earlier bakes in `opencode/bake.sh`.
13. Follow-up (approved 2026-12-07): MCP, delegation and directory escape, in both harnesses. State-changing MCP tools (name verbs: create, update, delete, merge, push, …) denied for planner, verifier and operator; GitHub ones for builder. Verifier may not delegate (`Agent` / `task`). Every agent stays in the repo (opencode `external_directory: deny`, `opencode_session_move` denied; hook refuses `cd`/`git -C`/file paths outside the root) after a live run showed a forked operator `cd` into another repository.
11. `scripts/multi-harness-smoke.sh`, `README.md`, `.agents/README.md`, `docs/AGENT_REFERENCE.md` — `/ship` references.

Not changed: AGENTS.md; suite-generated skills (`.sdlc/generated.json`); `release.md`, `oc-health.md`, `review-local.md`, `review-agents.md`.

## Order of Work

One commit per boundary: (1) symlink + planner + check-agents + risk tiers, (2) builder,
(3) verifier, (4) operator, (5) hook + test + settings. PR 2: (6) commands. After each
commit: load all agents in both harnesses and run the live checks below.

## Risks

- Operator's `"*": ask` bash rule prompts for unlisted commands — intended.
- Verifier's bash allowlist is static; the plan's Verification Strategy cannot extend it at runtime.
- Claude Code enforces the verifier's bash allowlist, but only the deny rules (push, `gh pr`) for the planner, not its full OpenCode allowlist.
- MCP tools are matched by name verbs: a state-changing tool whose name carries none of them is not caught.
- PR 1 may still exceed 400 changed lines; CI flags it.

## Verification Strategy

- `bash scripts/test-agent-boundary.sh` — every hook rule blocks its case and allows its counter-case.
- Live, throwaway repo, per agent and harness: one forbidden and one allowed action (R2–R6);
  OpenCode via `opencode run --agent <a> --model nvidia/nvidia/nemotron-3-ultra-550b-a55b`,
  Claude Code via `claude -p --agent <a>`.
- `bash scripts/check-agents.sh`, `bash scripts/check-harness-parity.sh`, `npm run verify`,
  `pre-commit run --all-files`, `bash scripts/run-evals.sh` (baseline must hold).

## Rollback Plan

Revert the PR(s). No data or state migration; agents return to prose-only boundaries.
