export const MEETING_NOTE_TASK_LIMIT = 50;

export function notesToTasks(text) {
  return String(text || "")
    .split("\n")
    .map((line) =>
      line
        .replace(/^\s*[-*]\s*/, "")
        .replace(/^\[[ xX]\]\s*/, "")
        .trim(),
    )
    .filter(Boolean)
    .slice(0, MEETING_NOTE_TASK_LIMIT);
}

export function agendaProgress(doneCount, total) {
  if (!total) {
    return 0;
  }
  return Math.min(1, Math.max(0, doneCount / total));
}

export function meetingElapsedLabel(startedAt, now) {
  if (!startedAt) {
    return "not started";
  }
  const minutes = Math.floor((now - startedAt) / 60000);
  return minutes + " min elapsed";
}
