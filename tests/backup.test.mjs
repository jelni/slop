import test from "node:test";
import assert from "node:assert/strict";
import {
  applyBackup,
  backupSummary,
  collectBackup,
  parseBackup,
} from "../js/core/backup.js";

function fakeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    get length() {
      return map.size;
    },
    key(index) {
      return [...map.keys()][index] ?? null;
    },
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    _map: map,
  };
}

test("collectBackup gathers only prefixed keys", () => {
  const storage = fakeStorage({
    "tasknebula.missions.v1": "[]",
    "tasknebula.flags.v1": "{}",
    "other.app": "nope",
  });
  const data = collectBackup(storage);
  assert.deepEqual(Object.keys(data).sort(), [
    "tasknebula.flags.v1",
    "tasknebula.missions.v1",
  ]);
});

test("parseBackup validates JSON with prefixed keys", () => {
  assert.equal(parseBackup("not json").ok, false);
  assert.equal(parseBackup("[1,2]").ok, false);
  assert.equal(parseBackup('{"other": 1}').ok, false);
  const ok = parseBackup(
    '{"tasknebula.a": "1", "nope": "2", "tasknebula.b": "3"}',
  );
  assert.equal(ok.ok, true);
  assert.deepEqual(ok.keys.sort(), ["tasknebula.a", "tasknebula.b"]);
  assert.deepEqual(ok.data, { "tasknebula.a": "1", "tasknebula.b": "3" });
});

test("applyBackup writes only prefixed keys and counts them", () => {
  const storage = fakeStorage({});
  const applied = applyBackup(storage, {
    "tasknebula.x": "1",
    evil: "2",
  });
  assert.equal(applied, 1);
  assert.equal(storage.getItem("tasknebula.x"), "1");
  assert.equal(storage.getItem("evil"), null);
});

test("backupSummary counts keys and mission tasks", () => {
  const data = {
    "tasknebula.missions.v1": JSON.stringify([
      { id: "a" },
      { id: "b" },
      { id: "c" },
    ]),
    "tasknebula.coop.reef.missions.v1": JSON.stringify({
      tasks: [{ id: "d" }],
    }),
    "tasknebula.flags.v1": "{}",
    "tasknebula.broken.missions.v1": "{oops",
  };
  const summary = backupSummary(data);
  assert.equal(summary.keys, 4);
  assert.equal(summary.tasks, 4);
});
