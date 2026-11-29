export const TAROT = [
  "The Fool",
  "The Magician",
  "The High Priestess",
  "The Empress",
  "The Emperor",
  "The Hierophant",
  "The Lovers",
  "The Chariot",
  "Strength",
  "The Hermit",
  "Wheel of Fortune",
  "Justice",
  "The Hanged Man",
  "Death",
  "Temperance",
  "The Devil",
  "The Tower",
  "The Star",
  "The Moon",
  "The Sun",
  "Judgement",
  "The World",
];

const MEANINGS = {
  "The Fool": "Start something before overthinking it.",
  "The Magician": "You have all the tools. Use the command palette.",
  "The Tower": "An overdue task collapses today. Let it.",
  "The Sun": "Ship the thing. Today is bright.",
  Death: "Delete a task. It deserves a funeral.",
  "Wheel of Fortune": "Pull a capsule. Fate is listening.",
  "The Star": "Make a wish on a streak milestone.",
  "The World": "Everything is done. Suspicious, but enjoy it.",
};

export function drawCards(rand = Math.random, count = 1) {
  const deck = [...TAROT];
  const drawn = [];
  for (let i = 0; i < count && deck.length; i++) {
    drawn.push(deck.splice(Math.floor(rand() * deck.length), 1)[0]);
  }
  return drawn;
}

export function fortuneFor(card) {
  return MEANINGS[card] || "The card says: check your due dates.";
}
