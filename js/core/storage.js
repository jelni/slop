export const KEYS = {
  missions: "tasknebula.missions.v1",
  coopPrefix: "tasknebula.coop.",
  streak: "tasknebula.daily-streak.v1",
  streakDays: "tasknebula.streak-days.v1",
  xp: "tasknebula.xp.v1",
  club: "tasknebula.capsule-club.v1",
  sound: "tasknebula.sound",
  cookieNotice: "tasknebula.cookie-notice",
  activity: "tasknebula.activity.v1",
  webhook: "tasknebula.webhook.v1",
  flags: "tasknebula.flags.v1",
  adPace: "tasknebula.ad-pace.v1",
  prestige: "tasknebula.prestige.v1",
  history: "tasknebula.history.v1",
  lastBackup: "tasknebula.last-backup",
  lastLogin: "tasknebula.last-login",
  catCompletions: "tasknebula.category-completions.v1",
  mutedBrands: "tasknebula.muted-brands.v1",
  locale: "tasknebula.locale",
  pin: "tasknebula.pin.v1",
  creditsShown: "tasknebula.credits-shown",
  density: "tasknebula.density",
  confettiLevel: "tasknebula.confetti-level",
  dyslexicFont: "tasknebula.dyslexic-font",
  mood: "tasknebula.mood.v1",
  energy: "tasknebula.energy",
  split: "tasknebula.split",
  petCare: "tasknebula.pet-care.v1",
};

export function makeBoardKey(boardId) {
  return boardId ? KEYS.coopPrefix + boardId : KEYS.missions;
}

export function loadJSON(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    if (raw === null) {
      return fallback;
    }
    return JSON.parse(raw) ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
