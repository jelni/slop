export function topWord(titles) {
  const counts = new Map();
  for (const title of titles) {
    const words = String(title)
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/);
    for (const word of words) {
      if (word.length < 5) {
        continue;
      }
      counts.set(word, (counts.get(word) || 0) + 1);
    }
  }
  let best = null;
  let bestCount = 0;
  for (const [word, count] of counts) {
    if (
      count > bestCount ||
      (count === bestCount && best !== null && word < best)
    ) {
      best = word;
      bestCount = count;
    }
  }
  return best;
}

export function suggestTasks({
  hour = 12,
  completedTitles = [],
  overdueCount = 0,
  openCount = 0,
} = {}) {
  const suggestions = [];
  if (hour < 12) {
    suggestions.push("Review today's top priority");
  } else if (hour < 18) {
    suggestions.push("Ship one thing before dinner");
  } else {
    suggestions.push("Plan tomorrow's first task");
  }
  if (overdueCount > 0) {
    suggestions.push(
      "Reschedule " +
        overdueCount +
        " overdue task" +
        (overdueCount === 1 ? "" : "s"),
    );
  }
  if (openCount === 0) {
    suggestions.push("Add a task worth shipping today");
  }
  const word = topWord(completedTitles);
  if (word) {
    suggestions.push("Follow up on the " + word + " work");
  }
  return suggestions.slice(0, 3);
}
