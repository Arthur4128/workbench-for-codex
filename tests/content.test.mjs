import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";

const at = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(at(path), "utf8");
const folder = (name) => (name.startsWith("go-") ? "commands" : "skills");
const skills = [...readdirSync(at("skills")), ...readdirSync(at("commands"))];
const agents = readdirSync(at("agents")).map((f) => f.replace(".toml", ""));

test("the promised numbers are true", () => {
  assert.equal(skills.filter((n) => n.startsWith("go-")).length, 35);
  assert.equal(skills.filter((n) => !n.startsWith("go-")).length, 110);
  assert.equal(agents.length, 45);
});

test("skills are well formed and different from each other", () => {
  const seen = new Set();
  for (const name of skills) {
    const text = read(`${folder(name)}/${name}/SKILL.md`);
    const [, found, description] = /^---\nname: (.+)\ndescription: (".+")\n---\n/.exec(text) ?? [];
    assert.equal(found, name);
    assert.match(JSON.parse(description), /\bUse\b/, name);
    assert.ok(JSON.parse(description).length <= 300, name);
    for (const line of text.split("\n").filter((l) => /^\d\. /.test(l))) {
      assert.ok(!seen.has(line.slice(3)), `repeated step in ${name}: ${line}`);
      seen.add(line.slice(3));
    }
    if (name.startsWith("go-")) assert.match(read(`${folder(name)}/${name}/agents/openai.yaml`), /allow_implicit_invocation: false/);
  }
});

test("commands only mention things that exist, and the catalogue lists everything", () => {
  const catalogue = read("CATALOGUE.md");
  for (const name of skills) {
    assert.ok(catalogue.includes(`${folder(name)}/${name}/SKILL.md`), name);
    if (!name.startsWith("go-")) continue;
    for (const [, word] of read(`${folder(name)}/${name}/SKILL.md`).matchAll(/`([a-z0-9-]+)`/g)) assert.ok(skills.includes(word) || agents.includes(word), `${name}: ${word}`);
  }
  for (const name of agents) {
    assert.ok(catalogue.includes(`agents/${name}.toml`), name);
    const text = read(`agents/${name}.toml`);
    for (const key of ["name", "description", "developer_instructions"]) assert.match(text, new RegExp(`^${key} = `, "m"));
    assert.ok(text.startsWith(`name = "${name}"`));
  }
  for (const [, link] of read("README.md").matchAll(/\]\((?!https?:|#)([^)]+)\)/g)) assert.ok(existsSync(at(link)), link);
});

test("links in every document work", () => {
  for (const file of readdirSync(at("."), { recursive: true }).map((f) => f.replaceAll("\\", "/")).filter((f) => f.endsWith(".md") && !f.startsWith("node_modules/") && !f.endsWith("SKILL.md")))
    for (const [, link] of read(file).matchAll(/(?:\]\(|(?:href|src)=")(?!https?:|#)([^)"#]+)/g)) assert.ok(existsSync(new URL(link, at(file))), `${file}: ${link}`);
});

test("versions agree", () => {
  const version = JSON.parse(read("package.json")).version;
  assert.equal(read("VERSION").trim(), version);
  assert.ok(read("CHANGELOG.md").includes(`## ${version}`));
});

test("every agent says where to look, what to catch, what to return and who comes next", () => {
  const lessons = new Set();
  for (const name of agents) {
    const text = read(`agents/${name}.toml`);
    for (const part of ["Look first","Work","Return","Limits"]) assert.ok(text.includes(`## ${part}\n`), `${name}: ${part}`);
    const lesson = text.split("## The mistake")[1].split("\n## ")[0];
    assert.ok(!lessons.has(lesson), name);
    lessons.add(lesson);
    for (const [, next] of text.split("## Pass on")[1].split("\n## ")[0].matchAll(/`([a-z0-9-]+)`/g)) assert.ok(next !== name && agents.includes(next), `${name}: ${next}`);
  }
});
