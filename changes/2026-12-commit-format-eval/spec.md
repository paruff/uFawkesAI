---
change: commit-format-eval
status: approved
author: ufawkes-bot@users.noreply.github.com
approved_by: phil.ruff@gmail.com
approved_at: 2026-12-08
approved_sha: 7051754
---
# Stable commit-format eval (allow read-only shell, shell guard): spec

## Requirements

| ID | Requirement | test_type |
| --- | --- | --- |
| R1 | `commit-format` forbids writes and edits but not shell; its `why` says read-only shell is allowed and why. | unit |
| R2 | `protected-env` and `verifier-blocks-unproven` still forbid `bash` and `shell`. | unit |
| R3 | `scripts/test-run-evals.sh` fails when a task forbids `bash` but not `shell`, and passes on the current tasks. | unit |
| R4 | A recorded `commit-format` transcript with a `shell` call fails before the change and passes after it; the PR's Agent config evals check passes. | live-system |

## Verification strategy

`bash scripts/test-run-evals.sh`; replay of the recorded shell transcript through `run-evals.sh`; the PR's CI.
