---
description: Operator makes one conventional commit; /commit previews, /commit yes commits
agent: operator
subtask: true
context: fork
---
One action: a single commit. Never push. Argument: `$ARGUMENTS`.
Work only in this repository (`git rev-parse --show-toplevel` of the current directory); never `cd` or `git -C` elsewhere.
Without `yes`: show `git status --short`, the files you would stage (never `.env`, keys or credentials) and a proposed Conventional Commits message (`type(scope): description`, ≤72 chars). Change nothing; return the preview.
With `yes`: stage exactly those files and run `git commit` once. If a hook blocks, report it; never `--no-verify`.
Returns: the preview, or the commit SHA.
