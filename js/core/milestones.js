export const MILESTONES = [
  { days: 7, coins: 25 },
  { days: 30, coins: 100 },
  { days: 100, coins: 400 },
  { days: 365, coins: 2000 },
];

export function milestoneHit(before, after) {
  return (
    MILESTONES.find(
      (milestone) => before < milestone.days && after >= milestone.days,
    ) || null
  );
}

export function nextMilestone(streak) {
  return MILESTONES.find((milestone) => milestone.days > streak) || null;
}
