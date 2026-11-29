import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildWebhookPayload,
  validateWebhookUrl,
} from "../js/core/webhooks.js";
import { DEFAULT_FLAGS, isEnabled, toggleFlag } from "../js/core/flags.js";

describe("validateWebhookUrl", () => {
  it("accepts https URLs", () => {
    const out = validateWebhookUrl("https://example.com/hook");
    assert.ok(out.ok);
    assert.equal(out.url, "https://example.com/hook");
  });
  it("rejects http and credentialed URLs", () => {
    assert.ok(!validateWebhookUrl("http://example.com").ok);
    assert.ok(!validateWebhookUrl("https://user:pass@example.com").ok);
    assert.ok(!validateWebhookUrl("not a url").ok);
    assert.ok(!validateWebhookUrl("").ok);
  });
});

describe("buildWebhookPayload", () => {
  it("shapes the event payload", () => {
    const payload = buildWebhookPayload(
      "complete",
      {
        id: "t1",
        title: "Ship",
        done: true,
        category: "🚀",
        due: "2026-06-10",
        priority: "high",
        tags: ["work"],
      },
      "2026-06-10T12:00:00.000Z",
    );
    assert.equal(payload.event, "complete");
    assert.equal(payload.at, "2026-06-10T12:00:00.000Z");
    assert.deepEqual(payload.task, {
      id: "t1",
      title: "Ship",
      done: true,
      category: "🚀",
      due: "2026-06-10",
      priority: "high",
      tags: ["work"],
    });
  });
  it("defaults missing fields", () => {
    const payload = buildWebhookPayload("add", { id: "t2", title: "X" }, "t");
    assert.equal(payload.task.done, false);
    assert.equal(payload.task.due, null);
    assert.equal(payload.task.priority, "none");
    assert.deepEqual(payload.task.tags, []);
  });
});

describe("feature flags", () => {
  it("defaults are on", () => {
    assert.ok(isEnabled(undefined, "ads"));
    assert.ok(isEnabled({}, "confetti"));
  });
  it("toggleFlag flips and persists other flags", () => {
    const next = toggleFlag(DEFAULT_FLAGS, "ads");
    assert.ok(!isEnabled(next, "ads"));
    assert.ok(isEnabled(next, "confetti"));
    const back = toggleFlag(next, "ads");
    assert.ok(isEnabled(back, "ads"));
  });
  it("unknown flags default to off", () => {
    assert.ok(!isEnabled({}, "nope"));
  });
});
