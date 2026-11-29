import { mulberry32 } from "./arcade.js";

export function shuffleTasks(tasks, seed = 1) {
  const rand = mulberry32(seed);
  const copy = [...(tasks || [])];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
