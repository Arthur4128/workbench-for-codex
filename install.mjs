#!/usr/bin/env node
// Copies skills, agents and hooks to where Codex looks for them.
//   node install.mjs [--dry-run] [--no-hooks] [--uninstall]
// Never replaces a file it did not put there, and uninstall only removes its own unchanged files.
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmdirSync, unlinkSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = dirname(fileURLToPath(import.meta.url));
const flags = new Set(process.argv.slice(2));
for (const flag of flags) {
  if (!["--dry-run", "--no-hooks", "--uninstall"].includes(flag)) {
    console.error(`Unknown option: ${flag}\nUse: node install.mjs [--dry-run] [--no-hooks] [--uninstall]`);
    process.exit(2);
  }
}
const dry = flags.has("--dry-run");
const home = homedir();
const codex = resolve(process.env.CODEX_HOME || join(home, ".codex"));
const skills = join(home, ".agents", "skills");
const hooksFolder = join(codex, "workbench-hooks");
const hooksFile = join(codex, "hooks.json");
const manifestFile = join(codex, "workbench-manifest.json");

const hash = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
const walk = (folder) => readdirSync(folder, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(folder, e.name)) : [join(folder, e.name)]));

function readJson(path, fallback) {
  if (!existsSync(path)) return fallback;
  try {
    return JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
  } catch {
    console.error(`${path} is not valid JSON. Nothing was changed; fix it and run this again.`);
    process.exit(1);
  }
}

function writeJson(path, value) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(`${path}.new`, JSON.stringify(value, null, 2) + "\n");
  renameSync(`${path}.new`, path);
}

const isOurs = (hook) => typeof hook?.command === "string" && hook.command.includes("workbench-hooks");

/** The person's own hooks stay exactly as they are; only ours are taken out. */
function withoutOurs(config) {
  const events = {};
  for (const [event, groups] of Object.entries(config.hooks ?? {})) {
    const kept = !Array.isArray(groups) ? groups : groups
      .map((group) => (Array.isArray(group?.hooks) && group.hooks.some(isOurs) ? { ...group, hooks: group.hooks.filter((h) => !isOurs(h)) } : group))
      .filter((group, i) => !(groups[i]?.hooks?.some?.(isOurs) && group.hooks.length === 0));
    if (!Array.isArray(kept) || kept.length) events[event] = kept;
  }
  return { ...config, hooks: events };
}

function withOurs(config) {
  const result = withoutOurs(config);
  const add = (event, matcher, names, statusMessage) => {
    const hooks = names.map((name) => ({ type: "command", command: `node "${join(hooksFolder, name).split(sep).join("/")}"`, timeout: 20, statusMessage }));
    result.hooks[event] = [...(result.hooks[event] ?? []), matcher ? { matcher, hooks } : { hooks }];
  };
  add("SessionStart", "startup|resume|clear", ["session-context.mjs"], "Reading the project");
  add("PreToolUse", "^Bash$", ["guard-commands.mjs"], "Checking the command");
  add("PreToolUse", "^apply_patch$", ["guard-secrets.mjs", "protect-files.mjs"], "Checking the edit");
  add("PostToolUse", "^apply_patch$", ["check-edits.mjs"], "Checking the files");
  add("Stop", null, ["before-finish.mjs"], "Last look");
  return result;
}

const manifest = readJson(manifestFile, { files: {} });
const config = readJson(hooksFile, {});

/** Deletes files we installed, unless the person changed them. */
function remove(paths) {
  const kept = [];
  for (const path of paths) {
    if (!existsSync(path)) continue;
    if (hash(path) !== manifest.files[path]) {
      kept.push(path);
      continue;
    }
    if (dry) continue;
    unlinkSync(path);
    let folder = dirname(path);
    while (![home, codex, skills, dirname(folder)].includes(folder)) {
      try {
        rmdirSync(folder); // fails when not empty, and that is what we want
      } catch {
        break;
      }
      folder = dirname(folder);
    }
  }
  return kept;
}

if (flags.has("--uninstall")) {
  const kept = remove(Object.keys(manifest.files));
  if (!dry) {
    if (existsSync(hooksFile)) writeJson(hooksFile, withoutOurs(config));
    if (existsSync(manifestFile)) unlinkSync(manifestFile);
  }
  console.log(`${dry ? "Would remove" : "Removed"} ${Object.keys(manifest.files).length - kept.length} files.`);
  if (kept.length) console.log(`Kept because you changed them:\n  ${kept.join("\n  ")}`);
  process.exit(0);
}

const wanted = new Map();
const plan = (from, to) => walk(from).forEach((path) => wanted.set(join(to, relative(from, path)), path));
plan(join(SOURCE, "skills"), skills);
plan(join(SOURCE, "commands"), skills); // Codex calls commands as skills: $go-plan
plan(join(SOURCE, "agents"), join(codex, "agents"));
if (!flags.has("--no-hooks")) plan(join(SOURCE, "hooks"), hooksFolder);

// A skill is kept or skipped as a whole, never mixed with another one of the same name.
const unit = (path) => (path.startsWith(skills + sep) ? join(skills, relative(skills, path).split(sep)[0]) : path);
const taken = new Set();
for (const [target, source] of wanted) {
  const installed = manifest.files[target];
  const whole = unit(target);
  const foreign = existsSync(target) ? hash(target) !== installed && hash(target) !== hash(source) : false;
  const strangerFolder = whole !== target && existsSync(whole) && !Object.keys(manifest.files).some((f) => f.startsWith(whole + sep)) && !existsSync(target);
  if (foreign || strangerFolder) taken.add(whole);
}

const files = {};
let copied = 0;
for (const [target, source] of wanted) {
  if (taken.has(unit(target))) {
    if (manifest.files[target]) files[target] = manifest.files[target];
    continue;
  }
  copied += 1;
  files[target] = hash(source);
  if (dry) continue;
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(source, target);
}
// Files from an older version that no longer exist in this one.
const old = Object.keys(manifest.files).filter((path) => !wanted.has(path));
remove(old).forEach((path) => (files[path] = manifest.files[path]));
if (!dry) {
  writeJson(manifestFile, { files });
  if (!flags.has("--no-hooks")) writeJson(hooksFile, withOurs(config));
  else if (existsSync(hooksFile)) writeJson(hooksFile, withoutOurs(config));
}
console.log(`${dry ? "Would copy" : "Copied"} ${copied} files to:\n  ${skills}\n  ${codex}`);
if (taken.size) console.log(`Skipped, because you already have or changed them:\n  ${[...taken].join("\n  ")}`);
if (!dry) console.log("Restart Codex. It will ask you to review the hooks before using them (/hooks in the CLI).\nThen try: $go-plan");
