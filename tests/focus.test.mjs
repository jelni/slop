import test from "node:test";
import assert from "node:assert/strict";
import {
  FOCUS_PRESETS,
  focusLabel,
  focusProgress,
  focusTick,
  formatClock,
  newFocusState,
  presetById,
} from "../js/core/focus.js";

test("newFocusState starts paused on work phase", () => {
  const state = newFocusState("pomodoro");
  assert.equal(state.phase, "work");
  assert.equal(state.remaining, 25 * 60);
  assert.equal(state.running, false);
  assert.equal(state.cycles, 0);
});

test("presetById falls back to pomodoro", () => {
  assert.equal(presetById("nope").id, "pomodoro");
  assert.equal(presetById("deep").work, 50 * 60);
  assert.ok(FOCUS_PRESETS.length >= 3);
});

test("focusTick does nothing when paused", () => {
  const state = newFocusState("pomodoro");
  const result = focusTick(state);
  assert.equal(result.event, null);
  assert.equal(result.state.remaining, 25 * 60);
});

test("focusTick counts down while running", () => {
  const state = { ...newFocusState("sprint"), running: true };
  const result = focusTick(state);
  assert.equal(result.event, null);
  assert.equal(result.state.remaining, 15 * 60 - 1);
});

test("focusTick switches work to break at zero and counts a cycle", () => {
  const state = {
    ...newFocusState("sprint"),
    running: true,
    remaining: 1,
  };
  const result = focusTick(state);
  assert.equal(result.event, "break");
  assert.equal(result.state.phase, "break");
  assert.equal(result.state.remaining, 3 * 60);
  assert.equal(result.state.cycles, 1);
});

test("focusTick switches break back to work without extra cycle", () => {
  const state = {
    ...newFocusState("sprint"),
    phase: "break",
    running: true,
    remaining: 1,
    cycles: 2,
  };
  const result = focusTick(state);
  assert.equal(result.event, "work");
  assert.equal(result.state.phase, "work");
  assert.equal(result.state.remaining, 15 * 60);
  assert.equal(result.state.cycles, 2);
});

test("formatClock pads minutes and seconds", () => {
  assert.equal(formatClock(0), "00:00");
  assert.equal(formatClock(59), "00:59");
  assert.equal(formatClock(25 * 60), "25:00");
  assert.equal(formatClock(3600 + 61), "61:01");
});

test("focusProgress goes 0 to 1 within the phase", () => {
  const start = newFocusState("pomodoro");
  assert.equal(focusProgress(start), 0);
  const mid = { ...start, remaining: 12.5 * 60 };
  assert.equal(focusProgress(mid), 0.5);
  const end = { ...start, remaining: 0 };
  assert.equal(focusProgress(end), 1);
});

test("focusLabel names the phase and clock", () => {
  assert.equal(focusLabel(newFocusState("pomodoro")), "Focus · 25:00");
  const onBreak = {
    ...newFocusState("pomodoro"),
    phase: "break",
    remaining: 300,
  };
  assert.equal(focusLabel(onBreak), "Break · 05:00");
});
