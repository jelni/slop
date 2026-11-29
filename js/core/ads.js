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
