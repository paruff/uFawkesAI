#!/usr/bin/env node
// Claude Code PreToolUse hook: per-agent boundaries (changes/2026-12-migrate-enforced-boundaries).
// Claude Code ignores the `permission:` frontmatter opencode enforces, so path and
// command scoping for the four agents lives here. `agent_type` is set for `--agent X`
// sessions and for subagents; with no agent there is nothing to enforce.
// Exit 2 blocks the tool call and shows stderr to the model.
"use strict";
const path = require("path");

const GIT_PUSH = /\bgit\s+(-\S+(\s+[^-\s]\S*)?\s+)*push\b/;
const GH_PR = /\bgh\s+pr\b/;
const GH_PR_MERGE = /\bgh\s+pr\s+merge\b/;
const FORCE_PUSH =
  /\bgit\s+(-\S+(\s+[^-\s]\S*)?\s+)*push\b[^;&|]*\s(--force\S*|-f)\b/;
const EDIT_TOOLS = new Set(["Edit", "Write", "MultiEdit", "NotebookEdit"]);

// The verifier's bash allowlist: the `"<prefix>*": allow` rules in its own frontmatter
// (the list opencode enforces), so the two harnesses share one source.
/** @param {string} root @returns {string[]} */
function verifierPrefixes(root) {
  const fs = require("fs");
  let fm = "";
  try {
    fm = fs.readFileSync(path.join(root, ".agents/agents/verifier.md"), "utf8").split("---\n")[1] || "";
  } catch {
    return [];
  }
  const bash = fm.split(/\n\s*bash:\n/)[1] || "";
  return [...bash.matchAll(/^\s+"([^"*]+)\*":\s*allow\s*$/gm)].map((m) => m[1]);
}

// Read-only Bash for the verifier: every segment starts with an allowed prefix and
// nothing is redirected into a file.
/** @param {string} cmd @param {string} root @returns {string | null} */
function verifierBashReason(cmd, root) {
  if (/(^|[^0-9&])>(?!\s*\/dev\/null)|\btee\b/.test(cmd.replace(/[0-9]?>&[0-9]/g, "")))
    return "verifier is read-only: no output redirection into files";
  const prefixes = verifierPrefixes(root);
  const bad = cmd
    .split(/&&|\|\||[;|\n]/)
    .map((/** @type {string} */ s) => s.trim())
    .filter((/** @type {string} */ s) => s && !prefixes.some((p) => s.startsWith(p)));
  return bad.length ? `verifier may run only its allowlisted commands, not: ${bad[0]}` : null;
}

// Returns a block reason, or null to allow.
/** @param {any} input @returns {string | null} */
function check(input) {
  const agent = input.agent_type;
  const tool = input.tool_name;
  const ti = input.tool_input || {};
  if (!agent) return null;

  if (EDIT_TOOLS.has(tool)) {
    const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
    const rel = path
      .relative(
        root,
        path.resolve(root, ti.file_path || ti.notebook_path || ""),
      )
      .split(path.sep)
      .join("/");
    if (agent === "verifier")
      return "verifier is read-only: report the finding and hand back to @builder";
    if (agent === "planner" && !rel.startsWith("docs/ai-sdlc/"))
      return `planner writes only docs/ai-sdlc/**, not ${rel}`;
    if (agent === "operator" && rel !== "CHANGELOG.md")
      return `operator edits only CHANGELOG.md, not ${rel}`;
    return null;
  }

  if (tool === "Bash") {
    const cmd = ti.command || "";
    if (agent === "verifier") return verifierBashReason(cmd, process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
    if (
      (agent === "planner" || agent === "builder") &&
      (GIT_PUSH.test(cmd) || GH_PR.test(cmd))
    )
      return `${agent} may not push or use gh pr: hand off to @operator`;
    if (agent === "operator" && (GH_PR_MERGE.test(cmd) || FORCE_PUSH.test(cmd)))
      return "operator never merges or force-pushes: merging is a human decision";
  }
  return null;
}

if (require.main === module) {
  let raw = "";
  process.stdin.on("data", (c) => (raw += c));
  process.stdin.on("end", () => {
    let input;
    try {
      input = JSON.parse(raw || "{}");
    } catch {
      // Unparseable input: fail closed rather than let an unjudged call through.
      console.error("agent-boundary: unreadable hook input; blocked");
      process.exit(2);
    }
    const reason = check(input);
    if (reason) {
      console.error(`Blocked by agent boundary: ${reason}`);
      process.exit(2);
    }
    process.exit(0);
  });
}

module.exports = { check };
