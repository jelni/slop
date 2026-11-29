import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  BUCKETS,
  boostOverdue,
  clearSnoozes,
  nextDue,
  taskToJson,
  normalizeTask,
  parseTaskJson,
  partitionArchived,
  pinnedFirst,
  shuffled,
  SORTERS,
  taskOfTheDay,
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

describe("normalizeTask", () => {
  it("fills defaults for all fields", () => {
    const task = normalizeTask({ title: "x" }, "2026-06-10");
    assert.equal(task.createdDay, "2026-06-10");
    assert.ok(task.id);
    assert.equal(task.priority, "none");
    assert.deepEqual(task.tags, []);
    assert.equal(task.energy, "none");
    assert.equal(task.est, 0);
    assert.equal(task.pinned, false);
    assert.equal(task.starred, false);
  });
});

describe("pinnedFirst", () => {
  it("sorts pinned before starred before the rest", () => {
    const compare = pinnedFirst(() => 0);
    const rows = [
      { title: "plain" },
      { title: "star", starred: true },
      { title: "pin", pinned: true },
    ];
    assert.deepEqual(
      [...rows].sort(compare).map((r) => r.title),
      ["pin", "star", "plain"],
    );
  });
});

describe("taskOfTheDay", () => {
  it("is deterministic and only picks pending tasks", () => {
    const tasks = [{ title: "a", done: true }, { title: "b" }, { title: "c" }];
    const first = taskOfTheDay(tasks, "2026-06-10");
    const second = taskOfTheDay(tasks, "2026-06-10");
    assert.equal(first, second);
    assert.ok(["b", "c"].includes(first.title));
    assert.equal(
      taskOfTheDay([{ title: "a", done: true }], "2026-06-10"),
      null,
    );
  });
});

describe("partitionArchived", () => {
  it("splits done-old tasks from the rest", () => {
    const tasks = [
      {
        title: "old done",
        done: true,
        touchedDay: "2026-01-01",
        createdDay: "2026-01-01",
      },
      {
        title: "new done",
        done: true,
        touchedDay: "2026-06-09",
        createdDay: "2026-06-09",
      },
      { title: "open", done: false, createdDay: "2026-01-01" },
    ];
    const { keep, archived } = partitionArchived(tasks, "2026-06-10", 30);
    assert.deepEqual(
      archived.map((t) => t.title),
      ["old done"],
    );
    assert.equal(keep.length, 2);
  });
});

describe("SORTERS est and time", () => {
  it("sorts by estimate ascending with due tiebreak", () => {
    const sorted = [
      { title: "big", est: 90, due: "" },
      { title: "small", est: 5, due: "2026-06-12" },
      { title: "none", due: "2026-06-11" },
    ].sort(SORTERS.est);
    assert.deepEqual(
      sorted.map((t) => t.title),
      ["small", "big", "none"],
    );
  });
  it("sorts by tracked time descending", () => {
    const sorted = [
      { title: "a", timeMs: 1000, createdDay: "2026-06-01" },
      { title: "b", timeMs: 9000, createdDay: "2026-06-02" },
      { title: "c", createdDay: "2026-06-03" },
    ].sort(SORTERS.time);
    assert.deepEqual(
      sorted.map((t) => t.title),
      ["b", "a", "c"],
    );
  });
});

describe("boostOverdue and clearSnoozes", () => {
  const today = "2026-06-10";
  it("boosts overdue open low/none tasks to high", () => {
    const list = [
      { id: "a", due: "2026-06-01", priority: "none", done: false },
      { id: "b", due: "2026-06-01", priority: "low", done: false },
      { id: "c", due: "2026-06-01", priority: "high", done: false },
      { id: "d", due: "2026-06-01", priority: "none", done: true },
      { id: "e", due: today, priority: "none", done: false },
      { id: "f", priority: "none", done: false },
    ];
    const out = boostOverdue(list, today);
    assert.equal(out[0].priority, "high");
    assert.equal(out[1].priority, "high");
    assert.equal(out[2].priority, "high");
    assert.equal(out[3].priority, "none");
    assert.equal(out[4].priority, "none");
    assert.equal(out[5].priority, "none");
    assert.equal(out[0].touchedDay, today);
  });
  it("clearSnoozes only clears future snoozes", () => {
    const list = [
      { id: "a", snoozedUntil: "2026-06-11" },
      { id: "b", snoozedUntil: "2026-06-01" },
      { id: "c" },
    ];
    const out = clearSnoozes(list, today);
    assert.equal(out[0].snoozedUntil, "");
    assert.equal(out[1].snoozedUntil, "2026-06-01");
    assert.equal(out[2].snoozedUntil, undefined);
  });
});

describe("nextDue monthly", () => {
  it("monthly repeats advance one month from due", () => {
    assert.equal(
      nextDue({ due: "2026-01-31", repeat: "monthly" }, "2026-06-10"),
      "2026-02-28",
    );
    assert.equal(
      nextDue({ due: "2026-06-10", repeat: "monthly" }, "2026-06-10"),
      "2026-07-10",
    );
    assert.equal(nextDue({ repeat: "monthly" }, "2026-06-10"), "2026-07-10");
    assert.equal(
      nextDue({ due: "2026-06-10", repeat: "daily" }, "2026-06-10"),
      "2026-06-11",
    );
    assert.equal(
      nextDue({ due: "2026-06-10", repeat: "weekly" }, "2026-06-10"),
      "2026-06-17",
    );
  });
});

describe("taskOfTheDay salt", () => {
  it("is deterministic per day and changes with salt", () => {
    const tasks = Array.from({ length: 10 }, (_, i) => ({
      id: "t" + i,
      done: false,
    }));
    const a = taskOfTheDay(tasks, "2026-06-10");
    const b = taskOfTheDay(tasks, "2026-06-10");
    assert.equal(a, b);
    assert.equal(taskOfTheDay(tasks, "2026-06-10", 1) === a, false);
    assert.equal(
      taskOfTheDay(tasks, "2026-06-11"),
      taskOfTheDay(tasks, "2026-06-11"),
    );
    assert.equal(taskOfTheDay([], "2026-06-10"), null);
  });
});

describe("task JSON round-trip", () => {
  it("taskToJson/parseTaskJson round-trips a task with a fresh id", () => {
    const original = {
      id: "old-id",
      title: "Ship it",
      done: false,
      due: "2026-06-12",
      priority: "high",
      tags: ["work"],
      category: "Dev",
    };
    const parsed = parseTaskJson(taskToJson(original), "2026-06-10");
    assert.ok(parsed);
    assert.equal(parsed.title, "Ship it");
    assert.equal(parsed.due, "2026-06-12");
    assert.equal(parsed.priority, "high");
    assert.deepEqual(parsed.tags, ["work"]);
    assert.notEqual(parsed.id, "old-id");
    assert.equal(parsed.done, false);
  });
  it("parseTaskJson rejects junk", () => {
    assert.equal(parseTaskJson("not json"), null);
    assert.equal(parseTaskJson("[1,2]"), null);
    assert.equal(parseTaskJson('{"title": ""}'), null);
    assert.equal(parseTaskJson('{"title": 42}'), null);
    assert.equal(parseTaskJson("{}"), null);
  });
});
