import { localDay } from "./dates.js";

export function boardHealth(tasks, streakLength, today = localDay()) {
  const total = tasks.length || 1;
  const done = tasks.filter((task) => task.done).length;
  const overdue = tasks.filter(
    (task) => !task.done && task.due && task.due < today,
  ).length;
  const score = Math.round(
    60 * (done / total) +
      20 * (Math.min(streakLength, 10) / 10) +
      20 * (1 - Math.min(overdue, 5) / 5),
  );
  return Math.max(0, Math.min(100, score));
}
