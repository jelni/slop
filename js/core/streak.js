import { dayPlus, localDay } from "./dates.js";

export function streakLength(streak, today = localDay()) {
  const yesterday = dayPlus(today, -1);
  if (streak.day === today || streak.day === yesterday) {
    return streak.length;
  }
  return 0;
}

export function streakWithFreezes(streak, today = localDay(), freezes = 0) {
  const yesterday = dayPlus(today, -1);
  if (streak.day === today || streak.day === yesterday) {
    return { length: streak.length, freezes, freezeUsed: false };
  }
  if (freezes > 0 && streak.day) {
    const missed =
      Math.round(
        (new Date(today + "T12:00:00") - new Date(streak.day + "T12:00:00")) /
          86400000,
      ) - 1;
    if (missed === 1) {
      return {
        length: streak.length,
        freezes: freezes - 1,
        freezeUsed: true,
        day: yesterday,
      };
    }
  }
  return { length: 0, freezes, freezeUsed: false };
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
