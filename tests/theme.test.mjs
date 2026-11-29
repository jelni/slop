import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ACCENTS,
  accentForHour,
  RADII,
  SPEEDS,
  boardThemeId,
  deleteBoardTheme,
  loadBoardTheme,
  normalizeHexColor,
  saveBoardTheme,
  themeVars,
} from "../js/core/theme.js";
import {
  DEFAULT_FLAGS,
  WIDGET_FLAGS,
  isEnabled,
  toggleFlag,
} from "../js/core/flags.js";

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

  it("prefers a valid custom accent over the palette", () => {
    assert.equal(
      themeVars({ accent: 0, accentCustom: "#123456" })["--accent"],
      "#123456",
    );
    assert.equal(
      themeVars({ accent: 0, accentCustom: "nope" })["--accent"],
      ACCENTS[0],
    );
  });
});

describe("normalizeHexColor", () => {
  it("accepts 6-digit and 3-digit hex, rejects the rest", () => {
    assert.equal(normalizeHexColor("#FF8800"), "#ff8800");
    assert.equal(normalizeHexColor(" #f80 "), "#ff8800");
    assert.equal(normalizeHexColor("#abc"), "#aabbcc");
    assert.equal(normalizeHexColor("ff8800"), null);
    assert.equal(normalizeHexColor("#ff88"), null);
    assert.equal(normalizeHexColor("#gggggg"), null);
    assert.equal(normalizeHexColor(""), null);
    assert.equal(normalizeHexColor(null), null);
    assert.equal(normalizeHexColor(42), null);
  });
});

describe("board themes", () => {
  it("saves, loads and deletes per-board themes with solo fallback", () => {
    assert.equal(boardThemeId(""), "solo");
    assert.equal(boardThemeId("reef-42"), "reef-42");
    let themes = {};
    themes = saveBoardTheme(themes, "", { accent: 2 });
    assert.deepEqual(loadBoardTheme(themes, ""), { accent: 2 });
    assert.equal(loadBoardTheme(themes, "other"), null);
    themes = saveBoardTheme(themes, "reef-42", { accent: 3, radius: 1 });
    assert.deepEqual(loadBoardTheme(themes, "reef-42"), {
      accent: 3,
      radius: 1,
    });
    themes = deleteBoardTheme(themes, "");
    assert.equal(loadBoardTheme(themes, ""), null);
    assert.ok(loadBoardTheme(themes, "reef-42"));
  });
});

describe("widget flags", () => {
  it("default on and toggle cleanly", () => {
    for (const widget of WIDGET_FLAGS) {
      assert.equal(isEnabled(DEFAULT_FLAGS, widget.flag), true, widget.flag);
      const off = toggleFlag(DEFAULT_FLAGS, widget.flag);
      assert.equal(isEnabled(off, widget.flag), false);
      assert.equal(isEnabled(toggleFlag(off, widget.flag), widget.flag), true);
    }
  });
});

describe("accentForHour", () => {
  it("maps the day to accent indexes", () => {
    assert.equal(accentForHour(0), 3);
    assert.equal(accentForHour(5), 3);
    assert.equal(accentForHour(6), 0);
    assert.equal(accentForHour(11), 0);
    assert.equal(accentForHour(12), 2);
    assert.equal(accentForHour(17), 2);
    assert.equal(accentForHour(18), 1);
    assert.equal(accentForHour(23), 1);
    assert.equal(accentForHour(24), 3);
    assert.equal(accentForHour(-1), 1);
  });
});
