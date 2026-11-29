import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { levelFor, xpGainFor } from "../js/core/xp.js";

describe("levelFor", () => {
  it("starts at level 1", () => {
    assert.equal(levelFor(0), 1);
    assert.equal(levelFor(49), 1);
  });
  it("levels up at each 50*x^2 boundary", () => {
    assert.equal(levelFor(50), 2);
    assert.equal(levelFor(200), 3);
    assert.equal(levelFor(450), 4);
  });
});

describe("xpGainFor", () => {
  it("awards more for higher priority", () => {
    assert.equal(xpGainFor("none"), 10);
    assert.equal(xpGainFor(undefined), 10);
    assert.equal(xpGainFor("low"), 12);
    assert.equal(xpGainFor("medium"), 15);
    assert.equal(xpGainFor("high"), 20);
  });
});
