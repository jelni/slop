export const BADGES = [
  { name: "Bubble Intern", icon: "🫧", tier: "Common" },
  { name: "Shrimp Operator", icon: "🦐", tier: "Common" },
  { name: "Laser Jelly", icon: "🪼", tier: "Rare" },
  { name: "Moon Pearl", icon: "🦪", tier: "Rare" },
  { name: "Disco Leviathan", icon: "🐋", tier: "Legendary" },
  { name: "Executive Dolphin", icon: "🐬", tier: "Legendary" },
  { name: "Cardboard Crab", icon: "🦀", tier: "Common" },
  { name: "Snail Mailman", icon: "🐌", tier: "Common" },
  { name: "Land Shark Accountant", icon: "🦈", tier: "Rare" },
  { name: "Memo Magnet", icon: "🧲", tier: "Rare" },
  { name: "Bathysphere Baron", icon: "🐋", tier: "Legendary" },
  { name: "Unidentified Floating Office", icon: "🛸", tier: "Legendary" },
];

export const PITY = { rare: 10, legendary: 30 };
export const PREMIUM_OPENS = 3;

export const TIER_STARTS = { common: 0, rare: 2, legendary: 4 };
export const TIER_NAMES = { 0: "Common", 2: "Rare", 4: "Legendary" };

export function rollPull({ pity = 0, roll = Math.random } = {}) {
  const nextPity = pity + 1;
  let tierStart = TIER_STARTS.common;
  if (nextPity >= PITY.legendary) {
    tierStart = TIER_STARTS.legendary;
  } else if (nextPity >= PITY.rare) {
    tierStart = TIER_STARTS.rare;
  } else if (roll >= 0.9) {
    tierStart = TIER_STARTS.legendary;
  } else if (roll >= 0.6) {
    tierStart = TIER_STARTS.rare;
  }
  return {
    tierStart,
    tier: TIER_NAMES[tierStart],
    pity: tierStart >= TIER_STARTS.rare ? 0 : nextPity,
  };
}

export function pickBadge(badges, tier, rand = Math.random) {
  const pool = badges.filter((badge) => badge.tier === tier);
  return pool[Math.floor(rand() * pool.length)];
}

export function pityRemaining(pity, at = PITY.rare) {
  return Math.max(0, at - pity);
}

export function parseInviteCode(value) {
  const match = /^TN-([0-9A-F]{12})(?:-([0-9A-F]{12}))?$/.exec(
    value.trim().toUpperCase(),
  );
  if (!match) {
    return null;
  }
  return { inviter: match[1], friend: match[2] || null };
}
