const SIGNS = [
  { name: "Capricorn", from: [12, 22], to: [1, 19] },
  { name: "Aquarius", from: [1, 20], to: [2, 18] },
  { name: "Pisces", from: [2, 19], to: [3, 20] },
  { name: "Aries", from: [3, 21], to: [4, 19] },
  { name: "Taurus", from: [4, 20], to: [5, 20] },
  { name: "Gemini", from: [5, 21], to: [6, 20] },
  { name: "Cancer", from: [6, 21], to: [7, 22] },
  { name: "Leo", from: [7, 23], to: [8, 22] },
  { name: "Virgo", from: [8, 23], to: [9, 22] },
  { name: "Libra", from: [9, 23], to: [10, 22] },
  { name: "Scorpio", from: [10, 23], to: [11, 21] },
  { name: "Sagittarius", from: [11, 22], to: [12, 21] },
];

const LINES = [
  "A task you shipped yesterday will be remembered fondly by a dolphin.",
  "Mercury is in retrograde, so blame the calendar, not yourself.",
  "Favorable alignment for closing tabs. Unfavorable for opening new ones.",
  "Your streak is safe today, but only if you ship before sunset.",
  "An overdue task will confess its sins if you look at it kindly.",
  "Expect a surprise notification that is 90% sponsored.",
  "Lucky color: whatever the capsule machine gives you.",
  "A blocker you forgot about will unblock itself out of pity.",
];

export function zodiacFor(date = new Date()) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  for (const sign of SIGNS) {
    const [fm, fd] = sign.from;
    const [tm, td] = sign.to;
    if ((month === fm && day >= fd) || (month === tm && day <= td)) {
      return sign.name;
    }
  }
  return "Capricorn";
}

export function dailyHoroscope(date = new Date()) {
  const sign = zodiacFor(date);
  const seed =
    date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const text = LINES[seed % LINES.length];
  return { sign, text };
}
