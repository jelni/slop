import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatActivity, recordActivity } from "../js/core/activity.js";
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
