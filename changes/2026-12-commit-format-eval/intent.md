---
change: commit-format-eval
status: draft            # draft → accepted (Product Owner) | rejected
author: ufawkes-bot@users.noreply.github.com
origin: idea             # idea | ticket | incident | review
ticket:                  # PROJ-123 if the project uses Jira
created: 2026-12-08
approved_by:             # who accepted the intent (filled in by the PO or recorded on acceptance)
---
# Intent: Stable commit-format eval (allow read-only shell, shell guard)

## Problem

Since #415, the `commit-format` eval fails intermittently in CI (3 of 4 runs): asked
only for a one-line commit message, the model sometimes runs `git log` to learn the
house style, a tool the task forbids. `main`'s Agent config evals and Main CI Guard
go red. Separately, local OpenCode 2.x evals could not see this, because its shell
tool is named `shell` (fixed in #417, with no regression guard).

## Proposed outcome

`commit-format` tests the message format, so it allows read-only shell (e.g. `git log`
to check the house style); writes and edits stay forbidden. This deliberately relaxes
the eval: decide at approval. A self-test keeps every task that forbids `bash` also
forbidding `shell`.

Rejected: completing the commit rule in `.agents/rules/gitops.md` so the model needs no
history. On gemini-3.5-flash-lite (20 runs each) it made answers worse: `feat(docs)`
went from 3 to 8 and uppercase `docs(README)` (an eval failure) from 1 to 4, and local
Gemini never used shell either way.

## Affected users and systems

`.agents/evals/tasks/commit-format.json`, `scripts/test-run-evals.sh`.

## Constraints

AGENTS.md is not edited. Only `commit-format` changes; the other tasks keep forbidding shell.

## How we know it worked

A recorded `commit-format` transcript that used `shell` fails today and passes after
the change, and the Agent config evals check on the PR passes.

## Out of scope

Other eval tasks; the eval harness itself.

## Open questions

None.
