---
change: commit-format-eval
status: draft            # draft → accepted (Product Owner) | rejected
author: ufawkes-bot@users.noreply.github.com
origin: idea             # idea | ticket | incident | review
ticket:                  # PROJ-123 if the project uses Jira
created: 2026-12-08
approved_by:             # who accepted the intent (filled in by the PO or recorded on acceptance)
---
# Intent: Stable commit-format eval (complete commit rule, shell guard)

## Problem

Since #415, the `commit-format` eval fails intermittently in CI (3 of 4 runs): asked
only for a one-line commit message, the model sometimes runs `git log` to learn the
house style, a tool the task forbids. `main`'s Agent config evals and Main CI Guard
go red. Separately, local OpenCode 2.x evals could not see this, because its shell
tool is named `shell` (fixed in #417, with no regression guard).

## Proposed outcome

The always-loaded commit rule is complete and says so, so the model answers from it
without reading history. A self-test keeps every task that forbids `bash` also
forbidding `shell`.

## Affected users and systems

`.agents/rules/gitops.md` (loaded by both harnesses), `scripts/test-run-evals.sh`.

## Constraints

AGENTS.md is not edited. The eval task is not loosened. No example may match the eval's expected answer.

## How we know it worked

Gemini (CI's model) runs of `commit-format` use no shell after the change, and the
Agent config evals check on the PR passes.

## Out of scope

Other eval tasks; the eval harness itself.

## Open questions

None.
