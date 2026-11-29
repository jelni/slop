export const RANKS = [
  { level: 1, title: "Deck Scrubber" },
  { level: 5, title: "Task Tadpole" },
  { level: 10, title: "Reef Wrangler" },
  { level: 20, title: "Dolphin Lieutenant" },
  { level: 35, title: "Executive Shrimp" },
  { level: 50, title: "Leviathan of Lists" },
];

export function rankFor(level) {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (level >= rank.level) {
      current = rank;
    }
  }
  return current;
}
