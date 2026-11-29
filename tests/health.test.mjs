import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { boardHealth, boardHealthBreakdown } from "../js/core/health.js";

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

describe("boardHealthBreakdown", () => {
  it("matches boardHealth score and lists parts", () => {
    const tasks = [
      { id: "a", done: true },
      { id: "b", done: false, due: "2026-06-01" },
      { id: "c", done: false },
      { id: "d", done: false, due: TODAY },
    ];
    const breakdown = boardHealthBreakdown(tasks, 5, TODAY);
    assert.equal(breakdown.score, boardHealth(tasks, 5, TODAY));
    assert.equal(breakdown.parts.length, 3);
    assert.equal(breakdown.parts[0].value, 15);
    assert.equal(breakdown.parts[1].value, 10);
    assert.equal(breakdown.parts[2].value, 16);
    assert.equal(breakdown.overdue, 1);
    assert.equal(breakdown.done, 1);
    assert.equal(breakdown.total, 4);
  });

  it("clamps at 0 and 100", () => {
    const allOverdue = boardHealthBreakdown(
      [
        { id: "a", done: false, due: "2026-01-01" },
        { id: "b", done: false, due: "2026-01-02" },
        { id: "c", done: false, due: "2026-01-03" },
        { id: "d", done: false, due: "2026-01-04" },
        { id: "e", done: false, due: "2026-01-05" },
        { id: "f", done: false, due: "2026-01-06" },
      ],
      0,
      TODAY,
    );
    assert.equal(allOverdue.score, 0);
    const perfect = boardHealthBreakdown(
      Array.from({ length: 10 }, (_, i) => ({ id: "t" + i, done: true })),
      30,
      TODAY,
    );
    assert.equal(perfect.score, 100);
  });
});
