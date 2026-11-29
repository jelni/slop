import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { KEYS, loadJSON, makeBoardKey, saveJSON } from "../js/core/storage.js";
import { stationId, taskId } from "../js/core/id.js";

function fakeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    map,
  };
}

describe("makeBoardKey", () => {
  it("uses the solo key without a board id", () => {
    assert.equal(makeBoardKey(""), KEYS.missions);
    assert.equal(makeBoardKey(null), KEYS.missions);
  });
  it("prefixes coop board ids", () => {
    assert.equal(makeBoardKey("reef42"), "tasknebula.coop.reef42");
  });
});

describe("loadJSON / saveJSON", () => {
  it("round-trips values", () => {
    const storage = fakeStorage();
    assert.equal(saveJSON(storage, "k", { a: 1 }), true);
    assert.deepEqual(loadJSON(storage, "k", null), { a: 1 });
  });
  it("returns the fallback for missing keys and corrupt data", () => {
    const storage = fakeStorage({ bad: "{not json" });
    assert.equal(loadJSON(storage, "missing", "fallback"), "fallback");
    assert.equal(loadJSON(storage, "bad", "fallback"), "fallback");
    assert.equal(loadJSON(storage, "nil", null), null);
  });
  it("saveJSON reports failure when storage throws", () => {
    const broken = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
    };
    assert.equal(saveJSON(broken, "k", 1), false);
  });
});

describe("ids", () => {
  it("taskId is 32 hex chars", () => {
    assert.match(taskId(), /^[0-9a-f]{32}$/);
  });
  it("stationId is 12 uppercase hex chars", () => {
    assert.match(stationId(), /^[0-9A-F]{12}$/);
  });
});
