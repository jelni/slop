import { levelFor } from "./xp.js";

export function longestRun(days) {
  const sorted = [...days].sort();
  let best = 0;
  let run = 0;
  let previous = null;
  for (const day of sorted) {
    const prev =
      previous &&
      new Date(previous + "T12:00:00").getTime() + 86400000 ===
        new Date(day + "T12:00:00").getTime();
    run = prev ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }
  return best;
}

export function yearInReview({ doneDays, activity, xp, badges, tasks, year }) {
  const prefix = String(year);
  const yearDays = doneDays.filter((day) => day.startsWith(prefix));
  const shipped = activity.filter(
    (entry) =>
      entry.action === "complete" && String(entry.at || "").startsWith(prefix),
  ).length;
  const categories = {};
  for (const task of tasks) {
    if (task.done && task.category) {
      categories[task.category] = (categories[task.category] || 0) + 1;
    }
  }
  const topCategory =
    Object.entries(categories).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  return {
    year,
    daysActive: yearDays.length,
    shipped,
    bestStreak: longestRun(yearDays),
    topCategory,
    level: levelFor(xp),
    badges: Object.keys(badges || {}).length,
    openTasks: tasks.filter((task) => !task.done).length,
  };
}
