export const BADGES = [
  { name: "Bubble Intern", icon: "🫧", tier: "Common" },
  { name: "Shrimp Operator", icon: "🦐", tier: "Common" },
  { name: "Laser Jelly", icon: "🪼", tier: "Rare" },
  { name: "Moon Pearl", icon: "🦪", tier: "Rare" },
  { name: "Disco Leviathan", icon: "🐋", tier: "Legendary" },
  { name: "Executive Dolphin", icon: "🐬", tier: "Legendary" },
];

export const PITY = { rare: 10, legendary: 30 };
export const PREMIUM_OPENS = 3;

export function rollPull({
  pity = 0,
  roll = Math.random(),
  badgeIndex = Math.floor(Math.random() * 2),
} = {}) {
  const nextPity = pity + 1;
  let tierStart = 0;
  if (nextPity >= PITY.legendary) {
    tierStart = 4;
  } else if (nextPity >= PITY.rare) {
    tierStart = 2;
  } else if (roll >= 0.9) {
    tierStart = 4;
  } else if (roll >= 0.6) {
    tierStart = 2;
  }
  return {
    badge: BADGES[tierStart + badgeIndex],
    tierStart,
    pity: tierStart >= 2 ? 0 : nextPity,
  };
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
