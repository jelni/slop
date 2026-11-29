import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { KONAMI, createKonamiMatcher } from "../js/core/konami.js";

describe("konami matcher", () => {
  it("matches the full sequence and resets", () => {
    const m = createKonamiMatcher();
    for (const key of KONAMI.slice(0, -1)) {
      assert.equal(m.push(key), false);
    }
    assert.equal(m.push("a"), true);
    assert.equal(m.push("a"), false);
  });
  it("recovers from a wrong key", () => {
    const m = createKonamiMatcher();
    m.push("arrowup");
    m.push("x");
    m.push("arrowup");
    m.push("arrowup");
    for (const key of KONAMI.slice(2, -1)) {
      assert.equal(m.push(key), false);
    }
    assert.equal(m.push("a"), true);
  });
  it("handles repeated first key", () => {
    const m = createKonamiMatcher();
    assert.equal(m.push("ArrowUp"), false);
    assert.equal(m.push("ArrowUp"), false);
  });
});
