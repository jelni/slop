export function parseCsvLine(line) {
  const cells = [];
  let current = "";
  let quoted = false;
  for (let index = 0; index < line.length; index++) {
    const char = line[index];
    if (quoted) {
      if (char === '"') {
        if (line[index + 1] === '"') {
          current += '"';
          index++;
        } else {
          quoted = false;
        }
      } else {
        current += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      cells.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  cells.push(current);
  return cells;
}

export function parseCsvRows(text) {
  return String(text)
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map(parseCsvLine);
}

export function detectCsvFormat(header) {
  const cells = header.map((cell) => cell.trim().toLowerCase());
  if (cells.includes("title") && cells.includes("status")) {
    return "ticktick";
  }
  if (cells.includes("content") && cells.includes("priority")) {
    return "todoist";
  }
  return "generic";
}

const TODOIST_PRIORITY = { p1: "high", p2: "medium", p3: "low", p4: "none" };
const TICKTICK_PRIORITY = { 5: "high", 3: "medium", 1: "low" };

function normalizeDate(value) {
  const match = /(\d{4}-\d{2}-\d{2})/.exec(value || "");
  return match ? match[1] : "";
}

function columnLookup(header) {
  const normalized = header.map((cell) => cell.trim().toLowerCase());
  return (name) => normalized.indexOf(name);
}

function splitTags(value) {
  return (value || "")
    .split(/[,;]/)
    .map((tag) => tag.trim().replace(/^#/, "").toLowerCase())
    .filter(Boolean);
}

export function rowToTaskFields(cells, format, col) {
  const at = (name) => {
    const index = col(name);
    return index >= 0 ? cells[index] || "" : "";
  };
  if (format === "todoist") {
    const title = at("content").trim();
    if (!title) {
      return null;
    }
    return {
      title,
      done: at("type").trim().toLowerCase() === "completed",
      priority: TODOIST_PRIORITY[at("priority").toLowerCase()] || "none",
      due: normalizeDate(at("due date")),
      tags: splitTags(at("labels")),
    };
  }
  if (format === "ticktick") {
    const title = at("title").trim();
    if (!title) {
      return null;
    }
    return {
      title,
      done: ["1", "true", "x"].includes(at("status").trim().toLowerCase()),
      priority: TICKTICK_PRIORITY[at("priority").trim()] || "none",
      due: normalizeDate(at("due date")),
      tags: splitTags(at("tags")),
    };
  }
  const title = (cells[0] || "").trim();
  if (!title || title.toLowerCase() === "title") {
    return null;
  }
  return {
    title,
    done: (cells[1] || "").trim().toLowerCase() === "x",
    category: cells[2] || "",
    due: normalizeDate(cells[3]),
    priority: ["none", "low", "medium", "high"].includes(
      (cells[4] || "").trim(),
    )
      ? cells[4].trim()
      : "none",
    tags: splitTags(cells[5]),
  };
}

export function importCsvRows(text) {
  const rows = parseCsvRows(text);
  if (!rows.length) {
    return [];
  }
  const format = detectCsvFormat(rows[0]);
  const col = columnLookup(rows[0]);
  return rows
    .slice(1)
    .map((cells) => rowToTaskFields(cells, format, col))
    .filter(Boolean);
}

export const CSV_HEADER = [
  "title",
  "done",
  "category",
  "due",
  "priority",
  "tags",
  "created",
];

export function toCsvRows(tasks) {
  const rows = [CSV_HEADER];
  for (const task of tasks || []) {
    rows.push([
      task.title,
      task.done ? "x" : "",
      task.category || "",
      task.due || "",
      task.priority || "none",
      (task.tags || []).join(";"),
      task.createdDay || "",
    ]);
  }
  return rows
    .map((row) =>
      row.map((cell) => '"' + String(cell).replace(/"/g, '""') + '"').join(","),
    )
    .join("\n");
}
