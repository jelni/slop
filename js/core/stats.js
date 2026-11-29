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

const DAY_MS = 86400000;

export function bucketDistribution(tasks, buckets) {
  const counts = {};
  for (const bucket of buckets) {
    counts[bucket.name] = 0;
  }
  for (const task of tasks) {
    counts[task.category] = (counts[task.category] || 0) + 1;
  }
  return Object.entries(counts).map(([name, count]) => ({ name, count }));
}

export function weekdayHistogram(doneDays) {
  const counts = Array(7).fill(0);
  for (const day of doneDays) {
    counts[new Date(day + "T12:00:00").getDay()]++;
  }
  return counts;
}

export function hourHistogram(activity) {
  const counts = Array(24).fill(0);
  for (const entry of activity) {
    const hour = new Date(entry.at).getHours();
    if (Number.isFinite(hour)) {
      counts[hour]++;
    }
  }
  return counts;
}

export function completionTrend(doneDays, days = 14, today = localDay()) {
  const set = new Set(doneDays);
  const out = [];
  for (let index = days - 1; index >= 0; index--) {
    const day = dayPlus(today, -index);
    out.push({ day, count: set.has(day) ? 1 : 0 });
  }
  return out;
}

export function pacePrediction(tasks, doneDays, today = localDay()) {
  const open = tasks.filter((task) => !task.done).length;
  if (!open || !doneDays.length) {
    return null;
  }
  const first = doneDays.slice().sort()[0];
  const activeDays = Math.max(
    1,
    Math.round(
      (new Date(today + "T12:00:00") - new Date(first + "T12:00:00")) / DAY_MS,
    ) + 1,
  );
  const perDay = doneDays.length / activeDays;
  return {
    perDay: Number(perDay.toFixed(2)),
    daysLeft: Math.ceil(open / perDay),
  };
}

export const SNAPSHOT_LIMIT = 30;

export function boardSnapshot(tasks, today = localDay()) {
  const open = tasks.filter((task) => !task.done);
  return {
    day: today,
    total: tasks.length,
    open: open.length,
    done: tasks.length - open.length,
    overdue: open.filter((task) => task.due && task.due < today).length,
    dueToday: open.filter((task) => task.due === today).length,
  };
}

export function pushSnapshot(snapshots, snapshot, limit = SNAPSHOT_LIMIT) {
  const next = [
    ...(snapshots || []).filter((entry) => entry.day !== snapshot.day),
    snapshot,
  ];
  return next.sort((a, b) => a.day.localeCompare(b.day)).slice(-limit);
}

export function snapshotTrend(snapshots) {
  const list = snapshots || [];
  if (list.length < 2) {
    return { days: list.length, doneDelta: 0, openDelta: 0 };
  }
  const first = list[0];
  const last = list[list.length - 1];
  return {
    days: list.length,
    doneDelta: last.done - first.done,
    openDelta: last.open - first.open,
  };
}

export function weeklyDelta(snapshots) {
  const list = (snapshots || []).slice(-14);
  if (list.length < 8) {
    return null;
  }
  const prev = list.slice(0, 7);
  const curr = list.slice(7);
  const sum = (arr, key) => arr.reduce((total, x) => total + (x[key] || 0), 0);
  return {
    doneDelta: sum(curr, "done") - sum(prev, "done"),
    openDelta: sum(curr, "open") - sum(prev, "open"),
  };
}
