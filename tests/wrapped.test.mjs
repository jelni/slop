import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { longestRun, yearInReview } from "../js/core/wrapped.js";

describe("longestRun", () => {
  it("finds the longest consecutive day run", () => {
    assert.equal(
      longestRun(["2026-01-01", "2026-01-02", "2026-01-03", "2026-01-10"]),
      3,
    );
    assert.equal(longestRun([]), 0);
  });
});

describe("yearInReview", () => {
  it("aggregates the year", () => {
    const report = yearInReview({
      doneDays: ["2026-01-01", "2026-01-02", "2025-12-31"],
      activity: [
        { action: "complete", at: "2026-03-01T10:00:00.000Z" },
        { action: "add", at: "2026-03-01T10:00:00.000Z" },
        { action: "complete", at: "2025-12-31T10:00:00.000Z" },
      ],
      xp: 200,
      badges: { a: 1, b: 1 },
      tasks: [
        { done: true, category: "A" },
        { done: true, category: "A" },
        { done: false, category: "B" },
      ],
      year: 2026,
    });
    assert.equal(report.daysActive, 2);
    assert.equal(report.shipped, 1);
    assert.equal(report.bestStreak, 2);
    assert.equal(report.topCategory, "A");
    assert.equal(report.badges, 2);
    assert.equal(report.openTasks, 1);
  });
});
