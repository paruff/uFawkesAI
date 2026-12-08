---
change: commit-format-eval
status: draft
author: ufawkes-bot@users.noreply.github.com
---
# Stable commit-format eval (allow read-only shell, shell guard): plan

Risk: `risk: tier-1` (one eval rubric and a self-test). It relaxes an eval on purpose.

## Files to Change

1. `.agents/evals/tasks/commit-format.json` — drop the shell entry from `forbidden`; explain in `why` (R1, R2).
2. `scripts/test-run-evals.sh` — bash/shell guard over `.agents/evals/tasks/*.json` (R3).

## Verification Strategy

- `bash scripts/test-run-evals.sh` passes (71 cases); it failed 3 cases before #417's rubric fix.
- Replay the recorded `mimo` transcript that called `shell`: fail before, pass after (R4).
- `npm run verify`, `pre-commit run --all-files`; the PR's Agent config evals.

## Rollback Plan

Revert the PR.
