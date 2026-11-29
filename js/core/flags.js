export const DEFAULT_FLAGS = {
  ads: true,
  confetti: true,
  arcade: true,
  theater: false,
  widgetDashboard: true,
  widgetHeatmap: true,
  widgetLeague: true,
  widgetCapsule: true,
  widgetChat: true,
  zen: false,
};

export const WIDGET_FLAGS = [
  {
    flag: "widgetDashboard",
    label: "Dashboard & radar",
    selector: ".dashboard.panel",
  },
  {
    flag: "widgetHeatmap",
    label: "Streak heatmap",
    selector: "#streak-heatmap",
  },
  { flag: "widgetLeague", label: "Leaderboard", selector: ".social-panel" },
  {
    flag: "widgetCapsule",
    label: "Capsule machine",
    selector: ".reef-feature",
  },
  { flag: "widgetChat", label: "Board chat button", selector: "#chat-toggle" },
];

export function isEnabled(flags, name) {
  const source = flags && Object.hasOwn(flags, name) ? flags : DEFAULT_FLAGS;
  return Boolean(source[name]);
}

export function toggleFlag(flags, name) {
  return { ...DEFAULT_FLAGS, ...flags, [name]: !isEnabled(flags, name) };
}
