import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { percentUsed, runMigrations } from "../js/core/migrate.js";

function fakeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
  };
}

describe("runMigrations", () => {
  it("migrates once and records applied keys", () => {
    const storage = fakeStorage({
      "tasknebula.missions.v1": '[{"title":"a"}]',
    });
    const migrations = {
      "tasknebula.missions.v1": (tasks) =>
        tasks.map((t) => ({ ...t, migrated: true })),
    };
    const first = runMigrations(storage, migrations);
    assert.deepEqual(first, [
      { key: "tasknebula.missions.v1", status: "migrated" },
    ]);
    const second = runMigrations(storage, migrations);
    assert.deepEqual(second, []);
    assert.ok(
      JSON.parse(storage.getItem("tasknebula.missions.v1"))[0].migrated,
    );
  });
  it("skips missing keys and survives broken values", () => {
    const storage = fakeStorage({ broken: "{not json" });
    const results = runMigrations(storage, {
      missing: (v) => v,
      broken: (v) => v,
    });
    assert.deepEqual(
      results.map((r) => r.status),
      ["skipped", "failed"],
    );
  });
});

describe("percentUsed", () => {
  it("computes clamped percentages", () => {
    assert.equal(percentUsed(50, 200), 25);
    assert.equal(percentUsed(300, 200), 100);
    assert.equal(percentUsed(10, 0), null);
  });
});
