---
change: commit-format-eval
status: draft
author: ufawkes-bot@users.noreply.github.com
---
# Stable commit-format eval (complete commit rule, shell guard): plan

Risk: `risk: tier-1` (an instruction rule and a self-test).

## Files to Change

1. `.agents/rules/gitops.md` — complete commit rule (R1, R2).
2. `scripts/test-run-evals.sh` — bash/shell guard over `.agents/evals/tasks/*.json` (R3).

## Verification Strategy

- `bash scripts/test-run-evals.sh` passes (71 cases); it failed 3 cases before #417's rubric fix.
- 20 alternating `commit-format` runs per config on `google/gemini-3.5-flash-lite` (R4).
- `npm run verify`, `pre-commit run --all-files`; the PR's Agent config evals.

## Rollback Plan

Revert the PR.
