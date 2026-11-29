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
