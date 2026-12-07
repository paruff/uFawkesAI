# Risk tiers

Every change's `plan.md` records one tier. The tier decides how much of the
planning chain can be skipped; it never skips verification.

| Tier | Covers | Planner may skip discovery? |
| --- | --- | --- |
| `risk: tier-1` | Docs, typos, test-only changes | Yes |
| `risk: tier-2` | Feature work | No |
| `risk: tier-3` | Schema, security, infrastructure | No; also name the policy owner who reviews the spec |

When in doubt, take the higher tier.

The GitHub labels `risk: tier-1|2|3` do **not** exist yet. Creating them is a
repo-admin action; until then the tier lives only in `plan.md`. AGENTS.md rules
(file-count stop, the 400-line PR gate in `.github/workflows/ci-quality.yml`)
apply at every tier.
