import { dayPlus } from "./dates.js";

export const GROUP_MODES = [
  "category",
  "status",
  "flat",
  "tag",
  "assignee",
  "priority",
  "due",
  "eisenhower",
  "location",
];

export const EISENHOWER_LANES = [
  "🔥 Do first — urgent + important",
  "📅 Schedule — important",
  "🙋 Delegate — urgent",
  "🗑 Drop — neither",
];

export function eisenhowerQuadrant(task, today) {
  if (task.done) {
    return "Shipped";
  }
  const urgent = Boolean(task.due && task.due <= today);
  const important = task.priority === "high" || task.priority === "medium";
  if (urgent && important) {
    return EISENHOWER_LANES[0];
  }
  if (important) {
    return EISENHOWER_LANES[1];
  }
  if (urgent) {
    return EISENHOWER_LANES[2];
  }
  return EISENHOWER_LANES[3];
}

export const STATUS_LANES = ["On deck", "Snoozed", "Shipped"];

export const PRIORITY_LANES = {
  high: "🔥 High",
  medium: "🟡 Medium",
  low: "🟢 Low",
  none: "⚪ No priority",
};

export function laneKeyFor(task, mode, today) {
  if (mode === "status") {
    return task.done
      ? "Shipped"
      : task.snoozedUntil > today
        ? "Snoozed"
        : "On deck";
  }
  if (mode === "flat") {
    return "Board";
  }
  if (mode === "tag") {
    return (task.tags && task.tags[0]) || "Untagged";
  }
  if (mode === "assignee") {
    return task.assignee || "Unassigned";
  }
  if (mode === "priority") {
    return PRIORITY_LANES[task.priority || "none"] || PRIORITY_LANES.none;
  }
  if (mode === "due") {
    if (!task.due) {
      return "No date";
    }
    if (task.due < today) {
      return "Overdue";
    }
    if (task.due === today) {
      return "Today";
    }
    if (task.due <= dayPlus(today, 7)) {
      return "This week";
    }
    return "Later";
  }
  if (mode === "eisenhower") {
    return eisenhowerQuadrant(task, today);
  }
  if (mode === "location") {
    return task.location || "No location";
  }
  return task.category;
}
