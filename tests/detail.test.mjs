import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { taskDetailModel } from "../js/core/detail.js";

const TODAY = "2026-06-10";
const tasks = [
  {
    id: "a",
    title: "Alpha",
    done: false,
    category: "🚀 Launch Lasagna",
    due: "2026-06-09",
    priority: "high",
    tags: ["work"],
    createdDay: "2026-06-01",
    blocks: ["b"],
    subtasks: [
      { title: "s1", done: true },
      { title: "s2", done: false },
    ],
    reactions: { "🔥": 2 },
  },
  { id: "b", title: "Beta", done: false },
  { id: "c", title: "Gamma", done: false, blocks: ["a"] },
];

describe("taskDetailModel", () => {
  it("builds the full detail model", () => {
    const m = taskDetailModel(
      tasks[0],
      tasks,
      [{ taskId: "a", field: "title", from: "A", to: "Alpha", at: "t" }],
      TODAY,
    );
    assert.equal(m.title, "Alpha");
    assert.equal(m.overdue, true);
    assert.equal(m.age, 9);
    assert.deepEqual(m.blockers, ["Beta"]);
    assert.deepEqual(m.dependents, ["Gamma"]);
    assert.equal(m.subtasksDone, 1);
    assert.equal(m.subtasksTotal, 2);
    assert.deepEqual(m.reactions, { "🔥": 2 });
    assert.equal(m.history.length, 1);
  });
  it("handles a minimal task", () => {
    const m = taskDetailModel({ id: "x", title: "Solo" }, [], [], TODAY);
    assert.equal(m.overdue, false);
    assert.equal(m.age, 0);
    assert.deepEqual(m.blockers, []);
    assert.deepEqual(m.tags, []);
    assert.equal(m.priority, "none");
  });
});
