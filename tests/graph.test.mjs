import test, { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  breakCycles,
  dependencyGraph,
  nextActionable,
  findCycle,
  renderGraph,
  suggestBlockers,
  topoOrder,
} from "../js/core/graph.js";
import {
  formatDuration,
  readingTimeMinutes,
  liveTimeMs,
  startTimer,
  stopTimer,
  timeReport,
} from "../js/core/time.js";

const tasks = [
  { id: "a", title: "Ship API", done: false, blocks: [] },
  { id: "b", title: "Write docs", done: false, blocks: ["a"] },
  { id: "c", title: "Release", done: false, blocks: ["a", "b"] },
  { id: "d", title: "Old", done: true, blocks: [] },
];

test("dependencyGraph builds nodes and edges, ignoring unknown and self ids", () => {
  const graph = dependencyGraph([
    ...tasks,
    { id: "e", title: "Ghost", done: false, blocks: ["nope", "e"] },
  ]);
  assert.equal(graph.edges.length, 3);
  assert.deepEqual(graph.nodes.find((n) => n.id === "e").blockedBy, []);
  assert.deepEqual(graph.nodes.find((n) => n.id === "c").blockedBy.sort(), [
    "a",
    "b",
  ]);
});

test("findCycle detects a cycle and returns its members", () => {
  const cyclic = [
    { id: "x", title: "X", blocks: ["y"] },
    { id: "y", title: "Y", blocks: ["x"] },
  ];
  assert.ok(findCycle(cyclic));
  assert.equal(findCycle(tasks), null);
  assert.equal(findCycle([]), null);
});

test("topoOrder puts blockers before dependents, done tasks excluded, cycles appended", () => {
  const order = topoOrder(tasks);
  assert.ok(order.indexOf("a") < order.indexOf("b"));
  assert.ok(order.indexOf("b") < order.indexOf("c"));
  assert.ok(!order.includes("d"));
  const cyclic = topoOrder([
    { id: "x", title: "X", blocks: ["y"] },
    { id: "y", title: "Y", blocks: ["x"] },
    { id: "z", title: "Z", blocks: [] },
  ]);
  assert.equal(cyclic.length, 3);
  assert.equal(cyclic[0], "z");
});

test("renderGraph summarizes edges and blockers", () => {
  const text = renderGraph(tasks);
  assert.ok(text.includes("3 open task(s), 3 dependency edge(s)"));
  assert.ok(text.includes("Write docs  ←  blocked by: ○ Ship API"));
  assert.ok(
    renderGraph([{ id: "solo", title: "Solo", blocks: [] }]).includes(
      "No dependencies",
    ),
  );
  const cyclicText = renderGraph([
    { id: "x", title: "X", blocks: ["y"] },
    { id: "y", title: "Y", blocks: ["x"] },
  ]);
  assert.ok(cyclicText.includes("cycle detected"));
});

test("formatDuration renders h/m/s", () => {
  assert.equal(formatDuration(0), "0s");
  assert.equal(formatDuration(30_000), "30s");
  assert.equal(formatDuration(65_000), "1m 05s");
  assert.equal(formatDuration(3_600_000 + 5 * 60_000), "1h 05m");
  assert.equal(formatDuration(-5), "0s");
});

test("startTimer/stopTimer accumulate timeMs", () => {
  let task = { id: "a", title: "T" };
  task = startTimer(task, 1000);
  assert.equal(task.timerStarted, 1000);
  assert.equal(startTimer(task, 2000).timerStarted, 1000);
  task = stopTimer(task, 61_000);
  assert.equal(task.timeMs, 60_000);
  assert.equal(task.timerStarted, undefined);
  assert.equal(stopTimer(task, 99_000).timeMs, 60_000);
});

test("liveTimeMs includes running segment", () => {
  const task = { id: "a", timeMs: 1000, timerStarted: 5000 };
  assert.equal(liveTimeMs(task, 8000), 4000);
  assert.equal(liveTimeMs({ id: "b" }, 8000), 0);
});

test("timeReport sorts by time and totals", () => {
  const report = timeReport(
    [
      { id: "a", title: "A", timeMs: 5000 },
      { id: "b", title: "B", timeMs: 60_000, timerStarted: 100_000 },
      { id: "c", title: "C" },
    ],
    110_000,
  );
  assert.equal(report.rows.length, 2);
  assert.equal(report.rows[0].id, "b");
  assert.equal(report.rows[0].ms, 70_000);
  assert.equal(report.totalMs, 75_000);
  assert.equal(report.running, 1);
});

describe("nextActionable", () => {
  const today = "2026-06-10";
  it("skips done, snoozed and blocked tasks, picks earliest due then priority", () => {
    const list = [
      { id: "done", title: "Done", done: true },
      { id: "snoozed", title: "Snoozed", snoozedUntil: "2026-06-11" },
      { id: "blocked", title: "Blocked", blocks: ["later"] },
      { id: "later", title: "Blocker", due: "2026-06-20", priority: "high" },
      { id: "urgent", title: "Urgent", due: "2026-06-10", priority: "low" },
      { id: "nodate", title: "No date", priority: "high" },
    ];
    assert.equal(nextActionable(list, today).id, "urgent");
  });
  it("falls back to priority when no dues", () => {
    const list = [
      { id: "a", title: "A", priority: "none" },
      { id: "b", title: "B", priority: "high" },
    ];
    assert.equal(nextActionable(list, today).id, "b");
  });
  it("returns null when everything is blocked or done", () => {
    assert.equal(
      nextActionable(
        [
          { id: "x", blocks: ["y"] },
          { id: "y", blocks: ["x"] },
        ],
        today,
      ),
      null,
    );
    assert.equal(nextActionable([], today), null);
    assert.equal(nextActionable(null, today), null);
  });
});

describe("readingTimeMinutes", () => {
  it("estimates minutes at 200 wpm with a 1-minute floor", () => {
    assert.equal(readingTimeMinutes(""), 0);
    assert.equal(readingTimeMinutes("one two three"), 1);
    assert.equal(readingTimeMinutes("word ".repeat(200)), 1);
    assert.equal(readingTimeMinutes("word ".repeat(201)), 2);
    assert.equal(readingTimeMinutes("word ".repeat(400), 100), 4);
  });
});

describe("suggestBlockers", () => {
  it("finds open tasks sharing long words, ranked by hits", () => {
    const tasks = [
      { id: "a", title: "Deploy the reef backend", done: false },
      { id: "b", title: "Backend monitoring dashboard", done: false },
      { id: "c", title: "Backend done thing", done: true },
      { id: "d", title: "Buy milk", done: false },
    ];
    const hits = suggestBlockers("Backend rollout plan", tasks);
    assert.deepEqual(
      hits.map((t) => t.id),
      ["a", "b"],
    );
    assert.deepEqual(suggestBlockers("zzz qqq", tasks), []);
    assert.deepEqual(suggestBlockers("", tasks), []);
    assert.deepEqual(suggestBlockers("anything", null), []);
  });
});

describe("breakCycles", () => {
  it("removes edges until no cycle remains", () => {
    const cyclic = [
      { id: "x", title: "X", blocks: ["y"] },
      { id: "y", title: "Y", blocks: ["x"] },
      { id: "z", title: "Z", blocks: ["x"] },
    ];
    const fixed = breakCycles(cyclic);
    assert.equal(findCycle(fixed), null);
    // z still blocked by x, one x/y edge removed
    assert.equal(fixed.find((t) => t.id === "z").blocks.length, 1);
    const totalEdges = fixed.reduce((sum, t) => sum + t.blocks.length, 0);
    assert.equal(totalEdges, 2); // 3 original edges minus the one breaking the cycle
  });
  it("leaves acyclic boards untouched", () => {
    const ok = [
      { id: "a", blocks: [] },
      { id: "b", blocks: ["a"] },
    ];
    const fixed = breakCycles(ok);
    assert.equal(findCycle(fixed), null);
    assert.deepEqual(fixed.find((t) => t.id === "b").blocks, ["a"]);
  });
  it("handles empty input", () => {
    assert.deepEqual(breakCycles([]), []);
    assert.deepEqual(breakCycles(null), []);
  });
});
