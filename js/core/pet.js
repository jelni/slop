export const PET_STAGES = [
  { minStreak: 0, emoji: "🥚", name: "Reef Egg" },
  { minStreak: 3, emoji: "🐟", name: "Guppy" },
  { minStreak: 7, emoji: "🐠", name: "Reef Fish" },
  { minStreak: 30, emoji: "🦈", name: "Reef Shark" },
  { minStreak: 100, emoji: "🐬", name: "Dolphin" },
  { minStreak: 365, emoji: "🐋", name: "Leviathan" },
];

export function petStage(streak) {
  let current = PET_STAGES[0];
  for (const stage of PET_STAGES) {
    if (streak >= stage.minStreak) {
      current = stage;
    }
  }
  return current;
}

export function nextPetStage(streak) {
  return PET_STAGES.find((stage) => stage.minStreak > streak) || null;
}
