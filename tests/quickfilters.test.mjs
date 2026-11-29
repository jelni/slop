import test from "node:test";
import assert from "node:assert/strict";
import {
  QUICK_FILTERS,
  quickFilterById,
  quickFilterQuery,
} from "../js/core/quickfilters.js";
import { matchesQuery } from "../js/core/search.js";

const TODAY = "2026-06-10";

test("every quick filter query is a valid search term", () => {
  const tasks = [
    { id: "a", done: false, due: TODAY, pinned: true, tags: ["x"] },
    { id: "b", done: true, due: "2026-06-01", starred: true },
    { id: "c", done: false },
  ];
  for (const filter of QUICK_FILTERS) {
    for (const task of tasks) {
      assert.equal(
        typeof matchesQuery(task, filter.query, TODAY),
        "boolean",
        filter.id,
      );
    }
  }
  assert.ok(matchesQuery(tasks[0], quickFilterQuery("today"), TODAY));
  assert.ok(matchesQuery(tasks[1], quickFilterQuery("overdue"), TODAY));
  assert.ok(matchesQuery(tasks[0], quickFilterQuery("pinned"), TODAY));
  assert.ok(matchesQuery(tasks[1], quickFilterQuery("starred"), TODAY));
  assert.ok(matchesQuery(tasks[2], quickFilterQuery("untagged"), TODAY));
  assert.ok(matchesQuery(tasks[1], quickFilterQuery("done"), TODAY));
  assert.ok(matchesQuery(tasks[0], quickFilterQuery("open"), TODAY));
  assert.ok(matchesQuery(tasks[0], quickFilterQuery("week"), TODAY));
});

test("quickFilterById falls back to null", () => {
  assert.equal(quickFilterById("nope"), null);
  assert.equal(quickFilterQuery("nope"), "");
  assert.equal(quickFilterById("open").label, "Open");
});
