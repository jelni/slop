import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { FILTERS, matchesFilter } from "../js/core/filters.js";

const TODAY = "2026-06-10";
const open = { done: false };
const done = { done: true };

describe("matchesFilter", () => {
  it("all matches everything", () => {
    assert.ok(matchesFilter("all", open, TODAY));
    assert.ok(matchesFilter("all", done, TODAY));
  });
  it("open excludes done and snoozed", () => {
    assert.ok(matchesFilter("open", open, TODAY));
    assert.ok(!matchesFilter("open", done, TODAY));
    assert.ok(
      !matchesFilter(
        "open",
        { done: false, snoozedUntil: "2026-06-11" },
        TODAY,
      ),
    );
  });
  it("done matches only done", () => {
    assert.ok(matchesFilter("done", done, TODAY));
    assert.ok(!matchesFilter("done", open, TODAY));
  });
  it("due matches open dated tasks", () => {
    assert.ok(matchesFilter("due", { done: false, due: TODAY }, TODAY));
    assert.ok(!matchesFilter("due", { done: true, due: TODAY }, TODAY));
    assert.ok(!matchesFilter("due", open, TODAY));
  });
  it("overdue matches past-due open tasks only", () => {
    assert.ok(
      matchesFilter("overdue", { done: false, due: "2026-06-09" }, TODAY),
    );
    assert.ok(!matchesFilter("overdue", { done: false, due: TODAY }, TODAY));
    assert.ok(
      !matchesFilter("overdue", { done: true, due: "2026-06-09" }, TODAY),
    );
  });
  it("week matches due within 7 days inclusive", () => {
    assert.ok(matchesFilter("week", { done: false, due: TODAY }, TODAY));
    assert.ok(matchesFilter("week", { done: false, due: "2026-06-17" }, TODAY));
    assert.ok(
      !matchesFilter("week", { done: false, due: "2026-06-18" }, TODAY),
    );
    assert.ok(
      !matchesFilter("week", { done: false, due: "2026-06-09" }, TODAY),
    );
  });
  it("untagged matches tasks without tags", () => {
    assert.ok(matchesFilter("untagged", { done: false, tags: [] }, TODAY));
    assert.ok(matchesFilter("untagged", { done: false }, TODAY));
    assert.ok(
      !matchesFilter("untagged", { done: false, tags: ["work"] }, TODAY),
    );
  });
  it("unknown filters fall back to all", () => {
    assert.ok(matchesFilter("nope", done, TODAY));
  });
  it("exposes the expected filter keys", () => {
    assert.deepEqual(Object.keys(FILTERS).sort(), [
      "all",
      "done",
      "due",
      "open",
      "overdue",
      "untagged",
      "week",
    ]);
  });
});
