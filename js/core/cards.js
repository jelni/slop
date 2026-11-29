export const SUITS = ["♠", "♥", "♦", "♣"];
export const RANKS = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
];

export function buildDeck() {
  const deck = [];
  for (const suit of SUITS) {
    for (const [index, rank] of RANKS.entries()) {
      deck.push({ suit, rank, value: index + 1 });
    }
  }
  return deck;
}

export function shuffleDeck(deck, rand = Math.random) {
  const result = [...deck];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function cardLabel(card) {
  return card.rank + card.suit;
}

export function compareGuess(current, next, guess) {
  if (guess === "higher") {
    return next.value > current.value;
  }
  if (guess === "lower") {
    return next.value < current.value;
  }
  return next.value === current.value;
}
