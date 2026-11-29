import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  fuzzyMatch,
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
