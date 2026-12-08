---
change: migrate-enforced-boundaries
status: approved
author: ufawkes-bot@users.noreply.github.com
approved_by: phil.ruff@gmail.com
approved_at: 2026-12-07
approved_sha: 9941d0d
---
# Enforced agent boundaries (planner/builder/verifier/operator): spec

## Requirements (each binary pass/fail)

| ID | Requirement | test_type |
| --- | --- | --- |
| R1 | `.claude/agents` is a symlink to `../.agents/agents`; `.opencode/agents/*.md` stay per-file symlinks. | unit |
| R2 | All four agents load in OpenCode with no `agent file skipped` warning, and in Claude Code with no error. | live-system |
| R3 | Planner: edit outside `docs/ai-sdlc/**` is refused; edit inside is allowed; `git push` and `gh pr *` are refused, in both harnesses. | live-system |
| R4 | Builder: `git push` and `gh pr *` are refused in both harnesses; edits are allowed. | live-system |
| R5 | Verifier: every edit is refused in both harnesses; Bash outside the test/lint/validation allowlist is refused in OpenCode. Verdict states each criterion VERIFIED / INFERRED / UNKNOWN; only all-VERIFIED can be APPROVED. | live-system |
| R6 | Operator: edits other than `CHANGELOG.md` are refused; `gh pr merge` and force-push are refused; it refuses to push a diff over 400 changed lines vs `origin/main`. | live-system |
| R7 | `/ship` is removed; `/ship-check` (read-only), `/commit`, `/push`, `/pr` (operator, one action each, confirmation first) exist; no command chains irreversible operations. | unit |
| R8 | Planner Scope labels spec/plan as "(inline, per Superpowers deferral policy)"; discovery may be skipped only for `risk: tier-1` (`docs/risk-tiers.md`). | unit |
| R9 | `scripts/check-agents.sh` rejects unknown camelCase frontmatter keys and accepts `disallowedTools`. | unit |

## Design

- Frontmatter per agent: `mode`, `permission` (OpenCode; `"*"` rule first because
  the last matching rule wins), `disallowedTools` and `model` (Claude Code). No `tools:`.
- `scripts/hooks/agent-boundary.js`: PreToolUse hook for `Edit|Write|Bash`. Reads
  `agent_type`; no agent means no intervention. Rules: verifier no edits; planner and
  builder no `git push`/`gh pr`; planner edits only under `docs/ai-sdlc/`; operator
  edits only `CHANGELOG.md`. Blocks with exit 2.
- Operator's 400-line refusal lives in the agent's hard rules and in `/push`; CI's
  `pr-size-limit: 400` remains the backstop.

## Verification strategy

Unit: `scripts/test-agent-boundary.sh` fixtures per rule. Live: `opencode run --agent`
(model `nvidia/nvidia/nemotron-3-ultra-550b-a55b` for tests only) and
`claude -p --agent`, in a throwaway repo, one forbidden and one allowed action per
agent. Gates: `npm run verify`, `pre-commit run --all-files`, `scripts/run-evals.sh`.
