export const PRESTIGE_LEVEL = 10;

export function canPrestige(level) {
  return level >= PRESTIGE_LEVEL;
}

export function prestigeReward(prestigeCount) {
  return 100 * (prestigeCount + 1);
}
