import test, { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  SNAPSHOT_LIMIT,
  boardSnapshot,
  pushSnapshot,
  snapshotTrend,
  weeklyDelta,
} from "../js/core/stats.js";

const TODAY = "2026-06-10";

test("boardSnapshot counts totals, open, overdue, due today", () => {
  const tasks = [
    { id: "a", done: false, due: TODAY },
    { id: "b", done: false, due: "2026-06-01" },
    { id: "c", done: false },
    { id: "d", done: true },
  ];
  const snap = boardSnapshot(tasks, TODAY);
  assert.equal(snap.total, 4);
  assert.equal(snap.open, 3);
  assert.equal(snap.done, 1);
  assert.equal(snap.overdue, 1);
  assert.equal(snap.dueToday, 1);
  assert.equal(snap.day, TODAY);
});

test("pushSnapshot replaces same-day and caps the list", () => {
  let snaps = [];
  snaps = pushSnapshot(snaps, { day: "2026-06-09", done: 1, open: 5 });
  snaps = pushSnapshot(snaps, { day: "2026-06-10", done: 2, open: 4 });
  snaps = pushSnapshot(snaps, { day: "2026-06-10", done: 3, open: 3 });
  assert.equal(snaps.length, 2);
  assert.equal(snaps[1].done, 3);
  for (let i = 0; i < SNAPSHOT_LIMIT + 5; i++) {
    snaps = pushSnapshot(snaps, {
      day: "2026-07-" + String(i + 1).padStart(2, "0"),
      done: i,
      open: i,
    });
  }
  assert.equal(snaps.length, SNAPSHOT_LIMIT);
  assert.ok(snaps.every((s, i, arr) => i === 0 || arr[i - 1].day <= s.day));
});

test("snapshotTrend reports deltas between first and last", () => {
  const trend = snapshotTrend([
    { day: "2026-06-08", done: 1, open: 9 },
    { day: "2026-06-09", done: 3, open: 7 },
    { day: "2026-06-10", done: 6, open: 4 },
  ]);
  assert.deepEqual(trend, { days: 3, doneDelta: 5, openDelta: -5 });
  assert.deepEqual(snapshotTrend([]), { days: 0, doneDelta: 0, openDelta: 0 });
  assert.deepEqual(snapshotTrend([{ day: "2026-06-10", done: 1, open: 2 }]), {
    days: 1,
    doneDelta: 0,
    openDelta: 0,
  });
});

describe("weeklyDelta", () => {
  it("compares last 7 days with the previous 7", () => {
    const snaps = [];
    for (let i = 0; i < 14; i++) {
      snaps.push({
        day: "2026-06-" + String(i + 1).padStart(2, "0"),
        done: i,
        open: 20 - i,
      });
    }
    const delta = weeklyDelta(snaps);
    // prev: days 1-7 done sum 0..6=21, curr: days 8-14 done sum 7..13=70
    assert.equal(delta.doneDelta, 49);
    assert.equal(delta.openDelta, -49);
    assert.equal(weeklyDelta(snaps.slice(0, 7)), null);
    assert.equal(weeklyDelta([]), null);
  });
});
