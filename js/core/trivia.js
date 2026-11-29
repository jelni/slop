export const QUESTIONS = [
  {
    q: "What is the Executive Dolphin's management style?",
    options: ["Micromanage", "Vibe-based", "KPIs", "Seance"],
    answer: 1,
  },
  {
    q: "How many days does the free capsule pull reset?",
    options: ["Every hour", "Daily", "Weekly", "Never"],
    answer: 1,
  },
  {
    q: "What does Sumpbräu taste like?",
    options: [
      "All the flavor of shouting at a forklift",
      "Rain",
      "Success",
      "Tuesday",
    ],
    answer: 0,
  },
  {
    q: "Which lane does 'fix the deadline ASAP' land in?",
    options: [
      "Vibe Landfill",
      "Panic Jacuzzi",
      "Chore Goblin HQ",
      "Meeting Séance",
    ],
    answer: 1,
  },
  {
    q: "What is the guaranteed Rare pity?",
    options: ["5 pulls", "10 pulls", "30 pulls", "100 pulls"],
    answer: 1,
  },
  {
    q: "What does the hold music hotline play?",
    options: ["Whale song", "Dial-up noises", "Hold music", "A lecture"],
    answer: 2,
  },
  {
    q: "Complete the phrase: '0-day todo ____'",
    options: ["streak", "sabbatical", "meltdown", "buffet"],
    answer: 0,
  },
  {
    q: "Which badge tier is the Disco Leviathan?",
    options: ["Common", "Rare", "Legendary", "Mythic"],
    answer: 2,
  },
];

export function pickQuestions(
  questions = QUESTIONS,
  rand = Math.random,
  count = 5,
) {
  const pool = [...questions];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}
