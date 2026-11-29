import test from "node:test";
import assert from "node:assert/strict";
import {
  MEETING_NOTE_TASK_LIMIT,
  agendaProgress,
  meetingElapsedLabel,
  notesToTasks,
} from "../js/core/meeting.js";

test("notesToTasks strips bullets and checkboxes", () => {
  const notes =
    "- [ ] Send invoice\n* call Dana\n- [x] book room\nplain line\n\n";
  assert.deepEqual(notesToTasks(notes), [
    "Send invoice",
    "call Dana",
    "book room",
    "plain line",
  ]);
  assert.deepEqual(notesToTasks(""), []);
  assert.deepEqual(notesToTasks(null), []);
});

test("notesToTasks caps the task count", () => {
  const notes = Array.from({ length: 100 }, (_, i) => "item " + i).join("\n");
  assert.equal(notesToTasks(notes).length, MEETING_NOTE_TASK_LIMIT);
});

test("agendaProgress is a clamped ratio", () => {
  assert.equal(agendaProgress(0, 0), 0);
  assert.equal(agendaProgress(1, 4), 0.25);
  assert.equal(agendaProgress(9, 4), 1);
  assert.equal(agendaProgress(-1, 4), 0);
});

test("meetingElapsedLabel formats minutes", () => {
  assert.equal(meetingElapsedLabel(null, 1000), "not started");
  assert.equal(meetingElapsedLabel(0, 0), "not started");
  assert.equal(meetingElapsedLabel(1000, 1000), "0 min elapsed");
  assert.equal(meetingElapsedLabel(1000, 1000 + 65 * 60000), "65 min elapsed");
});
