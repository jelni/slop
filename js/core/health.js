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

export function boardHealthBreakdown(tasks, streakLength, today = localDay()) {
  const total = tasks.length || 1;
  const done = tasks.filter((task) => task.done).length;
  const overdue = tasks.filter(
    (task) => !task.done && task.due && task.due < today,
  ).length;
  const completion = Math.round(60 * (done / total));
  const streak = Math.round(20 * (Math.min(streakLength, 10) / 10));
  const overduePenalty = Math.round(20 * (1 - Math.min(overdue, 5) / 5));
  return {
    score: Math.max(0, Math.min(100, completion + streak + overduePenalty)),
    parts: [
      { label: "Completion (60 max)", value: completion, max: 60 },
      { label: "Streak (20 max)", value: streak, max: 20 },
      { label: "No overdue (20 max)", value: overduePenalty, max: 20 },
    ],
    done,
    total,
    overdue,
  };
}
