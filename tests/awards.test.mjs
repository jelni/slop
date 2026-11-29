import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { evaluateAwards } from "../js/core/awards.js";

describe("evaluateAwards", () => {
  it("awards perfect day only when due tasks exist and none are open", () => {
    const stats = {
      dueToday: 2,
      openDueToday: 0,
      hour: 12,
      weekday: 3,
      shippedToday: true,
      combo: 0,
    };
    assert.deepEqual(
      evaluateAwards(stats).map((a) => a.id),
      ["perfect-day"],
    );
  });
  it("awards early bird / night owl / weekend warrior by time", () => {
    const base = { dueToday: 0, openDueToday: 0, shippedToday: true, combo: 0 };
    assert.ok(
      evaluateAwards({ ...base, hour: 7, weekday: 2 })
        .map((a) => a.id)
        .includes("early-bird"),
    );
    assert.ok(
      evaluateAwards({ ...base, hour: 23, weekday: 2 })
        .map((a) => a.id)
        .includes("night-owl"),
    );
    assert.ok(
      evaluateAwards({ ...base, hour: 12, weekday: 6 })
        .map((a) => a.id)
        .includes("weekend-warrior"),
    );
    assert.ok(
      evaluateAwards({ ...base, hour: 12, weekday: 2, combo: 12 })
        .map((a) => a.id)
        .includes("combo-10"),
    );
  });
});
