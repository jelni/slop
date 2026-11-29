export const ARCADE_GAMES = [
  "snake",
  "blocks",
  "mines",
  "sudoku",
  "noughts",
  "memory",
  "lights",
  "reaction",
  "trivia",
  "2048",
  "cards",
  "typing",
  "whack",
];

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(text) {
  let h = 2166136261;
  for (const char of String(text)) {
    h ^= char.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function dailyChallenge(dateStr, games = ARCADE_GAMES) {
  const seed = hashString(dateStr);
  const rand = mulberry32(seed);
  const game = games[Math.floor(rand() * games.length)];
  return { date: dateStr, game, seed };
}
