import test from "node:test";
import assert from "node:assert/strict";
import {
  dependencyGraph,
  findCycle,
  renderGraph,
  topoOrder,
} from "../js/core/graph.js";
import {
  formatDuration,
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
