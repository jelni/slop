import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseIcs } from "../js/core/ics.js";

const ICS = [
  "BEGIN:VCALENDAR",
  "BEGIN:VEVENT",
  "SUMMARY:Dentist\\, bring courage",
  "DTSTART;VALUE=DATE:20260701",
  "END:VEVENT",
  "BEGIN:VEVENT",
  "SUMMARY:Standup",
  "DTSTART:20260615T090000Z",
  "RRULE:FREQ=DAILY;INTERVAL=1",
  "END:VEVENT",
  "BEGIN:VEVENT",
  "SUMMARY:Weekly review",
  "DTSTART:20260612",
  "RRULE:FREQ=WEEKLY",
  "END:VEVENT",
  "END:VCALENDAR",
].join("\r\n");

describe("parseIcs", () => {
  it("parses events with dates and recurrence", () => {
    const events = parseIcs(ICS);
    assert.equal(events.length, 3);
    assert.deepEqual(events[0], {
      title: "Dentist, bring courage",
      due: "2026-07-01",
      repeat: "none",
    });
    assert.equal(events[1].repeat, "daily");
    assert.equal(events[1].due, "2026-06-15");
    assert.equal(events[2].repeat, "weekly");
  });
  it("unfolds folded lines and skips invalid events", () => {
    const folded =
      "BEGIN:VEVENT\nSUMMARY:A very long title that is fol\n ded\nDTSTART:20260101\nEND:VEVENT";
    const events = parseIcs(folded);
    assert.equal(events[0].title, "A very long title that is folded");
    assert.deepEqual(parseIcs("BEGIN:VEVENT\nEND:VEVENT"), []);
  });
});
