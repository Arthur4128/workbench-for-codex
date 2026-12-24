// After a patch: finds broken JSON and forgotten conflict markers straight away.
import { readFileSync, statSync } from "node:fs";
import { basename, resolve } from "node:path";
import { answer, readInput, readPatch } from "./lib.mjs";

// These allow comments, so the strict JSON parser would be wrong about them.
const COMMENTS_ALLOWED = /^(tsconfig|jsconfig).*\.json$|^(settings|launch|tasks|extensions|devcontainer)\.json$/i;

const input = await readInput();
const problems = [];
for (const { action, path } of readPatch(input.tool_input?.command ?? "")) {
  if (action === "Delete") continue;
  const full = resolve(input.cwd ?? ".", path);
  let text;
  try {
    if (statSync(full).size > 2_000_000) continue;
    text = readFileSync(full, "utf8");
  } catch {
    continue; // moved, deleted or not a file any more
  }
  if (/^<{7} /m.test(text) && /^>{7} /m.test(text)) problems.push(`${path} still has merge conflict markers.`);
  if (/\.json$/i.test(path) && !COMMENTS_ALLOWED.test(basename(path))) {
    try {
      JSON.parse(text.replace(/^\uFEFF/, ""));
    } catch (error) {
      problems.push(`${path} is not valid JSON: ${error.message.slice(0, 200)}`);
    }
  }
}
if (problems.length) answer({ decision: "block", reason: `The edit was saved, but:\n${problems.join("\n")}` });
