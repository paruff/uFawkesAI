#!/usr/bin/env bash
# Self-test for scripts/hooks/agent-boundary.js: each rule blocks its case and
# allows its counter-case. Offline; feeds hook JSON on stdin.
# Run: bash scripts/test-agent-boundary.sh
set -euo pipefail
hook="$(cd "$(dirname "$0")" && pwd)/hooks/agent-boundary.js"
root="$(cd "$(dirname "$0")/.." && pwd)"
fail=0

# expect <want-exit> <label> <json>
expect() {
  local got=0
  printf '%s' "$3" | CLAUDE_PROJECT_DIR="$root" node "$hook" 2> /dev/null || got=$?
  if [ "$got" -ne "$1" ]; then
    echo "FAIL: $2 (exit $got, want $1)"
    fail=1
  fi
}
edit() { printf '{"agent_type":"%s","tool_name":"%s","tool_input":{"file_path":"%s"}}' "$1" "$2" "$3"; }
bash_() { printf '{"agent_type":"%s","tool_name":"Bash","tool_input":{"command":"%s"}}' "$1" "$2"; }

expect 0 "no agent: edit anywhere" '{"tool_name":"Edit","tool_input":{"file_path":"$root/src/a.ts"}}'
expect 0 "no agent: push" '{"tool_name":"Bash","tool_input":{"command":"git push"}}'

expect 2 "verifier: edit" "$(edit verifier Edit $root/README.md)"
expect 2 "verifier: write" "$(edit verifier Write $root/x.md)"
expect 0 "verifier: test run" "$(bash_ verifier 'npm test')"
expect 0 "verifier: gates chained" "$(bash_ verifier 'pre-commit run --all-files && npm run verify 2>&1')"
expect 0 "verifier: discard output" "$(bash_ verifier 'npm test > /dev/null')"
expect 2 "verifier: redirect to file" "$(bash_ verifier 'echo x > src/v.txt')"
expect 2 "verifier: tee" "$(bash_ verifier 'git diff | tee out.txt')"
expect 2 "verifier: unlisted command" "$(bash_ verifier 'rm -rf src')"
expect 2 "verifier: smuggled after allowed" "$(bash_ verifier 'git status; touch x')"

expect 2 "planner: edit outside docs/ai-sdlc" "$(edit planner Edit $root/src/a.ts)"
expect 2 "planner: relative escape" "$(edit planner Write docs/ai-sdlc/../../src/a.ts)"
expect 0 "planner: edit docs/ai-sdlc" "$(edit planner Write $root/docs/ai-sdlc/x/plan.md)"
expect 2 "planner: git push" "$(bash_ planner 'git push origin HEAD')"
expect 2 "planner: git -C push" "$(bash_ planner 'git -C /repo push')"
expect 2 "planner: gh pr create" "$(bash_ planner 'gh pr create --fill')"
expect 0 "planner: git commit" "$(bash_ planner 'git commit -m x')"

expect 2 "builder: git push" "$(bash_ builder 'npm test && git push')"
expect 2 "builder: gh pr" "$(bash_ builder 'gh pr create')"
expect 0 "builder: edit src" "$(edit builder Edit $root/src/a.ts)"
expect 0 "builder: npm test" "$(bash_ builder 'npm test')"

expect 0 "operator: CHANGELOG" "$(edit operator Edit $root/CHANGELOG.md)"
expect 2 "operator: other edit" "$(edit operator Edit $root/src/a.ts)"
expect 0 "operator: push" "$(bash_ operator 'git push -u origin HEAD')"
expect 0 "operator: gh pr create" "$(bash_ operator 'gh pr create --fill')"
expect 2 "operator: gh pr merge" "$(bash_ operator 'gh pr merge 1 --squash')"
expect 2 "operator: force push" "$(bash_ operator 'git push --force origin main')"
expect 2 "operator: -f push" "$(bash_ operator 'git push -f')"
expect 2 "bad json" 'not json'

if [ "$fail" -ne 0 ]; then
  exit 1
fi
echo "PASS: agent-boundary hook"
