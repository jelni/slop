export const GRID_SIZE = 4;

export function newGrid(size = GRID_SIZE) {
  return Array(size * size).fill(0);
}

export function addRandomTile(grid, rand = Math.random) {
  const next = [...grid];
  const empty = next
    .map((value, index) => (value === 0 ? index : -1))
    .filter((index) => index >= 0);
  if (!empty.length) {
    return next;
  }
  const index = empty[Math.floor(rand() * empty.length)];
  next[index] = rand() < 0.9 ? 2 : 4;
  return next;
}

export function slideLine(line) {
  const tiles = line.filter((value) => value !== 0);
  const merged = [];
  let gained = 0;
  for (let i = 0; i < tiles.length; i++) {
    if (i + 1 < tiles.length && tiles[i + 1] === tiles[i]) {
      const value = tiles[i] * 2;
      merged.push(value);
      gained += value;
      i++;
    } else {
      merged.push(tiles[i]);
    }
  }
  while (merged.length < line.length) {
    merged.push(0);
  }
  return { line: merged, gained, moved: merged.some((v, i) => v !== line[i]) };
}

function lineIndexes(size, dir) {
  const lines = [];
  for (let i = 0; i < size; i++) {
    const line = [];
    for (let j = 0; j < size; j++) {
      if (dir === "left") line.push(i * size + j);
      if (dir === "right") line.push(i * size + (size - 1 - j));
      if (dir === "up") line.push(j * size + i);
      if (dir === "down") line.push((size - 1 - j) * size + i);
    }
    lines.push(line);
  }
  return lines;
}

export function moveGrid(grid, dir, size = GRID_SIZE) {
  let gained = 0;
  let moved = false;
  const next = [...grid];
  for (const line of lineIndexes(size, dir)) {
    const values = line.map((index) => grid[index]);
    const result = slideLine(values);
    gained += result.gained;
    moved = moved || result.moved;
    line.forEach((index, i) => {
      next[index] = result.line[i];
    });
  }
  return { grid: next, gained, moved };
}

export function canMove(grid, size = GRID_SIZE) {
  if (grid.includes(0)) {
    return true;
  }
  for (const dir of ["left", "right", "up", "down"]) {
    if (moveGrid(grid, dir, size).moved) {
      return true;
    }
  }
  return false;
}
