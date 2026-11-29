import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { QUESTIONS, pickQuestions } from "../js/core/trivia.js";
import { BOSS_MIN_SUBTASKS, bossState } from "../js/core/boss.js";
import { AD_PACES, adDelayMs, paceByIndex } from "../js/core/ads.js";

describe("trivia", () => {
  it("has questions with valid answer indexes", () => {
    assert.ok(QUESTIONS.length >= 5);
    for (const q of QUESTIONS) {
      assert.ok(q.options.length >= 2);
      assert.ok(q.answer >= 0 && q.answer < q.options.length);
    }
  });
  it("pickQuestions returns the requested count without repeats", () => {
    const picked = pickQuestions(QUESTIONS, Math.random, 5);
    assert.equal(picked.length, 5);
    assert.equal(new Set(picked.map((q) => q.q)).size, 5);
  });
  it("pickQuestions caps at pool size and is deterministic with rng", () => {
    const picked = pickQuestions(QUESTIONS, () => 0, 99);
    assert.equal(picked.length, QUESTIONS.length);
  });
});

describe("bossState", () => {
  const sub = (done) => ({ done });
  it("only tasks with enough subtasks are bosses", () => {
    assert.equal(
      bossState({ subtasks: [sub(false), sub(false)] }).isBoss,
      false,
    );
    assert.equal(
      bossState({ subtasks: [sub(false), sub(false), sub(true)] }).isBoss,
      BOSS_MIN_SUBTASKS === 3,
    );
  });
  it("tracks hp as remaining subtasks", () => {
    const state = bossState({
      subtasks: [sub(true), sub(false), sub(false), sub(false)],
    });
    assert.deepEqual(state, { isBoss: true, hp: 3, max: 4, defeated: false });
  });
  it("is defeated when all subtasks are done", () => {
    const state = bossState({
      subtasks: [sub(true), sub(true), sub(true)],
    });
    assert.equal(state.defeated, true);
    assert.equal(state.hp, 0);
  });
  it("handles missing subtasks", () => {
    assert.deepEqual(bossState({}), {
      isBoss: false,
      hp: 0,
      max: 0,
      defeated: false,
    });
  });
});

describe("ad pace", () => {
  it("clamps the index into range", () => {
    assert.equal(paceByIndex(-5).id, "calm");
    assert.equal(paceByIndex(99).id, "heavy");
    assert.equal(paceByIndex(1).id, "normal");
  });
  it("faster pace means shorter delay, with a floor", () => {
    const normal = adDelayMs(1600, 1);
    assert.equal(normal, 1600);
    assert.ok(adDelayMs(1600, 2.5) < normal);
    assert.ok(adDelayMs(1600, 0.4) > normal);
    assert.equal(adDelayMs(10, 2.5), 50);
  });
  it("exposes three paces", () => {
    assert.deepEqual(
      AD_PACES.map((p) => p.id),
      ["calm", "normal", "heavy"],
    );
  });
});
