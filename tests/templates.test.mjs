import test from "node:test";
import assert from "node:assert/strict";
import {
  TEMPLATE_ITEM_LIMIT,
  TEMPLATE_LIMIT,
  deleteTemplate,
  listTemplates,
  normalizeTemplateName,
  recurringDue,
  saveTemplate,
  setRecurring,
} from "../js/core/templates.js";
import { suggestTasks, topWord } from "../js/core/suggest.js";

test("normalizeTemplateName trims and caps length", () => {
  assert.equal(normalizeTemplateName("  Morning  "), "Morning");
  assert.equal(normalizeTemplateName(""), "");
  assert.equal(normalizeTemplateName(null), "");
  assert.equal(normalizeTemplateName("x".repeat(100)).length, 40);
});

test("saveTemplate stores items and replaces by name", () => {
  let result = saveTemplate({}, "Chores", ["Water plants", "Do dishes"]);
  assert.equal(result.saved, true);
  result = saveTemplate(result.templates, "Chores", ["Laundry"]);
  assert.equal(result.templates.Chores.items.length, 1);
  assert.equal(result.templates.Chores.items[0], "Laundry");
});

test("saveTemplate rejects empty names or items and caps item count", () => {
  assert.equal(saveTemplate({}, "", ["a"]).saved, false);
  assert.equal(saveTemplate({}, "x", []).saved, false);
  assert.equal(saveTemplate({}, "x", ["  "]).saved, false);
  const big = saveTemplate(
    {},
    "big",
    Array.from({ length: 100 }, (_, i) => "t" + i),
  );
  assert.equal(big.templates.big.items.length, TEMPLATE_ITEM_LIMIT);
});

test("saveTemplate evicts oldest when over the limit", () => {
  let templates = {};
  for (let i = 0; i < TEMPLATE_LIMIT + 1; i++) {
    templates = saveTemplate(templates, "tpl-" + i, ["x"]).templates;
  }
  assert.equal(Object.keys(templates).length, TEMPLATE_LIMIT);
  assert.equal(templates["tpl-0"], undefined);
  assert.ok(templates["tpl-" + TEMPLATE_LIMIT]);
});

test("deleteTemplate and setRecurring", () => {
  let templates = saveTemplate({}, "a", ["x"], true).templates;
  templates = setRecurring(templates, "a", false);
  assert.equal(templates.a.recurring, false);
  templates = setRecurring(templates, "missing", true);
  assert.equal(templates.missing, undefined);
  templates = deleteTemplate(templates, "a");
  assert.equal(templates.a, undefined);
});

test("recurringDue spawns once per day and marks lastSpawned", () => {
  let templates = saveTemplate(
    {},
    "daily",
    ["Stretch", "Inbox zero"],
    true,
  ).templates;
  const first = recurringDue(templates, "2026-02-01");
  assert.equal(first.toSpawn.length, 1);
  assert.deepEqual(first.toSpawn[0].items, ["Stretch", "Inbox zero"]);
  assert.equal(first.templates.daily.lastSpawned, "2026-02-01");
  const again = recurringDue(first.templates, "2026-02-01");
  assert.equal(again.toSpawn.length, 0);
  const nextDay = recurringDue(first.templates, "2026-02-02");
  assert.equal(nextDay.toSpawn.length, 1);
  const notRecurring = recurringDue(
    saveTemplate({}, "once", ["x"], false).templates,
    "2026-02-01",
  );
  assert.equal(notRecurring.toSpawn.length, 0);
});

test("listTemplates sorts and normalizes shape", () => {
  const templates = {
    b: { items: ["2"] },
    a: { items: ["1"], recurring: true, lastSpawned: "2026-01-01" },
    broken: {},
  };
  const list = listTemplates(templates);
  assert.deepEqual(
    list.map((t) => t.name),
    ["a", "b", "broken"],
  );
  assert.equal(list[0].recurring, true);
  assert.deepEqual(list[2].items, []);
});

test("topWord picks the most frequent long word", () => {
  assert.equal(topWord(["Deploy the reef", "Fix reef deploy"]), "deploy");
  assert.equal(topWord(["a b c"]), null);
  assert.equal(topWord([]), null);
});

test("suggestTasks varies by time of day and state", () => {
  const morning = suggestTasks({ hour: 9, openCount: 5 });
  assert.deepEqual(morning, ["Review today's top priority"]);
  const afternoon = suggestTasks({ hour: 15, openCount: 5 });
  assert.deepEqual(afternoon, ["Ship one thing before dinner"]);
  const evening = suggestTasks({ hour: 21, openCount: 5 });
  assert.deepEqual(evening, ["Plan tomorrow's first task"]);
  const overdue = suggestTasks({ hour: 10, openCount: 5, overdueCount: 3 });
  assert.ok(overdue.includes("Reschedule 3 overdue tasks"));
  const empty = suggestTasks({ hour: 10, openCount: 0 });
  assert.ok(empty.includes("Add a task worth shipping today"));
  const withHistory = suggestTasks({
    hour: 10,
    openCount: 5,
    completedTitles: ["Write report", "Report the numbers", "reports"],
  });
  assert.ok(withHistory.includes("Follow up on the report work"));
  assert.ok(
    suggestTasks({ hour: 10, openCount: 5, completedTitles: ["a b c"] })
      .length <= 3,
  );
});
