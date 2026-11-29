import { dayPlus, localDay } from "./dates.js";

export const FILTERS = {
  all: () => true,
  open: (task, today) => !task.done && !(task.snoozedUntil > today),
  done: (task) => Boolean(task.done),
  due: (task, today) =>
    !task.done && Boolean(task.due) && !(task.snoozedUntil > today),
  overdue: (task, today) => !task.done && Boolean(task.due) && task.due < today,
  week: (task, today) =>
    !task.done &&
    Boolean(task.due) &&
    task.due >= today &&
    task.due <= dayPlus(today, 7),
  untagged: (task) => !task.tags || task.tags.length === 0,
};

export function matchesFilter(filter, task, today = localDay()) {
  return (FILTERS[filter] || FILTERS.all)(task, today);
}
