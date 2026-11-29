export const AD_PACES = [
  { id: "calm", label: "Calm", speed: 0.4 },
  { id: "normal", label: "Normal", speed: 1 },
  { id: "heavy", label: "Heavy", speed: 2.5 },
];

export function paceByIndex(index) {
  return AD_PACES[Math.min(Math.max(index, 0), AD_PACES.length - 1)];
}

export function adDelayMs(baseMs, speed) {
  return Math.max(50, Math.round(baseMs / speed));
}

export function isMuted(muted, brand) {
  return (muted || []).includes(brand);
}

export function toggleMuted(muted, brand) {
  const list = muted || [];
  return isMuted(list, brand)
    ? list.filter((entry) => entry !== brand)
    : [...list, brand];
}

export function filterCommercials(commercials, muted) {
  const visible = commercials.filter((c) => !isMuted(muted, c.brand));
  return visible.length ? visible : commercials;
}
