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
// MCP tools are mcp__<server>__<tool>; a tool whose name carries one of these verbs
// changes state. Same verb list as the opencode `permission` globs in the agent files.
const MCP_MUTATING =
  /(^|_)(create|update|delete|merge|push|replace|insert|rename|write|edit|execute|upload|publish|trash|share|fork|move)(_|$)/;
// Directory changes in a shell command: cd/pushd <dir> and git -C <dir>.
const DIR_ARGS = /(?:^|[;&|(]\s*)(?:cd|pushd)\s+("[^"]*"|'[^']*'|[^\s;&|)]+)|\bgit\s+-C\s+("[^"]*"|'[^']*'|\S+)/g;

/** @param {string} root @param {string} p @param {string} [base] @returns {boolean} */
function outside(root, p, base = root) {
  const home = process.env.HOME || "";
  const abs = path.resolve(base, p.replace(/^["']|["']$/g, "").replace(/^~(?=\/|$)/, home));
  const rel = path.relative(root, abs);
  return rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel);
}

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
  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();

  if (tool === "Agent" && agent === "verifier")
    return "verifier may not delegate: a subagent could edit what the verifier may not";

  if (typeof tool === "string" && tool.startsWith("mcp__")) {
    const [, server = "", name = ""] = tool.split("__");
    if (!MCP_MUTATING.test(name)) return null;
    if (agent !== "builder") return `${agent} may not use state-changing MCP tools (${tool})`;
    if (server === "github") return `builder may not change GitHub via MCP (${tool}): hand off to @operator`;
    return null;
  }

  if (EDIT_TOOLS.has(tool)) {
    if (outside(root, ti.file_path || ti.notebook_path || ""))
      return `${agent} works only inside the project (${root})`;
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
    for (const m of cmd.matchAll(DIR_ARGS)) {
      const dir = m[1] || m[2];
      if (dir && dir !== "-" && outside(root, dir, input.cwd || root))
        return `${agent} works only inside the project (${root}), not ${dir}`;
    }
    if (agent === "verifier") return verifierBashReason(cmd, root);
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
