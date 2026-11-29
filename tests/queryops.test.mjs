import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { matchesQuery } from "../js/core/search.js";

const TODAY = "2026-06-10";
const task = {
  title: "Fix the printer",
  done: false,
  due: "2026-06-12",
  priority: "high",
  category: "Panic Jacuzzi",
  tags: ["office"],
  location: "kitchen",
  energy: "low",
  est: 30,
  pinned: true,
  notes: "ask Brenda",
  subtasks: [{ title: "unjam tray", done: false }],
  comments: [{ text: "it hums", day: TODAY }],
};

describe("matchesQuery operators", () => {
  it("matches plain text and searches notes/subtasks/comments", () => {
    assert.equal(matchesQuery(task, "printer", TODAY), true);
    assert.equal(matchesQuery(task, "brenda", TODAY), true);
    assert.equal(matchesQuery(task, "unjam", TODAY), true);
    assert.equal(matchesQuery(task, "hums", TODAY), true);
    assert.equal(matchesQuery(task, "nonexistent", TODAY), false);
  });
  it("supports prefixes", () => {
    assert.equal(matchesQuery(task, "due:week", TODAY), true);
    assert.equal(matchesQuery(task, "due:overdue", TODAY), false);
    assert.equal(matchesQuery(task, "tag:off", TODAY), true);
    assert.equal(matchesQuery(task, "prio:high", TODAY), true);
    assert.equal(matchesQuery(task, "prio:low", TODAY), false);
    assert.equal(matchesQuery(task, "cat:panic", TODAY), true);
    assert.equal(matchesQuery(task, "loc:kit", TODAY), true);
    assert.equal(matchesQuery(task, "energy:low", TODAY), true);
    assert.equal(matchesQuery(task, "est:45", TODAY), true);
    assert.equal(matchesQuery(task, "est:15", TODAY), false);
  });
  it("supports bare keywords, negation and OR", () => {
    assert.equal(matchesQuery(task, "open", TODAY), true);
    assert.equal(matchesQuery(task, "done", TODAY), false);
    assert.equal(matchesQuery(task, "pinned", TODAY), true);
    assert.equal(matchesQuery(task, "starred", TODAY), false);
    assert.equal(matchesQuery(task, "-done", TODAY), true);
    assert.equal(matchesQuery(task, "-open", TODAY), false);
    assert.equal(matchesQuery(task, "zzz OR printer", TODAY), true);
    assert.equal(matchesQuery(task, "zzz OR yyy", TODAY), false);
  });
});
