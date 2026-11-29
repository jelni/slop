import { dayPlus } from "./dates.js";

export const HABIT_LIMIT = 30;
export const HABIT_WEEK = 7;

export function normalizeHabitName(name) {
  return String(name || "")
    .trim()
    .slice(0, 40);
}

export function listHabits(habits) {
  return Object.entries(habits || {})
    .map(([name, habit]) => ({
      name,
      days: Array.isArray(habit.days) ? [...habit.days] : [],
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function addHabit(habits, name) {
  const clean = normalizeHabitName(name);
  if (!clean || (habits || {})[clean]) {
    return { habits: habits || {}, added: false };
  }
  const next = { ...(habits || {}) };
  const keys = Object.keys(next);
  if (keys.length >= HABIT_LIMIT) {
    delete next[keys[0]];
  }
  next[clean] = { days: [] };
  return { habits: next, added: true };
}

export function removeHabit(habits, name) {
  const next = { ...(habits || {}) };
  delete next[normalizeHabitName(name)];
  return next;
}

export function toggleHabitDay(habits, name, day) {
  const clean = normalizeHabitName(name);
  const habit = (habits || {})[clean];
  if (!habit) {
    return habits || {};
  }
  const days = new Set(habit.days || []);
  if (days.has(day)) {
    days.delete(day);
  } else {
    days.add(day);
  }
  return { ...habits, [clean]: { ...habit, days: [...days].sort() } };
}

export function habitWeek(habit, today) {
  const days = new Set(habit.days || []);
  const week = [];
  for (let offset = HABIT_WEEK - 1; offset >= 0; offset--) {
    const day = dayPlus(today, -offset);
    week.push({ day, done: days.has(day) });
  }
  return week;
}

export function habitStreak(days, today) {
  const set = new Set(days || []);
  let streak = 0;
  let cursor = set.has(today) ? today : dayPlus(today, -1);
  while (set.has(cursor)) {
    streak++;
    cursor = dayPlus(cursor, -1);
  }
  return streak;
}

export function habitStats(habits, today) {
  return listHabits(habits).map((habit) => ({
    name: habit.name,
    doneToday: habit.days.includes(today),
    streak: habitStreak(habit.days, today),
    week: habitWeek(habit, today).filter((entry) => entry.done).length,
  }));
}
