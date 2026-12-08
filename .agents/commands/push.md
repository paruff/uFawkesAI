---
description: Operator pushes the branch; /push previews, /push yes pushes
agent: operator
subtask: true
context: fork
---
One action: push the current branch. Never open a PR, merge or force. Argument: `$ARGUMENTS`.
Work only in this repository (`git rev-parse --show-toplevel` of the current directory); never `cd` or `git -C` elsewhere.
Refuse on `main`. Run `git diff --shortstat origin/main...HEAD`; over 400 changed lines: report the size and stop.
Without `yes`: show the branch, the commits to push and the size. Change nothing; return the preview.
With `yes`: `git push -u origin HEAD` once.
Returns: the preview, or the branch and its remote ref.
