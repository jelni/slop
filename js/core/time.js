export function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours) {
    return hours + "h " + String(minutes).padStart(2, "0") + "m";
  }
  if (minutes) {
    return minutes + "m " + String(seconds).padStart(2, "0") + "s";
  }
  return seconds + "s";
}

export function startTimer(task, now = Date.now()) {
  if (task.timerStarted) {
    return task;
  }
  return { ...task, timerStarted: now };
}

export function stopTimer(task, now = Date.now()) {
  if (!task.timerStarted) {
    return task;
  }
  const next = {
    ...task,
    timeMs: (task.timeMs || 0) + (now - task.timerStarted),
  };
  delete next.timerStarted;
  return next;
}

export function liveTimeMs(task, now = Date.now()) {
  return (task.timeMs || 0) + (task.timerStarted ? now - task.timerStarted : 0);
}

export function readingTimeMinutes(text, wpm = 200) {
  const words = String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  if (!words) {
    return 0;
  }
  return Math.max(1, Math.ceil(words / wpm));
}

export function timeReport(tasks, now = Date.now()) {
  const rows = tasks
    .map((task) => ({
      id: task.id,
      title: task.title,
      done: Boolean(task.done),
      running: Boolean(task.timerStarted),
      ms: liveTimeMs(task, now),
    }))
    .filter((row) => row.ms > 0)
    .sort((a, b) => b.ms - a.ms);
  return {
    rows,
    totalMs: rows.reduce((sum, row) => sum + row.ms, 0),
    running: rows.filter((row) => row.running).length,
  };
}
