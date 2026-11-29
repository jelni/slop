export const ACCENTS = [
  "#68faff",
  "#ff77bb",
  "#ffd75c",
  "#ac83ff",
  "#81ffb4",
  "#f99656",
];
export const RADII = [0, 6, 12, 20, 28];
export const SPEEDS = [0.5, 1, 1.5, 2];

export function themeVars({ accent = 0, radius = 2, speed = 1 } = {}) {
  return {
    "--accent":
      ACCENTS[((accent % ACCENTS.length) + ACCENTS.length) % ACCENTS.length],
    "--radius":
      RADII[((radius % RADII.length) + RADII.length) % RADII.length] + "px",
    "--anim-speed": String(
      SPEEDS[((speed % SPEEDS.length) + SPEEDS.length) % SPEEDS.length],
    ),
  };
}
