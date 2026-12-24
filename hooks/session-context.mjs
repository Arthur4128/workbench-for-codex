// At the start: tells Codex the branch, pending work and the project's own commands.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { answer, git, readInput } from "./lib.mjs";

const input = await readInput();
const cwd = input.cwd ?? process.cwd();
const root = git(cwd, "rev-parse", "--show-toplevel").trim() || cwd;
const notes = [];
const branch = git(cwd, "branch", "--show-current").trim();
if (branch) {
  const pending = git(cwd, "status", "--porcelain").split("\n").filter(Boolean).length;
  notes.push(`Git branch: ${branch}. Uncommitted files: ${pending}${pending ? " (they may belong to the user; do not discard them)" : ""}.`);
}
try {
  const names = Object.keys(JSON.parse(readFileSync(join(root, "package.json"), "utf8")).scripts ?? {});
  const manager = [["pnpm-lock.yaml", "pnpm"], ["yarn.lock", "yarn"], ["bun.lock", "bun"], ["bun.lockb", "bun"]].find(([f]) => existsSync(join(root, f)))?.[1] ?? "npm";
  // Names come from the repository, so only plain ones are passed on.
  const plain = names.filter((n) => /^[\w:.-]{1,40}$/.test(n)).slice(0, 25);
  if (plain.length) notes.push(`Package manager: ${manager}. Scripts: ${plain.join(", ")}.`);
} catch {
  // no readable package.json: nothing to say
}
if (notes.length) answer({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: notes.join("\n") } });
