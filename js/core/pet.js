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

export const PET_CARE_MAX = 100;
export const PET_DECAY_PER_DAY = 10;

export const PET_OUTFITS = [
  { id: "none", name: "Bare reef", emoji: "" },
  { id: "bandana", name: "Bandana", emoji: "🧣" },
  { id: "bow", name: "Bow tie", emoji: "🎀" },
  { id: "glasses", name: "Sunglasses", emoji: "🕶️" },
  { id: "crown", name: "Crown", emoji: "👑" },
];

export const PET_ACTIONS = {
  feed: { stat: "fullness", amount: 25 },
  groom: { stat: "cleanliness", amount: 30 },
  play: { stat: "happiness", amount: 30 },
};

function clamp(value) {
  return Math.max(0, Math.min(PET_CARE_MAX, value));
}

function daysBetween(from, to) {
  const ms = Date.parse(to + "T00:00:00Z") - Date.parse(from + "T00:00:00Z");
  return Math.floor(ms / 86400000);
}

export function defaultPetCare(day) {
  return {
    day,
    fullness: 80,
    cleanliness: 80,
    happiness: 80,
    outfit: "none",
  };
}

export function careDecay(care, today) {
  const days = Math.max(0, daysBetween(care.day || today, today));
  const drop = Math.min(PET_CARE_MAX, days * PET_DECAY_PER_DAY);
  return {
    ...care,
    day: today,
    fullness: clamp(care.fullness - drop),
    cleanliness: clamp(care.cleanliness - drop),
    happiness: clamp(care.happiness - drop),
  };
}

export function petCareAction(care, action, today) {
  const decayed = careDecay(care, today);
  const spec = PET_ACTIONS[action];
  if (!spec) {
    return decayed;
  }
  return { ...decayed, [spec.stat]: clamp(decayed[spec.stat] + spec.amount) };
}

export function petMood(care) {
  const average = (care.fullness + care.cleanliness + care.happiness) / 3;
  if (average >= 80) {
    return { key: "thriving", label: "Thriving", emoji: "✨" };
  }
  if (average >= 50) {
    return { key: "content", label: "Content", emoji: "🙂" };
  }
  return { key: "neglected", label: "Neglected", emoji: "🥀" };
}

export function outfitFor(care) {
  return (
    PET_OUTFITS.find((outfit) => outfit.id === care.outfit) || PET_OUTFITS[0]
  );
}

export function nextOutfitId(current) {
  const index = PET_OUTFITS.findIndex((outfit) => outfit.id === current);
  return PET_OUTFITS[(index + 1) % PET_OUTFITS.length].id;
}

export function petDisplay(care, stage) {
  const outfit = outfitFor(care);
  return stage.emoji + (outfit.emoji ? " " + outfit.emoji : "");
}
