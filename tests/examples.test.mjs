// Takes the code out of the advanced skills, runs it and tries to break it.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const source = (skill, language = "js") => new RegExp("```" + language + "\\n([\\s\\S]*?)```").exec(readFileSync(new URL(`../skills/${skill}/SKILL.md`, import.meta.url), "utf8"))?.[1];
const load = (skill) => import(`data:text/javascript;charset=utf-8,${encodeURIComponent(source(skill))}`);
const tick = () => new Promise((resolve) => setImmediate(resolve));

test("explore-interleavings lists every order", async () => {
  const { interleavings } = await load("explore-interleavings");
  const all = [...interleavings(["a1", "a2"], ["b1", "b2"])];
  assert.equal(new Set(all.map(String)).size, 6);
  // Finds the classic lost update, which only some orders show.
  const results = [...interleavings([0, 1], [2, 3])].map((order) => {
    let n = 0;
    const seen = {};
    for (const step of order) step % 2 === 0 ? (seen[step] = n) : (n = seen[step - 1] + 1);
    return n;
  });
  assert.deepEqual([...new Set(results)].sort(), [1, 2]);
});

test("fuzz-a-parser finds a planted crash, repeats it, and respects expected errors", async () => {
  const { fuzz } = await load("fuzz-a-parser");
  const seeds = [new TextEncoder().encode("abc")];
  const parse = (bytes) => { if (bytes.includes(0)) throw new Error("crash"); };
  const first = fuzz(parse, seeds, { seed: 7 });
  assert.equal(first.error.message, "crash");
  assert.deepEqual(fuzz(parse, seeds, { seed: 7 }).input, first.input);
  assert.equal(fuzz(parse, seeds, { isExpected: () => true }), null);
  assert.equal(fuzz(() => {}, [new Uint8Array()], { runs: 500 }), null);
});

test("verify-contracts knows the direction of each change", async () => {
  const { breaks } = await load("verify-contracts");
  const v1 = { request: { id: { type: "string", required: true } }, response: { name: { type: "string", required: true } } };
  const change = (request, response) => breaks(v1, { request: { ...v1.request, ...request }, response: { ...v1.response, ...response } });
  assert.deepEqual(change({ page: { type: "number" } }, { age: { type: "number" } }), []);
  assert.equal(change({ page: { type: "number", required: true } }, {}).length, 1);
  assert.equal(change({}, { name: { type: "string", required: false } }).length, 1);
  assert.equal(change({ id: { type: "number", required: true } }, { name: undefined }).length, 2);
});

test("simulate-deterministically repeats exactly and stops endless loops", async () => {
  const { simulation } = await load("simulate-deterministically");
  const trace = (seed) => {
    const sim = simulation(seed), log = [];
    for (let i = 0; i < 20; i++) sim.after(sim.random() * 10, () => log.push([i, sim.now()]));
    sim.run();
    return JSON.stringify(log);
  };
  assert.equal(trace(3), trace(3));
  assert.notEqual(trace(3), trace(4));
  const sim = simulation();
  const again = () => sim.after(1, again);
  again();
  assert.throws(() => sim.run(100), /NO_PROGRESS/);
});

test("cut-tail-latency formulas", async () => {
  const { atLeastOneSlow, inFlight } = await load("cut-tail-latency");
  assert.ok(Math.abs(atLeastOneSlow(100, 0.01) - 0.634) < 0.001);
  assert.equal(inFlight(200, 0.5), 100);
});

test("design-a-saga survives a crash at any moment", async () => {
  const { runSaga } = await load("design-a-saga");
  for (const fails of [false, true]) for (let crashAt = 1; crashAt < 25; crashAt++) {
    const effects = new Set();
    let saved = JSON.stringify({ completed: [], started: null, failed: null });
    let left = crashAt;
    const store = {
      load: async () => JSON.parse(saved),
      save: async (value) => { if (--left === 0) throw Object.assign(new Error("crash"), { crash: true }); if (left > 0) saved = JSON.stringify(value); else if (dead) throw new Error("crash"); else saved = JSON.stringify(value); },
    };
    let dead = true;
    const step = (name, bad) => ({ name, run: async () => { if (bad) throw new Error("refused"); effects.add(name); }, undo: async () => effects.delete(name) });
    const steps = [step("a"), step("b"), step("c", fails)];
    let result;
    try { result = await runSaga(steps, store); } catch { dead = false; result = await runSaga(steps, store); }
    assert.ok(["completed", "compensated"].includes(result));
    assert.deepEqual([...effects].sort(), result === "completed" ? ["a", "b", "c"] : [], `crash at ${crashAt}`);
    if (fails) assert.equal(result, "compensated");
  }
});

test("survive-overload never passes the limit and frees its place after errors", async () => {
  const { limiter } = await load("survive-overload");
  const limit = limiter(2, 3);
  let active = 0, most = 0;
  const work = async () => { most = Math.max(most, ++active); await tick(); active--; throw new Error("x"); };
  const results = await Promise.allSettled(Array.from({ length: 8 }, () => limit(work)));
  assert.equal(most, 2);
  assert.equal(results.filter((r) => r.reason.message === "OVERLOADED").length, 3);
  assert.equal(await limit(async () => "free"), "free");
});

test("stop-cache-stampedes joins calls and does not keep failures", async () => {
  const { singleFlight } = await load("stop-cache-stampedes");
  const once = singleFlight();
  let calls = 0;
  await Promise.all(Array.from({ length: 1000 }, () => once("k", async () => { calls++; await tick(); })));
  assert.equal(calls, 1);
  await assert.rejects(once("k", () => { throw new Error("down"); }));
  assert.equal(await once("k", () => "up"), "up");
});

test("evolve-events reads every old version", async () => {
  const { upcast } = await load("evolve-events");
  assert.deepEqual(upcast({ version: 1, body: { id: 1, total: 10.1 } }), { version: 3, body: { id: 1, amount: { cents: 1010, currency: "EUR" }, channel: "unknown" } });
  assert.deepEqual(upcast({ version: 3, body: { channel: "web" } }), { version: 3, body: { channel: "web" } });
});

test("reconcile-two-systems classifies differences", async () => {
  const { reconcile } = await load("reconcile-two-systems");
  assert.deepEqual(reconcile(new Map([[1, "a"], [2, "b"], [3, "c"]]), new Map([[1, "a"], [2, "x"], [4, "d"]])), { missing: [3], different: [2], extra: [4] });
});

test("prove-tenant-isolation refuses work without a tenant and keeps contexts apart", async () => {
  const { withTenant, tenantKey } = await load("prove-tenant-isolation");
  assert.throws(() => tenantKey("x"), /NO_TENANT/);
  const keys = await Promise.all(["a", "b"].map((t) => withTenant(t, async () => { await tick(); return tenantKey("x"); })));
  assert.deepEqual(keys, ['["a","x"]', '["b","x"]']);
});

test("harden-supply-chain finds actions that are not pinned", async () => {
  const { unpinnedActions } = await load("harden-supply-chain");
  const sha = "a".repeat(40);
  assert.deepEqual(unpinnedActions(`steps:\n  - uses: actions/checkout@v4\n  - uses: a/b@${sha} # v1\n  - name: x\n    uses: "c/d@main"\n  - uses: ./local\n`), ["actions/checkout@v4", "c/d@main"]);
});

test("block-ssrf accepts only public addresses", async () => {
  const { isPublicAddress } = await load("block-ssrf");
  for (const ip of ["8.8.8.8", "1.1.1.1", "172.32.0.1", "2606:4700:4700::1111"]) assert.equal(isPublicAddress(ip), true, ip);
  for (const ip of ["127.0.0.1", "10.1.2.3", "172.16.0.1", "172.31.255.255", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "224.0.0.1", "255.255.255.255", "::1", "::", "fc00::1", "fe80::1", "ff02::1", "::ffff:127.0.0.1", "::ffff:8.8.8.8", "64:ff9b::7f00:1", "2002:7f00:1::", "2001:db8::1", "localhost", "0177.0.0.1", ""]) assert.equal(isPublicAddress(ip), false, ip);
});

test("audit-oauth-flows creates a PKCE pair as the standard says", async () => {
  const { createPkce, sameSecret } = await load("audit-oauth-flows");
  const { verifier, challenge } = createPkce();
  assert.match(verifier, /^[\w-]{43}$/);
  assert.equal(Buffer.from(await crypto.subtle.digest("SHA-256", Buffer.from(verifier))).toString("base64url"), challenge);
  assert.ok(sameSecret("abc", "abc") && !sameSecret("abc", "abcd"));
});

test("write-a-codemod reports wrong and unstable changes", async () => {
  const { checkCodemod } = await load("write-a-codemod");
  assert.deepEqual(checkCodemod((s) => s.replace("old(", "new("), [{ name: "call", input: "old(1)", output: "new(1)" }, { name: "text", input: "older" }]), []);
  assert.deepEqual(checkCodemod((s) => `${s}!`, [{ name: "x", input: "a", output: "a!" }]), ["x: not stable"]);
});

test("strangle-a-legacy-system never lets the new side disturb the answer", async () => {
  const { shadow } = await load("strangle-a-legacy-system");
  const seen = [];
  const report = (old, other) => seen.push(other.value ?? other.error.message);
  assert.equal(await shadow(async () => 1, () => { throw new Error("bad"); }, report), 1);
  assert.equal(await shadow(async () => 1, async () => 2, report), 1);
  assert.equal(await shadow(async () => 1, () => new Promise(() => {}), report, { timeout: 5 }), 1);
  await new Promise((r) => setTimeout(r, 30));
  assert.deepEqual(seen, ["bad", 2, "SHADOW_TIMEOUT"]);
});

test("guard-architecture finds cycles only when they exist", async () => {
  const { findCycle } = await load("guard-architecture");
  assert.equal(findCycle({ a: ["b", "c"], b: ["c"], c: [] }), null);
  assert.deepEqual(findCycle({ x: ["a"], a: ["b"], b: ["a"] }), ["a", "b", "a"]);
});

test("release-progressively is stable, grows without removing anyone, and is fair", async () => {
  const { inRollout } = await load("release-progressively");
  const ids = Array.from({ length: 5000 }, (_, i) => `u${i}`);
  const at = (p) => ids.filter((id) => inRollout("f", id, p));
  assert.equal(at(0).length, 0);
  assert.equal(at(100).length, 5000);
  assert.ok(Math.abs(at(10).length - 500) < 100);
  const later = new Set(at(20));
  assert.ok(at(10).every((id) => later.has(id)));
});

test("set-slos alerts only when both windows burn", async () => {
  const { shouldPage } = await load("set-slos");
  const ok = { good: 1000, valid: 1000 }, bad = { good: 980, valid: 1000 };
  assert.equal(shouldPage({ goal: 0.999, long: bad, short: bad }), true);
  assert.equal(shouldPage({ goal: 0.999, long: bad, short: ok }), false);
  assert.equal(shouldPage({ goal: 0.999, long: { good: 0, valid: 0 }, short: bad }), false);
});

test("evaluate-agents gives known intervals", async () => {
  const { wilson } = await load("evaluate-agents");
  assert.deepEqual(wilson(8, 10).map((n) => +n.toFixed(3)), [0.49, 0.943]);
  assert.deepEqual(wilson(0, 0), [0, 1]);
  assert.equal(wilson(0, 10)[0], 0);
});

test("every JavaScript example is covered by this file", () => {
  const self = readFileSync(new URL(import.meta.url), "utf8");
  for (const skill of readdirSync(new URL("../skills/", import.meta.url))) if (source(skill)) assert.ok(self.includes(`load("${skill}")`), skill);
});
