---
description: Plan a change with the planner; writes plan.md and stops before code
agent: planner
---
Run `scripts/sdlc-seam next` and load the skill for the stage it names (spec: `brainstorming`, plan: `writing-plans`).
Write intent, spec and plan under `docs/ai-sdlc/<feature>/`; record the `risk: tier-*` from `docs/risk-tiers.md` in plan.md.
Discovery may be skipped only for tier-1. Write no code.
Stop once plan.md is committed: a human approves it.
Returns: the path of plan.md.
