import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  GRID_SIZE,
  addRandomTile,
  canMove,
  moveGrid,
  newGrid,
  slideLine,
} from "../js/core/twenty48.js";
import {
  canPrestige,
  prestigeReward,
  PRESTIGE_LEVEL,
} from "../js/core/prestige.js";
import { mergeTasks } from "../js/core/merge.js";

describe("slideLine", () => {
  it("slides and merges", () => {
    assert.deepEqual(slideLine([2, 2, 4, 0]), {
      line: [4, 4, 0, 0],
      gained: 4,
      moved: true,
    });
    assert.deepEqual(slideLine([2, 0, 2, 2]), {
      line: [4, 2, 0, 0],
      gained: 4,
      moved: true,
    });
    assert.deepEqual(slideLine([2, 4, 8, 16]), {
      line: [2, 4, 8, 16],
      gained: 0,
      moved: false,
    });
  });
  it("does not double-merge", () => {
    assert.deepEqual(slideLine([4, 4, 4, 0]).line, [8, 4, 0, 0]);
  });
});

describe("moveGrid", () => {
  const g = (rows) => rows.flat();
  it("moves left", () => {
    const out = moveGrid(
      g([
        [2, 0, 2, 0],
        [0, 0, 0, 0],
        [4, 4, 0, 0],
        [0, 2, 0, 2],
      ]),
      "left",
      GRID_SIZE,
    );
    assert.deepEqual(out.grid.slice(0, 4), [4, 0, 0, 0]);
    assert.deepEqual(out.grid.slice(8, 12), [8, 0, 0, 0]);
    assert.deepEqual(out.grid.slice(12, 16), [4, 0, 0, 0]);
    assert.equal(out.gained, 16);
    assert.ok(out.moved);
  });
  it("moves right", () => {
    const out = moveGrid(
      g([
        [2, 0, 2, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
      ]),
      "right",
      GRID_SIZE,
    );
    assert.deepEqual(out.grid.slice(0, 4), [0, 0, 0, 4]);
  });
  it("moves up and down", () => {
    const grid = g([
      [2, 0, 0, 0],
      [2, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]);
    assert.deepEqual(
      moveGrid(grid, "up", GRID_SIZE).grid.slice(0, 4),
      [4, 0, 0, 0],
    );
    assert.deepEqual(
      moveGrid(grid, "down", GRID_SIZE).grid.slice(12, 16),
      [4, 0, 0, 0],
    );
  });
  it("reports moved=false when nothing changes", () => {
    const grid = g([
      [2, 4, 8, 16],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]);
    assert.equal(moveGrid(grid, "left", GRID_SIZE).moved, false);
  });
});

describe("addRandomTile / canMove", () => {
  it("adds exactly one tile to an empty cell", () => {
    const grid = addRandomTile(newGrid(), () => 0.5);
    assert.equal(grid.filter((v) => v !== 0).length, 1);
    assert.ok(grid.includes(2) || grid.includes(4));
  });
  it("does not modify a full grid", () => {
    const full = Array(16).fill(2);
    assert.deepEqual(
      addRandomTile(full, () => 0),
      full,
    );
  });
  it("canMove detects stuck grids", () => {
    const stuck = [];
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) stuck.push((r + c) % 2 ? 2 : 4);
    assert.equal(canMove(stuck, GRID_SIZE), false);
    assert.equal(canMove(newGrid(), GRID_SIZE), true);
  });
});

describe("prestige", () => {
  it("unlocks at level 10", () => {
    assert.equal(PRESTIGE_LEVEL, 10);
    assert.ok(!canPrestige(9));
    assert.ok(canPrestige(10));
  });
  it("reward scales with prestige count", () => {
    assert.equal(prestigeReward(0), 100);
    assert.equal(prestigeReward(2), 300);
  });
});

describe("mergeTasks", () => {
  it("merges title, tags, subtasks, blocks, due, priority", () => {
    const a = {
      id: "a",
      title: "A",
      tags: ["x"],
      subtasks: [{ title: "s1", done: false }],
      blocks: ["b1"],
      due: "2026-06-20",
      priority: "low",
    };
    const b = {
      id: "b",
      title: "B",
      tags: ["y", "x"],
      subtasks: [{ title: "s2", done: true }],
      blocks: ["b2"],
      due: "2026-06-10",
      priority: "high",
    };
    const merged = mergeTasks(a, b);
    assert.equal(merged.title, "A + B");
    assert.deepEqual(merged.tags, ["x", "y"]);
    assert.equal(merged.subtasks.length, 2);
    assert.deepEqual(merged.blocks, ["b1", "b2"]);
    assert.equal(merged.due, "2026-06-10");
    assert.equal(merged.priority, "high");
    assert.equal(merged.id, "a");
  });
  it("keeps target due when it is earlier", () => {
    const merged = mergeTasks(
      { title: "A", due: "2026-06-01" },
      { title: "B", due: "2026-06-30" },
    );
    assert.equal(merged.due, "2026-06-01");
  });
});
