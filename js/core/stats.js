import { dayPlus, localDay } from "./dates.js";

export function recordCompletion(
  ledger,
  category,
  day = localDay(),
  cap = 2000,
) {
  return [...ledger, { category, day }].slice(-cap);
}

export function mvpCategory(ledger, today = localDay(), windowDays = 7) {
  const from = dayPlus(today, -windowDays);
  const counts = new Map();
  for (const entry of ledger) {
    if (entry.day >= from && entry.day <= today) {
      counts.set(entry.category, (counts.get(entry.category) || 0) + 1);
    }
  }
  let best = null;
  for (const [category, count] of counts) {
    if (!best || count > best.count) {
      best = { category, count };
    }
  }
  return best;
}

export function habitSuggestion(ledger, today = localDay()) {
  const weekday = new Date(today + "T12:00:00").getDay();
  const counts = new Map();
  for (const entry of ledger) {
    if (new Date(entry.day + "T12:00:00").getDay() === weekday) {
      counts.set(entry.category, (counts.get(entry.category) || 0) + 1);
    }
  }
  let best = null;
  for (const [category, count] of counts) {
    if (!best || count > best.count) {
      best = { category, count };
    }
  }
  return best;
}
