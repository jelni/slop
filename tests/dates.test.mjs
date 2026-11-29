import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { monthPlus, dateOffset, dayPlus, localDay } from "../js/core/dates.js";

describe("localDay", () => {
  it("returns an ISO-like YYYY-MM-DD string", () => {
    assert.match(localDay(), /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(localDay(new Date("2026-03-05T23:30:00")), "2026-03-05");
  });
});

describe("dayPlus", () => {
  it("adds days within a month", () => {
    assert.equal(dayPlus("2026-03-05", 1), "2026-03-06");
  });
  it("crosses month boundaries", () => {
    assert.equal(dayPlus("2026-01-31", 1), "2026-02-01");
    assert.equal(dayPlus("2026-03-01", -1), "2026-02-28");
  });
  it("crosses year boundaries", () => {
    assert.equal(dayPlus("2026-12-31", 1), "2027-01-01");
    assert.equal(dayPlus("2028-03-01", -1), "2028-02-29");
  });
});

describe("dateOffset", () => {
  it("offsets from a given date", () => {
    const from = new Date("2026-06-15T10:00:00");
    assert.equal(dateOffset(0, from), "2026-06-15");
    assert.equal(dateOffset(1, from), "2026-06-16");
    assert.equal(dateOffset(-7, from), "2026-06-08");
  });
});

describe("monthPlus", () => {
  it("adds months and clamps the day", () => {
    assert.equal(monthPlus("2026-06-10", 1), "2026-07-10");
    assert.equal(monthPlus("2026-01-31", 1), "2026-02-28");
    assert.equal(monthPlus("2024-01-31", 1), "2024-02-29");
    assert.equal(monthPlus("2026-12-15", 1), "2027-01-15");
    assert.equal(monthPlus("2026-06-10", -1), "2026-05-10");
    assert.equal(monthPlus("2026-06-10", 0), "2026-06-10");
  });
});
