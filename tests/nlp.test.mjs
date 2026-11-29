import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseTaskInput } from "../js/core/nlp.js";

const TODAY = "2026-06-10"; // a Wednesday

describe("parseTaskInput", () => {
  it("parses an explicit @date", () => {
    const out = parseTaskInput("File taxes @2026-06-30", TODAY);
    assert.equal(out.title, "File taxes");
    assert.equal(out.due, "2026-06-30");
  });
  it("parses today and tomorrow", () => {
    assert.equal(parseTaskInput("call mom today", TODAY).due, "2026-06-10");
    assert.equal(parseTaskInput("call mom tomorrow", TODAY).due, "2026-06-11");
  });
  it("parses weekday keywords relative to today", () => {
    assert.equal(parseTaskInput("ship friday", TODAY).due, "2026-06-12");
    assert.equal(parseTaskInput("ship wednesday", TODAY).due, "2026-06-10");
    assert.equal(parseTaskInput("ship monday", TODAY).due, "2026-06-15");
  });
  it("extracts #tags lowercased", () => {
    const out = parseTaskInput("Buy milk #Groceries #Home", TODAY);
    assert.deepEqual(out.tags, ["groceries", "home"]);
    assert.equal(out.title, "Buy milk");
  });
  it("extracts !priority aliases", () => {
    assert.equal(parseTaskInput("Fix bug !p1", TODAY).priority, "high");
    assert.equal(parseTaskInput("Fix bug !P2", TODAY).priority, "medium");
    assert.equal(parseTaskInput("Water plants !low", TODAY).priority, "low");
    assert.equal(parseTaskInput("plain task", TODAY).priority, "none");
  });
  it("combines everything and cleans up whitespace", () => {
    const out = parseTaskInput("  Ship report !high #Work @2026-06-12 ", TODAY);
    assert.equal(out.due, "2026-06-12");
    assert.equal(out.priority, "high");
    assert.deepEqual(out.tags, ["work"]);
    assert.equal(out.title, "Ship report");
  });
  it("explicit @date wins over a weekday keyword", () => {
    const out = parseTaskInput("Ship report friday @2026-06-12", TODAY);
    assert.equal(out.due, "2026-06-12");
    assert.equal(out.title, "Ship report friday");
  });
  it("keeps the original text when nothing parses", () => {
    const out = parseTaskInput("just a normal task", TODAY);
    assert.equal(out.title, "just a normal task");
    assert.equal(out.due, "");
    assert.deepEqual(out.tags, []);
    assert.equal(out.priority, "none");
  });
});

describe("parseTaskInput estimates", () => {
  it("parses ~30m estimates", () => {
    const out = parseTaskInput("Fix printer ~30m friday", TODAY);
    assert.equal(out.est, 30);
    assert.equal(out.title, "Fix printer");
    assert.equal(out.due, "2026-06-12");
  });
  it("defaults est to 0", () => {
    assert.equal(parseTaskInput("plain task", TODAY).est, 0);
  });
});

describe("relative day phrases", () => {
  const TODAY = "2026-06-10";
  it("parses in N days", () => {
    assert.equal(
      parseTaskInput("file taxes in 3 days", TODAY).due,
      "2026-06-13",
    );
    assert.equal(parseTaskInput("call in 1 day", TODAY).due, "2026-06-11");
    assert.equal(
      parseTaskInput("someday in 400 days", TODAY).due,
      "2027-06-10",
    );
    const parsed = parseTaskInput("file taxes in 3 days", TODAY);
    assert.equal(parsed.title, "file taxes");
  });
  it("parses next week as +7", () => {
    const parsed = parseTaskInput("review next week", TODAY);
    assert.equal(parsed.due, "2026-06-17");
    assert.equal(parsed.title, "review");
  });
  it("explicit date still wins over phrases", () => {
    assert.equal(
      parseTaskInput("thing in 3 days @2026-07-01", TODAY).due,
      "2026-07-01",
    );
  });
});

describe("eod/eow/weekend shortcuts", () => {
  const TODAY = "2026-06-10"; // Wednesday
  it("eod means today", () => {
    const parsed = parseTaskInput("send report eod", TODAY);
    assert.equal(parsed.due, TODAY);
    assert.equal(parsed.title, "send report");
  });
  it("eow means this coming Friday", () => {
    assert.equal(parseTaskInput("invoice eow", TODAY).due, "2026-06-12");
    assert.equal(parseTaskInput("invoice eow", "2026-06-12").due, "2026-06-19");
    assert.equal(parseTaskInput("invoice eow", "2026-06-13").due, "2026-06-19");
  });
  it("weekend means this coming Saturday", () => {
    assert.equal(parseTaskInput("hike weekend", TODAY).due, "2026-06-13");
    assert.equal(
      parseTaskInput("hike weekend", "2026-06-13").due,
      "2026-06-20",
    );
  });
});

describe("hour estimates", () => {
  it("parses ~Nh as hours and ~Nm as minutes", () => {
    assert.equal(parseTaskInput("deep work ~2h", "2026-06-10").est, 120);
    assert.equal(parseTaskInput("quick fix ~30m", "2026-06-10").est, 30);
    const parsed = parseTaskInput("deep work ~2h", "2026-06-10");
    assert.equal(parsed.title, "deep work");
  });
});

describe("combined hour+minute estimates", () => {
  it("parses ~1h30m and keeps ~2h / ~45m working", () => {
    assert.equal(parseTaskInput("write docs ~1h30m", "2026-06-10").est, 90);
    assert.equal(parseTaskInput("write docs ~2h", "2026-06-10").est, 120);
    assert.equal(parseTaskInput("quick ~45m", "2026-06-10").est, 45);
    assert.equal(
      parseTaskInput("write docs ~1h30m", "2026-06-10").title,
      "write docs",
    );
  });
});
