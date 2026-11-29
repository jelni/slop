import { dayPlus, localDay } from "./dates.js";

export const SNOOZE_PRESETS = [
  "tomorrow",
  "in 3 days",
  "next monday",
  "next week",
];

export function snoozeUntilFor(preset, today = localDay()) {
  if (preset === "in 3 days") {
    return dayPlus(today, 3);
  }
  if (preset === "next week") {
    return dayPlus(today, 7);
  }
  if (preset === "next monday") {
    const weekday = new Date(today + "T12:00:00").getDay();
    return dayPlus(today, (8 - weekday) % 7 || 7);
  }
  return dayPlus(today, 1);
}

const DAY_MS = 86400000;

function dayDiff(from, to) {
  return Math.round(
    (new Date(to + "T12:00:00") - new Date(from + "T12:00:00")) / DAY_MS,
  );
}

export function relativeDue(due, today = localDay()) {
  if (!due) {
    return "";
  }
  if (due === today) {
    return "today";
  }
  if (due < today) {
    return "overdue by " + dayDiff(due, today) + "d";
  }
  return "in " + dayDiff(today, due) + "d";
}

export function quietHours(date = new Date(), start = 22, end = 8) {
  const hour = date.getHours();
  if (start <= end) {
    return hour >= start && hour < end;
  }
  return hour >= start || hour < end;
}

export function streakCountdown(now = new Date()) {
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const ms = Math.max(0, end - now);
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  return hours + "h " + minutes + "m left to ship today";
}

export function nextDueTasks(tasks, today = localDay(), n = 3) {
  return tasks
    .filter((task) => !task.done && task.due && task.due >= today)
    .sort((a, b) => (a.due || "").localeCompare(b.due || ""))
    .slice(0, n);
}

export function overdueAge(task, today = localDay()) {
  if (!task.due || task.due >= today) {
    return 0;
  }
  return dayDiff(task.due, today);
}
