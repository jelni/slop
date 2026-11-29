import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  nextDueTasks,
  overdueAge,
  quietHours,
  relativeDue,
  snoozeUntilFor,
  streakCountdown,
} from "../js/core/schedule.js";

const TODAY = "2026-06-10"; // a Wednesday

describe("snooze presets", () => {
  it("computes preset days", () => {
    assert.equal(snoozeUntilFor("tomorrow", TODAY), "2026-06-11");
    assert.equal(snoozeUntilFor("in 3 days", TODAY), "2026-06-13");
    assert.equal(snoozeUntilFor("next week", TODAY), "2026-06-17");
    assert.equal(snoozeUntilFor("next monday", TODAY), "2026-06-15");
  });
});

describe("relativeDue", () => {
  it("labels today, future and past", () => {
    assert.equal(relativeDue(TODAY, TODAY), "today");
    assert.equal(relativeDue("2026-06-13", TODAY), "in 3d");
    assert.equal(relativeDue("2026-06-08", TODAY), "overdue by 2d");
    assert.equal(relativeDue("", TODAY), "");
  });
});

describe("quietHours", () => {
  it("covers overnight windows", () => {
    assert.equal(quietHours(new Date("2026-06-10T23:30:00")), true);
    assert.equal(quietHours(new Date("2026-06-10T03:00:00")), true);
    assert.equal(quietHours(new Date("2026-06-10T12:00:00")), false);
  });
});

describe("streakCountdown", () => {
  it("counts down to local midnight", () => {
    const text = streakCountdown(new Date("2026-06-10T22:30:00"));
    assert.match(text, /^1h 30m left/);
  });
});

describe("nextDueTasks / overdueAge", () => {
  const tasks = [
    { title: "a", done: false, due: "2026-06-12" },
    { title: "b", done: true, due: "2026-06-10" },
    { title: "c", done: false, due: "2026-06-11" },
    { title: "d", done: false },
  ];
  it("returns the next n open due tasks sorted", () => {
    assert.deepEqual(
      nextDueTasks(tasks, TODAY, 2).map((t) => t.title),
      ["c", "a"],
    );
  });
  it("measures overdue age in days", () => {
    assert.equal(overdueAge({ due: "2026-06-07" }, TODAY), 3);
    assert.equal(overdueAge({ due: "2026-06-12" }, TODAY), 0);
  });
});
