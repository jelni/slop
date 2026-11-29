export const SENTENCES = [
  "The quick brown dolphin jumps over the lazy task board.",
  "Ship it, then ship the changelog, then ship yourself a snack.",
  "A reef is just a task board that believed in itself.",
  "Executive dolphins do not reply to email. They delegate.",
  "Snooze is not a strategy, but it is a button.",
];

export function pickSentence(rand = Math.random) {
  return SENTENCES[Math.floor(rand() * SENTENCES.length)];
}

export function wpm(text, elapsedMs) {
  if (elapsedMs <= 0) {
    return 0;
  }
  const minutes = elapsedMs / 60000;
  return Math.round(text.length / 5 / minutes);
}

export function accuracy(expected, typed) {
  if (!expected.length) {
    return 0;
  }
  let correct = 0;
  for (let i = 0; i < expected.length; i++) {
    if (expected[i] === typed[i]) {
      correct++;
    }
  }
  return Math.round((correct / expected.length) * 100);
}
