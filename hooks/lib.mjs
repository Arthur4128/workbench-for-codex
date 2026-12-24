// Shared helpers. Hooks receive JSON on standard input and answer with JSON.
import { spawnSync } from "node:child_process";

export async function readInput() {
  let text = "";
  for await (const chunk of process.stdin) text += chunk;
  return JSON.parse(text);
}

export const answer = (value) => process.stdout.write(JSON.stringify(value));

export const deny = (reason) =>
  answer({ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: reason } });

export function git(cwd, ...args) {
  const run = spawnSync("git", args, { cwd, encoding: "utf8", timeout: 5000, windowsHide: true });
  return run.status === 0 ? run.stdout : "";
}

/** Files and added lines in an apply_patch text. */
export function readPatch(patch) {
  const files = [];
  for (const line of String(patch).split(/\r?\n/)) {
    const head = /^\*\*\* (Add|Update|Delete) File: (.+)$/.exec(line);
    const move = /^\*\*\* Move to: (.+)$/.exec(line);
    if (head) files.push({ action: head[1], path: head[2].trim(), added: [] });
    else if (move && files.length) files.push({ action: "Add", path: move[1].trim(), added: [] });
    else if (line.startsWith("+") && files.length) files.at(-1).added.push(line.slice(1));
  }
  return files;
}
