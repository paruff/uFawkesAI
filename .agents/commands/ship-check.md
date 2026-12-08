---
description: Read-only go/no-go before shipping (pre-commit, verify, review, size)
agent: verifier
subtask: true
context: fork
---
Read-only; change nothing. In order, stopping at the first failure:
1. `pre-commit run --all-files`. 2. `/verify`. 3. `/review-local`.
4. `git diff --shortstat origin/main...HEAD`: more than 400 changed lines is NO-GO (`pr-size-limit` in ci-quality.yml).
5. Current branch is not `main`.
Returns: GO or NO-GO, each step's result, and the diff size. Next on GO: `/commit`, `/push`, `/open-pr`.
