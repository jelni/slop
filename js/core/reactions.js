export const REACTIONS = ["👍", "🐬", "🔥", "💀"];

export function toggleReaction(task, emoji) {
  const reactions = { ...(task.reactions || {}) };
  if (reactions[emoji]) {
    delete reactions[emoji];
  } else {
    reactions[emoji] = (reactions[emoji] || 0) + 1;
  }
  return reactions;
}

export function reactionSummary(reactions) {
  return Object.entries(reactions || {})
    .map(([emoji, count]) => emoji + (count > 1 ? count : ""))
    .join(" ");
}
