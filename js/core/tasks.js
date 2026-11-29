import { dayPlus, localDay, monthPlus } from "./dates.js";
import { taskId } from "./id.js";

export const BUCKETS = [
  {
    name: "⚡ Panic Jacuzzi",
    legacy: "⚡ Fire drill",
    match: /\b(urgent|asap|fix|deadline|today)\b/i,
  },
  {
    name: "🚀 Launch Lasagna",
    legacy: "🚀 Ship it",
    match: /\b(ship|build|code|deploy|launch|release)\b/i,
  },
  {
    name: "🧺 Chore Goblin HQ",
    legacy: "🧺 Domestic side quest",
    match: /\b(buy|milk|grocery|groceries|clean|laundry|wash|cook)\b/i,
  },
  {
    name: "📡 Meeting Séance",
    legacy: "📡 Corporate lore",
    match: /\b(email|inbox|meeting|reply|call|invoice|circle back)\b/i,
  },
  { name: "🫧 Vibe Landfill", legacy: "🫧 Miscellaneous aura" },
];

export function suggestBucket(title, buckets = BUCKETS) {
  for (const bucket of buckets) {
    if (!bucket.match || bucket.match.test(title)) {
      return bucket.name;
    }
  }
}

export const PRIORITY_RANK = { high: 3, medium: 2, low: 1, none: 0 };

const NO_DUE = "9999-99-99";

export const SORTERS = {
  manual: () => 0,
  due: (a, b) =>
    (a.due || NO_DUE).localeCompare(b.due || NO_DUE) ||
    (a.createdDay || "").localeCompare(b.createdDay || ""),
  priority: (a, b) =>
    (PRIORITY_RANK[b.priority || "none"] || 0) -
      (PRIORITY_RANK[a.priority || "none"] || 0) ||
    (a.due || NO_DUE).localeCompare(b.due || NO_DUE),
  created: (a, b) => (a.createdDay || "").localeCompare(b.createdDay || ""),
  alpha: (a, b) => a.title.localeCompare(b.title),
  est: (a, b) =>
    (a.est || 9999) - (b.est || 9999) ||
    (a.due || NO_DUE).localeCompare(b.due || NO_DUE),
  time: (a, b) =>
    (b.timeMs || 0) - (a.timeMs || 0) ||
    (a.createdDay || "").localeCompare(b.createdDay || ""),
};

export function boostOverdue(tasks, today) {
  return (tasks || []).map((task) =>
    !task.done &&
    task.due &&
    task.due < today &&
    (task.priority === "none" || task.priority === "low")
      ? { ...task, priority: "high", touchedDay: today }
      : task,
  );
}

export function clearSnoozes(tasks, today) {
  return (tasks || []).map((task) =>
    task.snoozedUntil && task.snoozedUntil > today
      ? { ...task, snoozedUntil: "" }
      : task,
  );
}

export function taskToJson(task) {
  return JSON.stringify(task, null, 2);
}

export function parseTaskJson(text, today = localDay()) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data) ||
    typeof data.title !== "string" ||
    !data.title.trim()
  ) {
    return null;
  }
  return normalizeTask(
    { ...data, id: taskId(), done: Boolean(data.done) },
    today,
  );
}

export function nextDue(task, today) {
  if (task.repeat === "monthly") {
    return monthPlus(task.due || today, 1);
  }
  return dayPlus(task.due || today, task.repeat === "daily" ? 1 : 7);
}

export function normalizeTask(task, today = localDay()) {
  task.createdDay ??= today;
  task.id ??= taskId();
  task.priority ??= "none";
  task.repeat ??= "none";
  task.tags ??= [];
  task.subtasks ??= [];
  task.comments ??= [];
  task.energy ??= "none";
  task.icon ??= "";
  task.color ??= "";
  task.url ??= "";
  task.location ??= "";
  task.notes ??= "";
  task.est ??= 0;
  task.pinned ??= false;
  task.starred ??= false;
  return task;
}

export function pinnedFirst(compare) {
  return (a, b) =>
    (a.pinned ? 0 : 1) - (b.pinned ? 0 : 1) ||
    (a.starred ? 0 : 1) - (b.starred ? 0 : 1) ||
    compare(a, b);
}

export function taskOfTheDay(tasks, today = localDay(), salt = 0) {
  const pending = tasks.filter((task) => !task.done);
  if (!pending.length) {
    return null;
  }
  let seed = salt >>> 0;
  for (const char of today) {
    seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
  }
  return pending[seed % pending.length];
}

export function shuffled(items, rand = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function partitionArchived(tasks, today, days = 30) {
  const cutoff = new Date(today + "T12:00:00");
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffDay = cutoff.toLocaleDateString("en-CA");
  const keep = [];
  const archived = [];
  for (const task of tasks) {
    if (
      task.done &&
      (task.touchedDay || task.createdDay || today) <= cutoffDay
    ) {
      archived.push(task);
    } else {
      keep.push(task);
    }
  }
  return { keep, archived };
}
