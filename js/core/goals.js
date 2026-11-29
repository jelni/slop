export const GOALS = [
  { id: "ship10", label: "Ship 10 tasks", target: 10, metric: "shipped" },
  { id: "ship50", label: "Ship 50 tasks", target: 50, metric: "shipped" },
  { id: "streak7", label: "7-day streak", target: 7, metric: "streak" },
  { id: "streak30", label: "30-day streak", target: 30, metric: "streak" },
];

export function goalProgress(goal, stats) {
  const value = stats[goal.metric] || 0;
  return {
    goal,
    value,
    target: goal.target,
    done: value >= goal.target,
    pct: Math.min(100, Math.round((value / goal.target) * 100)),
  };
}

export function allGoalProgress(stats) {
  return GOALS.map((goal) => goalProgress(goal, stats));
}
