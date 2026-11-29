import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { staleTasks } from "../js/core/stale.js";
import { GOALS, allGoalProgress, goalProgress } from "../js/core/goals.js";
import { MOODS, moodTrend, recordMood } from "../js/core/mood.js";

const TODAY = "2026-06-10";

describe("staleTasks", () => {
  it("flags open tasks older than 30 days", () => {
    const tasks = [
      { title: "old", done: false, createdDay: "2026-05-01" },
      { title: "new", done: false, createdDay: "2026-06-09" },
      { title: "done-old", done: true, createdDay: "2026-01-01" },
    ];
    assert.deepEqual(
      staleTasks(tasks, TODAY).map((t) => t.title),
      ["old"],
    );
  });
});

describe("goals", () => {
  it("computes progress", () => {
    const p = goalProgress(GOALS[0], { shipped: 5 });
    assert.equal(p.pct, 50);
    assert.equal(p.done, false);
    assert.ok(goalProgress(GOALS[0], { shipped: 10 }).done);
    assert.equal(
      allGoalProgress({ shipped: 100, streak: 30 }).length,
      GOALS.length,
    );
  });
});

describe("mood", () => {
  it("records one mood per day", () => {
    let log = recordMood([], "🙂", TODAY);
    log = recordMood(log, "🔥", TODAY);
    assert.equal(log.length, 1);
    assert.equal(log[0].mood, "🔥");
  });
  it("trend averages the last entries", () => {
    const log = [
      { day: "2026-06-08", mood: "😴" },
      { day: "2026-06-09", mood: "🙂" },
      { day: "2026-06-10", mood: "🔥" },
    ];
    assert.equal(moodTrend(log), (1 + 3 + 4) / 3);
    assert.equal(moodTrend([]), null);
    assert.equal(MOODS.length, 4);
  });
});
