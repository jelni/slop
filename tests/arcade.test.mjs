import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ARCADE_GAMES,
  dailyChallenge,
  hashString,
  mulberry32,
} from "../js/core/arcade.js";

describe("mulberry32", () => {
  it("is deterministic and in [0,1)", () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    for (let i = 0; i < 100; i++) {
      const value = a();
      assert.equal(value, b());
      assert.ok(value >= 0 && value < 1);
    }
  });
});

describe("dailyChallenge", () => {
  it("is deterministic per date and picks a listed game", () => {
    const first = dailyChallenge("2026-06-10");
    const second = dailyChallenge("2026-06-10");
    assert.deepEqual(first, second);
    assert.ok(ARCADE_GAMES.includes(first.game));
    assert.notEqual(dailyChallenge("2026-06-11").game, undefined);
  });
  it("hashString is stable", () => {
    assert.equal(hashString("2026-06-10"), hashString("2026-06-10"));
    assert.notEqual(hashString("a"), hashString("b"));
  });
});
