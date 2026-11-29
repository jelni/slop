import test from "node:test";
import assert from "node:assert/strict";
import { formatHistory, recordEdit, revertEntry } from "../js/core/history.js";

test("recordEdit prepends and caps", () => {
  let history = [];
  for (let i = 0; i < 120; i++) {
    history = recordEdit(history, {
      taskId: "t",
      field: "priority",
      from: "none",
      to: "high",
      at: i,
    });
  }
  assert.equal(history.length, 100);
  assert.equal(history[0].at, 119);
});

test("formatHistory covers title and generic fields", () => {
  assert.equal(
    formatHistory({ field: "title", from: "a", to: "b" }),
    "Renamed “a” → “b”",
  );
  assert.equal(
    formatHistory({ field: "due", from: "", to: "2026-06-10" }),
    "due: “” → “2026-06-10”",
  );
});

test("revertEntry restores the previous value", () => {
  const task = { id: "t", title: "new", priority: "high" };
  const reverted = revertEntry(task, {
    field: "priority",
    from: "none",
    to: "high",
  });
  assert.equal(reverted.priority, "none");
  assert.equal(reverted.title, "new");
  assert.equal(task.priority, "high");
  assert.equal(revertEntry(null, { field: "priority" }), null);
  assert.deepEqual(revertEntry(task, null), task);
});
