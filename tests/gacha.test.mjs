import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  BADGES,
  parseInviteCode,
  pickBadge,
  PITY,
  pityRemaining,
  rollPull,
} from "../js/core/gacha.js";

describe("rollPull", () => {
  it("rolls Common below 60% without pity", () => {
    const out = rollPull({ pity: 0, roll: 0.1 });
    assert.equal(out.tierStart, 0);
    assert.equal(out.tier, "Common");
    assert.equal(out.pity, 1);
  });
  it("rolls Rare at 60-90% and resets pity", () => {
    const out = rollPull({ pity: 3, roll: 0.7 });
    assert.equal(out.tierStart, 2);
    assert.equal(out.tier, "Rare");
    assert.equal(out.pity, 0);
  });
  it("rolls Legendary at 90%+ and resets pity", () => {
    const out = rollPull({ pity: 3, roll: 0.95 });
    assert.equal(out.tierStart, 4);
    assert.equal(out.tier, "Legendary");
    assert.equal(out.pity, 0);
  });
  it("forces Rare at 10 pity regardless of roll", () => {
    const out = rollPull({ pity: 9, roll: 0.01 });
    assert.equal(out.tier, "Rare");
    assert.equal(out.pity, 0);
  });
  it("forces Legendary at 30 pity regardless of roll", () => {
    const out = rollPull({ pity: 29, roll: 0.01 });
    assert.equal(out.tier, "Legendary");
    assert.equal(out.pity, 0);
  });
  it("never escalates before pity on a low roll", () => {
    for (let pity = 0; pity < 9; pity++) {
      const out = rollPull({ pity, roll: 0.01 });
      assert.equal(out.tier, "Common");
      assert.equal(out.pity, pity + 1);
    }
  });
});

describe("pickBadge", () => {
  it("picks from the matching tier pool only", () => {
    for (let i = 0; i < 50; i++) {
      const badge = pickBadge(BADGES, "Legendary");
      assert.equal(badge.tier, "Legendary");
    }
  });
  it("is deterministic with an injected rng", () => {
    const pool = BADGES.filter((b) => b.tier === "Common");
    assert.equal(
      pickBadge(BADGES, "Common", () => 0),
      pool[0],
    );
    assert.equal(
      pickBadge(BADGES, "Common", () => 0.999999),
      pool.at(-1),
    );
  });
  it("badge table has two or more per tier", () => {
    for (const tier of ["Common", "Rare", "Legendary"]) {
      assert.ok(BADGES.filter((b) => b.tier === tier).length >= 2);
    }
  });
});

describe("pityRemaining", () => {
  it("counts down to the guarantee", () => {
    assert.equal(pityRemaining(0), PITY.rare);
    assert.equal(pityRemaining(7), 3);
    assert.equal(pityRemaining(10), 0);
    assert.equal(pityRemaining(25), 0);
  });
});

describe("parseInviteCode", () => {
  const id = "0123456789AB";
  it("parses a plain invite code", () => {
    assert.deepEqual(parseInviteCode(`tn-${id.toLowerCase()}`), {
      inviter: id,
      friend: null,
    });
  });
  it("parses a return code with friend id", () => {
    assert.deepEqual(parseInviteCode(`TN-${id}-${id}`), {
      inviter: id,
      friend: id,
    });
  });
  it("rejects malformed codes", () => {
    assert.equal(parseInviteCode("hello"), null);
    assert.equal(parseInviteCode("TN-123"), null);
    assert.equal(parseInviteCode("TN-" + "G".repeat(12)), null);
    assert.equal(parseInviteCode(""), null);
  });
});
