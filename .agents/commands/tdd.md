---
description: Test-driven implementation with the builder; requires plan.md
agent: builder
---
Run `scripts/sdlc-seam gate plan`; if it fails, stop and route to `/plan`.
TDD mode (`test-driven-development`): for each plan task, write the failing test, run it and show it fail, then the minimum code to pass, then refactor.
A test written after the code is a report, not a test.
Do not commit, push or open a PR.
Returns: the diff and a test report showing red then green per task, ready for `/verify`.
