import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EISENHOWER_LANES,
  GROUP_MODES,
  eisenhowerQuadrant,
  laneKeyFor,
} from "../js/core/groups.js";

const TODAY = "2026-06-10";

describe("laneKeyFor", () => {
  it("groups by status", () => {
    assert.equal(laneKeyFor({ done: true }, "status", TODAY), "Shipped");
    assert.equal(
      laneKeyFor({ done: false, snoozedUntil: "2026-06-11" }, "status", TODAY),
      "Snoozed",
    );
    assert.equal(laneKeyFor({ done: false }, "status", TODAY), "On deck");
  });
  it("supports flat, tag, assignee, priority and due modes", () => {
    assert.equal(laneKeyFor({}, "flat", TODAY), "Board");
    assert.equal(laneKeyFor({ tags: ["home"] }, "tag", TODAY), "home");
    assert.equal(laneKeyFor({}, "tag", TODAY), "Untagged");
    assert.equal(laneKeyFor({ assignee: "dana" }, "assignee", TODAY), "dana");
    assert.equal(laneKeyFor({}, "assignee", TODAY), "Unassigned");
    assert.equal(
      laneKeyFor({ priority: "high" }, "priority", TODAY),
      "🔥 High",
    );
    assert.equal(laneKeyFor({}, "priority", TODAY), "⚪ No priority");
    assert.equal(laneKeyFor({ due: "2026-06-09" }, "due", TODAY), "Overdue");
    assert.equal(laneKeyFor({ due: "2026-06-10" }, "due", TODAY), "Today");
    assert.equal(laneKeyFor({ due: "2026-06-15" }, "due", TODAY), "This week");
    assert.equal(laneKeyFor({ due: "2026-07-01" }, "due", TODAY), "Later");
    assert.equal(laneKeyFor({}, "due", TODAY), "No date");
  });
  it("falls back to category", () => {
    assert.equal(
      laneKeyFor({ category: "🧺 Chore Goblin HQ" }, "category", TODAY),
      "🧺 Chore Goblin HQ",
    );
    assert.equal(GROUP_MODES.includes("status"), true);
  });
});

describe("eisenhower mode", () => {
  it("is a registered group mode", () => {
    assert.ok(GROUP_MODES.includes("eisenhower"));
  });

  it("maps urgent x important to quadrants", () => {
    const q = (task) => laneKeyFor(task, "eisenhower", TODAY);
    assert.equal(q({ done: true }), "Shipped");
    assert.equal(q({ priority: "high", due: TODAY }), EISENHOWER_LANES[0]);
    assert.equal(
      q({ priority: "medium", due: "2026-06-09" }),
      EISENHOWER_LANES[0],
    );
    assert.equal(
      q({ priority: "high", due: "2026-06-20" }),
      EISENHOWER_LANES[1],
    );
    assert.equal(q({ priority: "medium" }), EISENHOWER_LANES[1]);
    assert.equal(q({ priority: "low", due: TODAY }), EISENHOWER_LANES[2]);
    assert.equal(
      q({ priority: "none", due: "2026-06-01" }),
      EISENHOWER_LANES[2],
    );
    assert.equal(q({}), EISENHOWER_LANES[3]);
    assert.equal(q({ priority: "low" }), EISENHOWER_LANES[3]);
  });

  it("eisenhowerQuadrant matches laneKeyFor", () => {
    const task = { priority: "high", due: TODAY };
    assert.equal(
      eisenhowerQuadrant(task, TODAY),
      laneKeyFor(task, "eisenhower", TODAY),
    );
  });
});

describe("location mode", () => {
  it("groups by location with fallback", () => {
    assert.ok(GROUP_MODES.includes("location"));
    assert.equal(
      laneKeyFor({ location: "kitchen" }, "location", TODAY),
      "kitchen",
    );
    assert.equal(laneKeyFor({}, "location", TODAY), "No location");
  });
});
