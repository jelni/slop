import { dayPlus, localDay } from "./dates.js";

export function staleTasks(tasks, today = localDay(), maxAgeDays = 30) {
  const cutoff = dayPlus(today, -maxAgeDays);
  return tasks.filter(
    (task) => !task.done && (task.createdDay || today) <= cutoff,
  );
}
