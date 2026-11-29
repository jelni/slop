import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  bucketDistribution,
  completionTrend,
  hourHistogram,
  pacePrediction,
  weekdayHistogram,
} from "../js/core/stats.js";

const TODAY = "2026-06-10"; // Wednesday
const BUCKETS = [{ name: "A" }, { name: "B" }];

describe("stats", () => {
  it("bucketDistribution counts per bucket", () => {
    const tasks = [
      { category: "A" },
      { category: "A" },
      { category: "B" },
      { category: "unknown" },
    ];
    assert.deepEqual(bucketDistribution(tasks, BUCKETS), [
      { name: "A", count: 2 },
      { name: "B", count: 1 },
      { name: "unknown", count: 1 },
    ]);
  });
  it("weekdayHistogram buckets by weekday", () => {
    const counts = weekdayHistogram(["2026-06-10", "2026-06-10", "2026-06-06"]);
    assert.equal(counts[3], 2); // Wednesday
    assert.equal(counts[6], 1); // Saturday
  });
  it("hourHistogram buckets activity by hour", () => {
    const counts = hourHistogram([
      { at: "2026-06-10T09:15:00.000Z" },
      { at: "2026-06-10T21:00:00.000Z" },
    ]);
    assert.equal(
      counts.reduce((a, b) => a + b, 0),
      2,
    );
  });
  it("completionTrend marks done days", () => {
    const trend = completionTrend([TODAY, "2026-06-08"], 3, TODAY);
    assert.deepEqual(
      trend.map((t) => t.count),
      [1, 0, 1],
    );
  });
  it("pacePrediction estimates days left", () => {
    const pred = pacePrediction(
      [{ done: false }, { done: false }, { done: true }],
      ["2026-06-09", TODAY],
      TODAY,
    );
    assert.ok(pred);
    assert.equal(pred.perDay, 1);
    assert.equal(pred.daysLeft, 2);
    assert.equal(pacePrediction([{ done: true }], [TODAY], TODAY), null);
  });
});
