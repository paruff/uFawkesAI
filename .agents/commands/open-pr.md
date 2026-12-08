---
description: Operator opens one pull request; /open-pr previews, /open-pr yes opens it; never merges
agent: operator
subtask: true
context: fork
---
One action: open a PR for the pushed branch. Never merge (AGENTS.md rule 2). Argument: `$ARGUMENTS`.
Work only in this repository (`git rev-parse --show-toplevel` of the current directory); never `cd` or `git -C` elsewhere.
Refuse if the branch is not pushed or a PR already exists (`gh pr view`).
Without `yes`: draft the title and body (summary, verification evidence from `/ship-check`, risk notes, rollback plan, links to the `changes/` or `docs/ai-sdlc/` artifacts). Change nothing; return the draft.
With `yes`: run `gh pr create` once with that title and body.
Returns: the draft, or the PR URL.
