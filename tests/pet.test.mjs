import test from "node:test";
import assert from "node:assert/strict";
import {
  PET_ACTIONS,
  PET_CARE_MAX,
  PET_OUTFITS,
  careDecay,
  defaultPetCare,
  nextOutfitId,
  outfitFor,
  petCareAction,
  petDisplay,
  petMood,
  petStage,
} from "../js/core/pet.js";

test("defaultPetCare starts at 80 with no outfit", () => {
  const care = defaultPetCare("2026-01-01");
  assert.equal(care.fullness, 80);
  assert.equal(care.cleanliness, 80);
  assert.equal(care.happiness, 80);
  assert.equal(care.outfit, "none");
  assert.equal(care.day, "2026-01-01");
});

test("careDecay drops stats 10 per day and clamps at 0", () => {
  const care = defaultPetCare("2026-01-01");
  const decayed = careDecay(care, "2026-01-04");
  assert.equal(decayed.fullness, 50);
  assert.equal(decayed.cleanliness, 50);
  assert.equal(decayed.happiness, 50);
  assert.equal(decayed.day, "2026-01-04");
  const starved = careDecay(care, "2026-03-01");
  assert.equal(starved.fullness, 0);
  assert.equal(starved.cleanliness, 0);
  assert.equal(starved.happiness, 0);
});

test("careDecay same day keeps stats", () => {
  const care = defaultPetCare("2026-01-01");
  const same = careDecay(care, "2026-01-01");
  assert.equal(same.fullness, 80);
});

test("petCareAction feeds, grooms, plays and clamps at max", () => {
  const care = defaultPetCare("2026-01-01");
  const fed = petCareAction(care, "feed", "2026-01-01");
  assert.equal(fed.fullness, 100);
  assert.equal(fed.cleanliness, 80);
  const groomed = petCareAction(care, "groom", "2026-01-01");
  assert.equal(groomed.cleanliness, 100);
  const played = petCareAction(care, "play", "2026-01-01");
  assert.equal(played.happiness, 100);
});

test("petCareAction decays before applying and updates day", () => {
  const care = defaultPetCare("2026-01-01");
  const fed = petCareAction(care, "feed", "2026-01-03");
  assert.equal(fed.day, "2026-01-03");
  assert.equal(fed.fullness, 80 - 20 + PET_ACTIONS.feed.amount);
});

test("petCareAction with unknown action only decays", () => {
  const care = defaultPetCare("2026-01-01");
  const result = petCareAction(care, "dance", "2026-01-02");
  assert.equal(result.fullness, 70);
  assert.equal(result.day, "2026-01-02");
});

test("petMood thresholds", () => {
  assert.equal(
    petMood({ fullness: 90, cleanliness: 90, happiness: 90 }).key,
    "thriving",
  );
  assert.equal(
    petMood({ fullness: 60, cleanliness: 60, happiness: 60 }).key,
    "content",
  );
  assert.equal(
    petMood({ fullness: 10, cleanliness: 10, happiness: 10 }).key,
    "neglected",
  );
});

test("outfit cycling wraps around", () => {
  let id = "none";
  const seen = [id];
  for (let i = 0; i < PET_OUTFITS.length; i++) {
    id = nextOutfitId(id);
    seen.push(id);
  }
  assert.equal(seen[0], seen[seen.length - 1]);
  assert.equal(new Set(seen.slice(0, -1)).size, PET_OUTFITS.length);
});

test("outfitFor falls back to bare reef and petDisplay composes emoji", () => {
  assert.equal(outfitFor({ outfit: "crown" }).name, "Crown");
  assert.equal(outfitFor({ outfit: "nope" }).id, "none");
  const stage = petStage(0);
  assert.equal(petDisplay({ outfit: "none" }, stage), stage.emoji);
  assert.equal(petDisplay({ outfit: "bow" }, stage), stage.emoji + " 🎀");
  assert.ok(PET_CARE_MAX === 100);
});
