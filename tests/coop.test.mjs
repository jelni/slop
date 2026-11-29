import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  castVote,
  decodeSnapshot,
  encodeSnapshot,
  makePoll,
  mergeMessages,
  randomStamp,
  tallyVotes,
} from "../js/core/coop.js";

describe("snapshot encoding", () => {
  it("round-trips unicode payloads", () => {
    const payload = { tasks: [{ title: "Feed the 🐬 séance" }], turn: 3 };
    assert.deepEqual(decodeSnapshot(encodeSnapshot(payload)), payload);
  });
});

describe("mergeMessages", () => {
  it("dedupes and caps", () => {
    const local = [{ from: "a", text: "hi", at: "1" }];
    const remote = [
      { from: "a", text: "hi", at: "1" },
      { from: "b", text: "yo", at: "2" },
    ];
    const merged = mergeMessages(local, remote, 2);
    assert.equal(merged.length, 2);
    assert.equal(merged[1].text, "yo");
  });
});

describe("polls", () => {
  it("tallies votes with one vote per voter", () => {
    let message = makePoll("Ship it?", ["yes", "no"], "dana");
    message = castVote(message, "dana", "yes");
    message = castVote(message, "sam", "yes");
    message = castVote(message, "sam", "no"); // changes vote
    assert.deepEqual(tallyVotes(message), { yes: 1, no: 1 });
    const invalid = castVote(message, "kim", "maybe");
    assert.equal(invalid, message);
  });
});

describe("randomStamp", () => {
  it("is deterministic with a seeded rand", () => {
    assert.equal(
      randomStamp(() => 0),
      "🎉",
    );
    assert.equal(
      randomStamp(() => 0.999),
      "🚨",
    );
  });
});
