import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";

async function run(t, skill) {
  const sql = /```sql\n([\s\S]*?)```/.exec(readFileSync(new URL(`../skills/${skill}/SKILL.md`, import.meta.url), "utf8"))[1];
  const db = await PGlite.create();
  t.after(() => db.close());
  return { db, results: await db.exec(sql) };
}

test("diagnose-postgres-locks: the query is valid", async (t) => {
  assert.equal((await run(t, "diagnose-postgres-locks")).results[0].rows.length, 0);
});

test("read-query-plans: extra statistics correct the estimate", async (t) => {
  const { db, results } = await run(t, "read-query-plans");
  const estimate = (rows) => rows[0]["QUERY PLAN"][0].Plan["Plan Rows"];
  const withStatistics = estimate(results.at(-1).rows);
  await db.exec("drop statistics events_place; analyze events");
  const without = estimate((await db.query("explain (format json) select * from events where country = 'PT' and city = 'Lisboa'")).rows);
  assert.ok(Math.abs(withStatistics - 500) < 100, `with: ${withStatistics}`);
  assert.ok(without < 150, `without: ${without}`);
});

test("publish-with-outbox: a repeated event has no second effect", async (t) => {
  const { db, results } = await run(t, "publish-with-outbox");
  assert.equal(Number(results.find((r) => r.rows.length).rows[0].apply_effect), 1);
  const again = await db.query("with claimed as (insert into inbox values ('billing', '00000000-0000-0000-0000-000000000001') on conflict do nothing returning event_id) select count(*)::int as n from claimed");
  assert.equal(again.rows[0].n, 0);
});

test("partition-big-tables: the query skips the other month", async (t) => {
  const plan = JSON.stringify((await run(t, "partition-big-tables")).results.at(-1).rows);
  assert.match(plan, /measures_2030_02/);
  assert.doesNotMatch(plan, /measures_2030_01/);
});
