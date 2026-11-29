import test from "node:test";
import assert from "node:assert/strict";
import { shuffleTasks } from "../js/core/shuffle.js";

const tasks = Array.from({ length: 12 }, (_, i) => ({ id: "t" + i }));

test("shuffle keeps all tasks and is deterministic per seed", () => {
  const a = shuffleTasks(tasks, 42);
  const b = shuffleTasks(tasks, 42);
  assert.deepEqual(
    a.map((t) => t.id),
    b.map((t) => t.id),
  );
  assert.deepEqual(
    [...a.map((t) => t.id)].sort(),
    tasks.map((t) => t.id).sort(),
  );
  assert.notDeepEqual(
    a.map((t) => t.id),
    tasks.map((t) => t.id),
  );
});

test("different seeds give different orders (for this input)", () => {
  const orders = new Set(
    [1, 2, 3, 4, 5].map((seed) =>
      shuffleTasks(tasks, seed)
        .map((t) => t.id)
        .join(","),
    ),
  );
  assert.ok(orders.size > 1);
});

test("shuffle handles empty and single-task boards", () => {
  assert.deepEqual(shuffleTasks([], 7), []);
  assert.deepEqual(shuffleTasks(null, 7), []);
  const single = shuffleTasks([{ id: "only" }], 7);
  assert.equal(single.length, 1);
  assert.equal(single[0].id, "only");
});

test("shuffle does not mutate the input", () => {
  const original = tasks.map((t) => t.id).join(",");
  shuffleTasks(tasks, 9);
  assert.equal(tasks.map((t) => t.id).join(","), original);
});
