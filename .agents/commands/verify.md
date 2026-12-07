---
description: Dispatch the read-only verifier and return its verdict
agent: verifier
subtask: true
context: fork
---
Verify the current change against its plan.md Verification Strategy, as `@verifier`.
Re-run each gate and read its fresh output; then run `/review-local`.
Mark every acceptance criterion VERIFIED, INFERRED or UNKNOWN; only all-VERIFIED approves.
Change nothing.
Returns: the criterion table and exactly one verdict: APPROVED, REQUEST CHANGES or ESCALATE.
