import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fuzzyMatch, textMatches } from "../js/core/search.js";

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
