import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  fuzzyMatch,
  highlightParts,
  matchesQuery,
  pushQueryHistory,
  textMatches,
} from "../js/core/search.js";

describe("fuzzyMatch", () => {
  it("matches subsequences", () => {
    assert.ok(fuzzyMatch("smr", "Ship the summer report") >= 0);
  });
  it("rejects non-subsequences", () => {
    assert.equal(fuzzyMatch("xyz", "Ship the report"), -1);
  });
  it("empty query matches with score 0", () => {
    assert.equal(fuzzyMatch("", "anything"), 0);
  });
  it("is case-insensitive", () => {
    assert.ok(fuzzyMatch("SHIP", "ship it") >= 0);
  });
});

describe("textMatches", () => {
  it("substring matches", () => {
    assert.ok(textMatches("ship", "Ship the release"));
  });
  it("falls back to fuzzy", () => {
    assert.ok(textMatches("shrp", "ship the report"));
  });
  it("rejects unrelated text", () => {
    assert.ok(!textMatches("zzz", "ship the report"));
  });
  it("empty query matches everything", () => {
    assert.ok(textMatches("   ", "anything"));
  });
});

describe("matchesQuery untagged term", () => {
  it("matches only tasks without tags", () => {
    const today = "2026-06-10";
    assert.ok(matchesQuery({ tags: [] }, "untagged", today));
    assert.ok(matchesQuery({}, "untagged", today));
    assert.ok(!matchesQuery({ tags: ["work"] }, "untagged", today));
    assert.ok(matchesQuery({ tags: ["work"] }, "-untagged", today));
  });
});

describe("pushQueryHistory", () => {
  it("prepends unique queries and caps the list", () => {
    let history = [];
    history = pushQueryHistory(history, "due:today");
    history = pushQueryHistory(history, "work");
    history = pushQueryHistory(history, "due:today");
    assert.deepEqual(history, ["due:today", "work"]);
    for (let i = 0; i < 20; i++) {
      history = pushQueryHistory(history, "q" + i);
    }
    assert.equal(history.length, 10);
    assert.equal(history[0], "q19");
  });
  it("ignores blank queries", () => {
    assert.deepEqual(pushQueryHistory(["a"], "   "), ["a"]);
    assert.deepEqual(pushQueryHistory(null, ""), []);
  });
});

describe("highlightParts", () => {
  it("wraps every case-insensitive occurrence", () => {
    assert.deepEqual(highlightParts("Ship the ship", "ship"), [
      { text: "Ship", match: true },
      { text: " the ", match: false },
      { text: "ship", match: true },
    ]);
    assert.deepEqual(highlightParts("nothing here", "ship"), [
      { text: "nothing here", match: false },
    ]);
    assert.deepEqual(highlightParts("abc", ""), [
      { text: "abc", match: false },
    ]);
    assert.deepEqual(highlightParts("", "x"), [{ text: "", match: false }]);
    assert.deepEqual(highlightParts("aaaa", "aa"), [
      { text: "aa", match: true },
      { text: "aa", match: true },
    ]);
  });
});

describe("has: operators", () => {
  const today = "2026-06-10";
  const task = {
    comments: [{ text: "hi" }],
    notes: "note",
    url: "https://x",
    subtasks: [{ title: "s" }],
    blocks: ["other"],
    timerStarted: 123,
    location: "kitchen",
    tags: ["x"],
  };
  it("matches each has: field", () => {
    for (const what of [
      "comments",
      "notes",
      "url",
      "subtasks",
      "blocked",
      "timer",
      "location",
    ]) {
      assert.ok(matchesQuery(task, "has:" + what, today), what);
    }
    assert.ok(!matchesQuery(task, "has:assignee", today));
    assert.ok(!matchesQuery({ tags: ["x"] }, "has:notes", today));
  });
});

describe("due: month/none/set operators", () => {
  const today = "2026-06-10";
  it("due:month covers 30 days, due:none matches dateless, due:set matches dated", () => {
    const dated = { due: "2026-06-20" };
    const far = { due: "2026-08-01" };
    const none = {};
    assert.ok(matchesQuery(dated, "due:month", today));
    assert.ok(!matchesQuery(far, "due:month", today));
    assert.ok(matchesQuery(none, "due:none", today));
    assert.ok(!matchesQuery(dated, "due:none", today));
    assert.ok(matchesQuery(dated, "due:set", today));
    assert.ok(!matchesQuery(none, "due:set", today));
    assert.ok(matchesQuery(dated, "due:2026-06-20", today));
  });
});
