import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  blockersOf,
  dependentsOf,
  isBlocked,
} from "../js/core/dependencies.js";

const tasks = [
  { id: "a", title: "A", done: false },
  { id: "b", title: "B", done: false, blocks: ["a"] },
  { id: "c", title: "C", done: true, blocks: ["a"] },
];

describe("dependencies", () => {
  it("blockersOf returns only open blockers", () => {
    assert.deepEqual(
      blockersOf(tasks[1], tasks).map((t) => t.id),
      ["a"],
    );
  });
  it("isBlocked ignores completed blockers", () => {
    assert.ok(isBlocked(tasks[1], tasks));
    const done = [
      { id: "a", done: true },
      { id: "b", blocks: ["a"] },
    ];
    assert.ok(!isBlocked(done[1], done));
  });
  it("dependentsOf finds tasks blocked by the given task", () => {
    assert.deepEqual(
      dependentsOf(tasks[0], tasks).map((t) => t.id),
      ["b", "c"],
    );
  });
  it("handles tasks without blocks", () => {
    assert.equal(isBlocked(tasks[0], tasks), false);
    assert.deepEqual(blockersOf(tasks[0], tasks), []);
  });
});
