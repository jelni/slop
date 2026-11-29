import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dailyHoroscope, zodiacFor } from "../js/core/horoscope.js";
import { TAROT, drawCards, fortuneFor } from "../js/core/tarot.js";
import { pickChosenOne } from "../js/core/roulette.js";
import { performanceReview } from "../js/core/review.js";
import { filterCommercials, isMuted, toggleMuted } from "../js/core/ads.js";

describe("horoscope", () => {
  it("maps dates to signs", () => {
    assert.equal(zodiacFor(new Date(2026, 0, 15)), "Capricorn");
    assert.equal(zodiacFor(new Date(2026, 6, 15)), "Cancer");
    assert.equal(zodiacFor(new Date(2026, 7, 15)), "Leo");
    assert.equal(zodiacFor(new Date(2026, 11, 25)), "Capricorn");
  });
  it("is deterministic per day", () => {
    const a = dailyHoroscope(new Date(2026, 5, 10));
    const b = dailyHoroscope(new Date(2026, 5, 10));
    assert.deepEqual(a, b);
    assert.ok(a.text.length > 10);
  });
});

describe("tarot", () => {
  it("has 22 major arcana", () => {
    assert.equal(TAROT.length, 22);
  });
  it("draws without replacement", () => {
    const cards = drawCards(Math.random, 5);
    assert.equal(new Set(cards).size, 5);
  });
  it("fortunes exist for special cards and fallback otherwise", () => {
    assert.ok(fortuneFor("The Sun").includes("Ship"));
    assert.ok(fortuneFor("The Hermit").includes("due dates"));
  });
});

describe("roulette", () => {
  it("picks an open task", () => {
    const tasks = [
      { title: "a", done: true },
      { title: "b", done: false },
      { title: "c", done: false },
    ];
    for (let i = 0; i < 20; i++) {
      assert.ok(["b", "c"].includes(pickChosenOne(tasks).title));
    }
    assert.equal(pickChosenOne([{ title: "a", done: true }]), null);
  });
});

describe("performance review", () => {
  it("grades by completion rate and streak", () => {
    assert.equal(
      performanceReview({ shipped: 10, open: 0, streak: 10 }).grade,
      "S",
    );
    assert.equal(
      performanceReview({ shipped: 5, open: 5, streak: 0 }).grade,
      "B",
    );
    assert.equal(
      performanceReview({ shipped: 0, open: 10, streak: 0 }).grade,
      "D",
    );
    const r = performanceReview({ shipped: 3, open: 7, streak: 2 });
    assert.ok(r.text.includes("3 of 10"));
  });
});

describe("ad brand mute", () => {
  const ads = [{ brand: "Curd Radar" }, { brand: "Sumpbräu" }];
  it("toggles and filters", () => {
    let muted = toggleMuted([], "Curd Radar");
    assert.ok(isMuted(muted, "Curd Radar"));
    assert.deepEqual(
      filterCommercials(ads, muted).map((a) => a.brand),
      ["Sumpbräu"],
    );
    muted = toggleMuted(muted, "Curd Radar");
    assert.ok(!isMuted(muted, "Curd Radar"));
  });
  it("falls back when everything is muted", () => {
    const all = toggleMuted(toggleMuted([], "Curd Radar"), "Sumpbräu");
    assert.equal(filterCommercials(ads, all).length, 2);
  });
});
