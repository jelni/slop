import test from "node:test";
import assert from "node:assert/strict";
import { dropOnLane } from "../js/core/dnd.js";
import { EISENHOWER_LANES } from "../js/core/groups.js";

const TODAY = "2026-06-10";
const base = {
  id: "a",
  title: "Task",
  done: false,
  tags: [],
  priority: "none",
};

test("category drop renames the category", () => {
  const next = dropOnLane(base, "category", "Kitchen", TODAY);
  assert.equal(next.category, "Kitchen");
  assert.equal(next.touchedDay, TODAY);
  assert.equal(base.category, undefined);
});

test("status drops complete, snooze or reopen", () => {
  assert.equal(dropOnLane(base, "status", "Shipped", TODAY).done, true);
  const snoozed = dropOnLane(base, "status", "Snoozed", TODAY);
  assert.equal(snoozed.done, false);
  assert.equal(snoozed.snoozedUntil, "2026-06-11");
  const deck = dropOnLane(
    { ...base, done: true, snoozedUntil: TODAY },
    "status",
    "On deck",
    TODAY,
  );
  assert.equal(deck.done, false);
  assert.equal(deck.snoozedUntil, "");
});

test("tag drop adds tag, Untagged clears", () => {
  const tagged = dropOnLane(base, "tag", "home", TODAY);
  assert.deepEqual(tagged.tags, ["home"]);
  const twice = dropOnLane(tagged, "tag", "home", TODAY);
  assert.deepEqual(twice.tags, ["home"]);
  assert.deepEqual(dropOnLane(tagged, "tag", "Untagged", TODAY).tags, []);
});

test("assignee drop sets or clears assignee", () => {
  assert.equal(dropOnLane(base, "assignee", "dana", TODAY).assignee, "dana");
  assert.equal(dropOnLane(base, "assignee", "Unassigned", TODAY).assignee, "");
});

test("priority drop maps lane labels back to priorities", () => {
  assert.equal(dropOnLane(base, "priority", "🔥 High", TODAY).priority, "high");
  assert.equal(
    dropOnLane(base, "priority", "⚪ No priority", TODAY).priority,
    "none",
  );
  assert.equal(dropOnLane(base, "priority", "unknown", TODAY).priority, "none");
});

test("due drop maps lane labels to dates", () => {
  assert.equal(dropOnLane(base, "due", "Overdue", TODAY).due, TODAY);
  assert.equal(dropOnLane(base, "due", "Today", TODAY).due, TODAY);
  assert.equal(dropOnLane(base, "due", "This week", TODAY).due, "2026-06-17");
  assert.equal(dropOnLane(base, "due", "Later", TODAY).due, "");
  assert.equal(
    dropOnLane({ ...base, due: "2026-01-01" }, "due", "Nope", TODAY).due,
    "2026-01-01",
  );
});

test("eisenhower drop sets priority and due for the quadrant", () => {
  const doFirst = dropOnLane(base, "eisenhower", EISENHOWER_LANES[0], TODAY);
  assert.equal(doFirst.priority, "high");
  assert.equal(doFirst.due, TODAY);
  const schedule = dropOnLane(base, "eisenhower", EISENHOWER_LANES[1], TODAY);
  assert.equal(schedule.priority, "high");
  assert.equal(schedule.due, "");
  const delegate = dropOnLane(base, "eisenhower", EISENHOWER_LANES[2], TODAY);
  assert.equal(delegate.priority, "none");
  assert.equal(delegate.due, TODAY);
  const drop = dropOnLane(base, "eisenhower", EISENHOWER_LANES[3], TODAY);
  assert.equal(drop.priority, "low");
  assert.equal(drop.due, "");
});

test("flat mode and unknown lanes leave the task unchanged", () => {
  const next = dropOnLane(base, "flat", "Board", TODAY);
  assert.equal(next.title, "Task");
  assert.equal(next.touchedDay, TODAY);
  assert.equal(dropOnLane(base, "eisenhower", "???", TODAY).priority, "none");
});
