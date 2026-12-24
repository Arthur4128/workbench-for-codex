import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../install.mjs", import.meta.url));

function person(t) {
  const home = mkdtempSync(join(tmpdir(), "bench home "));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const env = { ...process.env, HOME: home, USERPROFILE: home };
  delete env.CODEX_HOME;
  const install = (...args) => spawnSync(process.execPath, [script, ...args], { env, encoding: "utf8" });
  const put = (path, text) => {
    mkdirSync(join(home, path, ".."), { recursive: true });
    writeFileSync(join(home, path), text);
  };
  return { home, install, put, read: (path) => readFileSync(join(home, path), "utf8"), has: (path) => existsSync(join(home, path)) };
}

test("a dry run writes nothing", (t) => {
  const p = person(t);
  assert.equal(p.install("--dry-run").status, 0);
  assert.deepEqual(readdirSync(p.home), []);
});

test("installs, can be repeated, and leaves nothing behind", (t) => {
  const p = person(t);
  assert.equal(p.install().status, 0);
  assert.equal(readdirSync(join(p.home, ".agents/skills")).length, 145);
  assert.equal(readdirSync(join(p.home, ".codex/agents")).length, 45);
  const first = p.read(".codex/hooks.json");
  assert.equal(p.install().status, 0);
  assert.equal(p.read(".codex/hooks.json"), first);
  // The installed hook really runs, from a folder whose name has a space.
  const command = JSON.parse(first).hooks.PreToolUse[0].hooks[0].command;
  const run = spawnSync(command, { shell: true, input: JSON.stringify({ tool_input: { command: "rm -rf /" } }), encoding: "utf8" });
  assert.match(run.stdout, /deny/);
  assert.equal(p.install("--uninstall").status, 0);
  assert.deepEqual(readdirSync(join(p.home, ".agents/skills")), []);
  assert.deepEqual(JSON.parse(p.read(".codex/hooks.json")), { hooks: {} });
  assert.ok(!p.has(".codex/workbench-hooks"));
});

test("the person's own files and hooks survive", (t) => {
  const p = person(t);
  const mine = { description: "mine", hooks: { PreToolUse: [{ matcher: "Bash", hooks: [{ type: "command", command: "my-check" }] }] } };
  p.put(".codex/hooks.json", JSON.stringify(mine));
  p.put(".codex/agents/planner.toml", "mine");
  p.put(".agents/skills/write-sql/SKILL.md", "mine");
  p.put(".agents/skills/go-plan/other.md", "mine");
  const result = p.install();
  assert.match(result.stdout, /Skipped[\s\S]*planner\.toml/);
  assert.equal(p.read(".codex/agents/planner.toml"), "mine");
  assert.equal(p.read(".agents/skills/write-sql/SKILL.md"), "mine");
  assert.ok(!p.has(".agents/skills/go-plan/SKILL.md"));
  assert.equal(JSON.parse(p.read(".codex/hooks.json")).hooks.PreToolUse[0].hooks[0].command, "my-check");
  p.put(".codex/agents/skeptic.toml", "changed by me");
  assert.match(p.install("--uninstall").stdout, /Kept because you changed[\s\S]*skeptic/);
  assert.equal(p.read(".codex/agents/skeptic.toml"), "changed by me");
  assert.deepEqual(JSON.parse(p.read(".codex/hooks.json")), mine);
  assert.equal(p.read(".agents/skills/write-sql/SKILL.md"), "mine");
});

test("stops before changing anything when hooks.json is broken", (t) => {
  const p = person(t);
  p.put(".codex/hooks.json", "{oops");
  assert.equal(p.install().status, 1);
  assert.equal(p.read(".codex/hooks.json"), "{oops");
  assert.ok(!p.has(".agents"));
});

test("--no-hooks and unknown options", (t) => {
  const p = person(t);
  assert.equal(p.install("--no-hooks").status, 0);
  assert.ok(!p.has(".codex/hooks.json") && !p.has(".codex/workbench-hooks"));
  assert.equal(p.install("--unistall").status, 2);
});
