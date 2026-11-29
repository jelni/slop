export function evaluateAwards(stats) {
  const awards = [];
  const push = (id, label, earned) => {
    if (earned) {
      awards.push({ id, label });
    }
  };
  push(
    "perfect-day",
    "Perfect day (everything due today shipped)",
    stats.dueToday > 0 && stats.openDueToday === 0,
  );
  push(
    "early-bird",
    "Early bird (shipped before 08:00)",
    stats.hour < 8 && stats.shippedToday,
  );
  push(
    "night-owl",
    "Night owl (shipped after 22:00)",
    stats.hour >= 22 && stats.shippedToday,
  );
  push(
    "weekend-warrior",
    "Weekend warrior (shipped on a weekend)",
    stats.weekday >= 6 && stats.shippedToday,
  );
  push("combo-10", "Combo ×10 (typing streak)", stats.combo >= 10);
  return awards;
}
