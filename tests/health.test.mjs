import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { boardHealth } from "../js/core/health.js";

const TODAY = "2026-06-10";

describe("boardHealth", () => {
  it("scores a perfect board high", () => {
    const tasks = [
      { done: true },
      { done: true },
      { done: false, due: "2026-06-12" },
    ];
    const score = boardHealth(tasks, 5, TODAY);
    assert.equal(score, 70);
  });
  it("penalizes overdue tasks", () => {
    const fresh = boardHealth([{ done: false, due: "2026-06-20" }], 0, TODAY);
    const overdue = boardHealth([{ done: false, due: "2026-06-01" }], 0, TODAY);
    assert.ok(overdue < fresh, `${overdue} should be < ${fresh}`);
  });
  it("clamps between 0 and 100 and handles empty boards", () => {
    assert.equal(boardHealth([], 0, TODAY), 20);
    assert.ok(boardHealth([{ done: false, due: "2020-01-01" }], 0, TODAY) >= 0);
  });
});
