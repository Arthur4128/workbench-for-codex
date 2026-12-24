// Before Codex says it is done: looks once for things nobody wants to leave behind.
import { answer, git, readInput } from "./lib.mjs";

const input = await readInput();
if (!input.stop_hook_active) {
  const cwd = input.cwd ?? process.cwd();
  const problems = [];
  const conflicts = git(cwd, "diff", "--name-only", "--diff-filter=U").split("\n").filter(Boolean);
  if (conflicts.length) problems.push(`Unresolved conflicts: ${conflicts.slice(0, 10).join(", ")}`);
  let file = "";
  for (const line of git(cwd, "diff", "HEAD", "--unified=0", "--no-color", "--no-ext-diff").split("\n")) {
    if (line.startsWith("+++ ")) file = line.slice(4).replace(/^b\//, "");
    else if (/^\+\s*debugger;?\s*$|^\+\s*breakpoint\(\)\s*$|^\+.*\b(?:describe|it|test)\.only\(/.test(line)) problems.push(`Debugging leftover in ${file}: ${line.slice(1).trim().slice(0, 80)}`);
  }
  if (problems.length) answer({ decision: "block", reason: `Before finishing, look at this. Fix what came from your work; only mention what was there before:\n${problems.slice(0, 10).join("\n")}` });
}
