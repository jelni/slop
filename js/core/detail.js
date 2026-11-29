import { localDay } from "./dates.js";
import { readingTimeMinutes } from "./time.js";

export function taskDetailModel(task, tasks, history = [], today = localDay()) {
  const blockers = (task.blocks || [])
    .map((id) => tasks.find((other) => other.id === id))
    .filter(Boolean)
    .map((other) => other.title);
  const dependents = tasks
    .filter((other) => (other.blocks || []).includes(task.id))
    .map((other) => other.title);
  const subtasks = task.subtasks || [];
  const age = Math.round(
    (new Date(today + "T12:00:00") -
      new Date((task.createdDay || today) + "T12:00:00")) /
      86400000,
  );
  return {
    id: task.id,
    title: task.title,
    category: task.category || "",
    due: task.due || "",
    overdue: !task.done && Boolean(task.due) && task.due < today,
    priority: task.priority || "none",
    tags: task.tags || [],
    done: Boolean(task.done),
    pinned: Boolean(task.pinned),
    starred: Boolean(task.starred),
    assignee: task.assignee || "",
    repeat: task.repeat || "none",
    blockers,
    dependents,
    subtasksDone: subtasks.filter((subtask) => subtask.done).length,
    subtasksTotal: subtasks.length,
    reactions: task.reactions || {},
    age,
    createdDay: task.createdDay || today,
    notes: task.notes || "",
    readingMinutes: readingTimeMinutes(task.notes),
    history: history.filter((entry) => entry.taskId === task.id).slice(0, 10),
  };
}
