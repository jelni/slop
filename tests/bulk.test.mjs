import test from "node:test";
import assert from "node:assert/strict";
import {
  BULK_ACTIONS,
  BULK_VERBS,
  bulkApply,
  toggleSelection,
} from "../js/core/bulk.js";

const tasks = [
  { id: "a", title: "Alpha", done: false, tags: ["x"], priority: "none" },
  { id: "b", title: "Beta", done: false, tags: [], priority: "high" },
  { id: "c", title: "Gamma", done: true, tags: ["y"], priority: "low" },
];

test("toggleSelection adds and removes ids", () => {
  let selected = toggleSelection(new Set(), "a");
  assert.ok(selected.has("a"));
  selected = toggleSelection(selected, "b");
  assert.equal(selected.size, 2);
  selected = toggleSelection(selected, "a");
  assert.ok(!selected.has("a"));
  assert.ok(selected.has("b"));
});

test("bulkApply complete marks done with touchedDay", () => {
  const result = bulkApply(tasks, new Set(["a", "b"]), "complete", {
    today: "2026-02-10",
  });
  assert.equal(result.tasks.find((t) => t.id === "a").done, true);
  assert.equal(result.tasks.find((t) => t.id === "a").touchedDay, "2026-02-10");
  assert.equal(result.tasks.find((t) => t.id === "c").done, true);
  assert.deepEqual(result.changed, ["Alpha", "Beta"]);
  assert.equal(tasks.find((t) => t.id === "a").done, false);
});

test("bulkApply reopen unsets done", () => {
  const result = bulkApply(tasks, new Set(["c"]), "reopen", {
    today: "2026-02-10",
  });
  assert.equal(result.tasks.find((t) => t.id === "c").done, false);
});

test("bulkApply snooze sets snoozedUntil days ahead", () => {
  const result = bulkApply(tasks, new Set(["a"]), "snooze", {
    today: "2026-02-10",
    days: 3,
  });
  assert.equal(
    result.tasks.find((t) => t.id === "a").snoozedUntil,
    "2026-02-13",
  );
});

test("bulkApply tag merges without duplicates and strips #", () => {
  const result = bulkApply(tasks, new Set(["a", "b"]), "tag", { tag: "#Reef" });
  assert.deepEqual(result.tasks.find((t) => t.id === "a").tags.sort(), [
    "reef",
    "x",
  ]);
  assert.deepEqual(result.tasks.find((t) => t.id === "b").tags, ["reef"]);
});

test("bulkApply priority sets priority", () => {
  const result = bulkApply(tasks, new Set(["a"]), "priority", {
    priority: "high",
  });
  assert.equal(result.tasks.find((t) => t.id === "a").priority, "high");
});

test("bulkApply delete removes only selected and reports titles", () => {
  const result = bulkApply(tasks, new Set(["a", "c"]), "delete");
  assert.deepEqual(
    result.tasks.map((t) => t.id),
    ["b"],
  );
  assert.deepEqual(result.changed, ["Alpha", "Gamma"]);
});

test("bulkApply unknown action leaves tasks unchanged", () => {
  const result = bulkApply(tasks, new Set(["a"]), "explode");
  assert.equal(result.tasks.length, 3);
  assert.deepEqual(result.changed, ["Alpha"]);
  assert.equal(result.tasks[0], tasks[0]);
});

test("action metadata covers every bulk action", () => {
  for (const action of BULK_ACTIONS) {
    assert.ok(BULK_VERBS[action.id], action.id);
  }
});

test("bulkApply category moves selected tasks to a lane", () => {
  const result = bulkApply(tasks, new Set(["a", "b"]), "category", {
    category: "Kitchen",
    today: "2026-02-10",
  });
  assert.equal(result.tasks.find((t) => t.id === "a").category, "Kitchen");
  assert.equal(result.tasks.find((t) => t.id === "b").category, "Kitchen");
  assert.equal(result.tasks.find((t) => t.id === "c").category, undefined);
  assert.equal(result.changed.length, 2);
});

test("bulkApply duplicate appends fresh open copies", () => {
  const result = bulkApply(tasks, new Set(["a", "c"]), "duplicate", {
    today: "2026-02-10",
  });
  assert.equal(result.tasks.length, 5);
  const copies = result.tasks.slice(3);
  assert.equal(copies[0].title, "Alpha");
  assert.equal(copies[0].done, false);
  assert.notEqual(copies[0].id, "a");
  assert.equal(copies[1].title, "Gamma");
  assert.equal(copies[1].done, false);
  assert.deepEqual(result.changed, ["Alpha", "Gamma"]);
});

test("bulkApply due sets or clears due on selected tasks", () => {
  const set = bulkApply(tasks, new Set(["a"]), "due", { due: "2026-03-01" });
  assert.equal(set.tasks.find((t) => t.id === "a").due, "2026-03-01");
  assert.equal(set.tasks.find((t) => t.id === "b").due, undefined);
  const cleared = bulkApply(set.tasks, new Set(["a"]), "due", { due: "" });
  assert.equal(cleared.tasks.find((t) => t.id === "a").due, "");
});
