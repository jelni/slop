import test from "node:test";
import assert from "node:assert/strict";
import { CSV_HEADER, importCsvRows, toCsvRows } from "../js/core/csv.js";

test("toCsvRows writes the header and quoted cells", () => {
  const csv = toCsvRows([
    {
      title: 'Say "hi"',
      done: true,
      category: "Work",
      due: "2026-06-10",
      priority: "high",
      tags: ["a", "b"],
      createdDay: "2026-06-01",
    },
    { title: "Plain", done: false },
  ]);
  const lines = csv.split("\n");
  assert.equal(lines.length, 3);
  assert.deepEqual(lines[0], CSV_HEADER.map((c) => '"' + c + '"').join(","));
  assert.ok(lines[1].includes('"Say ""hi"""'));
  assert.ok(lines[1].startsWith('"Say'));
});

test("toCsvRows output round-trips through importCsvRows", () => {
  const tasks = [
    {
      title: "Write tests",
      done: true,
      category: "Dev",
      due: "2026-06-10",
      priority: "high",
      tags: ["code"],
      createdDay: "2026-06-01",
    },
    { title: "Ship it", done: false, priority: "none", tags: [] },
  ];
  const imported = importCsvRows(toCsvRows(tasks));
  assert.equal(imported.length, 2);
  assert.equal(imported[0].title, "Write tests");
  assert.equal(imported[0].done, true);
  assert.equal(imported[0].priority, "high");
  assert.equal(imported[0].due, "2026-06-10");
  assert.deepEqual(imported[0].tags, ["code"]);
  assert.equal(imported[1].title, "Ship it");
  assert.equal(imported[1].done, false);
});

test("toCsvRows handles empty boards", () => {
  assert.equal(toCsvRows([]).split("\n").length, 1);
  assert.equal(toCsvRows(null).split("\n").length, 1);
});
