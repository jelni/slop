import { dayPlus } from "./dates.js";
import { EISENHOWER_LANES, PRIORITY_LANES } from "./groups.js";

const PRIORITY_BY_LANE = Object.fromEntries(
  Object.entries(PRIORITY_LANES).map(([key, label]) => [label, key]),
);

const DUE_BY_LANE = {
  Overdue: (today) => today,
  Today: (today) => today,
  "This week": (today) => dayPlus(today, 7),
  Later: () => "",
  "No date": () => "",
};

const EISENHOWER_BY_LANE = {
  [EISENHOWER_LANES[0]]: (today) => ({ priority: "high", due: today }),
  [EISENHOWER_LANES[1]]: () => ({ priority: "high", due: "" }),
  [EISENHOWER_LANES[2]]: (today) => ({ priority: "none", due: today }),
  [EISENHOWER_LANES[3]]: () => ({ priority: "low", due: "" }),
};

export function dropOnLane(task, mode, laneName, today) {
  const next = { ...task, touchedDay: today };
  if (mode === "category") {
    return { ...next, category: laneName };
  }
  if (mode === "status") {
    if (laneName === "Shipped") {
      return { ...next, done: true };
    }
    if (laneName === "Snoozed") {
      return { ...next, done: false, snoozedUntil: dayPlus(today, 1) };
    }
    return { ...next, done: false, snoozedUntil: "" };
  }
  if (mode === "tag") {
    if (laneName === "Untagged") {
      return { ...next, tags: [] };
    }
    const tags = new Set(task.tags || []);
    tags.add(laneName);
    return { ...next, tags: [...tags] };
  }
  if (mode === "assignee") {
    return { ...next, assignee: laneName === "Unassigned" ? "" : laneName };
  }
  if (mode === "priority") {
    return { ...next, priority: PRIORITY_BY_LANE[laneName] || "none" };
  }
  if (mode === "due") {
    const mapper = DUE_BY_LANE[laneName];
    return { ...next, due: mapper ? mapper(today) : next.due };
  }
  if (mode === "eisenhower") {
    const mapper = EISENHOWER_BY_LANE[laneName];
    return mapper ? { ...next, ...mapper(today) } : next;
  }
  return next;
}
