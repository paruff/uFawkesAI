---
description: Implement the approved plan with the builder; requires plan.md
agent: builder
---
Run `scripts/sdlc-seam gate plan`; if it fails, stop and route to `/plan`.
Run `scripts/sdlc-seam next`, load the skill it names (build: `test-driven-development`) and implement plan.md in its order.
More than 3 files: list them and ask "Confirm I should proceed?" first.
Do not commit, push or open a PR.
Returns: the diff and a build report, ready for `/verify`.
