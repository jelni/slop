import { dayPlus, localDay } from "./dates.js";

const WEEKDAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const PRIORITY_WORDS = {
  "!p1": "high",
  "!p2": "medium",
  "!p3": "low",
  "!high": "high",
  "!medium": "medium",
  "!low": "low",
};

export function parseTaskInput(text, today = localDay()) {
  let title = text;
  const tags = [];
  title = title.replace(/#([A-Za-z0-9_-]+)/g, (match, tag) => {
    tags.push(tag.toLowerCase());
    return " ";
  });

  let priority = "none";
  title = title.replace(/!(p[123]|high|medium|low)\b/gi, (match) => {
    priority = PRIORITY_WORDS[match.toLowerCase()] || priority;
    return " ";
  });

  let est = 0;
  title = title.replace(
    /~(\d+)h(?:\s*(\d{1,2})m)?\b/gi,
    (match, hours, minutes) => {
      est = Number(hours) * 60 + Number(minutes || 0);
      return " ";
    },
  );
  title = title.replace(/~(\d+)\s*m\b/gi, (match, minutes) => {
    est = Number(minutes);
    return " ";
  });

  let due = "";
  const explicit = /@(\d{4}-\d{2}-\d{2})\b/.exec(title);
  const inDays = /\bin (\d{1,3}) days?\b/i.exec(title);
  const nextWeek = /\bnext week\b/i.exec(title);
  const keyword =
    /\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|eod|eow|weekend)\b/i.exec(
      title,
    );
  if (explicit) {
    due = explicit[1];
    title = title.replace(explicit[0], " ");
  } else if (inDays) {
    due = dayPlus(today, Math.min(365, Number(inDays[1])));
    title = title.replace(inDays[0], " ");
  } else if (nextWeek) {
    due = dayPlus(today, 7);
    title = title.replace(nextWeek[0], " ");
  } else if (keyword) {
    const word = keyword[1].toLowerCase();
    if (word === "today" || word === "eod") {
      due = today;
    } else if (word === "tomorrow") {
      due = dayPlus(today, 1);
    } else if (word === "eow") {
      const weekday = new Date(today + "T12:00:00").getDay();
      due = dayPlus(today, (5 - weekday + 7) % 7 || 7);
    } else if (word === "weekend") {
      const weekday = new Date(today + "T12:00:00").getDay();
      due = dayPlus(today, (6 - weekday + 7) % 7 || 7);
    } else {
      const weekday = new Date(today + "T12:00:00").getDay();
      const delta = (WEEKDAYS.indexOf(word) - weekday + 7) % 7;
      due = dayPlus(today, delta);
    }
    title = title.replace(keyword[0], " ");
  }

  title = title
    .replace(/[\s\-–—(:]+$/, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return { title: title || text.trim(), due, tags, priority, est };
}
