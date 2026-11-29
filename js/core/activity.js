const ACTIONS = {
  add: "Added",
  edit: "Edited",
  complete: "Shipped",
  uncomplete: "Reopened",
  move: "Moved",
  delete: "Deleted",
  snooze: "Snoozed",
  restore: "Restored",
};

export function recordActivity(log, entry, cap = 100) {
  return [
    { action: entry.action, title: entry.title, at: entry.at },
    ...log,
  ].slice(0, cap);
}

export function formatActivity(entry) {
  const verb = ACTIONS[entry.action] || entry.action;
  return verb + " \u201c" + entry.title + "\u201d";
}

export function activityFeed(log, limit = 30) {
  return (log || []).slice(0, Math.max(0, limit));
}

export function groupActivityByDay(log) {
  const groups = new Map();
  for (const entry of log || []) {
    const day = String(entry.at || "").slice(0, 10) || "unknown";
    if (!groups.has(day)) {
      groups.set(day, []);
    }
    groups.get(day).push(entry);
  }
  return [...groups.entries()].map(([day, entries]) => ({ day, entries }));
}
