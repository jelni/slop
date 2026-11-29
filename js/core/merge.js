export function mergeTasks(target, other) {
  const merged = {
    ...target,
    title: target.title + " + " + other.title,
    tags: [...new Set([...(target.tags || []), ...(other.tags || [])])],
    subtasks: [...(target.subtasks || []), ...(other.subtasks || [])],
    blocks: [...new Set([...(target.blocks || []), ...(other.blocks || [])])],
  };
  if (other.due && (!target.due || other.due < target.due)) {
    merged.due = other.due;
  }
  const ranks = { none: 0, low: 1, medium: 2, high: 3 };
  if (
    (ranks[other.priority || "none"] || 0) >
    (ranks[target.priority || "none"] || 0)
  ) {
    merged.priority = other.priority;
  }
  return merged;
}
