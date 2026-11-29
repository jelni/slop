import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LOCALES, STRINGS, nextLocale, t } from "../js/core/i18n.js";
import { hashPin, pinMatches, validPin } from "../js/core/pin.js";
import {
  REACTIONS,
  reactionSummary,
  toggleReaction,
} from "../js/core/reactions.js";
import { splitTitle } from "../js/core/split.js";

describe("i18n", () => {
  it("has en and de with matching keys", () => {
    assert.deepEqual(LOCALES, ["en", "de"]);
    assert.deepEqual(
      Object.keys(STRINGS.de).sort(),
      Object.keys(STRINGS.en).sort(),
    );
  });
  it("translates and falls back", () => {
    assert.equal(t("de", "add.button"), "+ Aufgabe hinzufügen");
    assert.equal(t("en", "add.button"), "+ Add task");
    assert.equal(t("fr", "add.button"), STRINGS.en["add.button"]);
    assert.equal(t("en", "missing.key"), "missing.key");
  });
  it("cycles locales", () => {
    assert.equal(nextLocale("en"), "de");
    assert.equal(nextLocale("de"), "en");
  });
});

describe("pin", () => {
  it("validates 4-8 digits", () => {
    assert.ok(validPin("1234"));
    assert.ok(validPin("12345678"));
    assert.ok(!validPin("123"));
    assert.ok(!validPin("123456789"));
    assert.ok(!validPin("abcd"));
  });
  it("hashes deterministically and matches", () => {
    const hash = hashPin("4321");
    assert.ok(pinMatches("4321", hash));
    assert.ok(!pinMatches("4322", hash));
    assert.ok(!pinMatches("4321", ""));
  });
});

describe("reactions", () => {
  it("toggles on and off", () => {
    let task = {};
    task.reactions = toggleReaction(task, "🐬");
    assert.deepEqual(task.reactions, { "🐬": 1 });
    task.reactions = toggleReaction(task, "🐬");
    assert.deepEqual(task.reactions, {});
  });
  it("summarizes with counts", () => {
    assert.equal(reactionSummary({ "🔥": 3, "👍": 1 }), "🔥3 👍");
    assert.equal(reactionSummary({}), "");
    assert.ok(REACTIONS.length >= 4);
  });
});

describe("splitTitle", () => {
  it("splits on and/then/comma", () => {
    assert.deepEqual(splitTitle("Buy milk and eggs"), ["Buy milk", "eggs"]);
    assert.deepEqual(splitTitle("Ship it, then celebrate"), [
      "Ship it",
      "celebrate",
    ]);
    assert.equal(splitTitle("just one thing"), null);
  });
});
