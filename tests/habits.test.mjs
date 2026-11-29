import test from "node:test";
import assert from "node:assert/strict";
import {
  HABIT_LIMIT,
  addHabit,
  habitStats,
  habitStreak,
  habitWeek,
  listHabits,
  removeHabit,
  toggleHabitDay,
} from "../js/core/habits.js";

const TODAY = "2026-06-10";

test("addHabit adds unique normalized names and evicts oldest at the limit", () => {
  let habits = {};
  let result = addHabit(habits, "  Read  ");
  assert.equal(result.added, true);
  assert.ok(result.habits.Read);
  result = addHabit(result.habits, "Read");
  assert.equal(result.added, false);
  assert.equal(addHabit(result.habits, "").added, false);
  for (let i = 0; i < HABIT_LIMIT + 2; i++) {
    habits = addHabit(habits, "h" + i).habits;
  }
  assert.equal(Object.keys(habits).length, HABIT_LIMIT);
  assert.equal(habits.h0, undefined);
});

test("removeHabit deletes by name", () => {
  const habits = addHabit({}, "Stretch").habits;
  assert.equal(removeHabit(habits, "Stretch").Stretch, undefined);
  assert.ok(removeHabit(habits, "missing").Stretch);
});

test("toggleHabitDay toggles and keeps days sorted", () => {
  let habits = addHabit({}, "Meditate").habits;
  habits = toggleHabitDay(habits, "Meditate", "2026-06-09");
  habits = toggleHabitDay(habits, "Meditate", "2026-06-10");
  habits = toggleHabitDay(habits, "Meditate", "2026-06-08");
  assert.deepEqual(habits.Meditate.days, [
    "2026-06-08",
    "2026-06-09",
    "2026-06-10",
  ]);
  habits = toggleHabitDay(habits, "Meditate", "2026-06-09");
  assert.deepEqual(habits.Meditate.days, ["2026-06-08", "2026-06-10"]);
  assert.equal(toggleHabitDay(habits, "Ghost", TODAY), habits);
});

test("habitWeek returns the last 7 days ending today", () => {
  const week = habitWeek({ days: [TODAY, "2026-06-05"] }, TODAY);
  assert.equal(week.length, 7);
  assert.equal(week[6].day, TODAY);
  assert.equal(week[6].done, true);
  assert.equal(week[5].day, "2026-06-09");
  assert.equal(week[5].done, false);
  assert.equal(week[0].day, "2026-06-04");
  assert.equal(week[0].done, false);
  assert.equal(week[1].day, "2026-06-05");
  assert.equal(week[1].done, true);
});

test("habitStreak counts consecutive days ending today or yesterday", () => {
  assert.equal(habitStreak([TODAY], TODAY), 1);
  assert.equal(habitStreak([TODAY, "2026-06-09", "2026-06-08"], TODAY), 3);
  assert.equal(habitStreak(["2026-06-09", "2026-06-08"], TODAY), 2);
  assert.equal(habitStreak(["2026-06-07"], TODAY), 0);
  assert.equal(habitStreak([], TODAY), 0);
});

test("habitStats summarizes today, streak and week", () => {
  let habits = addHabit({}, "Run").habits;
  habits = toggleHabitDay(habits, "Run", TODAY);
  habits = toggleHabitDay(habits, "Run", "2026-06-09");
  habits = toggleHabitDay(habits, "Run", "2026-06-06");
  const stats = habitStats(habits, TODAY);
  assert.equal(stats.length, 1);
  assert.equal(stats[0].name, "Run");
  assert.equal(stats[0].doneToday, true);
  assert.equal(stats[0].streak, 2);
  assert.equal(stats[0].week, 3);
  assert.deepEqual(
    listHabits(habits).map((h) => h.name),
    ["Run"],
  );
});
