import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  detectCsvFormat,
  importCsvRows,
  parseCsvLine,
} from "../js/core/csv.js";
import { formatHistory, recordEdit } from "../js/core/history.js";
import { storageReport, totalBytes } from "../js/core/privacy.js";

function fakeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    get length() {
      return map.size;
    },
    key: (i) => [...map.keys()][i] ?? null,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
  };
}

describe("parseCsvLine", () => {
  it("handles quoted cells and escaped quotes", () => {
    assert.deepEqual(parseCsvLine('a,"b,c","d""e"'), ["a", "b,c", 'd"e']);
  });
});

describe("detectCsvFormat", () => {
  it("detects todoist, ticktick, and generic", () => {
    assert.equal(detectCsvFormat(["Type", "Content", "Priority"]), "todoist");
    assert.equal(detectCsvFormat(["Title", "Status", "Priority"]), "ticktick");
    assert.equal(detectCsvFormat(["title", "done", "category"]), "generic");
  });
});

describe("importCsvRows", () => {
  it("imports our generic format", () => {
    const rows = importCsvRows(
      'title,done,category,due,priority,tags,created\n"Buy milk",,Chore,2026-06-11,high,home;errands,2026-06-10\n',
    );
    assert.equal(rows.length, 1);
    assert.deepEqual(rows[0], {
      title: "Buy milk",
      done: false,
      category: "Chore",
      due: "2026-06-11",
      priority: "high",
      tags: ["home", "errands"],
    });
  });
  it("imports todoist format", () => {
    const text = [
      "Type,Content,Priority,Description,Labels,Due date",
      'task,"Ship release",p1,,work;launch,2026-06-12',
    ].join("\n");
    const rows = importCsvRows(text);
    assert.equal(rows[0].title, "Ship release");
    assert.equal(rows[0].priority, "high");
    assert.deepEqual(rows[0].tags, ["work", "launch"]);
    assert.equal(rows[0].due, "2026-06-12");
  });
  it("imports ticktick format", () => {
    const text = [
      "Folder Name,List Name,Title,Kind,Tags,Content,Is Check,Start Date,Due Date,Completed Date,Priority,Status",
      ',"Inbox","Call dentist",note,, ,0,,2026-06-15 10:00:00,,5,0',
    ].join("\n");
    const rows = importCsvRows(text);
    assert.equal(rows[0].title, "Call dentist");
    assert.equal(rows[0].priority, "high");
    assert.equal(rows[0].due, "2026-06-15");
    assert.equal(rows[0].done, false);
  });
  it("skips header-only and empty input", () => {
    assert.deepEqual(importCsvRows(""), []);
    assert.deepEqual(importCsvRows("title,done\n"), []);
  });
});

describe("history", () => {
  it("records and caps", () => {
    let h = [];
    for (let i = 0; i < 120; i++) {
      h = recordEdit(h, {
        field: "title",
        from: "a" + i,
        to: "b" + i,
        at: "t",
      });
    }
    assert.equal(h.length, 100);
    assert.equal(h[0].to, "b119");
  });
  it("formats", () => {
    assert.equal(
      formatHistory({ field: "title", from: "old", to: "new", at: "t" }),
      "Renamed “old” → “new”",
    );
  });
});

describe("privacy report", () => {
  it("lists tasknebula keys with sizes", () => {
    const storage = fakeStorage({
      "tasknebula.missions.v1": "[]",
      "tasknebula.xp.v1": "42",
      "other.app": "nope",
    });
    const report = storageReport(storage);
    assert.deepEqual(
      report.map((r) => r.key),
      ["tasknebula.missions.v1", "tasknebula.xp.v1"],
    );
    assert.equal(totalBytes(report), 2 + 2);
  });
});
