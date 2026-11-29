import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildDeck,
  cardLabel,
  compareGuess,
  shuffleDeck,
} from "../js/core/cards.js";
import { SENTENCES, accuracy, pickSentence, wpm } from "../js/core/typing.js";

describe("cards", () => {
  it("builds a 52-card deck", () => {
    assert.equal(buildDeck().length, 52);
  });
  it("shuffle preserves the deck", () => {
    const deck = buildDeck();
    assert.deepEqual(
      [...shuffleDeck(deck, () => 0)]
        .sort((a, b) => a.value - b.value)
        .map((c) => c.value),
      [...deck].map((c) => c.value).sort((a, b) => a - b),
    );
  });
  it("compareGuess", () => {
    const five = { value: 5 };
    const nine = { value: 9 };
    assert.ok(compareGuess(five, nine, "higher"));
    assert.ok(!compareGuess(nine, five, "higher"));
    assert.ok(compareGuess(nine, five, "lower"));
    assert.ok(compareGuess(five, five, "equal"));
  });
  it("cardLabel", () => {
    assert.equal(cardLabel({ rank: "Q", suit: "♥" }), "Q♥");
  });
});

describe("typing", () => {
  it("wpm math", () => {
    assert.equal(wpm("a".repeat(300), 60000), 60);
    assert.equal(wpm("abc", 0), 0);
  });
  it("accuracy", () => {
    assert.equal(accuracy("hello", "hello"), 100);
    assert.equal(accuracy("hello", "hallo"), 80);
    assert.equal(accuracy("", "x"), 0);
  });
  it("sentence pool", () => {
    assert.ok(SENTENCES.length >= 3);
    assert.ok(SENTENCES.includes(pickSentence(() => 0)));
  });
});
