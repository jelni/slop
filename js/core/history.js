export function recordEdit(history, entry, cap = 100) {
  return [{ ...entry }, ...history].slice(0, cap);
}

export function formatHistory(entry) {
  if (entry.field === "title") {
    return `Renamed “${entry.from}” → “${entry.to}”`;
  }
  return `${entry.field}: “${entry.from}” → “${entry.to}”`;
}

export function revertEntry(task, entry) {
  if (!task || !entry || !entry.field) {
    return task;
  }
  return { ...task, [entry.field]: entry.from };
}
