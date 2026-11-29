export const KONAMI = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

export function createKonamiMatcher(sequence = KONAMI) {
  let index = 0;
  return {
    push(key) {
      const k = key.toLowerCase();
      if (k === sequence[index]) {
        index++;
        if (index === sequence.length) {
          index = 0;
          return true;
        }
        return false;
      }
      index = k === sequence[0] ? 1 : 0;
      return false;
    },
  };
}
