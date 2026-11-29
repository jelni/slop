export function pickChosenOne(tasks, rand = Math.random) {
  const open = tasks.filter((task) => !task.done);
  if (!open.length) {
    return null;
  }
  return open[Math.floor(rand() * open.length)];
}
