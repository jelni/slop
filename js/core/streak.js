import { dayPlus, localDay } from "./dates.js";

export function streakLength(streak, today = localDay()) {
  const yesterday = dayPlus(today, -1);
  if (streak.day === today || streak.day === yesterday) {
    return streak.length;
  }
  return 0;
}

export function nextStreak(streak, today = localDay()) {
  if (streak.day === today) {
    return streak;
  }
  return { day: today, length: streakLength(streak, today) + 1 };
}

export function addDoneDay(doneDays, day, cap = 370) {
  if (doneDays.includes(day)) {
    return doneDays;
  }
  const next = [...doneDays, day];
  return next.length > cap ? next.slice(-cap) : next;
}
