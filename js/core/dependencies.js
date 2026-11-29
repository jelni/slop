export function blockersOf(task, tasks) {
  return (task.blocks || [])
    .map((id) => tasks.find((other) => other.id === id))
    .filter((other) => other && !other.done);
}

export function isBlocked(task, tasks) {
  return blockersOf(task, tasks).length > 0;
}

export function dependentsOf(task, tasks) {
  return tasks.filter((other) => (other.blocks || []).includes(task.id));
}
