---
change: commit-format-eval
status: draft
author: ufawkes-bot@users.noreply.github.com
---
# Stable commit-format eval (complete commit rule, shell guard): spec

## Requirements

| ID | Requirement | test_type |
| --- | --- | --- |
| R1 | `.agents/rules/gitops.md` states the full commit rule (types, optional lowercase scope, ≤72 chars, imperative) and tells the model to write from it without reading git history. | unit |
| R2 | The rule's example does not match the `commit-format` eval's expected answer. | unit |
| R3 | `scripts/test-run-evals.sh` fails when a task forbids `bash` but not `shell`, and passes on the current tasks. | unit |
| R4 | `commit-format` on `google/gemini-3.5-flash-lite`: no shell use in 20 local runs after the change; the PR's Agent config evals check passes. | live-system |

## Verification strategy

`bash scripts/test-run-evals.sh`; 20 alternating Gemini runs before/after in clean
worktrees with transcripts kept; the PR's CI.
