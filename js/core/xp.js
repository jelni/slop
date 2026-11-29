export function levelFor(points) {
  return Math.floor(Math.sqrt(points / 50)) + 1;
}

const PRIORITY_BONUS = { low: 2, medium: 5, high: 10 };

export function xpGainFor(priority) {
  return 10 + (PRIORITY_BONUS[priority || "none"] || 0);
}
