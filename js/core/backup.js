export const BACKUP_PREFIX = "tasknebula.";

export function collectBackup(storage, prefix = BACKUP_PREFIX) {
  const data = {};
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (key && key.startsWith(prefix)) {
      data[key] = storage.getItem(key);
    }
  }
  return data;
}

export function parseBackup(text, prefix = BACKUP_PREFIX) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, data: {}, keys: [] };
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return { ok: false, data: {}, keys: [] };
  }
  const entries = Object.entries(data).filter(([key]) =>
    key.startsWith(prefix),
  );
  if (!entries.length) {
    return { ok: false, data: {}, keys: [] };
  }
  return {
    ok: true,
    data: Object.fromEntries(entries),
    keys: entries.map(([key]) => key),
  };
}

export function applyBackup(storage, data, prefix = BACKUP_PREFIX) {
  let applied = 0;
  for (const [key, value] of Object.entries(data)) {
    if (key.startsWith(prefix)) {
      storage.setItem(key, value);
      applied++;
    }
  }
  return applied;
}

export function backupSummary(data, prefix = BACKUP_PREFIX) {
  const keys = Object.keys(data).filter((key) => key.startsWith(prefix));
  const summary = { keys: keys.length, tasks: 0 };
  for (const key of keys) {
    if (!/missions\.v1$/.test(key)) {
      continue;
    }
    try {
      const parsed = JSON.parse(data[key]);
      const list = Array.isArray(parsed) ? parsed : parsed?.tasks;
      if (Array.isArray(list)) {
        summary.tasks += list.length;
      }
    } catch {
      // unreadable entry, skip
    }
  }
  return summary;
}
