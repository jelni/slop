export function fuzzyMatch(query, text) {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (!q) {
    return 0;
  }
  let score = 0;
  let ti = 0;
  let streak = 0;
  for (const qc of q) {
    let found = -1;
    for (let i = ti; i < t.length; i++) {
      if (t[i] === qc) {
        found = i;
        break;
      }
    }
    if (found < 0) {
      return -1;
    }
    streak = found === ti ? streak + 1 : 1;
    score += found - ti + (streak > 1 ? 0 : 2);
    ti = found + 1;
  }
  return score;
}

export function textMatches(query, text) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return true;
  }
  const t = text.toLowerCase();
  if (t.includes(q)) {
    return true;
  }
  return fuzzyMatch(q, t) >= 0;
}

import { dateOffset } from "./dates.js";

function matchPositive(task, term, today) {
  if (term.startsWith("due:")) {
    const value = term.slice(4).trim();
    if (!task.due) {
      return value === "none";
    }
    if (value === "overdue") {
      return task.due < today;
    }
    if (value === "today") {
      return task.due === today;
    }
    const ref = new Date(today + "T12:00:00");
    if (value === "week") {
      return task.due >= today && task.due <= dateOffset(7, ref);
    }
    if (value === "month") {
      return task.due >= today && task.due <= dateOffset(30, ref);
    }
    if (value === "none") {
      return false;
    }
    if (value === "set") {
      return true;
    }
    return task.due.includes(value);
  }
  if (term.startsWith("tag:")) {
    const value = term.slice(4).trim().toLowerCase();
    return (task.tags || []).some((tag) => tag.toLowerCase().includes(value));
  }
  if (term.startsWith("prio:")) {
    return (task.priority || "none") === term.slice(5).trim().toLowerCase();
  }
  if (term.startsWith("cat:")) {
    return (task.category || "")
      .toLowerCase()
      .includes(term.slice(4).trim().toLowerCase());
  }
  if (term.startsWith("loc:")) {
    return (task.location || "")
      .toLowerCase()
      .includes(term.slice(4).trim().toLowerCase());
  }
  if (term.startsWith("energy:")) {
    return (task.energy || "none") === term.slice(7).trim().toLowerCase();
  }
  if (term.startsWith("est:")) {
    const max = Number(term.slice(4).trim());
    return Boolean(task.est) && task.est <= max;
  }
  if (term === "done") {
    return Boolean(task.done);
  }
  if (term === "open") {
    return !task.done;
  }
  if (term === "pinned") {
    return Boolean(task.pinned);
  }
  if (term === "starred") {
    return Boolean(task.starred);
  }
  if (term === "untagged") {
    return !task.tags || task.tags.length === 0;
  }
  if (term.startsWith("has:")) {
    const what = term.slice(4).trim().toLowerCase();
    if (what === "comments") {
      return (task.comments || []).length > 0;
    }
    if (what === "notes") {
      return Boolean(task.notes);
    }
    if (what === "url") {
      return Boolean(task.url);
    }
    if (what === "subtasks") {
      return (task.subtasks || []).length > 0;
    }
    if (what === "blocked") {
      return (task.blocks || []).length > 0;
    }
    if (what === "timer") {
      return Boolean(task.timerStarted) || (task.timeMs || 0) > 0;
    }
    if (what === "location") {
      return Boolean(task.location);
    }
    return false;
  }
  const haystack =
    task.title +
    " " +
    (task.tags || []).join(" ") +
    " " +
    (task.location || "") +
    " " +
    (task.notes || "") +
    " " +
    (task.subtasks || []).map((subtask) => subtask.title).join(" ") +
    " " +
    (task.comments || []).map((comment) => comment.text).join(" ");
  return textMatches(term, haystack);
}

export function pushQueryHistory(history, query, cap = 10) {
  const q = String(query || "").trim();
  if (!q) {
    return history || [];
  }
  return [q, ...(history || []).filter((entry) => entry !== q)].slice(0, cap);
}

export function matchesQuery(task, query, today) {
  return query
    .split(/\s+OR\s+/i)
    .map((part) => part.trim())
    .filter(Boolean)
    .some((part) => {
      let term = part;
      let negate = false;
      while (term.startsWith("-")) {
        negate = !negate;
        term = term.slice(1);
      }
      const result = matchPositive(task, term, today);
      return negate ? !result : result;
    });
}

export function highlightParts(text, query) {
  const t = String(text || "");
  const q = String(query || "")
    .trim()
    .toLowerCase();
  if (!q || !t.toLowerCase().includes(q)) {
    return [{ text: t, match: false }];
  }
  const parts = [];
  const lower = t.toLowerCase();
  let index = 0;
  while (index < t.length) {
    const found = lower.indexOf(q, index);
    if (found === -1) {
      parts.push({ text: t.slice(index), match: false });
      break;
    }
    if (found > index) {
      parts.push({ text: t.slice(index, found), match: false });
    }
    parts.push({ text: t.slice(found, found + q.length), match: true });
    index = found + q.length;
  }
  return parts;
}
