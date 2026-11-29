import { dayPlus } from "./dates.js";
import { taskId } from "./id.js";

export const BULK_ACTIONS = [
  { id: "complete", label: "✅ Complete" },
  { id: "reopen", label: "↩ Reopen" },
  { id: "snooze", label: "😴 Snooze +1d" },
  { id: "tag", label: "🏷 Tag…" },
  { id: "priority", label: "⚑ Priority…" },
  { id: "category", label: "📦 Category…" },
  { id: "due", label: "📅 Due date…" },
  { id: "duplicate", label: "📑 Duplicate" },
  { id: "delete", label: "🗑 Delete" },
];

export const BULK_VERBS = {
  complete: "completed",
  reopen: "reopened",
  snooze: "snoozed",
  tag: "tagged",
  priority: "reprioritized",
  category: "recategorized",
  due: "rescheduled",
  delete: "deleted",
  duplicate: "duplicated",
};

export function toggleSelection(selected, id) {
  const next = new Set(selected);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

export function bulkApply(
  tasks,
  selected,
  action,
  {
    tag = "",
    priority = "none",
    days = 1,
    today = null,
    category = "",
    due = "",
  } = {},
) {
  const ids = new Set(selected);
  const changed = [];
  if (action === "duplicate") {
    const copies = [];
    for (const task of tasks) {
      if (ids.has(task.id)) {
        const { timerStarted, ...rest } = task;
        copies.push({
          ...rest,
          id: taskId(),
          done: false,
          createdDay: today,
        });
        changed.push(task.title);
      }
    }
    return { tasks: [...tasks, ...copies], changed };
  }
  if (action === "delete") {
    const removed = tasks.filter((task) => ids.has(task.id));
    changed.push(...removed.map((task) => task.title));
    return { tasks: tasks.filter((task) => !ids.has(task.id)), changed };
  }
  const next = tasks.map((task) => {
    if (!ids.has(task.id)) {
      return task;
    }
    changed.push(task.title);
    switch (action) {
      case "complete":
        return { ...task, done: true, touchedDay: today };
      case "reopen":
        return { ...task, done: false, touchedDay: today };
      case "snooze":
        return { ...task, snoozedUntil: dayPlus(today, days) };
      case "tag": {
        const clean = tag.toLowerCase().replace(/^#/, "").trim();
        const tags = new Set(task.tags || []);
        if (clean) {
          tags.add(clean);
        }
        return { ...task, tags: [...tags] };
      }
      case "priority":
        return { ...task, priority };
      case "category":
        return { ...task, category: category || task.category };
      case "due":
        return { ...task, due };
      default:
        return task;
    }
  });
  return { tasks: next, changed };
}
