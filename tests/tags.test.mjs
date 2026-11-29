import test from "node:test";
import assert from "node:assert/strict";
import { tagCounts, tagQuery, untaggedCount } from "../js/core/tags.js";

const tasks = [
  { id: "a", tags: ["work", "deep"] },
  { id: "b", tags: ["work"] },
  { id: "c", tags: [] },
  { id: "d" },
  { id: "e", tags: ["home", "deep"] },
];

test("tagCounts counts and sorts by count then name", () => {
  const counts = tagCounts(tasks);
  assert.deepEqual(
    counts.map((entry) => entry.tag),
    ["deep", "work", "home"],
  );
  assert.equal(counts[0].count, 2);
  assert.deepEqual(tagCounts([]), []);
  assert.deepEqual(tagCounts(null), []);
});

test("tagQuery builds a search operator", () => {
  assert.equal(tagQuery("work"), "tag:work");
});

test("untaggedCount counts tasks without tags", () => {
  assert.equal(untaggedCount(tasks), 2);
  assert.equal(untaggedCount([]), 0);
});
