---
change: migrate-enforced-boundaries
status: draft            # draft → accepted (Product Owner) | rejected
author: ufawkes-bot@users.noreply.github.com
origin: idea             # idea | ticket | incident | review
ticket:                  # PROJ-123 if the project uses Jira
created: 2026-12-07
approved_by:             # who accepted the intent (filled in by the PO or recorded on acceptance)
---
# Intent: Enforced agent boundaries (planner/builder/verifier/operator)

## Problem

The four agents only *declare* their boundaries in prose. All four are `mode: all`
with no `permission` or tool restrictions, so any agent can edit any file, push or
open a PR. Claude Code cannot see the agents at all (`.claude/agents` is missing).
`/ship` chains commit, push and PR creation in one builder-run command.

## Proposed outcome

Each boundary is enforced by both harnesses, not just described:
planner writes only `docs/ai-sdlc/**`; builder cannot push or open PRs; verifier
cannot edit and is the sole veto; operator alone pushes and opens PRs (never merges,
refuses diffs over the 400-line gate). `/ship` is split into atomic, confirmed steps.

## Affected users and systems

Anyone running OpenCode or Claude Code in this repo or in the `fawkes-space` image;
`.agents/agents/*`, `.agents/commands/*`, `.claude/settings.json`, agent checks.

## Constraints

One canonical file per agent, read by both harnesses. OpenCode 2.4.5 skips an agent
file whose `tools:` is Claude's string form, so frontmatter carries `permission`
(OpenCode) and `disallowedTools` (Claude Code); path and command scoping in Claude
Code goes through a PreToolUse hook keyed on `agent_type`. No AGENTS.md edits; no
suite-generated file edits (`.sdlc/generated.json`). Risk: `risk: tier-3` (permissions).

## How we know it worked

A live run of each agent in each harness is refused the out-of-boundary action
(edit outside scope, `git push`, `gh pr create`) and allowed the in-boundary one.

## Out of scope

New skills; GitHub `risk: tier-*` labels (repo-admin); pinning NVIDIA NIM models
(needs an AI_STANCE.md update of its own); the `fawkes` repo.

## Open questions

None.
