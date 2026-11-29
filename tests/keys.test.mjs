import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { moveIndex } from "../js/core/keys.js";

describe("moveIndex", () => {
  it("wraps around both ends", () => {
    assert.equal(moveIndex(0, -1, 5), 4);
    assert.equal(moveIndex(4, 1, 5), 0);
    assert.equal(moveIndex(2, 1, 5), 3);
    assert.equal(moveIndex(0, 1, 0), -1);
  });
});
