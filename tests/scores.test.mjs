import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { bestFor, recordGameScore, totalGames } from "../js/core/scores.js";

describe("game scores", () => {
  it("keeps the best score per game", () => {
    let scores = {};
    scores = recordGameScore(scores, "snake", 120);
    scores = recordGameScore(scores, "snake", 90);
    scores = recordGameScore(scores, "reaction", 240);
    assert.equal(bestFor(scores, "snake"), 120);
    assert.equal(bestFor(scores, "reaction"), 240);
    assert.equal(totalGames(scores), 2);
    assert.equal(bestFor(scores, "mines"), 0);
  });
});
