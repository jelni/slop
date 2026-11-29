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

export function normalizeHexColor(value) {
  if (typeof value !== "string") {
    return null;
  }
  const text = value.trim();
  const six = /^#([0-9a-fA-F]{6})$/.exec(text);
  if (six) {
    return "#" + six[1].toLowerCase();
  }
  const three = /^#([0-9a-fA-F]{3})$/.exec(text);
  if (three) {
    return (
      "#" +
      three[1]
        .split("")
        .map((char) => char + char)
        .join("")
        .toLowerCase()
    );
  }
  return null;
}

export function themeVars({
  accent = 0,
  radius = 2,
  speed = 1,
  accentCustom = "",
} = {}) {
  const custom = normalizeHexColor(accentCustom);
  return {
    "--accent":
      custom ||
      ACCENTS[((accent % ACCENTS.length) + ACCENTS.length) % ACCENTS.length],
    "--radius":
      RADII[((radius % RADII.length) + RADII.length) % RADII.length] + "px",
    "--anim-speed": String(
      SPEEDS[((speed % SPEEDS.length) + SPEEDS.length) % SPEEDS.length],
    ),
  };
}

export function accentForHour(hour) {
  const h = ((hour % 24) + 24) % 24;
  if (h < 6) {
    return 3; // night — violet
  }
  if (h < 12) {
    return 0; // morning — cyan
  }
  if (h < 18) {
    return 2; // afternoon — gold
  }
  return 1; // evening — pink
}

export function boardThemeId(boardId) {
  return boardId || "solo";
}

export function saveBoardTheme(themes, boardId, cfg) {
  return { ...themes, [boardThemeId(boardId)]: { ...cfg } };
}

export function loadBoardTheme(themes, boardId) {
  return themes[boardThemeId(boardId)] || null;
}

export function deleteBoardTheme(themes, boardId) {
  const next = { ...themes };
  delete next[boardThemeId(boardId)];
  return next;
}
