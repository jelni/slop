import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  addDoneDay,
  nextStreak,
  streakLength,
  streakWithFreezes,
} from "../js/core/streak.js";

describe("streakLength", () => {
  it("keeps the streak when last active today", () => {
    assert.equal(
      streakLength({ day: "2026-06-10", length: 5 }, "2026-06-10"),
      5,
    );
  });
  it("keeps the streak when last active yesterday", () => {
    assert.equal(
      streakLength({ day: "2026-06-09", length: 5 }, "2026-06-10"),
      5,
    );
  });
  it("resets to 0 after a gap", () => {
    assert.equal(
      streakLength({ day: "2026-06-08", length: 5 }, "2026-06-10"),
      0,
    );
    assert.equal(streakLength({ day: "", length: 0 }, "2026-06-10"), 0);
  });
});

describe("nextStreak", () => {
  it("increments when continuing from yesterday", () => {
    assert.deepEqual(
      nextStreak({ day: "2026-06-09", length: 5 }, "2026-06-10"),
      {
        day: "2026-06-10",
        length: 6,
      },
    );
  });
  it("starts a new streak after a gap", () => {
    assert.deepEqual(
      nextStreak({ day: "2026-06-01", length: 9 }, "2026-06-10"),
      {
        day: "2026-06-10",
        length: 1,
      },
    );
  });
  it("is unchanged when already recorded today", () => {
    const streak = { day: "2026-06-10", length: 3 };
    assert.equal(nextStreak(streak, "2026-06-10"), streak);
  });
});

describe("streakWithFreezes", () => {
  it("uses a freeze to bridge a one-day gap", () => {
    const out = streakWithFreezes(
      { day: "2026-06-08", length: 4 },
      "2026-06-10",
      1,
    );
    assert.deepEqual(out, {
      length: 4,
      freezes: 0,
      freezeUsed: true,
      day: "2026-06-09",
    });
  });
  it("does not use a freeze for a longer gap", () => {
    const out = streakWithFreezes(
      { day: "2026-06-01", length: 4 },
      "2026-06-10",
      2,
    );
    assert.equal(out.freezeUsed, false);
    assert.equal(out.length, 0);
    assert.equal(out.freezes, 2);
  });
  it("keeps the streak without a freeze when active yesterday", () => {
    const out = streakWithFreezes(
      { day: "2026-06-09", length: 4 },
      "2026-06-10",
      1,
    );
    assert.equal(out.length, 4);
    assert.equal(out.freezeUsed, false);
    assert.equal(out.freezes, 1);
  });
});

describe("addDoneDay", () => {
  it("appends a new day", () => {
    assert.deepEqual(addDoneDay(["2026-06-09"], "2026-06-10"), [
      "2026-06-09",
      "2026-06-10",
    ]);
  });
  it("ignores duplicates without mutating", () => {
    const days = ["2026-06-10"];
    assert.equal(addDoneDay(days, "2026-06-10"), days);
  });
  it("caps the history at 370 days", () => {
    const days = Array.from(
      { length: 370 },
      (_, i) => `2026-01-${String(i + 1).padStart(2, "0")}`,
    );
    const next = addDoneDay(days, "2026-12-31");
    assert.equal(next.length, 370);
    assert.equal(next.at(-1), "2026-12-31");
    assert.equal(next[0], days[1]);
  });
});
