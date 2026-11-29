import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ACCENTS, RADII, SPEEDS, themeVars } from "../js/core/theme.js";

describe("themeVars", () => {
  it("maps indexes to css vars with wraparound", () => {
    const vars = themeVars({ accent: 1, radius: 0, speed: 3 });
    assert.equal(vars["--accent"], ACCENTS[1]);
    assert.equal(vars["--radius"], RADII[0] + "px");
    assert.equal(vars["--anim-speed"], String(SPEEDS[3]));
    assert.equal(
      themeVars({ accent: -1 })["--accent"],
      ACCENTS[ACCENTS.length - 1],
    );
  });
});
