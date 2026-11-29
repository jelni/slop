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

export function moodCorrelation(moodLog, doneDays) {
  const done = new Set(doneDays || []);
  const pairs = [];
  for (const entry of moodLog || []) {
    const mood = MOODS.indexOf(entry.mood) + 1;
    if (mood > 0) {
      pairs.push([mood, done.has(entry.day) ? 1 : 0]);
    }
  }
  const n = pairs.length;
  if (n < 3) {
    return null;
  }
  const sumX = pairs.reduce((sum, pair) => sum + pair[0], 0);
  const sumY = pairs.reduce((sum, pair) => sum + pair[1], 0);
  const sumXY = pairs.reduce((sum, pair) => sum + pair[0] * pair[1], 0);
  const sumX2 = pairs.reduce((sum, pair) => sum + pair[0] * pair[0], 0);
  const sumY2 = pairs.reduce((sum, pair) => sum + pair[1] * pair[1], 0);
  const denom = Math.sqrt(
    (n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY),
  );
  if (!denom) {
    return null;
  }
  return (n * sumXY - sumX * sumY) / denom;
}
