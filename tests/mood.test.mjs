import test from "node:test";
import assert from "node:assert/strict";
import {
  MOODS,
  moodCorrelation,
  moodTrend,
  recordMood,
} from "../js/core/mood.js";

test("recordMood replaces same-day entry and caps", () => {
  let log = [];
  log = recordMood(log, MOODS[0], "2026-06-10");
  log = recordMood(log, MOODS[3], "2026-06-10");
  assert.equal(log.length, 1);
  assert.equal(log[0].mood, MOODS[3]);
  for (let i = 0; i < 400; i++) {
    log = recordMood(log, MOODS[i % 4], "2026-01-01", 370);
  }
  assert.ok(log.length <= 370);
});

test("moodTrend averages last N days", () => {
  const log = [
    { day: "2026-06-08", mood: MOODS[3] },
    { day: "2026-06-09", mood: MOODS[1] },
    { day: "2026-06-10", mood: MOODS[2] },
  ];
  assert.equal(moodTrend(log, 2), (2 + 3) / 2);
  assert.equal(moodTrend([]), null);
});

test("moodCorrelation is Pearson between mood and shipped-day", () => {
  const log = [
    { day: "2026-06-08", mood: MOODS[3] },
    { day: "2026-06-09", mood: MOODS[0] },
    { day: "2026-06-10", mood: MOODS[2] },
    { day: "2026-06-11", mood: MOODS[1] },
  ];
  const corr = moodCorrelation(log, ["2026-06-08", "2026-06-10", "2026-06-11"]);
  assert.ok(corr > 0 && corr <= 1);
  assert.equal(moodCorrelation(log.slice(0, 2), []), null);
  assert.equal(moodCorrelation([], []), null);
  assert.equal(moodCorrelation([{ day: "d", mood: "x" }], ["d"]), null);
});
