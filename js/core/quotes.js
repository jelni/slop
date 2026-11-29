export const QUOTES = [
  "Done is better than perfect. Perfect is better than shipped.",
  "The reef does not judge your 0-day streak. It just waits.",
  "One task at a time. The dolphin believes in you.",
  "A snoozed task is a postponed dream.",
  "Ship it, then nap. The board will still be there.",
  "Your future self is already grateful for the tasks you do today.",
  "Motivation is a capsule pull: free once a day.",
];

export function randomQuote(rand = Math.random) {
  return QUOTES[Math.floor(rand() * QUOTES.length)];
}
