import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  BUCKETS,
  nextDue,
  shuffled,
  SORTERS,
  suggestBucket,
} from "../js/core/tasks.js";

describe("suggestBucket", () => {
  it("routes urgent wording to the first lane", () => {
    assert.equal(suggestBucket("fix the deadline ASAP"), BUCKETS[0].name);
  });
  it("routes shipping wording to the second lane", () => {
    assert.equal(suggestBucket("ship the release"), BUCKETS[1].name);
  });
  it("routes chores to the third lane", () => {
    assert.equal(suggestBucket("buy milk and groceries"), BUCKETS[2].name);
  });
  it("routes comms to the fourth lane", () => {
    assert.equal(suggestBucket("reply to the meeting email"), BUCKETS[3].name);
  });
  it("falls back to the last lane", () => {
    assert.equal(suggestBucket("water the existential dread"), BUCKETS[4].name);
  });
  it("has exactly five lanes with the fallback last and unmatched", () => {
    assert.equal(BUCKETS.length, 5);
    assert.equal(BUCKETS.at(-1).match, undefined);
  });
});

describe("SORTERS", () => {
  const a = { due: "2026-06-10", createdDay: "2026-06-01", priority: "low" };
  const b = { due: "2026-06-05", createdDay: "2026-06-02", priority: "high" };
  const c = { createdDay: "2026-06-03", priority: "none" };
  it("manual keeps insertion order", () => {
    assert.equal(SORTERS.manual(a, b), 0);
  });
  it("due sorts earliest first, undated last", () => {
    assert.ok(SORTERS.due(b, a) < 0);
    assert.ok(SORTERS.due(a, c) < 0);
    assert.ok(SORTERS.due(c, a) > 0);
  });
  it("priority sorts high first, then by due date", () => {
    assert.ok(SORTERS.priority(b, a) < 0);
    assert.ok(SORTERS.priority(c, a) > 0);
  });
  it("created sorts oldest first", () => {
    assert.ok(SORTERS.created(a, b) < 0);
  });
  it("alpha sorts by title", () => {
    assert.ok(SORTERS.alpha({ title: "aaa" }, { title: "zzz" }) < 0);
  });
});

describe("nextDue", () => {
  it("advances daily tasks by one day", () => {
    assert.equal(
      nextDue({ due: "2026-06-10", repeat: "daily" }, "2026-06-11"),
      "2026-06-11",
    );
  });
  it("advances weekly tasks by seven days", () => {
    assert.equal(
      nextDue({ due: "2026-06-10", repeat: "weekly" }, "2026-06-11"),
      "2026-06-17",
    );
  });
  it("falls back to today when undated", () => {
    assert.equal(nextDue({ repeat: "daily" }, "2026-06-11"), "2026-06-12");
  });
});

describe("shuffled", () => {
  it("keeps all elements", () => {
    const items = [1, 2, 3, 4, 5];
    assert.deepEqual([...shuffled(items)].sort(), items);
    assert.deepEqual(items, [1, 2, 3, 4, 5]);
  });
  it("is deterministic with an injected rng", () => {
    assert.deepEqual(
      shuffled([1, 2, 3], () => 0.999999),
      [1, 2, 3],
    );
    assert.deepEqual(
      shuffled([1, 2, 3], () => 0),
      [2, 3, 1],
    );
  });
});
