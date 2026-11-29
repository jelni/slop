import { localDay } from "./dates.js";

export const MOODS = ["😴", "😐", "🙂", "🔥"];

export function recordMood(log, mood, day = localDay(), cap = 370) {
  const filtered = log.filter((entry) => entry.day !== day);
  return [...filtered, { day, mood }].slice(-cap);
}

export function moodTrend(log, days = 7) {
  if (!log.length) {
    return null;
  }
  const recent = log.slice(-days);
  const score = recent.reduce(
    (sum, entry) => sum + (MOODS.indexOf(entry.mood) + 1),
    0,
  );
  return score / recent.length;
}
