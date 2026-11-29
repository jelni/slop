import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  activityFeed,
  formatActivity,
  groupActivityByDay,
  recordActivity,
} from "../js/core/activity.js";
import { CHANGELOG } from "../js/core/changelog.js";

describe("recordActivity", () => {
  it("prepends new events", () => {
    const log = recordActivity([], { action: "add", title: "a", at: "t1" });
    const log2 = recordActivity(log, {
      action: "complete",
      title: "a",
      at: "t2",
    });
    assert.equal(log2[0].action, "complete");
    assert.equal(log2[1].action, "add");
  });
  it("caps the log at 100 entries", () => {
    let log = [];
    for (let i = 0; i < 150; i++) {
      log = recordActivity(log, { action: "add", title: "t" + i, at: "t" });
    }
    assert.equal(log.length, 100);
    assert.equal(log[0].title, "t149");
  });
});

describe("formatActivity", () => {
  it("formats known actions with the title quoted", () => {
    assert.equal(
      formatActivity({ action: "complete", title: "Ship it", at: "t" }),
      "Shipped “Ship it”",
    );
    assert.equal(
      formatActivity({ action: "delete", title: "Old", at: "t" }),
      "Deleted “Old”",
    );
  });
  it("falls back to the raw action name", () => {
    assert.equal(
      formatActivity({ action: "weird", title: "x", at: "t" }),
      "weird “x”",
    );
  });
});

describe("CHANGELOG", () => {
  it("is newest-first with versioned entries", () => {
    assert.ok(CHANGELOG.length >= 1);
    for (const entry of CHANGELOG) {
      assert.match(entry.version, /^\d+\.\d+$/);
      assert.ok(entry.items.length > 0);
    }
  });
});

describe("activityFeed and groupActivityByDay", () => {
  it("limits the feed", () => {
    const log = Array.from({ length: 50 }, (_, i) => ({
      action: "add",
      title: "t" + i,
      at: "2026-06-10T10:00:00Z",
    }));
    assert.equal(activityFeed(log, 10).length, 10);
    assert.equal(activityFeed(log, 0).length, 0);
    assert.deepEqual(activityFeed(null), []);
  });

  it("groups entries by ISO day, newest first as logged", () => {
    const log = [
      { action: "add", title: "b", at: "2026-06-10T09:00:00Z" },
      { action: "complete", title: "a", at: "2026-06-10T08:00:00Z" },
      { action: "add", title: "old", at: "2026-06-09T23:00:00Z" },
      { action: "delete", title: "ghost" },
    ];
    const groups = groupActivityByDay(log);
    assert.deepEqual(
      groups.map((group) => group.day),
      ["2026-06-10", "2026-06-09", "unknown"],
    );
    assert.equal(groups[0].entries.length, 2);
    assert.deepEqual(groupActivityByDay([]), []);
  });
});
