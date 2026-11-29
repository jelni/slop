export const MIGRATIONS_KEY = "tasknebula.migrations.v1";

export function runMigrations(storage, migrations) {
  let applied;
  try {
    applied = JSON.parse(storage.getItem(MIGRATIONS_KEY)) || [];
  } catch {
    applied = [];
  }
  const results = [];
  for (const [key, migrate] of Object.entries(migrations)) {
    if (applied.includes(key)) {
      continue;
    }
    try {
      const raw = storage.getItem(key);
      if (raw === null) {
        results.push({ key, status: "skipped" });
        continue;
      }
      storage.setItem(key, JSON.stringify(migrate(JSON.parse(raw))));
      applied.push(key);
      results.push({ key, status: "migrated" });
    } catch (error) {
      results.push({ key, status: "failed", error: String(error) });
    }
  }
  try {
    storage.setItem(MIGRATIONS_KEY, JSON.stringify(applied));
  } catch {
    // Read-only storage: migrations just re-run next time.
  }
  return results;
}

export function percentUsed(used, quota) {
  if (!quota) {
    return null;
  }
  return Math.min(100, Math.round((used / quota) * 100));
}
