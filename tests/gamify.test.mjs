import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  MILESTONES,
  milestoneHit,
  nextMilestone,
} from "../js/core/milestones.js";
import { RANKS, rankFor } from "../js/core/ranks.js";
import { PET_STAGES, nextPetStage, petStage } from "../js/core/pet.js";
import {
  habitSuggestion,
  mvpCategory,
  recordCompletion,
} from "../js/core/stats.js";
import { autoPriority } from "../js/core/priority.js";

const TODAY = "2026-06-10"; // Wednesday

describe("milestones", () => {
  it("detects a crossed milestone", () => {
    assert.equal(milestoneHit(6, 7).days, 7);
    assert.equal(milestoneHit(29, 30).coins, 100);
    assert.equal(milestoneHit(7, 8), null);
    assert.equal(milestoneHit(0, 3), null);
  });
  it("next milestone", () => {
    assert.equal(nextMilestone(0).days, 7);
    assert.equal(nextMilestone(365), null);
    assert.equal(MILESTONES.length, 4);
  });
});

describe("ranks", () => {
  it("scales with level", () => {
    assert.equal(rankFor(1).title, RANKS[0].title);
    assert.equal(rankFor(10).title, "Reef Wrangler");
    assert.equal(rankFor(999).title, "Leviathan of Lists");
  });
});

describe("pet", () => {
  it("evolves with streak", () => {
    assert.equal(petStage(0).name, "Reef Egg");
    assert.equal(petStage(7).emoji, "🐠");
    assert.equal(petStage(400).name, "Leviathan");
    assert.equal(nextPetStage(0).minStreak, 3);
    assert.equal(nextPetStage(365), null);
    assert.ok(PET_STAGES.length >= 5);
  });
});

describe("stats", () => {
  const ledger = [
    { category: "🧺 Chore Goblin HQ", day: "2026-06-10" },
    { category: "🧺 Chore Goblin HQ", day: "2026-06-09" },
    { category: "🚀 Launch Lasagna", day: "2026-06-10" },
    { category: "🚀 Launch Lasagna", day: "2026-05-01" },
  ];
  it("mvpCategory counts the last 7 days", () => {
    assert.deepEqual(mvpCategory(ledger, TODAY), {
      category: "🧺 Chore Goblin HQ",
      count: 2,
    });
    assert.equal(mvpCategory([], TODAY), null);
  });
  it("habitSuggestion uses the same weekday", () => {
    const wed = [
      { category: "A", day: "2026-06-10" },
      { category: "A", day: "2026-06-03" },
      { category: "B", day: "2026-06-04" },
    ];
    assert.deepEqual(habitSuggestion(wed, TODAY), { category: "A", count: 2 });
  });
  it("recordCompletion caps the ledger", () => {
    let ledger = [];
    for (let i = 0; i < 2100; i++) {
      ledger = recordCompletion(ledger, "x", "2026-01-01");
    }
    assert.equal(ledger.length, 2000);
  });
});

describe("autoPriority", () => {
  it("maps urgent wording to high", () => {
    assert.equal(autoPriority("URGENT: fix the server"), "high");
    assert.equal(autoPriority("deadline today"), "high");
  });
  it("maps medium wording", () => {
    assert.equal(autoPriority("review the PR this week"), "medium");
  });
  it("defaults to none", () => {
    assert.equal(autoPriority("water the plants"), "none");
  });
});
