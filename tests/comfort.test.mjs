import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { QUOTES, randomQuote } from "../js/core/quotes.js";
import {
  SKILLS,
  lockedSkills,
  skillBranches,
  unlockedSkills,
} from "../js/core/skills.js";

describe("quotes", () => {
  it("pool is non-empty and deterministic with rng", () => {
    assert.ok(QUOTES.length >= 5);
    assert.equal(
      randomQuote(() => 0),
      QUOTES[0],
    );
    assert.ok(QUOTES.includes(randomQuote(Math.random)));
  });
});

describe("skills", () => {
  it("has three branches with two skills each", () => {
    assert.deepEqual(skillBranches(1), {
      Focus: { unlocked: 0, total: 2 },
      Habits: { unlocked: 0, total: 2 },
      Speed: { unlocked: 0, total: 2 },
    });
    assert.equal(SKILLS.length, 6);
  });
  it("unlocks by level", () => {
    assert.equal(unlockedSkills(1).length, 0);
    assert.equal(unlockedSkills(5).length, 3);
    assert.equal(unlockedSkills(99).length, 6);
    assert.equal(lockedSkills(99).length, 0);
  });
});
