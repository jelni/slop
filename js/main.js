import { dateOffset, dayPlus, localDay } from "./core/dates.js";
import { streakLength, streakWithFreezes } from "./core/streak.js";
import { levelFor, xpGainFor } from "./core/xp.js";
import {
  BUCKETS,
  nextDue,
  normalizeTask,
  boostOverdue,
  clearSnoozes,
  partitionArchived,
  pinnedFirst,
  shuffled,
  SORTERS,
  suggestBucket,
  taskOfTheDay,
  parseTaskJson,
  taskToJson,
} from "./core/tasks.js";
import { GROUP_MODES, STATUS_LANES, laneKeyFor } from "./core/groups.js";
import { boardHealth, boardHealthBreakdown } from "./core/health.js";
import {
  SNOOZE_PRESETS,
  nextDueTasks,
  quietHours,
  relativeDue,
  snoozeUntilFor,
  streakCountdown,
} from "./core/schedule.js";
import { evaluateAwards } from "./core/awards.js";
import {
  boardSnapshot,
  bucketDistribution,
  completionTrend,
  pacePrediction,
  pushSnapshot,
  snapshotTrend,
  weeklyDelta,
  weekdayHistogram,
} from "./core/stats.js";
import {
  castVote,
  encodeSnapshot,
  makePoll,
  mergeMessages,
  randomStamp,
  tallyVotes,
} from "./core/coop.js";
import { percentUsed, runMigrations } from "./core/migrate.js";
import { parseIcs } from "./core/ics.js";
import { yearInReview } from "./core/wrapped.js";
import { stationId as makeStationId, taskId } from "./core/id.js";
import {
  BADGES,
  dismantleResult,
  parseInviteCode,
  pickBadge,
  pickBadgeWishlist,
  pityRemaining,
  PREMIUM_OPENS,
  rollPull,
  setBonuses,
  simulatePulls,
  tradeUpResult,
} from "./core/gacha.js";
import {
  accentForHour,
  boardThemeId,
  deleteBoardTheme,
  loadBoardTheme,
  normalizeHexColor,
  saveBoardTheme,
  themeVars,
} from "./core/theme.js";
import { moveIndex } from "./core/keys.js";
import { bestFor, recordGameScore, totalGames } from "./core/scores.js";
import { dailyChallenge } from "./core/arcade.js";
import {
  FOCUS_PRESETS,
  focusLabel,
  focusTick,
  formatClock,
  newFocusState,
} from "./core/focus.js";
import {
  deleteTemplate,
  listTemplates,
  normalizeTemplateName,
  recurringDue,
  saveTemplate,
  setRecurring,
} from "./core/templates.js";
import { suggestTasks } from "./core/suggest.js";
import {
  BULK_ACTIONS,
  BULK_VERBS,
  bulkApply,
  toggleSelection,
} from "./core/bulk.js";
import {
  applyBackup,
  backupSummary,
  collectBackup,
  parseBackup,
} from "./core/backup.js";
import {
  breakCycles,
  findCycle,
  nextActionable,
  renderGraph,
  suggestBlockers,
  topoOrder,
} from "./core/graph.js";
import { dropOnLane } from "./core/dnd.js";
import { tagCounts, tagQuery, untaggedCount } from "./core/tags.js";
import { QUICK_FILTERS } from "./core/quickfilters.js";
import { shuffleTasks } from "./core/shuffle.js";
import { meetingElapsedLabel, notesToTasks } from "./core/meeting.js";
import {
  addHabit,
  habitStats,
  habitWeek,
  listHabits,
  removeHabit,
  toggleHabitDay,
} from "./core/habits.js";
import { formatDuration, liveTimeMs, timeReport } from "./core/time.js";
import { KEYS, loadJSON, makeBoardKey, saveJSON } from "./core/storage.js";
import { parseTaskInput } from "./core/nlp.js";
import { matchesFilter } from "./core/filters.js";
import {
  activityFeed,
  formatActivity,
  groupActivityByDay,
  recordActivity,
} from "./core/activity.js";
import { CHANGELOG } from "./core/changelog.js";
import {
  highlightParts,
  matchesQuery,
  pushQueryHistory,
  textMatches,
} from "./core/search.js";
import { dependentsOf, isBlocked } from "./core/dependencies.js";
import { buildWebhookPayload, validateWebhookUrl } from "./core/webhooks.js";
import {
  DEFAULT_FLAGS,
  WIDGET_FLAGS,
  isEnabled,
  toggleFlag,
} from "./core/flags.js";
import { QUESTIONS, pickQuestions } from "./core/trivia.js";
import { bossState } from "./core/boss.js";

import {
  GRID_SIZE,
  addRandomTile,
  canMove,
  moveGrid,
  newGrid,
} from "./core/twenty48.js";
import { canPrestige, prestigeReward } from "./core/prestige.js";
import { mergeTasks } from "./core/merge.js";
import { createKonamiMatcher } from "./core/konami.js";
import { importCsvRows, parseCsvLine, toCsvRows } from "./core/csv.js";
import { formatHistory, recordEdit, revertEntry } from "./core/history.js";
import { storageReport, totalBytes } from "./core/privacy.js";
import { milestoneHit, nextMilestone } from "./core/milestones.js";
import { rankFor } from "./core/ranks.js";
import {
  PET_OUTFITS,
  careDecay,
  defaultPetCare,
  nextOutfitId,
  nextPetStage,
  outfitFor,
  petCareAction,
  petDisplay,
  petMood,
  petStage,
} from "./core/pet.js";
import {
  habitSuggestion,
  mvpCategory,
  recordCompletion,
} from "./core/stats.js";
import { autoPriority } from "./core/priority.js";
import { dailyHoroscope } from "./core/horoscope.js";
import { drawCards, fortuneFor } from "./core/tarot.js";
import { pickChosenOne } from "./core/roulette.js";
import {
  buildDeck,
  cardLabel,
  compareGuess,
  shuffleDeck,
} from "./core/cards.js";
import { accuracy, pickSentence, wpm } from "./core/typing.js";
import { LOCALES, nextLocale, t } from "./core/i18n.js";
import { hashPin, pinMatches, validPin } from "./core/pin.js";
import {
  REACTIONS,
  reactionSummary,
  toggleReaction,
} from "./core/reactions.js";
import { splitTitle } from "./core/split.js";
import { QUOTES, randomQuote } from "./core/quotes.js";
import { SKILLS, skillBranches, unlockedSkills } from "./core/skills.js";
import { staleTasks } from "./core/stale.js";
import { GOALS, allGoalProgress } from "./core/goals.js";
import { MOODS, moodCorrelation, moodTrend, recordMood } from "./core/mood.js";
import { taskDetailModel } from "./core/detail.js";

const DENSITIES = ["comfortable", "compact"];
const CONFETTI_LEVELS = ["off", "low", "high"];
const densityKey = KEYS.density;
let density = loadJSON(localStorage, densityKey, "comfortable");
if (!DENSITIES.includes(density)) {
  density = "comfortable";
}
const confettiKey = KEYS.confettiLevel;
let confettiLevel = loadJSON(localStorage, confettiKey, 1);
if (![0, 1, 2].includes(confettiLevel)) {
  confettiLevel = 1;
}
const dyslexicKey = KEYS.dyslexicFont;
let dyslexicFont = loadJSON(localStorage, dyslexicKey, false);
function applyComfort() {
  document.documentElement.dataset.density = density;
  document.documentElement.dataset.font = dyslexicFont
    ? "dyslexic"
    : "standard";
}
import { performanceReview } from "./core/review.js";
import {
  AD_PACES,
  adDelayMs,
  filterCommercials,
  isMuted,
  paceByIndex,
  toggleMuted,
} from "./core/ads.js";

const params = new URLSearchParams(location.search);
let boardId = params.get("board") || "";
let turn = 0;
let chatLog = [];
const roomStatus = document.querySelector("#room-status");
const boardKey = () => makeBoardKey(boardId);
const input = document.querySelector("#mission");
const list = document.querySelector("#list");
const tabs = document.querySelector(".tabs");
const filterKey = "tasknebula.filter.v1";
let filter = loadJSON(localStorage, filterKey, "all") || "all";
const sortKey = "tasknebula.sort.v1";
const groupKey = "tasknebula.group.v1";
let sortMode = loadJSON(localStorage, sortKey, "manual") || "manual";
let groupMode = loadJSON(localStorage, groupKey, "category") || "category";
let tasks = [
  { title: "Circle back on the vibes", done: false },
  { title: "Disrupt the grocery list", done: false },
  { title: "Achieve inbox singularity", done: true },
];

let readOnly = false;
try {
  const saved = localStorage.getItem(boardKey());
  if (saved !== null) {
    const data = JSON.parse(saved);
    if (boardId) {
      tasks = data.tasks;
      turn = data.turn;
      chatLog = Array.isArray(data.chat) ? data.chat : [];
    } else {
      tasks = data;
    }
  }
} catch {
  document.querySelector("#storage").textContent = "Local save unavailable";
}

runMigrations(localStorage, {
  [KEYS.missions]: (saved) =>
    (Array.isArray(saved) ? saved : []).map((task) => normalizeTask(task)),
});

if (location.hash.startsWith("#view=")) {
  try {
    const bytes = Uint8Array.from(atob(location.hash.slice(6)), (char) =>
      char.charCodeAt(0),
    );
    const data = JSON.parse(new TextDecoder().decode(bytes));
    tasks = Array.isArray(data) ? data : data.tasks;
    for (const task of tasks) {
      normalizeTask(task);
    }
    readOnly = true;
  } catch {
    announce("That read-only link could not be opened.");
  }
}

const boardChannel = new BroadcastChannel("tasknebula-board");
boardChannel.onmessage = (event) => {
  if (!event.data || event.data.key !== boardKey() || !event.data.payload) {
    return;
  }
  if (event.data.burst) {
    celebrateCompletion();
    announce("Confetti burst from another tab!");
    return;
  }
  try {
    const data = JSON.parse(event.data.payload);
    tasks = boardId ? data.tasks : data;
    for (const task of tasks) {
      normalizeTask(task);
    }
    if (!Array.isArray(data) && Array.isArray(data.chat)) {
      chatLog = mergeMessages(chatLog, data.chat);
      renderChat();
    }
    render();
  } catch {
    // Ignore malformed remote updates.
  }
};

function save() {
  if (readOnly) {
    return;
  }
  try {
    const data = boardId ? { turn, tasks, chat: chatLog } : tasks;
    localStorage.setItem(boardKey(), JSON.stringify(data));
    boardChannel.postMessage({
      key: boardKey(),
      payload: JSON.stringify(data),
    });
  } catch {
    document.querySelector("#storage").textContent = "Local save unavailable";
  }
}

const transcript = document.querySelector("#transcript");
const channelButtons = document.querySelectorAll("[data-channel]");
let activeChannel = "";

function updateChannel() {
  if (!activeChannel) {
    return;
  }
  const pending = tasks.filter((task) => !task.done);
  const queue =
    pending.map((task) => "• " + task.title).join("\n") || "(empty)";
  switch (activeChannel) {
    case "prompt":
      transcript.textContent =
        "Help me prioritize these tasks. Suggest a first step for each one.\n\n" +
        queue;
      break;
    case "mcp":
      const result = {
        tools: [
          {
            name: "add_task",
            description: "Create a task; parses #tags, !priority, @date",
          },
          {
            name: "complete_task",
            description: "Mark a task done; awards XP/coins",
          },
          { name: "list_tasks", description: "List board tasks with status" },
          {
            name: "pull_capsule",
            description: "Gacha pull (daily free + premium/tickets)",
          },
        ],
        content: [
          {
            type: "text",
            text:
              tasks
                .map((task) => (task.done ? "[x] " : "[ ] ") + task.title)
                .join("\n") || "(empty)",
          },
        ],
      };
      transcript.textContent = JSON.stringify(result, null, 2);
      break;
    case "brief":
      const lead = pending.length
        ? "Next on air: " + pending[0].title
        : "Wrap the show. The cart is clear.";
      transcript.textContent =
        "🐬 Producer's briefing\nShipped: " +
        (tasks.length - pending.length) +
        " / " +
        tasks.length +
        "\nStill on deck: " +
        pending.length +
        "\n" +
        lead;
      break;
  }
}

for (const button of channelButtons) {
  button.onclick = () => {
    activeChannel = button.dataset.channel;
    for (const other of channelButtons) {
      other.setAttribute("aria-pressed", other === button);
    }
    transcript.hidden = false;
    updateChannel();
  };
}

const buckets = BUCKETS;
const bucketTemplate = document
  .querySelector("#row")
  .content.querySelector(".bucket");
for (const bucket of buckets) {
  bucketTemplate.add(new Option(bucket.name, bucket.name));
}

const progressTrack = document.querySelector(".wave-track");
const progressFill = document.querySelector(".wave-fill");
function updateDashboard(completed) {
  const percent = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;
  document.querySelector("#tracked").textContent = tasks.length;
  document.querySelector("#pending").textContent = tasks.length - completed;
  document.querySelector("#shipped").textContent = completed;
  progressTrack.setAttribute("aria-valuenow", percent);
  progressTrack.setAttribute(
    "aria-valuetext",
    completed + " of " + tasks.length + " tasks complete",
  );
  progressFill.style.width = percent + "%";
}

function updateHealthChip() {
  const chip = document.querySelector("#health-chip");
  if (!chip) {
    return;
  }
  const score = boardHealth(tasks, currentStreak(), localDay());
  chip.textContent = "💚 " + score;
  chip.title =
    "Board health score (done ratio, streak, overdue) — click for breakdown";
  if (!chip.onclick) {
    chip.style.cursor = "pointer";
    chip.onclick = () => healthDialog();
  }
}

for (const chart of document.querySelectorAll(".metrics svg")) {
  const points = [];
  for (let x = 0; x <= 126; x += 7) {
    const y = 31 - x * 0.2 + (Math.random() - 0.5) * 9;
    points.push(x + "," + y.toFixed(1));
  }
  const line = document.createElementNS(chart.namespaceURI, "polyline");
  line.setAttribute("points", points.join(" "));
  chart.append(line);
}

for (const task of tasks) {
  normalizeTask(task);
  const savedBucket = buckets.find(
    (bucket) =>
      bucket.name === task.category || bucket.legacy === task.category,
  );
  task.category = savedBucket ? savedBucket.name : suggestBucket(task.title);
}

if (readOnly) {
  document.body.classList.add("readonly");
  const banner = document.querySelector("#readonly-banner");
  if (banner) {
    banner.hidden = false;
  }
}
save();
const searchBox = document.querySelector("#task-search");
const editor = document.querySelector("#task-editor");
const editName = document.querySelector("#edit-name");
const editDate = document.querySelector("#edit-date");
const editPriority = document.querySelector("#edit-priority");
const editRepeat = document.querySelector("#edit-repeat");
const editTags = document.querySelector("#edit-tags");
const editSubtasks = document.querySelector("#edit-subtasks");
const editAssignee = document.querySelector("#edit-assignee");
const editBlocks = document.querySelector("#edit-blocks");
const webhookKey = KEYS.webhook;
let webhookUrl = loadJSON(localStorage, webhookKey, "");
const flagsKey = KEYS.flags;
let flags = loadJSON(localStorage, flagsKey, DEFAULT_FLAGS);
function saveFlags() {
  saveJSON(localStorage, flagsKey, flags);
  applyFlags();
}
function applyFlags() {
  document.querySelector("#arcade-machine").hidden = !isEnabled(
    flags,
    "arcade",
  );
  document.querySelector("#ad-airspace").hidden = !isEnabled(flags, "ads");
  document.querySelector("#privacy-theater").hidden = !isEnabled(
    flags,
    "theater",
  );
  for (const widget of WIDGET_FLAGS) {
    const el = document.querySelector(widget.selector);
    if (el) {
      el.hidden = !isEnabled(flags, widget.flag);
    }
  }
  const chat = document.querySelector("#board-chat");
  if (chat && !isEnabled(flags, "widgetChat")) {
    chat.hidden = true;
  }
  document.body.classList.toggle("zen", isEnabled(flags, "zen"));
}
function fireWebhook(event, task) {
  if (!webhookUrl || typeof fetch !== "function") {
    return;
  }
  fetch(webhookUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(buildWebhookPayload(event, task)),
  }).catch(() => {});
}
const editIcon = document.querySelector("#edit-icon");
const editColor = document.querySelector("#edit-color");
const editUrl = document.querySelector("#edit-url");
const editLocation = document.querySelector("#edit-location");
const editEst = document.querySelector("#edit-est");
const editEnergy = document.querySelector("#edit-energy");
const editNotes = document.querySelector("#edit-notes");
let editingTask;
let draggedTask;

const streakKey = KEYS.streak;
let streak = { day: "", length: 0 };
try {
  streak = JSON.parse(localStorage.getItem(streakKey)) || streak;
} catch {
  document.querySelector("#storage").textContent = "Local save unavailable";
}

function currentStreak() {
  const result = streakWithFreezes(streak, localDay(), freezes);
  if (result.freezeUsed) {
    freezes = result.freezes;
    try {
      localStorage.setItem(freezeKey, JSON.stringify(freezes));
    } catch {
      // Keep the in-memory count.
    }
    streak.day = result.day;
  }
  return result.length;
}

function displayStreak() {
  document.querySelector("#daily-streak").textContent =
    "🔥 " +
    currentStreak() +
    "-day todo streak " +
    petStage(currentStreak()).emoji;
  const timer = document.querySelector("#streak-timer");
  if (timer) {
    timer.textContent =
      currentStreak() > 0 || doneDays.includes(localDay())
        ? streakCountdown()
        : "";
  }
}

const daysKey = KEYS.streakDays;
let doneDays = [];
try {
  doneDays = JSON.parse(localStorage.getItem(daysKey)) || [];
} catch {
  doneDays = [];
}

const activityKey = KEYS.activity;
let activity = loadJSON(localStorage, activityKey, []);
let lastActivityAt = Date.now();
function logActivity(action, title, task) {
  lastActivityAt = Date.now();
  activity = recordActivity(activity, {
    action,
    title,
    at: new Date().toISOString(),
  });
  saveJSON(localStorage, activityKey, activity);
  if (task) {
    fireWebhook(action, task);
  }
}

const announcer = document.querySelector("#announcer");
function announce(message) {
  announcer.textContent = "";
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

const xpKey = KEYS.xp;
const prestigeKey = KEYS.prestige;
let prestige = loadJSON(localStorage, prestigeKey, 0);
const historyKey = KEYS.history;
let editHistory = loadJSON(localStorage, historyKey, []);
const catKey = KEYS.catCompletions;
let catLedger = loadJSON(localStorage, catKey, []);
let xp = 0;
try {
  xp = JSON.parse(localStorage.getItem(xpKey)) || 0;
} catch {
  xp = 0;
}
function updateXpChip() {
  document.querySelector("#xp-chip").textContent =
    "⭐ Lv " +
    levelFor(xp) +
    " · " +
    xp +
    " XP" +
    (prestige > 0 ? " · ✨×" + prestige : "") +
    " · " +
    rankFor(levelFor(xp)).title;
}
function awardXp(points) {
  xp += points;
  try {
    localStorage.setItem(xpKey, JSON.stringify(xp));
  } catch {
    document.querySelector("#storage").textContent = "Local save unavailable";
  }
  updateXpChip();
  announce("+" + points + " XP");
}
updateXpChip();

const questKey = "tasknebula.quest.v1";
const questTarget = 3;
let quest = { day: "", progress: 0, claimed: false };
try {
  quest = JSON.parse(localStorage.getItem(questKey)) || quest;
} catch {
  quest = { day: "", progress: 0, claimed: false };
}
function updateQuestChip() {
  if (quest.day !== localDay()) {
    quest = { day: localDay(), progress: 0, claimed: false };
    try {
      localStorage.setItem(questKey, JSON.stringify(quest));
    } catch {
      // Keep the in-memory quest.
    }
  }
  document.querySelector("#quest-chip").textContent = quest.claimed
    ? "🎯 Daily quest complete · +25 XP"
    : "🎯 Daily quest: ship " +
      questTarget +
      " tasks (" +
      Math.min(quest.progress, questTarget) +
      "/" +
      questTarget +
      ")";
}
function progressQuest() {
  if (quest.day !== localDay()) {
    quest = { day: localDay(), progress: 0, claimed: false };
  }
  quest.progress++;
  if (quest.progress >= questTarget && !quest.claimed) {
    quest.claimed = true;
    awardXp(25);
    announce("Daily quest complete! +25 XP");
  }
  try {
    localStorage.setItem(questKey, JSON.stringify(quest));
  } catch {
    // Keep the in-memory quest.
  }
  updateQuestChip();
}
updateQuestChip();

const coinKey = "tasknebula.coins.v1";
let coins = 0;
try {
  coins = JSON.parse(localStorage.getItem(coinKey)) || 0;
} catch {
  coins = 0;
}
function updateCoinChip() {
  document.querySelector("#coin-chip").textContent = "🪙 " + coins;
}
function awardCoins(amount) {
  coins += amount;
  try {
    localStorage.setItem(coinKey, JSON.stringify(coins));
  } catch {
    // Keep the in-memory balance.
  }
  updateCoinChip();
}
function spendCoins(amount) {
  if (coins < amount) {
    return false;
  }
  coins -= amount;
  try {
    localStorage.setItem(coinKey, JSON.stringify(coins));
  } catch {
    // Keep the in-memory balance.
  }
  updateCoinChip();
  return true;
}
updateCoinChip();

const freezeKey = "tasknebula.freezes.v1";
let freezes = 0;
try {
  freezes = JSON.parse(localStorage.getItem(freezeKey)) || 0;
} catch {
  freezes = 0;
}

const relativeDatesKey = "tasknebula.relative-dates";
let relativeDates = loadJSON(localStorage, relativeDatesKey, false);
const quietKey = "tasknebula.quiet-hours";
let quietOn = loadJSON(localStorage, quietKey, false);
const collapsedLanesKey = "tasknebula.collapsed-lanes.v1";
const collapsedLanes = new Set(loadJSON(localStorage, collapsedLanesKey, []));
function rememberLaneCollapse(name, collapsed) {
  if (collapsed) {
    collapsedLanes.add(name);
  } else {
    collapsedLanes.delete(name);
  }
  saveJSON(localStorage, collapsedLanesKey, [...collapsedLanes]);
}
const quietStartKey = "tasknebula.quiet-start";
const QUIET_STARTS = [18, 20, 22];
let quietStart = Number(loadJSON(localStorage, quietStartKey, 22));
if (!QUIET_STARTS.includes(quietStart)) {
  quietStart = 22;
}

const themeCfgKey = "tasknebula.theme-cfg";
let themeCfg = loadJSON(localStorage, themeCfgKey, {
  accent: 0,
  radius: 2,
  speed: 1,
  accentCustom: "",
  autoByHour: false,
});
const boardThemesKey = "tasknebula.board-themes.v1";
let boardThemes = loadJSON(localStorage, boardThemesKey, {});
function effectiveThemeCfg() {
  return { ...themeCfg, ...(loadBoardTheme(boardThemes, boardId) || {}) };
}
function applyThemeCfg() {
  const cfg = effectiveThemeCfg();
  const vars = themeVars(
    cfg.autoByHour
      ? { ...cfg, accent: accentForHour(new Date().getHours()) }
      : cfg,
  );
  for (const [key, value] of Object.entries(vars)) {
    document.documentElement.style.setProperty(key, value);
  }
  const speed = Number(vars["--anim-speed"]);
  document
    .getAnimations?.()
    .forEach((animation) => animation.updatePlaybackRate(speed));
}
function persistTheme(cfg) {
  if (loadBoardTheme(boardThemes, boardId)) {
    boardThemes = saveBoardTheme(boardThemes, boardId, cfg);
    saveJSON(localStorage, boardThemesKey, boardThemes);
  } else {
    themeCfg = cfg;
    saveJSON(localStorage, themeCfgKey, themeCfg);
  }
}
function cycleTheme(part) {
  const active = effectiveThemeCfg();
  persistTheme({ ...active, [part]: (active[part] ?? 0) + 1 });
  applyThemeCfg();
  announce(part + " cycled.");
}
applyThemeCfg();
document.addEventListener("animationstart", (event) => {
  const speed = Number(themeVars(effectiveThemeCfg())["--anim-speed"]);
  event.target
    .getAnimations?.()
    .forEach((animation) => animation.updatePlaybackRate(speed));
});

const scoresKey = "tasknebula.game-scores.v1";
let gameScores = loadJSON(localStorage, scoresKey, {});
let arcadeMuted = false;
let practiceMode = false;

const fontKey = "tasknebula.font-scale";
const fontScales = [1, 1.12, 1.25];
let fontScaleIndex = 0;
try {
  const savedScale = Number(localStorage.getItem(fontKey));
  if (fontScales.includes(savedScale)) {
    fontScaleIndex = fontScales.indexOf(savedScale);
  }
} catch {
  fontScaleIndex = 0;
}
function applyFontScale() {
  document.documentElement.style.fontSize =
    fontScales[fontScaleIndex] * 100 + "%";
}
function cycleFontScale() {
  fontScaleIndex = (fontScaleIndex + 1) % fontScales.length;
  try {
    localStorage.setItem(fontKey, String(fontScales[fontScaleIndex]));
  } catch {
    // Keep the in-memory scale.
  }
  applyFontScale();
  announce("Text size " + Math.round(fontScales[fontScaleIndex] * 100) + "%");
}
applyFontScale();

function renderHeatmap() {
  const heat = document.querySelector("#streak-heatmap");
  if (!heat) {
    return;
  }
  heat.replaceChildren();
  const done = new Set(doneDays);
  const today = new Date();
  const start = new Date(today);
  start.setDate(start.getDate() - (start.getDay() + 19 * 7));
  for (let week = 0; week < 20; week++) {
    const column = document.createElement("div");
    column.className = "hm-col";
    for (let weekday = 0; weekday < 7; weekday++) {
      const date = new Date(start);
      date.setDate(start.getDate() + week * 7 + weekday);
      const key = localDay(date);
      const cell = document.createElement("i");
      const shipped = done.has(key);
      cell.className = shipped ? "on" : "";
      if (date > today) {
        cell.classList.add("future");
      }
      cell.title = key + (shipped ? " · shipped" : " · nothing shipped");
      column.append(cell);
    }
    heat.append(column);
  }
}
renderHeatmap();

function recordCompletionDay() {
  const day = localDay();
  if (streak.day !== day) {
    streak = { day, length: currentStreak() + 1 };
    try {
      localStorage.setItem(streakKey, JSON.stringify(streak));
    } catch {
      document.querySelector("#storage").textContent = "Local save unavailable";
    }
  }
  if (!doneDays.includes(day)) {
    doneDays.push(day);
    if (doneDays.length > 370) {
      doneDays = doneDays.slice(-370);
    }
    try {
      localStorage.setItem(daysKey, JSON.stringify(doneDays));
    } catch {
      document.querySelector("#storage").textContent = "Local save unavailable";
    }
  }
  renderHeatmap();
  displayStreak();
}

displayStreak();
window.addEventListener("focus", displayStreak);
setInterval(displayStreak, 60000);

const partyColors = ["#68faff", "#ff77bb", "#ffd75c", "#ac83ff", "#81ffb4"];
const caretRuler = document.createElement("canvas").getContext("2d");

function addTypingSparks(field, powered) {
  const bounds = field.getBoundingClientRect();
  const style = getComputedStyle(field);
  caretRuler.font = style.fontSize + " " + style.fontFamily;
  const offset = caretRuler.measureText(
    field.value.slice(0, field.selectionStart),
  ).width;
  const x =
    bounds.left +
    Math.min(
      bounds.width - 6,
      Math.max(4, parseFloat(style.paddingLeft) + offset - field.scrollLeft),
    );
  const y = bounds.top + bounds.height / 2;
  const host = field.closest("dialog") || document.body;
  for (let index = 0; index < (powered ? 10 : 4); index++) {
    const spark = document.createElement("i");
    spark.className = "typing-spark";
    spark.setAttribute("aria-hidden", "true");
    spark.style.left = x + "px";
    spark.style.top = y + "px";
    spark.style.color = partyColors[index % partyColors.length];
    spark.style.background = "currentColor";
    host.append(spark);
    const dx = (Math.random() - 0.5) * (powered ? 95 : 48);
    const dy = -8 - Math.random() * (powered ? 62 : 30);
    spark.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        {
          transform: `translate(${dx}px, ${dy}px) scale(.25)`,
          opacity: 0,
        },
      ],
      { duration: 360, easing: "ease-out" },
    ).onfinish = () => spark.remove();
  }
}

let lastCombo = 0;
for (const field of [input, editName]) {
  const meter =
    field === input
      ? document.querySelector(".streak-strip .combo-meter")
      : editor.querySelector(".combo-meter");
  let combo = 0;
  let timeout;
  function resetCombo() {
    clearTimeout(timeout);
    combo = 0;
    lastCombo = 0;
    meter.textContent = "⚡ Typing combo ×0";
    meter.classList.remove("power-on");
  }
  field.addEventListener("input", (event) => {
    if (event.inputType !== "insertText" || !event.data || event.isComposing) {
      return;
    }
    combo++;
    lastCombo = combo;
    const powered = combo >= 8;
    meter.textContent = (powered ? "⚡ POWER ×" : "⚡ Typing combo ×") + combo;
    meter.classList.toggle("power-on", powered);
    clearTimeout(timeout);
    timeout = setTimeout(resetCombo, 1400);
    if (!reducedMotion.matches) {
      addTypingSparks(field, powered);
      if (powered) {
        field.animate(
          [
            { translate: "-2px 1px" },
            { translate: "2px -1px" },
            { translate: "0" },
          ],
          100,
        );
      }
    }
  });
  field.addEventListener("blur", resetCombo);
  field.form.addEventListener("submit", resetCombo);
}

function launchConfetti(show) {
  if (!isEnabled(flags, "confetti") || confettiLevel === 0) {
    return;
  }
  if (confettiLevel === 2) {
    setTimeout(() => launchConfetti(show), 250);
  }
  const canvas = document.createElement("canvas");
  canvas.className = "confetti-canvas";
  show.append(canvas);
  const width = show.clientWidth;
  const height = show.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  const star = new Path2D();
  for (let point = 0; point < 8; point++) {
    const angle = (point * Math.PI) / 4;
    const radius = point % 2 === 0 ? 1 : 0.3;
    star.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
  }
  star.closePath();

  const pieces = [];
  function burst(x, y, direction, spread, count, speed, delay) {
    for (let index = 0; index < count; index++) {
      const angle = direction + (Math.random() - 0.5) * spread;
      const velocity = speed * (0.55 + Math.random() * 0.65);
      pieces.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        delay: delay + Math.random() * 0.12,
        spin: (Math.random() - 0.5) * 12,
        phase: Math.random() * Math.PI * 2,
        size: 3 + Math.random() * 5,
        color: partyColors[index % partyColors.length],
        shape: index % 3,
        life: 1.9 + Math.random() * 1.2,
      });
    }
  }

  const cannonSpeed = Math.min(width * 0.9, height * 1.45);
  burst(0, height * 0.76, -Math.PI / 4, 1.1, 70, cannonSpeed, 0);
  burst(width, height * 0.76, (-3 * Math.PI) / 4, 1.1, 70, cannonSpeed, 0.09);
  burst(
    width * 0.68,
    height * 0.17,
    0,
    2 * Math.PI,
    110,
    Math.min(width, height) * 0.68,
    1.05,
  );

  const start = performance.now();
  function draw(now) {
    if (!canvas.isConnected || reducedMotion.matches) {
      canvas.remove();
      return;
    }
    const elapsed = (now - start) / 1000;
    ctx.clearRect(0, 0, width, height);
    let active = false;
    for (const piece of pieces) {
      const age = elapsed - piece.delay;
      if (age >= piece.life) {
        continue;
      }
      active = true;
      if (age < 0) {
        continue;
      }
      const travel = 1 - Math.exp(-age);
      const turn = piece.phase + age * piece.spin;
      const x = piece.x + piece.vx * travel + 16 * age * Math.sin(turn);
      const y = piece.y + piece.vy * travel + height * 0.25 * age * age;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(turn);
      ctx.scale(
        piece.size,
        piece.size * (0.18 + 0.82 * Math.abs(Math.cos(turn))),
      );
      ctx.globalAlpha = Math.min(1, (piece.life - age) * 3);
      ctx.fillStyle = Math.cos(turn) > 0.9 ? "#fff9d5" : piece.color;
      if (piece.shape === 0) {
        ctx.fill(star);
      } else if (piece.shape === 1) {
        ctx.fillRect(-0.55, -1, 1.1, 2);
      } else {
        ctx.strokeStyle = piece.color;
        ctx.lineWidth = 0.44;
        ctx.beginPath();
        ctx.moveTo(-0.6, -2);
        ctx.bezierCurveTo(2, -1, -2, 1, 0.6, 2);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (active) {
      requestAnimationFrame(draw);
    } else {
      canvas.remove();
    }
  }
  requestAnimationFrame(draw);
}

function celebrateCompletion() {
  if (reducedMotion.matches) {
    return;
  }
  const show = document.querySelector("#launch-show");
  const pulse = document.createElement("div");
  pulse.className = "launch-pulse";
  const rocket = document.createElement("span");
  rocket.className = "launch-rocket";
  rocket.textContent = "🚀";
  show.replaceChildren(pulse, rocket);
  pulse.animate([{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0 }], {
    duration: 670,
    iterations: 2,
    easing: "ease-in-out",
  }).onfinish = () => pulse.remove();
  rocket.animate(
    [
      { transform: "translate(0, 0) rotate(-26deg)" },
      { transform: "translate(6vw, -25vh) rotate(-25deg)", offset: 0.5 },
      { transform: "translate(40vw, calc(-83vh - 1em)) rotate(-15deg)" },
    ],
    { duration: 1050, easing: "ease-in" },
  ).onfinish = () => rocket.remove();

  launchConfetti(show);
}

const soundToggle = document.querySelector("#sound-toggle");
const soundKey = KEYS.sound;
let soundEnabled = true;
try {
  soundEnabled = localStorage.getItem(soundKey) !== "muted";
} catch {
  // The toggle still works for this visit.
}
let audioContext;
const melodies = {
  add: [440, 660],
  move: [540, 430],
  complete: [523, 659, 784, 1047],
  scanner: [1660, 1660],
  hotline: [440, 480, 440, 480, 440, 480],
  purchase: [784, 988, 1568],
};

async function soundContext() {
  if (!soundEnabled || !window.AudioContext) {
    return;
  }
  try {
    audioContext ??= new AudioContext();
    if (audioContext.state !== "running") {
      await audioContext.resume();
    }
    if (soundEnabled) {
      return audioContext;
    }
  } catch {
    return;
  }
}

function playNote(
  output,
  time,
  frequency,
  {
    wave = "sine",
    endFrequency = frequency,
    duration = 0.16,
    level = 0.075,
  } = {},
) {
  const context = output.context;
  const tone = context.createOscillator();
  const volume = context.createGain();
  tone.type = wave;
  tone.frequency.setValueAtTime(frequency, time);
  tone.frequency.exponentialRampToValueAtTime(endFrequency, time + duration);
  volume.gain.setValueAtTime(0.0001, time);
  volume.gain.exponentialRampToValueAtTime(level, time + 0.012);
  volume.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  tone.connect(volume).connect(output);
  tone.start(time);
  tone.stop(time + duration + 0.01);
  tone.onended = () => {
    tone.disconnect();
    volume.disconnect();
  };
}

async function playCue(name) {
  if (arcadeMuted || (quietOn && quietHours(new Date(), quietStart, 8))) {
    return;
  }
  const context = await soundContext();
  if (!context) {
    return;
  }
  const start = context.currentTime;
  for (const [index, frequency] of melodies[name].entries()) {
    playNote(context.destination, start + index * 0.065, frequency);
  }
}

const dropScores = {
  Common: {
    notes: [392, 523, 784],
    wave: "triangle",
    beat: 0.09,
    tail: 0.28,
  },
  Rare: {
    notes: [494, 622, 740, 988, 1245],
    wave: "sine",
    beat: 0.083,
    tail: 0.62,
  },
  Legendary: {
    notes: [392, 523, 659, 784, 1047, 1319, 1568],
    wave: "triangle",
    beat: 0.093,
    tail: 0.9,
    bass: 98,
  },
};

let capsuleOutput;
let capsuleSequence = 0;
function stopCapsuleSound() {
  capsuleSequence++;
  if (capsuleOutput) {
    capsuleOutput.disconnect();
    capsuleOutput = null;
  }
}

async function playCapsuleSound(tier, windup) {
  stopCapsuleSound();
  const sequence = capsuleSequence;
  const context = await soundContext();
  if (!context || sequence !== capsuleSequence) {
    return;
  }
  const output = context.createGain();
  output.connect(context.destination);
  capsuleOutput = output;
  const start = context.currentTime;
  const pop = start + windup;
  playNote(output, start, 90, {
    wave: "sawtooth",
    endFrequency: 720,
    duration: windup,
    level: 0.08,
  });
  for (const fraction of [0, 0.27, 0.48, 0.64, 0.77, 0.87, 0.94]) {
    playNote(output, start + windup * fraction, 340 + fraction * 750, {
      wave: "square",
      endFrequency: 190,
      duration: 0.04,
      level: 0.055,
    });
  }

  const score = dropScores[tier];
  playNote(output, pop, 220, {
    endFrequency: 48,
    duration: 0.34,
    level: 0.24,
  });
  for (const [index, frequency] of score.notes.entries()) {
    const time = pop + index * score.beat;
    playNote(output, time, frequency, {
      wave: score.wave,
      duration: score.tail,
      level: 0.15,
    });
    if (tier !== "Common") {
      playNote(output, time + 0.11, frequency * 2, {
        duration: 0.33,
        level: 0.045,
      });
    }
  }
  if (tier === "Legendary") {
    const finale = pop + score.notes.length * score.beat;
    for (const ratio of [1, 2, 2.5, 3]) {
      playNote(output, finale, score.bass * ratio, {
        wave: "sawtooth",
        duration: 1.1,
        level: 0.065,
      });
    }
    playNote(output, finale, 1568, { duration: 1.2, level: 0.13 });
  }
}

function updateSoundToggle() {
  soundToggle.textContent = soundEnabled ? "🔊 Sound on" : "🔇 Sound off";
  soundToggle.setAttribute("aria-pressed", soundEnabled);
}
soundToggle.onclick = () => {
  soundEnabled = !soundEnabled;
  updateSoundToggle();
  if (soundEnabled) {
    playCue("add");
  } else {
    stopCapsuleSound();
    window.speechSynthesis?.cancel();
  }
  try {
    localStorage.setItem(soundKey, soundEnabled ? "on" : "muted");
  } catch {
    // Keep the in-memory preference.
  }
};
updateSoundToggle();

function moveTask(task, category) {
  if (task.category !== category) {
    playCue("move");
  }
  task.touchedDay = localDay();
  task.category = category;
  logActivity("move", task.title, task);
  save();
  render();
  taskRows.get(task)?.querySelector(".bucket").focus();
}

const taskRows = new Map();
const rowTasks = new Map();
const lanes = new Map();
for (const bucket of buckets) {
  const lane = document.createElement("div");
  lane.className = "lane";
  const heading = document.createElement("h3");
  const count = document.createElement("small");
  heading.append(bucket.name + " ", count);
  const cards = document.createElement("div");
  lane.append(heading, cards);
  list.append(lane);
  heading.onclick = () => {
    lane.classList.toggle("collapsed");
    rememberLaneCollapse(name, lane.classList.contains("collapsed"));
  };
  lanes.set(bucket.name, { cards, count, lane });
  lane.ondragover = (event) => {
    if (draggedTask) {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      lane.classList.add("drag-over");
    }
  };
  lane.ondragleave = (event) => {
    if (!lane.contains(event.relatedTarget)) {
      lane.classList.remove("drag-over");
    }
  };
  lane.ondrop = (event) => {
    if (draggedTask) {
      event.preventDefault();
      lane.classList.remove("drag-over");
      moveTask(draggedTask, bucket.name);
      draggedTask = null;
    }
  };
}
const statusLaneNames = STATUS_LANES;
const dynamicLaneNames = new Set();
let hideEmpty = false;
function ensureLane(name) {
  if (!lanes.has(name)) {
    const lane = document.createElement("div");
    lane.className = "lane";
    const heading = document.createElement("h3");
    const count = document.createElement("small");
    heading.append(name + " ", count);
    heading.onclick = () => {
      lane.classList.toggle("collapsed");
      rememberLaneCollapse(name, lane.classList.contains("collapsed"));
    };
    const cards = document.createElement("div");
    lane.append(heading, cards);
    list.append(lane);
    lane.dataset.lane = name;
    lanes.set(name, { cards, count, lane });
    if (groupMode !== "category" && groupMode !== "status") {
      dynamicLaneNames.add(name);
    }
  }
  return lanes.get(name);
}
for (const name of statusLaneNames) {
  const lane = document.createElement("div");
  lane.className = "lane";
  lane.hidden = true;
  const heading = document.createElement("h3");
  const count = document.createElement("small");
  heading.append(name + " ", count);
  const cards = document.createElement("div");
  lane.append(heading, cards);
  list.append(lane);
  heading.onclick = () => {
    lane.classList.toggle("collapsed");
    rememberLaneCollapse(name, lane.classList.contains("collapsed"));
  };
  lane.dataset.lane = name;
  lanes.set(name, { cards, count, lane });
}
list.addEventListener("dragover", (event) => {
  const lane = event.target.closest(".lane");
  if (!lane || !event.dataTransfer.types.includes("text/task-id")) {
    return;
  }
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  lane.classList.add("drop-target");
});
list.addEventListener("dragleave", (event) => {
  const lane = event.target.closest(".lane");
  if (lane && !lane.contains(event.relatedTarget)) {
    lane.classList.remove("drop-target");
  }
});
list.addEventListener("drop", (event) => {
  const rowTarget = event.target.closest(".task");
  if (rowTarget) {
    const id = event.dataTransfer.getData("text/task-id");
    const dragged = tasks.find((entry) => entry.id === id);
    const target = rowTasks.get(rowTarget);
    if (dragged && target && dragged.id !== target.id) {
      event.preventDefault();
      tasks.splice(tasks.indexOf(dragged), 1);
      tasks.splice(tasks.indexOf(target), 0, dragged);
      save();
      render();
      playCue("move");
      announce("Reordered “" + dragged.title + "”.");
      return;
    }
  }
  const lane = event.target.closest(".lane");
  if (!lane) {
    return;
  }
  event.preventDefault();
  lane.classList.remove("drop-target");
  const id = event.dataTransfer.getData("text/task-id");
  const laneName = lane.dataset.lane;
  const task = tasks.find((entry) => entry.id === id);
  if (!task || !laneName) {
    return;
  }
  const updated = dropOnLane(task, groupMode, laneName, localDay());
  tasks = tasks.map((entry) => (entry.id === updated.id ? updated : entry));
  logActivity("move", task.title, updated);
  save();
  render();
  playCue("move");
  announce("Moved “" + task.title + "” to " + laneName + ".");
});
document.querySelector("#edit-cancel").onclick = () => editor.close();
document.querySelector("#edit-task").onsubmit = (event) => {
  event.preventDefault();
  const title = editName.value.trim();
  if (!title) {
    editName.value = "";
    editName.reportValidity();
    return;
  }
  editingTask.touchedDay = localDay();
  logActivity("edit", title, editingTask);
  if (editingTask.title !== title) {
    editHistory = recordEdit(editHistory, {
      taskId: editingTask.id,
      field: "title",
      from: editingTask.title,
      to: title,
      at: new Date().toISOString(),
    });
    saveJSON(localStorage, historyKey, editHistory);
  }
  editingTask.title = title;
  editingTask.due = editDate.value;
  editingTask.priority = editPriority.value;
  editingTask.repeat = editRepeat.value;
  editingTask.tags = editTags.value
    .split(",")
    .map((tag) => tag.trim().replace(/^#/, ""))
    .filter(Boolean);
  editingTask.subtasks = editSubtasks.value
    .split(/\r?\n/)
    .map((line) => /^\s*[-*]\s+\[( |x|X)\]\s+(.+)$/.exec(line))
    .filter(Boolean)
    .map((match) => ({
      title: match[2].trim(),
      done: match[1].toLowerCase() === "x",
    }));
  editingTask.assignee = editAssignee.value.trim();
  editingTask.blocks = [...editBlocks.selectedOptions].map(
    (option) => option.value,
  );
  editingTask.icon = editIcon.value.trim();
  editingTask.color = editColor.value;
  editingTask.url = editUrl.value.trim();
  editingTask.location = editLocation.value.trim();
  editingTask.est = Number(editEst.value) || 0;
  editingTask.energy = editEnergy.value;
  editingTask.notes = editNotes.value.trim();
  editor.close();
  save();
  render();
  const focusTarget =
    taskRows.get(editingTask)?.querySelector(".edit") || searchBox;
  focusTarget.focus();
};
const searchHistoryKey = "tasknebula.search-history.v1";
let searchHistory = loadJSON(localStorage, searchHistoryKey, []);
searchBox.oninput = () => {
  if (searchBox.value.trim().length >= 2) {
    searchHistory = pushQueryHistory(searchHistory, searchBox.value);
    saveJSON(localStorage, searchHistoryKey, searchHistory);
  }
  render();
};

const service = document.querySelector("#task-service");
const serviceContent = document.querySelector("#service-content");
const serviceActions = document.querySelector("#service-actions");

function openService(channel, title, copy) {
  document.querySelector("#service-channel").textContent = channel;
  document.querySelector("#service-title").textContent = title;
  serviceContent.textContent = copy;
  serviceActions.replaceChildren();
  if (!service.open) {
    service.showModal();
  }
}

function serviceButton(label, action, primary = false) {
  const button = document.createElement("button");
  button.className = primary ? "action" : "secondary";
  button.textContent = label;
  button.onclick = action;
  serviceActions.append(button);
  return button;
}

function closeService() {
  service.close();
}

service.addEventListener("close", () => {
  focusDialogOpen = false;
  stopFocusTimer();
  stopMeetingTimer();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && focusState.running) {
    focusState = { ...focusState, running: false };
    stopFocusTimer();
    announce("Focus timer paused (tab hidden).");
  }
});

const returnsByBoard = new Map();
function returnsLedger() {
  const key = boardKey();
  if (!returnsByBoard.has(key)) {
    let entries = [];
    try {
      entries = JSON.parse(localStorage.getItem(key + ".returns")) || [];
    } catch {
      // Brenda can hold returns for the current visit.
    }
    returnsByBoard.set(key, entries);
  }
  return returnsByBoard.get(key);
}

function saveReturns() {
  try {
    localStorage.setItem(
      boardKey() + ".returns",
      JSON.stringify(returnsLedger()),
    );
  } catch {
    document.querySelector("#storage").textContent = "Local save unavailable";
  }
}

function locateTask(task) {
  closeService();
  searchBox.value = "";
  tabs.querySelector("[data-filter=all]").click();
  const row = taskRows.get(task);
  row.scrollIntoView({ block: "center", behavior: "instant" });
  row.querySelector("input").focus({ preventScroll: true });
}

function restoreReturn(entry) {
  const ledger = returnsLedger();
  const existing = tasks.find((task) => task.id === entry.task.id);
  if (!existing) {
    entry.task.touchedDay = localDay();
    tasks.splice(entry.index, 0, entry.task);
    save();
  }
  ledger.splice(ledger.indexOf(entry), 1);
  saveReturns();
  locateTask(existing || entry.task);
}

function hotline(entry) {
  playCue("hotline");
  openService(
    "☎ Returns desk · Line 1",
    "Undo hotline",
    "We still have “" + entry.task.title + "” on the line.",
  );
  serviceButton("Restore task", () => restoreReturn(entry), true);
  serviceButton("Hang up", closeService);
}

function editTask(task) {
  editingTask = task;
  editName.value = task.title;
  editDate.value = task.due || "";
  editPriority.value = task.priority || "none";
  editRepeat.value = task.repeat || "none";
  editTags.value = (task.tags || []).join(", ");
  editSubtasks.value = (task.subtasks || [])
    .map((subtask) => "- [" + (subtask.done ? "x" : " ") + "] " + subtask.title)
    .join("\n");
  editAssignee.value = task.assignee || "";
  editBlocks.replaceChildren();
  for (const other of tasks) {
    if (other.id === task.id) {
      continue;
    }
    const option = new Option(other.title, other.id);
    option.selected = (task.blocks || []).includes(other.id);
    editBlocks.add(option);
  }
  editIcon.value = task.icon || "";
  editColor.value = task.color || "#68faff";
  editUrl.value = task.url || "";
  editLocation.value = task.location || "";
  editEst.value = task.est || "";
  editEnergy.value = task.energy || "none";
  editNotes.value = task.notes || "";
  editor.showModal();
  editName.focus();
}

function brenda() {
  openService(
    "☎ Operator 01",
    "Brenda speaking.",
    "Give me a task. I can find it on the board, change the name, or check the returns desk.",
  );
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Choose a task for Brenda");
  for (const task of tasks) {
    select.add(new Option(task.title, task.id));
  }
  if (tasks.length) {
    serviceContent.append(document.createElement("br"), select);
    const selected = () => tasks.find((task) => task.id === select.value);
    serviceButton("Find task", () => locateTask(selected()), true);
    serviceButton("Rename task", () => {
      closeService();
      editTask(selected());
    });
  }
  const returns = returnsLedger().filter(
    (entry) => !tasks.some((task) => task.id === entry.task.id),
  );
  if (returns.length) {
    serviceButton("Restore a deleted task", () => {
      openService(
        "☎ Brenda · Returns",
        "Lost property",
        "Which one are you here to collect?",
      );
      const lost = document.createElement("select");
      lost.setAttribute("aria-label", "Deleted tasks");
      for (const entry of returns) {
        lost.add(new Option(entry.task.title));
      }
      serviceContent.append(document.createElement("br"), lost);
      serviceButton(
        "Restore task",
        () => restoreReturn(returns[lost.selectedIndex]),
        true,
      );
      serviceButton("Back to Brenda", brenda);
    });
  } else {
    const note = document.createElement("p");
    note.textContent = "Returns desk: no unclaimed tasks.";
    serviceContent.append(note);
  }
  serviceButton("Hang up", closeService);
}

document.querySelector("#call-support").onclick = () => {
  playCue("hotline");
  openService(
    "☎ Customer care",
    "Your call is moderately important.",
    "Press 1 if your checkbox is making a noise. Press 2 to hear the noise.",
  );
  function transfer(listen) {
    if (listen) {
      playCue("scanner");
    }
    openService(
      "☎ Technical support",
      listen ? "That was the noise." : "Please describe the noise.",
      "We have narrowed it down to either a checkbox or a very small forklift.",
    );
    serviceButton("Transfer to Brenda", brenda, true);
    serviceButton("Escalate to senior forklift", brenda);
  }
  serviceButton("1 · Report noise", () => transfer(false));
  serviceButton("2 · Hear noise", () => transfer(true));
  serviceButton("0 · Operator", brenda);
  serviceButton("Hang up", closeService);
};

document.querySelector("#board-weather").onclick = () => {
  const open = tasks.filter((task) => !task.done);
  const today = localDay();
  const overdue = open
    .filter((task) => task.due && task.due < today)
    .sort((a, b) => a.due.localeCompare(b.due));
  openService(
    "☁ Channel 04 · Doppler desk",
    "The five-department forecast",
    open.length
      ? "Our meteorologist is pointing at your actual backlog."
      : "Clear skies across the entire board. Our meteorologist has gone bowling.",
  );
  const map = document.createElement("div");
  map.className = "weather-map";
  for (const bucket of buckets) {
    const local = open.filter((task) => task.category === bucket.name);
    const line = document.createElement("p");
    if (local.length) {
      const oldest = local.reduce((first, task) =>
        task.createdDay < first.createdDay ? task : first,
      );
      const days =
        Math.round(
          (Date.parse(today) - Date.parse(oldest.createdDay)) / 86400000,
        ) + 1;
      line.textContent =
        bucket.name +
        " · ⛈ " +
        local.length +
        " on radar. “" +
        oldest.title +
        "” enters day " +
        days +
        " of a stationary front.";
    } else {
      line.textContent = bucket.name + " · ☀ Clear";
    }
    map.append(line);
  }
  const presenter = document.createElement("strong");
  presenter.textContent = "🎤 🧑‍💼  Live at the weather wall";
  map.prepend(presenter);
  serviceContent.append(map);
  if (overdue.length) {
    const storm = overdue[0];
    serviceContent.append(
      "Tropical Storm “" +
        storm.title +
        "” has been sitting over " +
        storm.category +
        " since " +
        storm.due +
        ".",
    );
    serviceButton("Track storm", () => locateTask(storm), true);
  }
  serviceButton("Back to the board", closeService);
};

document.querySelector("#claw-machine").onclick = () => {
  const prizes = tasks.filter((task) => !task.done);
  openService(
    "🕹 Chore crane",
    "One chore, no quarters",
    prizes.length
      ? "The claw has been calibrated by the lowest bidder."
      : "Prize bin empty. Even the claw is on break.",
  );
  if (prizes.length) {
    const bin = document.createElement("div");
    bin.className = "claw-bin";
    const hook = document.createElement("span");
    hook.className = "claw-hook";
    hook.textContent = "🪝";
    const output = document.createElement("output");
    output.textContent = prizes.map((task) => task.title).join(" • ");
    bin.append(hook, output);
    serviceContent.append(bin);
    let freeRetry = false;
    const pull = serviceButton(
      "Lower claw",
      () => {
        const task = prizes[Math.floor(Math.random() * prizes.length)];
        if (!reducedMotion.matches) {
          hook.animate(
            [
              { transform: "translateY(-6px)" },
              { transform: "translateY(12px) rotate(12deg)" },
              { transform: "none" },
            ],
            { duration: 650 },
          );
        }
        playCue("move");
        if (!freeRetry && Math.random() < 0.25) {
          output.textContent =
            "Dropped “" +
            task.title +
            "” at the chute. The machine owes you a turn.";
          freeRetry = true;
          pull.textContent = "Take free turn";
        } else {
          output.textContent =
            "Prize: “" + task.title + "”. Some assembly required.";
          pull.textContent = "Go to this task";
          pull.onclick = () => locateTask(task);
        }
      },
      true,
    );
  }
  serviceButton("Leave machine", closeService);
};

function priceCheck(task) {
  playCue("scanner");
  const page =
    "Can I get a price check on " +
    task.title +
    "? Customer says it should only take five minutes.";
  openService("▥ Public address · Aisle four", "Price check", "“" + page + "”");
  if (soundEnabled && window.speechSynthesis) {
    const voice = speechSynthesis
      .getVoices()
      .find((voice) => voice.localService && voice.lang.startsWith("en"));
    if (voice) {
      const call = new SpeechSynthesisUtterance(page);
      call.voice = voice;
      speechSynthesis.cancel();
      speechSynthesis.speak(call);
    }
  }
  serviceButton(
    "Call the clerk",
    () => {
      openService(
        "▥ Aisle four · Clerk on duty",
        "Price confirmed",
        "“" +
          task.title +
          "” scans at one whole afternoon. Five minutes was the price of looking at it.",
      );
      serviceButton("Back to the board", closeService, true);
    },
    true,
  );
  serviceButton("Cancel page", closeService);
}

function rollCredits() {
  openService("TN-TV · End of transmission", "Closing credits", "");
  const roll = document.createElement("div");
  roll.className = "credit-roll";
  const roles = [
    "Executive producer",
    "Stunt coordinator",
    "Director of catering",
    "Key grip",
    "Foley artist",
  ];
  tasks.forEach((task, index) => {
    const role = document.createElement("small");
    role.textContent = roles[index % roles.length];
    const name = document.createElement("strong");
    name.textContent = task.title;
    roll.append(role, name);
  });
  const thanks = document.createElement("p");
  thanks.textContent =
    "The producers wish to thank the chair where the laundry was.";
  roll.append(thanks);
  serviceContent.append(roll);
  serviceButton("Back to the board", closeService, true);
}

function negotiate(task) {
  const tomorrow = dateOffset(1);
  const counter = dateOffset(2);
  const weekday = new Date(counter + "T12:00:00").toLocaleDateString(
    undefined,
    { weekday: "long" },
  );
  openService(
    "☏ Scheduling department",
    "“" + task.title + "” has a counteroffer.",
    "“" + weekday + ". I have a thing tomorrow.”",
  );
  function acceptDate(day) {
    task.touchedDay = localDay();
    task.snoozedUntil = day;
    closeService();
    save();
    render();
    (
      taskRows.get(task)?.querySelector(".snooze") ||
      tabs.querySelector("[aria-pressed=true]")
    ).focus();
  }
  serviceButton("Accept " + weekday, () => acceptDate(counter), true);
  serviceButton("Insist on tomorrow", () => acceptDate(tomorrow));
  for (const preset of SNOOZE_PRESETS) {
    serviceButton("Snooze: " + preset, () =>
      acceptDate(snoozeUntilFor(preset)),
    );
  }
  serviceButton("Cancel", closeService);
}

function watchReplay(task) {
  openService(
    "▶ TN Sports · Quarter speed",
    "Instant replay: " + task.title,
    "“Watch the cursor here. They know exactly where the box is.”",
  );
  for (const [index, angle] of [
    "Wide shot",
    "Checkbox cam",
    "Reverse checkbox cam",
  ].entries()) {
    const shot = document.createElement("div");
    shot.className = "replay-shot";
    shot.style.setProperty("--angle", (index - 1) * 5 + "deg");
    shot.style.setProperty("--delay", index * 1.2 + "s");
    const box = document.createElement("span");
    box.className = "replay-box";
    box.ariaHidden = "true";
    const tick = document.createElement("span");
    tick.textContent = "✓";
    box.append(tick);
    shot.append(box, angle);
    serviceContent.append(shot);
  }
  serviceButton("Back to the board", closeService, true);
}

function printReceipt() {
  const slip = document.createElement("div");
  slip.className = "till-slip";
  const items = document.createElement("ul");
  for (const task of tasks) {
    const line = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = task.title;
    line.append(name, "$0.00");
    items.append(line);
  }
  const savings = document.createElement("strong");
  savings.textContent = "YOU SAVED: the afternoon";
  const coupon = document.createElement("p");
  coupon.textContent = "✂ Coupon good for one more thing to do.";
  slip.append("TASKNEBULA • REGISTER 04", items, savings, coupon);
  serviceContent.append(slip);
}

function completionOffer(task) {
  const allDone = tasks.every((item) => item.done);
  openService(
    "✓ Checkbox services",
    allDone ? "Your thermal receipt" : "Shipment confirmed",
    "“" + task.title + "” has left the building.",
  );
  if (allDone) {
    printReceipt();
    serviceButton("Roll credits", rollCredits);
  }
  const policy = document.createElement("p");
  policy.textContent =
    "Protect this checkbox against becoming unchecked. Parts and labor included.";
  serviceContent.append(policy);
  serviceButton("Back to the board", closeService, true);
  serviceButton("Watch replay", () => watchReplay(task));
  if (task.warranty === "covered") {
    policy.textContent =
      "Policy issued. Please keep the original checkmark for your records.";
    return;
  }
  const warrantyButton = serviceButton("Add checkbox warranty", () => {
    task.touchedDay = localDay();
    task.warranty = "covered";
    save();
    render();
    policy.textContent =
      "Policy issued. Please keep the original checkmark for your records.";
    warrantyButton.remove();
    serviceActions.querySelector("button").focus();
  });
}

function render() {
  updateChannel();
  taskRows.clear();
  for (const lane of lanes.values()) {
    lane.cards.replaceChildren();
  }
  const query = searchBox.value.trim().toLowerCase();
  for (const chip of quickChips.children) {
    const filter = QUICK_FILTERS.find(
      (entry) => entry.label === chip.textContent,
    );
    chip.setAttribute(
      "aria-pressed",
      String(Boolean(filter && searchBox.value.trim() === filter.query)),
    );
  }
  const today = localDay();
  const clearanceDay = dateOffset(-7);
  const mailDay = dateOffset(-30);
  const curtainDay = dateOffset(-60);
  const completed = tasks.filter((task) => task.done).length;
  const taskOfDay = currentTaskOfDay(tasks, today);
  updateDashboard(completed);
  const openEst = tasks
    .filter((task) => !task.done)
    .reduce((sum, task) => sum + (task.est || 0), 0);
  const trackedMs = tasks.reduce((sum, task) => sum + liveTimeMs(task), 0);
  document.querySelector(".count").textContent =
    completed +
    " / " +
    tasks.length +
    " complete" +
    (openEst ? " · ~" + formatDuration(openEst * 60000) + " open est" : "") +
    (trackedMs ? " · ⏱ " + formatDuration(trackedMs) + " tracked" : "");

  for (const task of tasks) {
    const snoozed = task.snoozedUntil > today;
    if (
      !matchesFilter(filter, task, today) ||
      !matchesQuery(task, query, today)
    ) {
      continue;
    }

    const row = document
      .querySelector("#row")
      .content.firstElementChild.cloneNode(true);
    const checkbox = row.querySelector("input");
    const bucket = row.querySelector(".bucket");
    bucket.value = task.category || suggestBucket(task.title);
    bucket.setAttribute("aria-label", "Category for " + task.title);
    bucket.onchange = () => {
      moveTask(task, bucket.value);
    };
    const remove = row.querySelector(".remove");
    const date = row.querySelector("time");
    if (task.due) {
      date.dateTime = task.due;
      const overdue = !task.done && task.due < today;
      date.textContent =
        (overdue ? "⚠ " : "📅 ") +
        task.due +
        (overdue ? " · overdue" : "") +
        (relativeDates && !overdue ? " · " + relativeDue(task.due, today) : "");
      date.hidden = false;
      if (overdue) {
        row.classList.add("overdue");
      }
      date.style.cursor = "pointer";
      date.title = "Click to reschedule";
      date.onclick = () => {
        const value = window.prompt(
          "New due date for “" + task.title + "” (YYYY-MM-DD, blank to clear):",
          task.due,
        );
        if (value === null) {
          return;
        }
        const next = value.trim();
        if (next && !/^\d{4}-\d{2}-\d{2}$/.test(next)) {
          announce("Use YYYY-MM-DD.");
          return;
        }
        task.due = next;
        task.touchedDay = localDay();
        logActivity("edit", task.title, task);
        save();
        render();
        announce(next ? "Due " + next + "." : "Due date cleared.");
      };
    }
    const priorityBadge = row.querySelector(".priority");
    priorityBadge.style.cursor = "pointer";
    priorityBadge.title = "Click to cycle priority";
    priorityBadge.onclick = () => {
      const order = ["none", "low", "medium", "high"];
      task.priority =
        order[(order.indexOf(task.priority || "none") + 1) % order.length];
      task.touchedDay = localDay();
      logActivity("edit", task.title, task);
      save();
      render();
      announce("Priority: " + task.priority);
    };
    if (task.priority && task.priority !== "none") {
      priorityBadge.hidden = false;
      priorityBadge.classList.add("p-" + task.priority);
      priorityBadge.textContent =
        { low: "LOW", medium: "MED", high: "HIGH" }[task.priority] || "";
    }
    const bossBadge = row.querySelector(".boss");
    const boss = bossState(task);
    if (boss.isBoss && !task.done) {
      bossBadge.hidden = false;
      bossBadge.textContent = "👹 boss " + boss.hp + "/" + boss.max;
      bossBadge.title = "Defeat by completing all subtasks";
    }
    const blockedBadge = row.querySelector(".blocked");
    blockedBadge.style.cursor = "pointer";
    blockedBadge.onclick = () => {
      task.blocks = [];
      task.touchedDay = localDay();
      logActivity("edit", task.title, task);
      save();
      render();
      announce("Unblocked “" + task.title + "”.");
    };
    if (isBlocked(task, tasks)) {
      blockedBadge.hidden = false;
      blockedBadge.title =
        "Blocked by: " +
        (task.blocks || [])
          .map(
            (id) =>
              tasks.find((other) => other.id === id && !other.done)?.title,
          )
          .filter(Boolean)
          .join(", ");
    }
    const tagsBox = row.querySelector(".tags");
    if (task.tags && task.tags.length) {
      tagsBox.hidden = false;
      for (const tag of task.tags) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "tag";
        chip.textContent = "#" + tag;
        chip.title = "Filter by #" + tag;
        chip.onclick = () => {
          searchBox.value = tagQuery(tag);
          render();
          announce("Filtered by #" + tag);
        };
        tagsBox.append(chip);
      }
    }
    const subtasksBox = row.querySelector(".subtasks");
    if (task.subtasks && task.subtasks.length) {
      subtasksBox.hidden = false;
      const doneCount = task.subtasks.filter((subtask) => subtask.done).length;
      const progress = document.createElement("small");
      progress.textContent =
        "☑ " + doneCount + "/" + task.subtasks.length + " subtasks";
      subtasksBox.append(progress);
      task.subtasks.forEach((subtask) => {
        const label = document.createElement("label");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = subtask.done;
        box.setAttribute("aria-label", "Subtask: " + subtask.title);
        box.onchange = () => {
          subtask.done = box.checked;
          task.touchedDay = localDay();
          save();
          render();
          if (task.subtasks.every((entry) => entry.done)) {
            announce("All subtasks of “" + task.title + "” done!");
          }
        };
        const text = document.createElement("span");
        text.textContent = subtask.title;
        label.append(box, text);
        subtasksBox.append(label);
      });
    }
    if (!task.done) {
      const age = row.querySelector(".age");
      age.hidden = false;
      const days = Math.round(
        (new Date(today + "T12:00:00") -
          new Date((task.createdDay || today) + "T12:00:00")) /
          86400000,
      );
      age.style.cursor = "pointer";
      age.title = "Click to set estimate";
      age.onclick = () => {
        const value = window.prompt(
          "Estimated minutes for “" + task.title + "” (blank to clear):",
          String(task.est || ""),
        );
        if (value === null) {
          return;
        }
        const minutes = Number(value.trim());
        if (value.trim() && (!Number.isFinite(minutes) || minutes < 1)) {
          announce("Enter a positive number of minutes.");
          return;
        }
        task.est = value.trim() ? Math.min(9999, Math.round(minutes)) : 0;
        task.touchedDay = localDay();
        logActivity("edit", task.title, task);
        save();
        render();
        announce(
          task.est ? "Estimate ~" + task.est + "m." : "Estimate cleared.",
        );
      };
      age.textContent =
        "day " +
        (days + 1) +
        (task.est ? " · ~" + task.est + "m est" : "") +
        (task.timeMs ? " · ⏱ " + formatDuration(task.timeMs) : "") +
        (task.energy && task.energy !== "none" ? " · ⚡" + task.energy : "");
    }
    const assigneeChip = row.querySelector(".assignee");
    assigneeChip.style.cursor = "pointer";
    assigneeChip.title = "Click to set assignee";
    assigneeChip.onclick = () => {
      const value = window.prompt(
        "Assignee for “" + task.title + "” (blank to clear):",
        task.assignee || "",
      );
      if (value === null) {
        return;
      }
      task.assignee = value.trim();
      task.touchedDay = localDay();
      logActivity("edit", task.title, task);
      save();
      render();
      announce(
        task.assignee
          ? "Assigned to " + task.assignee + "."
          : "Assignee cleared.",
      );
    };
    if (task.assignee) {
      assigneeChip.hidden = false;
      assigneeChip.textContent = "👤 " + task.assignee;
    }
    const locationChip = row.querySelector(".location");
    locationChip.style.cursor = "pointer";
    locationChip.title = "Click to set location";
    locationChip.onclick = () => {
      const value = window.prompt(
        "Location for “" + task.title + "” (blank to clear):",
        task.location || "",
      );
      if (value === null) {
        return;
      }
      task.location = value.trim();
      task.touchedDay = localDay();
      logActivity("edit", task.title, task);
      save();
      render();
      announce(
        task.location
          ? "Location: " + task.location + "."
          : "Location cleared.",
      );
    };
    if (task.location) {
      locationChip.hidden = false;
      locationChip.textContent = "📍 " + task.location;
    }
    if (task.url) {
      const link = document.createElement("a");
      link.className = "task-link";
      link.href = task.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "🔗 link";
      row.querySelector(".bucket").before(link);
    }
    if (task.color) {
      row.style.setProperty("--task-color", task.color);
    }
    if (!task.done && task.createdDay <= clearanceDay) {
      const sticker = row.querySelector(".clearance");
      sticker.hidden = false;
      sticker.querySelector("span").textContent =
        "Was: " + task.title + ". Now: " + task.title + ".";
    }
    const policy = row.querySelector(".task-policy");
    if (task.warranty) {
      policy.hidden = false;
      policy.classList.toggle("claim-stamp", task.warranty === "denied");
      policy.textContent =
        task.warranty === "denied"
          ? "DENIED: checkbox operated in reverse"
          : "✓ Covered by extended checkbox warranty";
    }
    if (!task.done) {
      const snooze = document.createElement("button");
      snooze.className = "snooze";
      snooze.textContent = snoozed ? "Wake now" : "Snooze";
      if (snoozed) {
        date.hidden = false;
        date.textContent =
          (task.due ? "📅 " + task.due + " · " : "") +
          "Snoozed until " +
          task.snoozedUntil;
        date.dateTime = task.snoozedUntil;
      }
      snooze.onclick = () => {
        if (snoozed) {
          task.touchedDay = localDay();
          delete task.snoozedUntil;
          save();
          render();
          taskRows.get(task).querySelector(".snooze").focus();
        } else {
          negotiate(task);
        }
      };
      remove.before(snooze);
    } else {
      const replay = document.createElement("button");
      replay.textContent = "Watch replay";
      replay.onclick = () => watchReplay(task);
      remove.before(replay);
      if (task.warranty !== "covered") {
        const warranty = document.createElement("button");
        warranty.textContent = "Checkbox warranty";
        warranty.onclick = () => completionOffer(task);
        remove.before(warranty);
      }
    }
    row.querySelector(".edit").onclick = () => editTask(task);
    row.querySelector(".duplicate").onclick = () => {
      const copy = {
        id: taskId(),
        title: task.title,
        done: false,
        category: task.category,
        createdDay: localDay(),
        due: task.due,
        priority: task.priority || "none",
        repeat: "none",
        tags: [...(task.tags || [])],
        subtasks: (task.subtasks || []).map((subtask) => ({
          title: subtask.title,
          done: false,
        })),
      };
      tasks.unshift(copy);
      save();
      render();
      playCue("add");
      announce("Duplicated “" + task.title + "”");
    };
    const pinButton = row.querySelector(".pin");
    pinButton.textContent = task.pinned ? "📍" : "📌";
    pinButton.onclick = () => {
      task.pinned = !task.pinned;
      task.touchedDay = localDay();
      save();
      render();
      announce(task.pinned ? "Pinned to the top of the lane." : "Unpinned.");
    };
    const reactButton = row.querySelector(".react");
    const reactionsBox = row.querySelector(".reactions");
    if (reactionsBox) {
      reactionsBox.textContent = reactionSummary(task.reactions);
      reactionsBox.hidden = !reactionsBox.textContent;
    }
    reactButton.onclick = () => {
      const emoji =
        REACTIONS[Object.keys(task.reactions || {}).length % REACTIONS.length];
      task.reactions = toggleReaction(task, emoji);
      save();
      render();
      announce("Reacted " + emoji + " to “" + task.title + "”");
    };
    const starButton = row.querySelector(".star");
    starButton.textContent = task.starred ? "★" : "☆";
    starButton.onclick = () => {
      task.starred = !task.starred;
      task.touchedDay = localDay();
      save();
      render();
      announce(task.starred ? "Starred." : "Unstarred.");
    };
    row.querySelector(".info").onclick = () => {
      selectForDetail(task);
      if (!split) {
        taskDetails(task);
      }
    };
    const commentButton = row.querySelector(".comment");
    const commentCount = (task.comments || []).length;
    if (commentCount) {
      commentButton.textContent = "💬 " + commentCount;
    }
    commentButton.onclick = () => openComments(task);
    const timerButton = row.querySelector(".timer");
    const loggedMinutes = Math.round((task.timeMs || 0) / 60000);
    timerButton.textContent = task.timerStarted
      ? "⏸ " + loggedMinutes + "m"
      : "⏱" + (loggedMinutes ? " " + loggedMinutes + "m" : "");
    timerButton.onclick = () => {
      if (task.timerStarted) {
        task.timeMs = (task.timeMs || 0) + (Date.now() - task.timerStarted);
        delete task.timerStarted;
        announce(
          "Timer stopped · " +
            Math.round(task.timeMs / 60000) +
            " min total on “" +
            task.title +
            "”",
        );
      } else {
        task.timerStarted = Date.now();
        announce("Timer started on “" + task.title + "”");
      }
      task.touchedDay = localDay();
      save();
      render();
    };
    row.querySelector(".barcode").onclick = () => priceCheck(task);
    const lastTouch = task.touchedDay || task.createdDay;
    if (!task.done && lastTouch <= mailDay) {
      const tenant = row.querySelector(".tenant");
      tenant.hidden = false;
      tenant.textContent =
        lastTouch <= curtainDay
          ? "🪟 Tenant has put up curtains. Notice must be served in person."
          : "✉ Now receiving mail at this checkbox.";
      if (lastTouch <= curtainDay) {
        const notice = document.createElement("button");
        notice.textContent = "Serve notice";
        notice.onclick = () => checkbox.click();
        remove.before(notice);
      }
    }
    row.ondragstart = (event) => {
      draggedTask = task;
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", task.title);
    };
    row.ondragend = () => {
      draggedTask = null;
      for (const lane of list.querySelectorAll(".drag-over")) {
        lane.classList.remove("drag-over");
      }
    };
    const titleSpan = row.querySelector("label span");
    const titleText =
      (task.icon ? task.icon + " " : "") +
      (task === taskOfDay ? "🌟 " : "") +
      task.title;
    titleSpan.replaceChildren();
    for (const part of highlightParts(titleText, query)) {
      if (part.match) {
        const mark = document.createElement("mark");
        mark.textContent = part.text;
        titleSpan.append(mark);
      } else {
        titleSpan.append(part.text);
      }
    }
    if (task === taskOfDay) {
      row.classList.add("totd");
      row.title = "Task of the day";
    }
    titleSpan.ondblclick = () => {
      titleSpan.contentEditable = "true";
      titleSpan.focus();
      const finish = () => {
        titleSpan.contentEditable = "false";
        const next = titleSpan.textContent.replace(/^🌟\s*/, "").trim();
        if (next && next !== task.title) {
          task.title = next;
          task.touchedDay = localDay();
          logActivity("edit", next);
          save();
        }
        render();
      };
      titleSpan.onblur = finish;
      titleSpan.onkeydown = (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          titleSpan.blur();
        } else if (event.key === "Escape") {
          titleSpan.textContent = task.title;
          titleSpan.blur();
        }
      };
    };
    checkbox.checked = task.done;

    checkbox.onchange = () => {
      const position = Array.from(list.querySelectorAll(".task")).indexOf(row);
      task.touchedDay = localDay();
      task.done = checkbox.checked;
      logActivity(task.done ? "complete" : "uncomplete", task.title, task);
      if (task.done) {
        delete task.snoozedUntil;
        delete task.warranty;
        const streakBefore = currentStreak();
        recordCompletionDay();
        const hit = milestoneHit(streakBefore, currentStreak());
        if (hit) {
          awardCoins(hit.coins);
          announce(
            "🔥 " +
              hit.days +
              "-day streak milestone! +" +
              hit.coins +
              " coins",
          );
        }
        catLedger = recordCompletion(catLedger, task.category || "untagged");
        saveJSON(localStorage, catKey, catLedger);
        maybeCredits();
        const freed = dependentsOf(task, tasks).filter(
          (dep) => !isBlocked(dep, tasks),
        );
        if (freed.length) {
          announce("Unblocked: " + freed.map((dep) => dep.title).join(", "));
        }
        const xpGain = xpGainFor(task.priority);
        awardXp(xpGain);
        awardCoins(
          5 + ({ low: 1, medium: 2, high: 3 }[task.priority || "none"] || 0),
        );
        announce("Shipped “" + task.title + "” · +" + xpGain + " XP");
        progressQuest();
        checkAchievements();
        if (task.repeat && task.repeat !== "none") {
          tasks.push({
            id: taskId(),
            title: task.title,
            done: false,
            category: task.category,
            createdDay: localDay(),
            due: nextDue(task, localDay()),
            repeat: task.repeat,
            priority: task.priority || "none",
          });
        }
        playCue("complete");
        celebrateCompletion();
        document.querySelector("#crawl").textContent =
          "✦ JUST SHIPPED /// " +
          task.title +
          " /// Another satisfied checkbox ///";
        document.querySelector(".burst").innerText = "SOLD!";
        if (!reducedMotion.matches) {
          progressFill.animate(
            [
              {
                backgroundPosition: "0% 50%",
                maskPosition: "0 0, 0 0",
                filter: "brightness(1)",
              },
              {
                backgroundPosition: "100% 50%",
                maskPosition: "80px 0, 0 0",
                filter: "brightness(1.35)",
              },
            ],
            { duration: 950, easing: "ease-out" },
          );
        }
      }
      if (!task.done && task.warranty === "covered") {
        task.warranty = "denied";
      }
      save();
      if (task.done && player) {
        recordScore(task.id);
      }
      render();
      focusRow(position);
      if (
        task.done &&
        (filter === "open" || tasks.every((item) => item.done))
      ) {
        completionOffer(task);
      } else if (task.warranty === "denied" && filter === "done") {
        openService(
          "Checkbox claims department",
          "Claim denied",
          "“" + task.title + "”: checkbox operated in reverse.",
        );
        serviceButton("Back to the board", closeService, true);
      }
    };
    remove.ariaLabel = "Delete " + task.title;
    remove.onclick = () => {
      const position = Array.from(list.querySelectorAll(".task")).indexOf(row);
      const index = tasks.indexOf(task);
      logActivity("delete", task.title, task);
      tasks.splice(index, 1);
      save();
      render();
      focusRow(position);
      const entry = { task, index };
      returnsLedger().unshift(entry);
      saveReturns();
      hotline(entry);
    };
    const laneKey = laneKeyFor(task, groupMode, today);
    ensureLane(laneKey).cards.append(row);
    taskRows.set(task, row);
    rowTasks.set(row, task);
    row.classList.toggle("selected", selectedIds.has(task.id));
    row.addEventListener("click", (event) => {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey) {
        return;
      }
      if (event.target.closest("button, input, select, a, textarea, label")) {
        return;
      }
      event.preventDefault();
      selectedIds = toggleSelection(selectedIds, task.id);
      render();
    });
    row.draggable = true;
    row.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/task-id", task.id);
      event.dataTransfer.effectAllowed = "move";
      row.classList.add("dragging");
    });
    row.addEventListener("dragend", () => row.classList.remove("dragging"));
  }

  for (const [name, lane] of lanes) {
    let visible;
    if (groupMode === "category") {
      visible = !statusLaneNames.includes(name) && !dynamicLaneNames.has(name);
    } else if (groupMode === "status") {
      visible = statusLaneNames.includes(name);
    } else {
      visible = dynamicLaneNames.has(name);
    }
    if (visible && hideEmpty && !lane.cards.childElementCount) {
      visible = false;
    }
    lane.lane.hidden = !visible;
  }
  for (const name of [...dynamicLaneNames]) {
    if (!lanes.get(name).cards.childElementCount) {
      lanes.get(name).lane.remove();
      lanes.delete(name);
      dynamicLaneNames.delete(name);
    }
  }
  for (const [name, lane] of lanes) {
    lane.lane.classList.toggle("collapsed", collapsedLanes.has(name));
  }
  saveJSON(localStorage, sortKey, sortMode);
  saveJSON(localStorage, groupKey, groupMode);
  updateHealthChip();
  updateBulkBar();

  const radar = document.querySelector("#radar");
  if (radar) {
    radar.replaceChildren();
    for (const dueTask of nextDueTasks(tasks, today, 3)) {
      const item = document.createElement("li");
      item.textContent = dueTask.due + " · " + dueTask.title;
      radar.append(item);
    }
  }
  const pendingCount = tasks.filter((task) => !task.done).length;
  if (navigator.setAppBadge) {
    navigator.setAppBadge(pendingCount).catch(() => {});
  }

  const compare = pinnedFirst(SORTERS[sortMode] || SORTERS.manual);
  for (const { cards } of lanes.values()) {
    [...cards.children]
      .sort((rowA, rowB) => compare(rowTasks.get(rowA), rowTasks.get(rowB)))
      .forEach((row) => cards.append(row));
  }

  const empty = document.querySelector("#empty");
  for (const { cards, count } of lanes.values()) {
    count.textContent = "(" + cards.childElementCount + ")";
  }
  empty.hidden = taskRows.size > 0;
  const messages = {
    all: "Your cart is empty. Add a task to open the studio.",
    open: tasks.some((task) => !task.done)
      ? "The remaining tasks are snoozing. Find them in All orders."
      : "All clear. Every mission is complete.",
    done: "No shipments yet. Check off a task to send it out.",
    due: "No dated tasks here. Set a due date via Edit.",
    overdue: "Nothing overdue. The reef is calm.",
    week: "Nothing due in the next 7 days.",
    untagged: "Everything is tagged. Suspiciously organized.",
  };
  empty.textContent = query
    ? "No matching tasks in this view."
    : messages[filter];
  renderDetail();
}

function focusRow(position) {
  const cards = list.querySelectorAll(".task");
  const next = cards[Math.min(position, cards.length - 1)];
  const target = next
    ? next.querySelector("input")
    : tabs.querySelector("[aria-pressed=true]");
  target.focus();
}

const surpriseTasks = [
  "Fix the spreadsheet that lists all our spreadsheets",
  "Mark the banana urgent before it develops freckles",
  "Give the smoke alarm a deadline for its next chirp",
  "Fix the haunted pivot table by complimenting column B",
  "Assign an urgent chaperone to the reply-all button",
  "Move today's existential crisis to a smaller room",
  "Fix the printer by introducing it to a younger printer",
  "Write an urgent incident report about the missing good spoon",
  "Set a deadline for choosing a new deadline",
  "Fix the typo on the Employee of the Moth plaque",
  "Tell the urgent potato its ticket has been escalated",
  "Fix the chair that applauds whenever anyone stands",
  "Put an urgent sticky note on the sticky note shortage",
  "Decide today which panic belongs on the shared calendar",
  "Fix the fridge light's work-life balance",
  "Get the emergency backup kazoo tuned today",
  "Fix the progress bar stuck at spiritually complete",
  "Tell the cactus its growth review is today",
  "Fix the office clock's commitment to yesterday",
  "Declare an urgent truce between the two thermostats",
  "Ship a patch that makes the kettle say finally",
  "Build a tiny stage for the quarterly stapler keynote",
  "Deploy the emotional support loading spinner",
  "Launch the beta version of Thursday",
  "Release the meeting minutes as a concept album",
  "Build a velvet rope around the premium biscuits",
  "Ship the office fern its first royalty cheque",
  "Code a dark mode for the inside of the cupboard",
  "Launch a podcast with the microwave beep",
  "Release the director's cut of the lunch menu",
  "Build a cardboard charging dock for one grape",
  "Ship a firmware update to the motivational poster",
  "Deploy a second mascot to supervise the first mascot",
  "Launch a waiting list for the shorter waiting list",
  "Build a trophy for opening the right tab first try",
  "Release a patch note explaining why the rug moved",
  "Ship one artisanal pixel to the design department",
  "Build a tiny drawbridge over the keyboard crumbs",
  "Deploy a screensaver that looks busy on my behalf",
  "Launch a loyalty programme for people who leave early",
  "Wash the mug that now qualifies as a terrarium",
  "Buy one ceremonial lime for the department",
  "Clean the drawer marked miscellaneous cables of destiny",
  "Do the laundry before the socks elect a mayor",
  "Cook the noodles according to the terms of service",
  "Buy googly eyes for the office hole punch",
  "Wash the spoon from the great yoghurt incident",
  "Clean the whiteboard without disturbing the ancient prophecy",
  "Buy a smaller basket to organise the basket collection",
  "Give the grocery list a season finale",
  "Clean the toaster's crumb archive",
  "Wash the reusable bag full of other reusable bags",
  "Buy milk with a more ambitious personal brand",
  "Cook a potato shaped like the company logo",
  "Clean the shelf reserved for future shelf organisers",
  "Fold the laundry into legally distinct rectangles",
  "Buy the fancy dish soap and expense it to morale",
  "Wash the fruit bowl's single decorative pebble",
  "Clean the crumbs out of the executive crumb tray",
  "Buy a label maker label for the label maker",
  "Email the pigeon our revised flight policy",
  "Schedule a meeting to retire the meeting about chairs",
  "Reply to the calendar invite with a weather forecast",
  "Invoice the cat for premium sunbeam access",
  "Call the hold music hotline to request an encore",
  "Email the team a smaller photo of the big sandwich",
  "Circle back with the boomerang procurement team",
  "Invite the mute button to its own exit meeting",
  "Reply to the fridge magnet's passive-aggressive memo",
  "Send an invoice for thinking about the invoice",
  "Call a meeting to choose the official meeting biscuit",
  "Email the moon about its inconsistent office hours",
  "Clear the inbox down to one load-bearing newsletter",
  "Reply to the survey asking how surveys make you feel",
  "Call the lift and congratulate it on moving up",
  "Email a permission slip for wearing the big headphones",
  "Draft a meeting agenda entirely in bird noises",
  "Send the inbox a postcard from annual leave",
  "Invoice the vending machine for swallowing my afternoon",
  "Circle back once more for the little dotted line",
  "Give the spare key a mysterious backstory",
  "Rank the clouds by their potential as office furniture",
  "Rename the Wi-Fi after its greatest fear",
  "Teach the houseplant the difference between debit and credit",
  "Measure the hallway in units of baguette",
  "Write a heartfelt endorsement for the undo button",
  "Award the stapler a blue belt in paperwork",
  "Pick a walk-on song for opening the curtains",
  "Count how many pens are secretly one pen",
  "Put a miniature graduation cap on the last teabag",
  "Draw a floor plan of the dream you barely remember",
  "Appoint a vice president of turning things sideways",
  "Give every browser tab a horse racing name",
  "Audit the vibes under the sofa cushion",
  "Write a haiku about a mildly warm charger",
  "Find a tasteful frame for the parking receipt",
  "Ask the mirror to sign a mutual reflection agreement",
  "Coach the rubber duck through its impostor syndrome",
  "Name a constellation after the holes in the colander",
  "Issue a press release confirming the existence of soup",
];

function flyIn(row, source) {
  const target = row.getBoundingClientRect();
  const origin = source.getBoundingClientRect();
  row.style.setProperty(
    "--flight-x",
    Math.max(-150, Math.min(150, origin.left - target.left)) + "px",
  );
  row.style.setProperty(
    "--flight-y",
    Math.max(-180, Math.min(-45, origin.bottom - target.top)) + "px",
  );
  row.classList.add("arriving");
  row.addEventListener("animationend", () => row.classList.remove("arriving"), {
    once: true,
  });
}
function addTask(title, source) {
  const parsed = parseTaskInput(title);
  const fields = {
    title: parsed.title,
    done: false,
    category: suggestBucket(parsed.title),
    due: parsed.due,
    tags: parsed.tags,
    priority:
      parsed.priority !== "none" ? parsed.priority : autoPriority(parsed.title),
    est: parsed.est || 0,
  };
  const task = {
    id: taskId(),
    createdDay: localDay(),
    priority: "none",
    repeat: "none",
    tags: [],
    subtasks: [],
    ...fields,
  };
  tasks.unshift(task);
  if (source === input) {
    const related = suggestBlockers(
      parsed.title,
      tasks.filter((other) => other.id !== task.id),
    );
    if (related.length) {
      announce(
        "Related open task: “" +
          related[0].title +
          "” — link it as a blocker in the editor (e).",
      );
    }
  }
  if (Math.random() < 0.12 && commercials.length) {
    const ad = commercials[Math.floor(Math.random() * commercials.length)];
    setTimeout(
      () => announce("Sponsored: " + ad.title + " — " + ad.brand),
      1500,
    );
  }
  const normalized = parsed.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  if (
    normalized &&
    tasks.some(
      (other) =>
        other.id !== task.id &&
        other.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, " ")
          .trim() === normalized,
    )
  ) {
    announce("Heads up: a task with the same name already exists.");
  }
  logActivity("add", parsed.title, task);
  searchBox.value = "";
  if (filter === "done") {
    tabs.querySelector("[data-filter=all]").click();
  }
  save();
  render();
  playCue("add");
  announce("Added task “" + title + "”");
  flyIn(taskRows.get(task), source);
}

document.querySelector("#surprise-task").addEventListener("click", (event) => {
  const existingTitles = new Set(tasks.map((task) => task.title));
  const remaining = surpriseTasks.filter((title) => !existingTitles.has(title));
  const pool = remaining.length ? remaining : surpriseTasks;
  addTask(pool[Math.floor(Math.random() * pool.length)], event.currentTarget);
});

input.form.onsubmit = (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) {
    input.value = "";
    input.reportValidity();
    return;
  }
  addTask(title, input);
  input.value = "";
  input.focus();
};

for (const tab of tabs.children) {
  tab.onclick = () => {
    filter = tab.dataset.filter;
    saveJSON(localStorage, filterKey, filter);
    for (const button of tabs.children) {
      button.setAttribute("aria-pressed", button === tab);
    }
    render();
  };
}
const voiceButton = document.querySelector("#voice-add");
const SpeechRecognitionCtor =
  window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognitionCtor) {
  voiceButton.hidden = true;
} else {
  voiceButton.onclick = () => {
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = navigator.language;
    recognition.onresult = (event) => {
      input.value = event.results[0][0].transcript;
      input.focus();
    };
    recognition.onend = () => {
      voiceButton.textContent = "🎤";
    };
    voiceButton.textContent = "🎙️";
    recognition.start();
  };
}
const sortSelect = document.querySelector("#task-sort");
const groupSelect = document.querySelector("#group-mode");
if (groupSelect) {
  groupSelect.onchange = () => {
    groupMode = groupSelect.value;
    render();
    announce("Grouped by " + groupMode + ".");
  };
}
const hideEmptyBox = document.querySelector("#hide-empty");
if (hideEmptyBox) {
  hideEmptyBox.onchange = () => {
    hideEmpty = hideEmptyBox.checked;
    render();
  };
}
sortSelect.onchange = () => {
  sortMode = sortSelect.value;
  render();
};
window.addEventListener("storage", (event) => {
  if (event.key !== boardKey()) {
    return;
  }
  try {
    const saved = localStorage.getItem(boardKey());
    if (saved === null) {
      return;
    }
    const data = JSON.parse(saved);
    tasks = boardId ? data.tasks : data;
    for (const task of tasks) {
      normalizeTask(task);
    }
    render();
  } catch {
    // Another tab wrote something unreadable; keep our copy.
  }
});
render();
applyFlags();
for (const button of tabs.children) {
  button.setAttribute("aria-pressed", button.dataset.filter === filter);
}
sortSelect.value = sortMode;
if (groupSelect) {
  groupSelect.value = groupMode;
}
spawnRecurringTemplates();
const hashMatch = /^#task-(.+)$/.exec(location.hash);
if (hashMatch) {
  const linked = tasks.find((task) => task.id === hashMatch[1]);
  if (linked) {
    locateTask(linked);
  }
}
const quickAdd = params.get("add");
if (quickAdd) {
  addTask(quickAdd, input);
  const cleanUrl =
    location.pathname +
    (boardId ? "?board=" + encodeURIComponent(boardId) : "");
  history.replaceState(null, "", cleanUrl);
}
const snapshotsKey = "tasknebula.snapshots.v1";
let snapshots = loadJSON(localStorage, snapshotsKey, []);
snapshots = pushSnapshot(snapshots, boardSnapshot(tasks, localDay()));
saveJSON(localStorage, snapshotsKey, snapshots);
applyLocale();
applyComfort();
applySplit();
lockScreen();

const lastBackupKey = KEYS.lastBackup;
const lastBackup = Number(loadJSON(localStorage, lastBackupKey, 0));
if (!lastBackup || Date.now() - lastBackup > 86400000) {
  exportBackup();
  saveJSON(localStorage, lastBackupKey, Date.now());
}

const lastLoginKey = KEYS.lastLogin;
const lastLogin = loadJSON(localStorage, lastLoginKey, "");
const todayLogin = localDay();
if (lastLogin !== todayLogin) {
  saveJSON(localStorage, lastLoginKey, todayLogin);
  awardCoins(10);
  announce("☀️ Daily login bonus: +10 coins");
}

const palette = document.querySelector("#palette");
const paletteInput = document.querySelector("#palette-input");
const paletteList = document.querySelector("#palette-list");
const importFile = document.querySelector("#import-file");
let paletteIndex = 0;
const commandHistoryKey = "tasknebula.command-history.v1";
let commandHistory = loadJSON(localStorage, commandHistoryKey, []);

function exportBackup() {
  const data = collectBackup(localStorage);
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "tasknebula-backup.json";
  link.click();
  URL.revokeObjectURL(url);
  announce("Backup exported.");
}

importFile.onchange = () => {
  const file = importFile.files[0];
  importFile.value = "";
  if (!file) {
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = parseBackup(String(reader.result));
      if (!parsed.ok) {
        throw new Error();
      }
      const summary = backupSummary(parsed.data);
      if (
        !window.confirm(
          "Replace all local TaskNebula data with this backup (" +
            summary.keys +
            " keys, " +
            summary.tasks +
            " tasks)?",
        )
      ) {
        return;
      }
      applyBackup(localStorage, parsed.data);
      announce("Backup imported. Reloading.");
      location.reload();
    } catch {
      announce("That file is not a TaskNebula backup.");
    }
  };
  reader.readAsText(file);
};

function resetBoard() {
  if (
    !window.confirm(
      "Delete every task and all local TaskNebula data? This cannot be undone.",
    )
  ) {
    return;
  }
  const keys = [];
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);
    if (key && key.startsWith("tasknebula.")) {
      keys.push(key);
    }
  }
  for (const key of keys) {
    localStorage.removeItem(key);
  }
  location.reload();
}

function exportMarkdown() {
  const lines = tasks.map(
    (task) =>
      "- [" +
      (task.done ? "x" : " ") +
      "] " +
      task.title +
      (task.due ? " (due " + task.due + ")" : "") +
      " — " +
      (task.category || ""),
  );
  const blob = new Blob(["# TaskNebula board\n\n" + lines.join("\n") + "\n"], {
    type: "text/markdown",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "tasknebula-tasks.md";
  link.click();
  URL.revokeObjectURL(url);
  announce("Tasks exported as Markdown.");
}

function importMarkdown() {
  const picker = document.createElement("input");
  picker.type = "file";
  picker.accept = ".md,.txt,text/markdown,text/plain";
  picker.onchange = () => {
    const file = picker.files[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      let added = 0;
      for (const line of String(reader.result).split(/\r?\n/)) {
        const match = /^\s*[-*]\s+\[( |x|X)\]\s+(.+)$/.exec(line);
        if (match) {
          tasks.push({
            id: taskId(),
            title: match[2].trim(),
            done: match[1].toLowerCase() === "x",
            category: suggestBucket(match[2].trim()),
            createdDay: localDay(),
            priority: "none",
            repeat: "none",
          });
          added++;
        }
      }
      if (added) {
        save();
        render();
        announce("Imported " + added + " tasks from Markdown.");
      } else {
        announce("No checklist items found in that file.");
      }
    };
    reader.readAsText(file);
  };
  picker.click();
}

function longestStreak() {
  const days = [...doneDays].sort();
  let best = 0;
  let run = 0;
  let previous = null;
  for (const day of days) {
    run = previous && dayPlus(previous, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }
  return best;
}

function careerStats() {
  const shipped = tasks.filter((task) => task.done).length;
  openService(
    "TN-Analytics · Metrics desk",
    "Career stats",
    "Everything the Department of Upward Lines has on file about you.",
  );
  const list = document.createElement("ul");
  list.className = "stats-list";
  const rows = [
    ["Tasks tracked", tasks.length],
    ["Shipped", shipped],
    ["On deck", tasks.length - shipped],
    ["Current streak", currentStreak() + " days"],
    ["Longest streak", longestStreak() + " days"],
    ["XP · level", xp + " XP · Lv " + levelFor(xp)],
    [
      "Badges collected",
      Object.keys(club.badges).length + " / " + badges.length,
    ],
    ["Capsule pity", (club.pity || 0) + " / 10"],
    ["Achievements unlocked", achievements.length],
  ];
  for (const [label, value] of rows) {
    const item = document.createElement("li");
    item.textContent = label + ": " + value;
    list.append(item);
  }
  serviceContent.append(list);
  serviceButton("Back to the board", closeService, true);
}

function toggleFocusMode() {
  const on = document.body.classList.toggle("focus-mode");
  announce(
    on ? "Focus mode on. Ctrl+K opens the palette to exit." : "Focus mode off.",
  );
}

function clearShipped() {
  const shipped = tasks.filter((task) => task.done);
  if (!shipped.length) {
    announce("Nothing shipped to clear.");
    return;
  }
  if (
    !window.confirm(
      "Move " + shipped.length + " shipped task(s) to the returns desk?",
    )
  ) {
    return;
  }
  const ledger = returnsLedger();
  for (const task of shipped) {
    ledger.unshift({ task, index: tasks.indexOf(task) });
  }
  tasks = tasks.filter((task) => !task.done);
  save();
  saveReturns();
  render();
  announce(
    "Cleared " + shipped.length + " shipped tasks. Ctrl+Z restores the latest.",
  );
}

const notifyKey = "tasknebula.notified.v1";
let notified = [];
try {
  notified = JSON.parse(localStorage.getItem(notifyKey)) || [];
} catch {
  notified = [];
}
let remindersEnabled = false;
try {
  remindersEnabled = localStorage.getItem("tasknebula.reminders") === "on";
} catch {
  remindersEnabled = false;
}

function checkDueReminders() {
  if (
    !remindersEnabled ||
    !("Notification" in window) ||
    Notification.permission !== "granted" ||
    (quietOn && quietHours(new Date(), quietStart, 8))
  ) {
    return;
  }
  const today = localDay();
  for (const task of tasks) {
    if (task.done || !task.due || task.due > today) {
      continue;
    }
    const key = task.id + ":" + today;
    if (notified.includes(key)) {
      continue;
    }
    notified.push(key);
    if (notified.length > 200) {
      notified = notified.slice(-200);
    }
    try {
      localStorage.setItem(notifyKey, JSON.stringify(notified));
    } catch {
      // Keep the in-memory list.
    }
    new Notification("TaskNebula · due today", {
      body:
        task.title +
        (task.due < today ? " (overdue since " + task.due + ")" : ""),
    });
  }
}

function toggleReminders() {
  if (!("Notification" in window)) {
    announce("Notifications are not available in this browser.");
    return;
  }
  if (!remindersEnabled) {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        remindersEnabled = true;
        try {
          localStorage.setItem("tasknebula.reminders", "on");
        } catch {
          // Keep the in-memory preference.
        }
        announce("Due reminders enabled.");
        checkDueReminders();
      } else {
        announce("Notification permission was not granted.");
      }
    });
  } else {
    remindersEnabled = false;
    try {
      localStorage.setItem("tasknebula.reminders", "off");
    } catch {
      // Keep the in-memory preference.
    }
    announce("Due reminders disabled.");
  }
}
setInterval(checkDueReminders, 60000);
if (remindersEnabled) {
  checkDueReminders();
}

const digestKey = "tasknebula.digest.v1";
let lastDigest = "";
try {
  lastDigest = localStorage.getItem(digestKey) || "";
} catch {
  lastDigest = "";
}
function maybeDigest() {
  if (
    !remindersEnabled ||
    !("Notification" in window) ||
    Notification.permission !== "granted" ||
    (quietOn && quietHours(new Date(), quietStart, 8))
  ) {
    return;
  }
  const now = new Date();
  const hour = now.getHours();
  if (hour !== 9 && hour !== 18) {
    return;
  }
  const key = localDay() + "T" + hour;
  if (lastDigest === key) {
    return;
  }
  const pending = tasks.filter((task) => !task.done).length;
  const shippedToday = doneDays.includes(localDay());
  lastDigest = key;
  try {
    localStorage.setItem(digestKey, key);
  } catch {
    // Keep the in-memory marker.
  }
  new Notification(
    hour === 9
      ? "TaskNebula · morning briefing"
      : "TaskNebula · end-of-day digest",
    {
      body:
        hour === 9
          ? pending + " task(s) on deck today."
          : (shippedToday
              ? "You shipped today. "
              : "Nothing shipped yet today. ") +
            pending +
            " still on deck.",
    },
  );
}
setInterval(maybeDigest, 60000);

const achieveKey = "tasknebula.achievements.v1";
let achievements = [];
try {
  achievements = JSON.parse(localStorage.getItem(achieveKey)) || [];
} catch {
  achievements = [];
}
function checkAchievements() {
  const shipped = tasks.filter((task) => task.done).length;
  const milestones = [
    ["first-blood", "First shipment", shipped >= 1],
    ["ten-shipped", "10 tasks shipped", shipped >= 10],
    ["fifty-shipped", "50 tasks shipped", shipped >= 50],
    ["centurion", "100 tasks shipped", shipped >= 100],
    ["streak-3", "3-day streak", currentStreak() >= 3],
    ["streak-7", "7-day streak", currentStreak() >= 7],
    ["streak-30", "30-day streak", currentStreak() >= 30],
    ["level-5", "Level 5 reached", levelFor(xp) >= 5],
    ["level-10", "Level 10 reached", levelFor(xp) >= 10],
    ["twenty-five-tasks", "25 tasks created", tasks.length >= 25],
    [
      "ten-badges",
      "10 badges collected",
      Object.keys(club.badges).length >= 10,
    ],
    [
      "legendary-pull",
      "Pulled a Legendary",
      badges.some(
        (badge) => badge.tier === "Legendary" && club.badges[badge.name],
      ),
    ],
  ];
  for (const [id, label, earned] of milestones) {
    if (earned && !achievements.includes(id)) {
      achievements.push(id);
      try {
        localStorage.setItem(achieveKey, JSON.stringify(achievements));
      } catch {
        // Keep the in-memory list.
      }
      announce("Achievement unlocked: " + label + " 🏆");
      playCue("complete");
    }
  }
  const now = new Date();
  const dueTodayTasks = tasks.filter((task) => task.due === localDay());
  const awardStats = {
    dueToday: dueTodayTasks.length,
    openDueToday: dueTodayTasks.filter((task) => !task.done).length,
    hour: now.getHours(),
    weekday: now.getDay(),
    shippedToday: doneDays.includes(localDay()),
    combo: lastCombo,
  };
  for (const award of evaluateAwards(awardStats)) {
    if (!achievements.includes(award.id)) {
      achievements.push(award.id);
      try {
        localStorage.setItem(achieveKey, JSON.stringify(achievements));
      } catch {
        // Keep the in-memory list.
      }
      announce("Achievement unlocked: " + award.label + " 🏆");
      playCue("complete");
    }
  }
}

const pomodoroChip = document.querySelector("#pomodoro-chip");
let pomodoroTimer = null;
function stopPomodoro() {
  if (pomodoroTimer) {
    clearInterval(pomodoroTimer);
  }
  pomodoroTimer = null;
  pomodoroChip.hidden = true;
}
function startPomodoro() {
  if (pomodoroTimer) {
    announce("A focus timer is already running.");
    return;
  }
  const pending = tasks.filter((task) => !task.done);
  if (!pending.length) {
    announce("Nothing on deck to focus on.");
    return;
  }
  const task = pending[0];
  const end = Date.now() + 25 * 60 * 1000;
  pomodoroChip.hidden = false;
  pomodoroChip.replaceChildren();
  const label = document.createElement("span");
  const time = document.createElement("strong");
  pomodoroChip.append(label, time);
  function tick() {
    const left = Math.max(0, end - Date.now());
    label.textContent = "🍅 Focus: " + task.title + " · click to cancel · ";
    time.textContent =
      Math.floor(left / 60000) +
      ":" +
      String(Math.floor(left / 1000) % 60).padStart(2, "0");
    if (left <= 0) {
      stopPomodoro();
      awardXp(5);
      announce("Focus session complete! +5 XP");
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("TaskNebula · focus done", {
          body: "25 minutes on “" + task.title + "”. +5 XP",
        });
      }
    }
  }
  tick();
  pomodoroTimer = setInterval(tick, 1000);
  pomodoroChip.onclick = () => stopPomodoro();
}

function weeklyReport() {
  openService(
    "TN-Analytics · Weekly wrap",
    "Last 7 days on air",
    "Shipments per day, courtesy of the Department of Upward Lines.",
  );
  const done = new Set(doneDays);
  let total = 0;
  const list = document.createElement("ul");
  list.className = "stats-list";
  for (let index = 6; index >= 0; index--) {
    const day = dateOffset(-index);
    const shipped = done.has(day);
    if (shipped) {
      total++;
    }
    const item = document.createElement("li");
    item.textContent = day + ": " + (shipped ? "✓ shipped" : "— quiet");
    list.append(item);
  }
  const summary = document.createElement("p");
  summary.textContent =
    total + " task(s) shipped in the last 7 days. Keep the reef fed.";
  serviceContent.append(summary, list);
  serviceButton("Back to the board", closeService, true);
}

function rescheduleOverdue() {
  const today = localDay();
  const overdue = tasks.filter(
    (task) => !task.done && task.due && task.due < today,
  );
  if (!overdue.length) {
    announce("Nothing overdue to reschedule.");
    return;
  }
  for (const task of overdue) {
    task.due = dateOffset(1);
    task.touchedDay = today;
  }
  save();
  render();
  announce("Pushed " + overdue.length + " overdue task(s) to tomorrow.");
}

function completeOnDeck() {
  const pending = tasks.filter((task) => !task.done);
  if (!pending.length) {
    announce("Everything is already shipped.");
    return;
  }
  if (
    !window.confirm("Mark all " + pending.length + " on-deck tasks as shipped?")
  ) {
    return;
  }
  let gained = 0;
  for (const task of pending) {
    task.done = true;
    task.touchedDay = localDay();
    delete task.snoozedUntil;
    delete task.warranty;
    gained +=
      10 + ({ low: 2, medium: 5, high: 10 }[task.priority || "none"] || 0);
    awardCoins(
      5 + ({ low: 1, medium: 2, high: 3 }[task.priority || "none"] || 0),
    );
    progressQuest();
  }
  recordCompletionDay();
  awardXp(gained);
  checkAchievements();
  save();
  if (player) {
    for (const task of pending) {
      recordScore(task.id);
    }
  }
  render();
  announce("Shipped " + pending.length + " tasks · +" + gained + " XP");
}

function openComments(task) {
  openService("💬 Task channel", "Comments on “" + task.title + "”", "");
  if (task.comments && task.comments.length) {
    const listEl = document.createElement("ul");
    listEl.className = "stats-list";
    for (const comment of task.comments) {
      const item = document.createElement("li");
      item.textContent = comment.day + " · " + comment.text;
      listEl.append(item);
    }
    serviceContent.append(listEl);
  } else {
    const empty = document.createElement("p");
    empty.textContent = "No comments yet. Say something nobody asked for.";
    serviceContent.append(empty);
  }
  const field = document.createElement("input");
  field.type = "text";
  field.placeholder = "Add a comment…";
  field.setAttribute("aria-label", "Add a comment");
  serviceContent.append(field);
  serviceButton(
    "Post comment",
    () => {
      const text = field.value.trim();
      if (!text) {
        return;
      }
      task.comments ??= [];
      task.comments.push({ text, day: localDay() });
      task.touchedDay = localDay();
      save();
      render();
      announce("Comment posted.");
      openComments(task);
    },
    true,
  );
  serviceButton("Back to the board", closeService);
}

function downloadBlob(text, filename, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function exportCsv() {
  downloadBlob(toCsvRows(tasks), "tasknebula-tasks.csv", "text/csv");
  announce("Tasks exported as CSV.");
}

function exportViewCsv() {
  const query = searchBox.value.trim().toLowerCase();
  const today = localDay();
  const visible = tasks.filter(
    (task) =>
      matchesFilter(filter, task, today) && matchesQuery(task, query, today),
  );
  downloadBlob(toCsvRows(visible), "tasknebula-view.csv", "text/csv");
  announce("Exported " + visible.length + " visible task(s) as CSV.");
}

function exportIcal() {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TaskNebula//EN"];
  for (const task of tasks) {
    if (!task.due) {
      continue;
    }
    lines.push(
      "BEGIN:VEVENT",
      "UID:" + task.id + "@tasknebula",
      "DTSTART;VALUE=DATE:" + task.due.replace(/-/g, ""),
      "SUMMARY:" + task.title.replace(/[,;]/g, " "),
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  downloadBlob(lines.join("\r\n"), "tasknebula.ics", "text/calendar");
  announce("Due tasks exported as iCal.");
}

function importCsv() {
  const picker = document.createElement("input");
  picker.type = "file";
  picker.accept = ".csv,text/csv";
  picker.onchange = () => {
    const file = picker.files[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      let added = 0;
      for (const fields of importCsvRows(String(reader.result))) {
        tasks.push({
          id: taskId(),
          title: fields.title,
          done: fields.done,
          category: fields.category || suggestBucket(fields.title),
          createdDay: localDay(),
          due: fields.due || "",
          priority: fields.priority || "none",
          repeat: "none",
          tags: fields.tags || [],
          subtasks: [],
          comments: [],
        });
        added++;
      }
      if (added) {
        save();
        render();
        announce("Imported " + added + " tasks from CSV.");
      } else {
        announce("No task rows found in that CSV.");
      }
    };
    reader.readAsText(file);
  };
  picker.click();
}

const viewsKey = "tasknebula.views.v1";
let views = [];
try {
  views = JSON.parse(localStorage.getItem(viewsKey)) || [];
} catch {
  views = [];
}
function saveCurrentView() {
  const name = window.prompt("Name this view:", "My view");
  if (!name) {
    return;
  }
  views = views.filter((view) => view.name !== name);
  views.push({
    name,
    filter,
    query: searchBox.value,
    sort: sortMode,
  });
  try {
    localStorage.setItem(viewsKey, JSON.stringify(views));
  } catch {
    // Keep the in-memory views.
  }
  announce("View “" + name + "” saved.");
}
function applyView(view) {
  filter = view.filter || "all";
  for (const button of tabs.children) {
    button.setAttribute("aria-pressed", button.dataset.filter === filter);
  }
  searchBox.value = view.query || "";
  sortMode = view.sort || "manual";
  sortSelect.value = sortMode;
  render();
  announce("View “" + view.name + "” applied.");
}

function timesheet() {
  const timed = tasks
    .map((task) => ({
      task,
      ms:
        (task.timeMs || 0) +
        (task.timerStarted ? Date.now() - task.timerStarted : 0),
    }))
    .filter((entry) => entry.ms > 0)
    .sort((a, b) => b.ms - a.ms);
  openService(
    "TN-Books · Timesheet",
    "Time on tasks",
    timed.length
      ? "Where the minutes went."
      : "No time logged yet. Use the ⏱ button on a card.",
  );
  if (timed.length) {
    let total = 0;
    const list = document.createElement("ul");
    list.className = "stats-list";
    for (const { task, ms } of timed) {
      total += ms;
      const item = document.createElement("li");
      item.textContent = task.title + " — " + Math.round(ms / 60000) + " min";
      list.append(item);
    }
    const summary = document.createElement("p");
    summary.textContent =
      "Total: " +
      Math.round(total / 60000) +
      " min (" +
      (total / 3600000).toFixed(1) +
      " h)";
    serviceContent.append(summary, list);
  }
  serviceButton("Back to the board", closeService, true);
}

function startReaction() {
  const cabinet = document.querySelector("#arcade-machine");
  const board = cabinet.querySelector("#puzzle-board");
  const status = cabinet.querySelector("#arcade-status");
  const score = cabinet.querySelector("#arcade-score");
  const help = cabinet.querySelector("#arcade-help");
  const claimReport = cabinet.querySelector("#mine-claim");
  claimReport.hidden = true;
  claimReport.onclick = null;
  board.style.setProperty("--columns", 1);
  board.replaceChildren();
  help.textContent =
    "Wait for the pad to glow green, then click it as fast as you can.";
  status.textContent = "";
  score.textContent = "";
  const pad = document.createElement("button");
  pad.className = "action";
  pad.style.cssText = "width:100%;min-height:140px;font-size:1.2rem;";
  pad.textContent = "Click to arm…";
  board.append(pad);
  let phase = "idle";
  let armedAt = 0;
  let timeout = null;
  pad.onclick = () => {
    if (phase === "idle") {
      phase = "waiting";
      pad.textContent = "Wait for it…";
      pad.style.background = "#7a2c3a";
      timeout = setTimeout(
        () => {
          phase = "go";
          armedAt = performance.now();
          pad.textContent = "CLICK!";
          pad.style.background = "#1d7a4f";
        },
        1000 + Math.random() * 3000,
      );
    } else if (phase === "waiting") {
      clearTimeout(timeout);
      phase = "idle";
      pad.style.background = "";
      pad.textContent = "Too soon! Click to retry.";
      status.textContent = "False start. The dolphin saw that.";
    } else if (phase === "go") {
      const ms = Math.round(performance.now() - armedAt);
      phase = "idle";
      pad.style.background = "";
      pad.textContent = ms + " ms — click to go again.";
      score.textContent = ms + " ms";
      status.textContent =
        ms < 250
          ? "Dolphin reflexes!"
          : ms < 400
            ? "Solid."
            : "The reef is judging you.";
      awardXp(ms < 250 ? 20 : ms < 400 ? 10 : 5);
    }
  };
}

function calendarView() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const first = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const byDay = new Map();
  for (const task of tasks) {
    if (!task.due) {
      continue;
    }
    if (!byDay.has(task.due)) {
      byDay.set(task.due, []);
    }
    byDay.get(task.due).push(task);
  }
  openService(
    "🗓 Programming grid",
    now.toLocaleDateString(undefined, { month: "long", year: "numeric" }),
    "Days with due tasks are highlighted. Click one to search it.",
  );
  const grid = document.createElement("div");
  grid.className = "calendar-grid";
  for (let index = 0; index < first.getDay(); index++) {
    grid.append(document.createElement("i"));
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const key = localDay(new Date(year, month, day));
    const cell = document.createElement("button");
    cell.type = "button";
    cell.textContent = day;
    const due = byDay.get(key) || [];
    if (due.length) {
      cell.classList.add("has-due");
      cell.title = due.map((task) => task.title).join("\n");
      cell.onclick = () => {
        closeService();
        searchBox.value = "due:" + key;
        render();
      };
    } else {
      cell.disabled = true;
    }
    grid.append(cell);
  }
  serviceContent.append(grid);
  serviceButton("Back to the board", closeService, true);
}

async function shareBoard() {
  const url = location.href.split("#")[0] + "#workspace";
  const pending = tasks.filter((task) => !task.done).length;
  const text = pending + " tasks on deck · " + currentStreak() + "-day streak";
  if (navigator.share) {
    try {
      await navigator.share({ title: "TaskNebula AI", text, url });
      return;
    } catch {
      // Fall through to clipboard.
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    announce("Board link copied.");
  } catch {
    announce("Copy the address-bar link to share the board.");
  }
}

const presenceEl = document.querySelector("#presence");
const myPresenceId = taskId();
const peers = new Map();
let presenceChannel = null;
try {
  presenceChannel = new BroadcastChannel("tasknebula-presence");
  presenceChannel.onmessage = (event) => {
    if (event.data && event.data.id) {
      peers.set(event.data.id, Date.now());
    }
  };
} catch {
  presenceChannel = null;
}
function presenceTick() {
  const now = Date.now();
  for (const [id, at] of peers) {
    if (now - at > 15000) {
      peers.delete(id);
    }
  }
  if (presenceChannel) {
    try {
      presenceChannel.postMessage({ id: myPresenceId, at: now });
    } catch {
      // Presence is best-effort.
    }
  }
  presenceEl.textContent = peers.size
    ? "👀 " + (peers.size + 1) + " watching"
    : "";
}
setInterval(presenceTick, 5000);
presenceTick();
setInterval(() => {
  for (const [task, row] of taskRows) {
    if (!task.timerStarted) {
      continue;
    }
    const button = row.querySelector(".timer");
    if (button) {
      button.textContent =
        "⏸ " +
        Math.max(1, Math.round((Date.now() - task.timerStarted) / 60000)) +
        "m";
    }
  }
}, 1000);

function toggleGroupMode() {
  groupMode =
    GROUP_MODES[(GROUP_MODES.indexOf(groupMode) + 1) % GROUP_MODES.length];
  const groupSelect = document.querySelector("#group-mode");
  if (groupSelect) {
    groupSelect.value = groupMode;
  }
  render();
  announce("Grouped by " + groupMode + ".");
}

const appearanceKey = "tasknebula.appearance";
const appearances = [
  "default",
  "light",
  "high-contrast",
  "colorblind-safe",
  "auto",
];
let appearanceIndex = 0;
try {
  const savedAppearance = localStorage.getItem(appearanceKey);
  if (appearances.includes(savedAppearance)) {
    appearanceIndex = appearances.indexOf(savedAppearance);
  }
} catch {
  appearanceIndex = 0;
}
function applyAppearance() {
  let name = appearances[appearanceIndex];
  if (name === "auto") {
    name = window.matchMedia?.("(prefers-color-scheme: light)").matches
      ? "light"
      : "default";
  }
  if (name === "default") {
    delete document.body.dataset.appearance;
  } else {
    document.body.dataset.appearance = name;
  }
}
const schemeQuery = window.matchMedia?.("(prefers-color-scheme: light)");
schemeQuery?.addEventListener?.("change", () => {
  if (appearances[appearanceIndex] === "auto") {
    applyAppearance();
  }
});
function cycleAppearance() {
  appearanceIndex = (appearanceIndex + 1) % appearances.length;
  try {
    localStorage.setItem(appearanceKey, appearances[appearanceIndex]);
  } catch {
    // Keep the in-memory choice.
  }
  applyAppearance();
  announce("Appearance: " + appearances[appearanceIndex]);
}
applyAppearance();

const onboardKey = "tasknebula.onboarded.v1";
function onboardingTour() {
  openService(
    "📺 Welcome to TN-TV",
    "Quick tour",
    "1. Add a task above — try “Fix the printer friday”.\n2. Ctrl+K opens the command palette.\n3. Drag cards between departments, or group by status.\n4. Crack capsules, play the arcade, keep the streak alive.",
  );
  serviceButton(
    "Got it — open the studio",
    () => {
      try {
        localStorage.setItem(onboardKey, "1");
      } catch {
        // Seen for this visit is enough.
      }
      closeService();
    },
    true,
  );
}
let onboarded = false;
try {
  onboarded = Boolean(localStorage.getItem(onboardKey));
} catch {
  onboarded = false;
}
if (!onboarded) {
  onboardingTour();
}

function deepAnalytics() {
  const today = localDay();
  const bucketCounts = {};
  for (const task of tasks) {
    bucketCounts[task.category] = (bucketCounts[task.category] || 0) + 1;
  }
  const open = tasks.filter((task) => !task.done);
  const ages = open.map((task) =>
    Math.round(
      (new Date(today + "T12:00:00") -
        new Date((task.createdDay || today) + "T12:00:00")) /
        86400000,
    ),
  );
  const avgAge = ages.length
    ? (ages.reduce((sum, age) => sum + age, 0) / ages.length).toFixed(1)
    : "0";
  const firstDay = doneDays.length ? doneDays.slice().sort()[0] : today;
  const activeDays = Math.max(
    1,
    Math.round(
      (new Date(today + "T12:00:00") - new Date(firstDay + "T12:00:00")) /
        86400000 +
        1,
    ),
  );
  const pace = (doneDays.length / activeDays).toFixed(2);
  const words = {};
  for (const task of tasks) {
    for (const word of task.title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)) {
      if (word.length > 3) {
        words[word] = (words[word] || 0) + 1;
      }
    }
  }
  const topWords = Object.entries(words)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([word, count]) => word + " ×" + count)
    .join(", ");
  openService(
    "TN-Analytics · Deep dive",
    "Deep analytics",
    "The Department of Upward Lines dug deeper.",
  );
  const list = document.createElement("ul");
  list.className = "stats-list";
  const rows = [
    [
      "Bucket distribution",
      Object.entries(bucketCounts)
        .map(([name, count]) => name + " ×" + count)
        .join(", ") || "—",
    ],
    ["Average age of open tasks", avgAge + " days"],
    ["Procrastination index", avgAge + " days open (lower is better)"],
    ["Shipments per active day", pace],
    ["Most common task words", topWords || "—"],
    ["Tasks with due dates", tasks.filter((task) => task.due).length],
    [
      "Recurring tasks",
      tasks.filter((task) => task.repeat && task.repeat !== "none").length,
    ],
  ];
  for (const [label, value] of rows) {
    const item = document.createElement("li");
    item.textContent = label + ": " + value;
    list.append(item);
  }
  serviceContent.append(list);
  serviceButton("Back to the board", closeService, true);
}

function statsCard() {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 460;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 800, 460);
  gradient.addColorStop(0, "#4b164c");
  gradient.addColorStop(1, "#170e22");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 800, 460);
  ctx.fillStyle = "#fff6ff";
  ctx.font = "bold 42px system-ui";
  ctx.fillText("TaskNebula AI · stat card", 40, 72);
  ctx.font = "28px system-ui";
  const shipped = tasks.filter((task) => task.done).length;
  const lines = [
    "Shipped: " + shipped + " / " + tasks.length + " tasks",
    "Streak: " + currentStreak() + " days (best " + longestStreak() + ")",
    "Level " + levelFor(xp) + " · " + xp + " XP",
    "Badges: " + Object.keys(club.badges).length + " / " + badges.length,
    "Achievements unlocked: " + achievements.length,
  ];
  lines.forEach((line, index) => ctx.fillText(line, 40, 150 + index * 46));
  ctx.font = "italic 20px system-ui";
  ctx.fillStyle = "#ffd75c";
  ctx.fillText("locally sourced · dolphin certified", 40, 420);
  canvas.toBlob((blob) => {
    if (!blob) {
      announce("Could not render the stat card.");
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tasknebula-stat-card.png";
    link.click();
    URL.revokeObjectURL(url);
    announce("Stat card exported.");
  });
}

function capsuleIntel() {
  openService(
    "🎰 Reef Intel",
    "Odds & pull history",
    "Radical transparency, sponsored by the Executive Dolphin.",
  );
  const odds = document.createElement("ul");
  odds.className = "stats-list";
  for (const line of [
    "Common 70% · Rare 30% (guaranteed within 10 pulls) · Legendary 10% (guaranteed within 30)",
    "Duplicates convert to 1 shard each · 5 shards craft any unowned specimen",
  ]) {
    const item = document.createElement("li");
    item.textContent = line;
    odds.append(item);
  }
  serviceContent.append(odds);
  if (club.history && club.history.length) {
    const history = document.createElement("ul");
    history.className = "stats-list";
    for (const pull of club.history) {
      const item = document.createElement("li");
      item.textContent = pull.day + " · " + pull.tier + " · " + pull.name;
      history.append(item);
    }
    serviceContent.append(history);
  } else {
    const empty = document.createElement("p");
    empty.textContent = "No pulls yet. The reef awaits.";
    serviceContent.append(empty);
  }
  const unowned = badges.filter((badge) => !club.badges[badge.name]);
  if (unowned.length) {
    serviceButton(
      "🛠 Craft a specimen (5 shards · you have " + (club.shards || 0) + ")",
      () => {
        if ((club.shards || 0) < 5) {
          announce("Not enough shards — 5 needed.");
          return;
        }
        const picker = document.createElement("select");
        picker.setAttribute("aria-label", "Pick a specimen to craft");
        for (const badge of unowned) {
          picker.add(
            new Option(
              badge.icon + " " + badge.name + " (" + badge.tier + ")",
              badge.name,
            ),
          );
        }
        openService(
          "🛠 Crafting bench",
          "Pick a specimen",
          "Spend 5 shards to mint one unowned specimen.",
        );
        serviceContent.append(picker);
        serviceButton(
          "Craft it",
          () =>
            updateClub(() => {
              if ((club.shards || 0) < 5) {
                return;
              }
              club.shards -= 5;
              club.badges[picker.value] = 1;
              document.querySelector("#pull-result").textContent =
                "Crafted " + picker.value + "!";
              showDrop(badges.find((badge) => badge.name === picker.value));
            }),
          true,
        );
        serviceButton("Cancel", closeService);
      },
    );
  }
  serviceButton("Back to the reef", closeService, true);
}

const chatToggle = document.querySelector("#chat-toggle");
const chatBox = document.querySelector("#board-chat");
const chatLogEl = document.querySelector("#chat-log");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
function renderChat() {
  chatLogEl.replaceChildren();
  const voter = (player && player.name) || "anon";
  for (const message of chatLog.slice(-20)) {
    const item = document.createElement("li");
    item.textContent = (message.from || "anon") + ": " + message.text;
    if (message.poll) {
      const tally = tallyVotes(message);
      for (const option of message.poll.options) {
        const button = document.createElement("button");
        button.className = "secondary";
        button.textContent = option + " (" + (tally[option] || 0) + ")";
        button.onclick = () => {
          const index = chatLog.indexOf(message);
          if (index >= 0) {
            chatLog[index] = castVote(message, voter, option);
            save();
            renderChat();
          }
        };
        item.append(" ", button);
      }
    }
    const react = document.createElement("button");
    react.className = "secondary";
    react.textContent = "👍";
    react.title = "React";
    react.setAttribute("aria-label", "React to message");
    react.onclick = () => {
      const index = chatLog.indexOf(message);
      if (index < 0) {
        return;
      }
      const updated = { ...chatLog[index] };
      updated.reactions = { ...(updated.reactions || {}), [voter]: true };
      chatLog[index] = updated;
      save();
      renderChat();
    };
    const count = Object.keys(message.reactions || {}).length;
    if (count) {
      const badge = document.createElement("small");
      badge.textContent = " 👍×" + count;
      item.append(badge);
    }
    item.append(" ", react);
    chatLogEl.append(item);
  }
}
chatToggle.onclick = () => {
  chatBox.hidden = !chatBox.hidden;
  if (!chatBox.hidden) {
    renderChat();
    chatInput.focus();
  }
};
chatForm.onsubmit = (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) {
    return;
  }
  chatLog.push({
    from: (player && player.name) || "anon",
    text,
    day: localDay(),
  });
  if (chatLog.length > 50) {
    chatLog = chatLog.slice(-50);
  }
  chatInput.value = "";
  save();
  renderChat();
  announce("Message sent — it rides along with the next board pass.");
  invite.click();
};
renderChat();

document.querySelector("#chat-stamp").onclick = () => {
  chatInput.value = randomStamp();
  chatInput.focus();
};

function newPoll() {
  openService(
    "🗳 Polling station",
    "New board poll",
    "Ask the board something important. Votes sync across tabs.",
  );
  const question = document.createElement("input");
  question.type = "text";
  question.placeholder = "Question…";
  question.setAttribute("aria-label", "Poll question");
  const options = document.createElement("input");
  options.type = "text";
  options.placeholder = "Options, comma separated";
  options.setAttribute("aria-label", "Poll options");
  serviceContent.append(question, options);
  serviceButton(
    "Start poll",
    () => {
      const opts = options.value
        .split(",")
        .map((option) => option.trim())
        .filter(Boolean);
      if (!question.value.trim() || opts.length < 2) {
        announce("A poll needs a question and at least 2 options.");
        return;
      }
      const message = makePoll(
        question.value.trim(),
        opts,
        (player && player.name) || "anon",
      );
      message.day = localDay();
      chatLog.push(message);
      if (chatLog.length > 50) {
        chatLog = chatLog.slice(-50);
      }
      save();
      renderChat();
      closeService();
      announce("Poll started.");
    },
    true,
  );
  serviceButton("Cancel", closeService);
}

function forkSnapshot() {
  if (!readOnly) {
    return;
  }
  saveJSON(localStorage, KEYS.missions, tasks);
  readOnly = false;
  document.body.classList.remove("readonly");
  const banner = document.querySelector("#readonly-banner");
  if (banner) {
    banner.hidden = true;
  }
  history.replaceState(null, "", location.pathname + location.search);
  save();
  render();
  announce("Forked into an editable board.");
}

function shop() {
  openService(
    "🛒 TN-Mart",
    "Spend coins",
    "Balance: 🪙 " + coins + " · Streak freezes owned: " + freezes,
  );
  serviceButton("🧊 Streak Freeze — 10 🪙", () => {
    if (!spendCoins(10)) {
      announce("Not enough coins — ship tasks to earn more.");
      return;
    }
    freezes++;
    try {
      localStorage.setItem(freezeKey, JSON.stringify(freezes));
    } catch {
      // Keep the in-memory count.
    }
    announce("Streak Freeze acquired. One missed day is forgiven.");
    shop();
  });
  serviceButton("🎟 5 bonus capsule tickets — 15 🪙", () =>
    updateClub(() => {
      if (!spendCoins(15)) {
        announce("Not enough coins — ship tasks to earn more.");
        return;
      }
      club.tickets += 5;
      announce("+5 bonus capsule tickets.");
      shop();
    }),
  );
  serviceButton("Back to the board", closeService, true);
}

function luckyWheel() {
  const roll = Math.random();
  let reward;
  if (roll < 0.1) {
    awardXp(50);
    reward = "+50 XP";
  } else if (roll < 0.3) {
    awardCoins(20);
    reward = "+20 🪙";
  } else if (roll < 0.6) {
    awardCoins(5);
    reward = "+5 🪙";
  } else {
    reward = "a barnacle. Nothing.";
  }
  openService("🎡 Lucky wheel", "It spins…", "Result: " + reward);
  serviceButton("Back to the board", closeService, true);
  announce("Lucky wheel: " + reward);
}

function tenPull() {
  updateClub(() => {
    const result = document.querySelector("#pull-result");
    if ((club.tickets || 0) < 10) {
      result.textContent = "A 10-pull costs 10 bonus tickets.";
      return;
    }
    club.tickets -= 10;
    const results = [];
    for (let index = 0; index < 10; index++) {
      const outcome = rollPull({ pity: club.pity || 0, roll: Math.random() });
      club.pity = outcome.pity;
      const badge = pickBadgeWishlist(
        badges,
        outcome.tier,
        Math.random(),
        club.wishlist || [],
      );
      club.badges[badge.name] = (club.badges[badge.name] || 0) + 1;
      if (club.badges[badge.name] > 1) {
        club.shards = (club.shards || 0) + 1;
      }
      club.history ??= [];
      club.history.unshift({
        name: badge.name,
        tier: badge.tier,
        day: localDay(),
      });
      results.push(badge);
    }
    if (club.history.length > 30) {
      club.history = club.history.slice(0, 30);
    }
    const counts = {};
    for (const badge of results) {
      counts[badge.tier] = (counts[badge.tier] || 0) + 1;
    }
    result.textContent =
      "10-pull: " + results.map((badge) => badge.icon).join(" ");
    openService(
      "🎰 10-pull",
      "Ten capsules, one gulp",
      "Common ×" +
        (counts.Common || 0) +
        " · Rare ×" +
        (counts.Rare || 0) +
        " · Legendary ×" +
        (counts.Legendary || 0) +
        "\n\n" +
        results.map((badge) => badge.icon + " " + badge.name).join(", "),
    );
    serviceButton("Back to the reef", closeService, true);
  });
}

function taskDetails(task) {
  const today = localDay();
  const age = Math.round(
    (new Date(today + "T12:00:00") -
      new Date((task.createdDay || today) + "T12:00:00")) /
      86400000,
  );
  openService(
    "ⓘ Task dossier",
    (task.icon ? task.icon + " " : "") + task.title,
    (task.notes || "No notes.") +
      "\n\nCreated " +
      (task.createdDay || today) +
      " · day " +
      (age + 1) +
      (task.due ? " · due " + task.due : "") +
      (task.est ? " · est ~" + task.est + "m" : "") +
      (task.url ? " · " + task.url : "") +
      "\nID: " +
      task.id,
  );
  serviceButton("Copy task ID", async () => {
    try {
      await navigator.clipboard.writeText(task.id);
      announce("Task ID copied.");
    } catch {
      announce("Copy it manually: " + task.id);
    }
  });
  serviceButton("Copy as Markdown", async () => {
    const line =
      "- [" +
      (task.done ? "x" : " ") +
      "] " +
      task.title +
      (task.due ? " (due " + task.due + ")" : "");
    try {
      await navigator.clipboard.writeText(line);
      announce("Copied as Markdown.");
    } catch {
      announce("Clipboard unavailable.");
    }
  });
  serviceButton("Back to the board", closeService, true);
}

function trashView() {
  const ledger = returnsLedger().filter(
    (entry) => !tasks.some((task) => task.id === entry.task.id),
  );
  openService(
    "🗑 Returns desk",
    "Trash",
    ledger.length ? "Deleted tasks live here until purged." : "Trash is empty.",
  );
  if (ledger.length) {
    const listEl = document.createElement("ul");
    listEl.className = "stats-list";
    for (const entry of ledger) {
      const item = document.createElement("li");
      item.append(entry.task.title + " ");
      const restore = document.createElement("button");
      restore.className = "secondary";
      restore.textContent = "Restore";
      restore.onclick = () => {
        restoreReturn(entry);
        trashView();
      };
      const purge = document.createElement("button");
      purge.className = "secondary";
      purge.textContent = "Purge";
      purge.onclick = () => {
        ledger.splice(ledger.indexOf(entry), 1);
        saveReturns();
        trashView();
      };
      item.append(restore, " ", purge);
      listEl.append(item);
    }
    serviceContent.append(listEl);
  }
  serviceButton("🧨 Purge all", () => {
    if (!window.confirm("Permanently delete every task in the trash?")) {
      return;
    }
    returnsByBoard.set(boardKey(), []);
    saveReturns();
    closeService();
    announce("Trash purged.");
  });
  serviceButton("Back to the board", closeService, true);
}

const starterTemplates = {
  "Moving house": [
    "Pack the kitchen",
    "Book the van for saturday",
    "Change address at the bank",
    "Label 47 boxes",
    "Return the borrowed ladder",
    "Cancel the old wifi @2025-12-01",
  ],
  "Game jam": [
    "Pick a cursed theme",
    "Ship something broken friday",
    "Add one dolphin",
    "Write the README nobody reads",
    "Playtest with the cat",
    "Deploy at 3am",
  ],
  Wedding: [
    "Book the venue",
    "Send invites #formal",
    "Taste three cakes",
    "Pick a playlist",
    "Practice the toast",
    "Charge the camera",
  ],
  "Exam week": [
    "Revise chapter 4",
    "Sleep once",
    "Buy coffee in bulk",
    "Do the past paper friday",
    "Panic elegantly",
    "Submit before the deadline",
  ],
};

function loadTemplate() {
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Choose a starter template");
  for (const name of Object.keys(starterTemplates)) {
    select.add(new Option(name, name));
  }
  openService(
    "📦 Template shelf",
    "Load a starter board",
    "Adds a preset set of tasks. Existing tasks are kept.",
  );
  serviceContent.append(select);
  serviceButton(
    "Add template tasks",
    () => {
      const name = select.value;
      for (const title of starterTemplates[name]) {
        addTask(title, input);
      }
      closeService();
      announce("Template “" + name + "” added.");
    },
    true,
  );
  serviceButton("Cancel", closeService);
}

let bulkBar;

const quickChips = document.createElement("div");
quickChips.id = "quick-chips";
for (const filter of QUICK_FILTERS) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip";
  chip.textContent = filter.label;
  chip.setAttribute("aria-pressed", "false");
  chip.onclick = () => {
    const active = chip.getAttribute("aria-pressed") === "true";
    searchBox.value = active ? "" : filter.query;
    render();
    announce(active ? "Filter cleared." : "Filter: " + filter.label);
  };
  quickChips.append(chip);
}
const clearChip = document.createElement("button");
clearChip.type = "button";
clearChip.className = "chip";
clearChip.textContent = "✖ Clear";
clearChip.setAttribute("aria-pressed", "false");
clearChip.onclick = () => {
  searchBox.value = "";
  render();
  announce("Filter cleared.");
};
quickChips.append(clearChip);
list.before(quickChips);

function updateBulkBar() {
  if (!bulkBar) {
    bulkBar = document.createElement("div");
    bulkBar.id = "bulk-bar";
    const count = document.createElement("strong");
    count.id = "bulk-count";
    bulkBar.append(count);
    for (const action of BULK_ACTIONS) {
      const button = document.createElement("button");
      button.className = "secondary";
      button.textContent = action.label;
      button.onclick = () => bulkAction(action.id);
      bulkBar.append(button);
    }
    const clear = document.createElement("button");
    clear.className = "secondary";
    clear.textContent = "✖ Clear";
    clear.onclick = () => {
      selectedIds.clear();
      render();
    };
    bulkBar.append(clear);
    list.before(bulkBar);
  }
  bulkBar.hidden = selectedIds.size === 0;
  bulkBar.querySelector("#bulk-count").textContent =
    selectedIds.size + " selected";
}

function bulkAction(action) {
  if (!selectedIds.size) {
    return;
  }
  if (action === "tag") {
    const tag = window.prompt(
      "Tag to add to " + selectedIds.size + " selected task(s):",
      "",
    );
    if (!tag || !tag.trim()) {
      return;
    }
    applyBulk("tag", { tag: tag.trim() });
    return;
  }
  if (action === "due") {
    const value = window.prompt(
      "Due date for " +
        selectedIds.size +
        " selected task(s) (YYYY-MM-DD, blank to clear):",
      "",
    );
    if (value === null) {
      return;
    }
    const due = value.trim();
    if (due && !/^\d{4}-\d{2}-\d{2}$/.test(due)) {
      announce("Use YYYY-MM-DD.");
      return;
    }
    applyBulk("due", { due });
    return;
  }
  if (action === "category") {
    const name = window.prompt(
      "Move " + selectedIds.size + " selected task(s) to category:",
      "",
    );
    if (!name || !name.trim()) {
      return;
    }
    applyBulk("category", { category: name.trim() });
    return;
  }
  if (action === "priority") {
    const priority = (
      window.prompt("Priority for selected (high/medium/low/none):", "none") ||
      ""
    ).toLowerCase();
    if (!["high", "medium", "low", "none"].includes(priority)) {
      announce("Priority must be high, medium, low or none.");
      return;
    }
    applyBulk("priority", { priority });
    return;
  }
  if (action === "snooze") {
    const days = Number(
      window.prompt("Snooze selected tasks for how many days?", "1"),
    );
    if (!Number.isFinite(days) || days < 1) {
      return;
    }
    applyBulk("snooze", { days: Math.min(365, Math.round(days)) });
    return;
  }
  applyBulk(action);
}

function applyBulk(action, options = {}) {
  const today = localDay();
  const before = new Map(tasks.map((task) => [task.id, task]));
  const result = bulkApply(tasks, selectedIds, action, { ...options, today });
  tasks = result.tasks;
  for (const id of selectedIds) {
    const task = before.get(id);
    if (!task) {
      continue;
    }
    if (action === "delete") {
      returnsLedger().unshift({ task, index: tasks.length });
      logActivity("delete", task.title, task);
    } else {
      logActivity(
        action === "complete"
          ? "complete"
          : action === "reopen"
            ? "uncomplete"
            : "edit",
        task.title,
        task,
      );
    }
  }
  if (action === "delete") {
    saveReturns();
  }
  selectedIds.clear();
  save();
  render();
  playCue(action === "complete" ? "complete" : "move");
  announce(
    result.changed.length + " task(s) " + (BULK_VERBS[action] || action) + ".",
  );
}

function bulkDialog() {
  openService(
    "☑ Bulk actions",
    selectedIds.size
      ? selectedIds.size + " task(s) selected"
      : "No selection yet",
    "Ctrl/Cmd/Shift-click task cards to select them, then run an action from the bar above the list or here.",
  );
  for (const action of BULK_ACTIONS) {
    serviceButton(action.label, () => {
      closeService();
      bulkAction(action.id);
    });
  }
  serviceButton("Back to the board", closeService, true);
}

function graphDialog() {
  const text = renderGraph(tasks);
  openService(
    "🕸 Dependency graph",
    tasks.length + " task(s) on the board",
    text,
  );
  if (findCycle(tasks)) {
    serviceButton(
      "🔧 Break dependency cycles",
      () => {
        tasks = breakCycles(tasks);
        save();
        render();
        playCue("move");
        announce("Cycles broken — the graph is acyclic now.");
        closeService();
        graphDialog();
      },
      true,
    );
  }
  const order = topoOrder(tasks);
  if (order.length) {
    const byId = new Map(tasks.map((task) => [task.id, task]));
    const listEl = document.createElement("ol");
    for (const id of order) {
      const item = document.createElement("li");
      item.textContent = byId.get(id)?.title || id;
      listEl.append(item);
    }
    const heading = document.createElement("p");
    heading.textContent = "Suggested order (blockers first):";
    serviceContent.append(heading, listEl);
  }
  serviceButton("Back to the board", closeService, true);
}

function timeReportDialog() {
  const report = timeReport(tasks);
  openService(
    "⏱ Time report",
    formatDuration(report.totalMs) +
      " tracked · " +
      report.running +
      " running · " +
      focusSessions +
      " focus blocks done",
    report.rows.length
      ? "Longest-tracked tasks first."
      : "No time tracked yet — press ⏱ on a task card to start, or run the focus timer (f).",
  );
  if (report.rows.length) {
    const listEl = document.createElement("ul");
    listEl.className = "stats-list";
    for (const row of report.rows.slice(0, 10)) {
      const item = document.createElement("li");
      item.textContent =
        formatDuration(row.ms) +
        (row.running ? " (running)" : "") +
        " — " +
        row.title;
      listEl.append(item);
    }
    serviceContent.append(listEl);
  }
  serviceButton("Back to the board", closeService, true);
}

function habitDialog() {
  const today = localDay();
  const stats = habitStats(habits, today);
  openService(
    "✅ Habits",
    stats.length
      ? stats.filter((entry) => entry.doneToday).length +
          "/" +
          stats.length +
          " done today"
      : "No habits yet",
    "Tap a habit to mark today. Streaks count consecutive days.",
  );
  const listEl = document.createElement("ul");
  listEl.className = "stats-list";
  for (const stat of stats) {
    const habit = habits[stat.name];
    const item = document.createElement("li");
    const toggle = document.createElement("button");
    toggle.className = "secondary";
    toggle.textContent =
      (stat.doneToday ? "☑ " : "☐ ") +
      stat.name +
      " · 🔥" +
      stat.streak +
      " · " +
      stat.week +
      "/7 this week";
    toggle.onclick = () => {
      habits = toggleHabitDay(habits, stat.name, today);
      saveJSON(localStorage, habitsKey, habits);
      playCue(stat.doneToday ? "move" : "add");
      closeService();
      habitDialog();
    };
    const del = document.createElement("button");
    del.className = "secondary";
    del.textContent = "🗑";
    del.setAttribute("aria-label", "Delete habit " + stat.name);
    del.onclick = () => {
      habits = removeHabit(habits, stat.name);
      saveJSON(localStorage, habitsKey, habits);
      closeService();
      habitDialog();
    };
    item.append(toggle, " ", del);
    listEl.append(item);
    const week = habitWeek(habit, today);
    const dots = document.createElement("small");
    dots.textContent =
      "  " + week.map((entry) => (entry.done ? "●" : "○")).join("");
    item.append(dots);
  }
  serviceContent.append(listEl);
  serviceButton(
    "➕ Add habit",
    () => {
      const name = window.prompt("Habit name:", "");
      if (!name) {
        return;
      }
      const result = addHabit(habits, name);
      if (result.added) {
        habits = result.habits;
        saveJSON(localStorage, habitsKey, habits);
        announce("Habit “" + name.trim() + "” added.");
      } else {
        announce("That habit already exists.");
      }
      closeService();
      habitDialog();
    },
    true,
  );
  serviceButton("Back to the board", closeService);
}

function tagsDialog() {
  const counts = tagCounts(tasks);
  openService(
    "🏷 Tags overview",
    counts.length
      ? counts.length + " tags · " + untaggedCount(tasks) + " untagged"
      : "No tags yet",
    "Add #tags when creating tasks, then tap one here to filter the board.",
  );
  for (const entry of counts) {
    serviceButton("#" + entry.tag + " (" + entry.count + ")", () => {
      searchBox.value = tagQuery(entry.tag);
      closeService();
      render();
      announce("Filtered by #" + entry.tag);
    });
  }
  if (untaggedCount(tasks)) {
    serviceButton("Untagged (" + untaggedCount(tasks) + ")", () => {
      searchBox.value = "untagged";
      closeService();
      render();
      announce("Showing untagged tasks.");
    });
  }
  serviceButton("Clear filter", () => {
    searchBox.value = "";
    closeService();
    render();
  });
  serviceButton("Back to the board", closeService, true);
}

function activityDialog() {
  const feed = activityFeed(activity, 60);
  openService(
    "📜 Activity feed",
    feed.length ? feed.length + " recent action(s)" : "Nothing logged yet",
    "Your latest moves on this board, grouped by day.",
  );
  if (feed.length) {
    const groups = groupActivityByDay(feed);
    for (const group of groups) {
      const heading = document.createElement("h3");
      heading.textContent = group.day;
      const listEl = document.createElement("ul");
      listEl.className = "stats-list";
      for (const entry of group.entries) {
        const item = document.createElement("li");
        item.textContent = formatActivity(entry);
        listEl.append(item);
      }
      serviceContent.append(heading, listEl);
    }
  }
  serviceButton("Back to the board", closeService, true);
}

function quickFiltersDialog() {
  openService(
    "⚡ Quick filters",
    "Jump to a slice of the board",
    "Sets the search box and re-renders the list. Clear the search to see everything.",
  );
  for (const filter of QUICK_FILTERS) {
    serviceButton(filter.label, () => {
      searchBox.value = filter.query;
      closeService();
      render();
      announce("Filter: " + filter.label);
    });
  }
  serviceButton("Clear filter", () => {
    searchBox.value = "";
    closeService();
    render();
  });
  serviceButton("Back to the board", closeService, true);
}

function stopMeetingTimer() {
  if (meetingTimerId) {
    clearInterval(meetingTimerId);
    meetingTimerId = null;
  }
}

function meetingDialog() {
  stopMeetingTimer();
  openService(
    "📋 Meeting mode",
    "Notes & timer",
    meetingElapsedLabel(meetingStartedAt, Date.now()) +
      " — write notes, then turn each line into a task.",
  );
  const field = document.createElement("textarea");
  field.rows = 8;
  field.value = loadJSON(localStorage, meetingNotesKey, "");
  field.placeholder = "Agenda…\n- topic one\n- [ ] decision needed";
  field.setAttribute("aria-label", "Meeting notes");
  field.style.width = "100%";
  field.oninput = () => saveJSON(localStorage, meetingNotesKey, field.value);
  serviceContent.append(field);
  serviceButton(
    meetingStartedAt ? "⏸ Stop timer" : "▶ Start timer",
    () => {
      if (meetingStartedAt) {
        meetingStartedAt = 0;
        stopMeetingTimer();
      } else {
        meetingStartedAt = Date.now();
        meetingTimerId = setInterval(() => {
          if (service.open) {
            document.querySelector("#service-title").textContent =
              meetingElapsedLabel(meetingStartedAt, Date.now());
          }
        }, 30000);
      }
      closeService();
      meetingDialog();
    },
    true,
  );
  serviceButton("💾 Save notes as Markdown", () => {
    if (!field.value.trim()) {
      announce("No notes to save.");
      return;
    }
    downloadBlob(
      "# Meeting notes\n\n" + field.value.trim() + "\n",
      "meeting-notes.md",
      "text/markdown",
    );
    announce("Notes downloaded.");
  });
  serviceButton("➕ Turn notes into tasks", () => {
    const created = notesToTasks(field.value);
    for (const title of created) {
      addTask(title, input);
    }
    if (created.length) {
      field.value = "";
      saveJSON(localStorage, meetingNotesKey, "");
      announce(created.length + " task(s) created from notes.");
    } else {
      announce("No notes to convert.");
    }
    closeService();
  });
  serviceButton("Back to the board", closeService);
}

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText();
    const lines = notesToTasks(text);
    if (!lines.length) {
      announce("Clipboard has no task lines.");
      return;
    }
    for (const title of lines) {
      addTask(title, input);
    }
    playCue("add");
    announce("Pasted " + lines.length + " task(s) from clipboard.");
  } catch {
    announce("Clipboard access denied — paste into the task input instead.");
  }
}

function moveFocusedTask(delta) {
  const row = document.activeElement?.closest?.(".task");
  const task = row && rowTasks.get(row);
  if (!task) {
    announce("Focus a task card first (j/k).");
    return;
  }
  const index = tasks.indexOf(task);
  const target = index + delta;
  if (index < 0 || target < 0 || target >= tasks.length) {
    return;
  }
  tasks.splice(index, 1);
  tasks.splice(target, 0, task);
  save();
  render();
  locateTask(task);
  playCue("move");
  announce("Moved " + (delta < 0 ? "up" : "down") + ".");
}

function setFocusedDue(days) {
  const row = document.activeElement?.closest?.(".task");
  const task = row && rowTasks.get(row);
  if (!task) {
    announce("Focus a task card first (j/k).");
    return;
  }
  task.due = dayPlus(localDay(), days);
  task.touchedDay = localDay();
  logActivity("edit", task.title, task);
  save();
  render();
  announce(
    "Due " + (days === 0 ? "today" : "tomorrow") + ": “" + task.title + "”",
  );
}

function toggleFocusedFlag(field, icon) {
  const row = document.activeElement?.closest?.(".task");
  const task = row && rowTasks.get(row);
  if (!task) {
    announce("Focus a task card first (j/k).");
    return;
  }
  task[field] = !task[field];
  task.touchedDay = localDay();
  logActivity("edit", task.title, task);
  save();
  render();
  announce((task[field] ? icon + " on: “" : "off: “") + task.title + "”");
}

function nextActionableCommand() {
  const task = nextActionable(tasks, localDay());
  if (!task) {
    announce("Nothing actionable right now.");
    return;
  }
  locateTask(task);
  playCue("scanner");
  announce("Next up: “" + task.title + "”");
}

function focusNextCommand() {
  const task = nextActionable(tasks, localDay());
  if (!task) {
    announce("Nothing actionable to focus on.");
    return;
  }
  locateTask(task);
  announce("Focusing on “" + task.title + "” — timer up.");
  focusDialog();
}

let lanesCollapsed = false;
function toggleAllLanes() {
  lanesCollapsed = !lanesCollapsed;
  for (const lane of document.querySelectorAll(".lane")) {
    lane.classList.toggle("collapsed", lanesCollapsed);
  }
  announce(lanesCollapsed ? "All lanes collapsed." : "All lanes expanded.");
}

function searchHistoryDialog() {
  openService(
    "🔍 Recent searches",
    searchHistory.length
      ? searchHistory.length +
          " saved quer" +
          (searchHistory.length === 1 ? "y" : "ies")
      : "No searches yet",
    "Tap a query to re-apply it to the board.",
  );
  for (const query of searchHistory) {
    serviceButton(query, () => {
      searchBox.value = query;
      closeService();
      render();
      announce("Search: " + query);
    });
  }
  if (searchHistory.length) {
    serviceButton("Clear history", () => {
      searchHistory = [];
      saveJSON(localStorage, searchHistoryKey, searchHistory);
      closeService();
    });
  }
  serviceButton("Back to the board", closeService, true);
}

function snapshotsDialog() {
  const trend = snapshotTrend(snapshots);
  const week = weeklyDelta(snapshots);
  openService(
    "📸 Board snapshots",
    snapshots.length
      ? trend.days +
          " day(s) tracked · done " +
          (trend.doneDelta >= 0 ? "+" : "") +
          trend.doneDelta +
          " · open " +
          (trend.openDelta >= 0 ? "+" : "") +
          trend.openDelta
      : "No snapshots yet",
    "A snapshot is saved once per day when the board loads." +
      (week
        ? "\nWeek over week: done " +
          (week.doneDelta >= 0 ? "+" : "") +
          week.doneDelta +
          ", open " +
          (week.openDelta >= 0 ? "+" : "") +
          week.openDelta +
          "."
        : ""),
  );
  if (snapshots.length) {
    const listEl = document.createElement("ul");
    listEl.className = "stats-list";
    for (const snap of snapshots.slice(-10).reverse()) {
      const item = document.createElement("li");
      item.textContent =
        snap.day +
        " · " +
        snap.total +
        " total · " +
        snap.open +
        " open · " +
        snap.done +
        " done · " +
        snap.overdue +
        " overdue";
      listEl.append(item);
    }
    serviceContent.append(listEl);
  }
  serviceButton("Back to the board", closeService, true);
}

function streakDialog() {
  const today = localDay();
  const result = streakWithFreezes(streak, today, freezes);
  const length = streakLength(streak, today);
  const nextPet = nextPetStage(length);
  openService(
    "🔥 Streak",
    length + " day(s) · " + result.freezes + " freeze(s) left",
    "Ship one task today to keep it alive." +
      (nextPet
        ? "\nNext pet stage: " +
          nextPet.emoji +
          " " +
          nextPet.name +
          " at " +
          nextPet.minStreak +
          " days."
        : "\nYour reef pet is fully evolved."),
  );
  const listEl = document.createElement("ul");
  listEl.className = "stats-list";
  for (const [label, value] of [
    ["Current streak", length + " day(s)"],
    ["Last active day", streak.day || "—"],
    ["Freezes available", String(result.freezes)],
    ["Days shipped total", String(doneDays.length)],
  ]) {
    const item = document.createElement("li");
    item.textContent = label + ": " + value;
    listEl.append(item);
  }
  serviceContent.append(listEl);
  serviceButton("Back to the board", closeService, true);
}

function healthDialog() {
  const breakdown = boardHealthBreakdown(tasks, currentStreak(), localDay());
  openService(
    "💚 Board health",
    "Score " + breakdown.score + "/100",
    breakdown.done +
      "/" +
      breakdown.total +
      " shipped · " +
      breakdown.overdue +
      " overdue.",
  );
  const listEl = document.createElement("ul");
  listEl.className = "stats-list";
  for (const part of breakdown.parts) {
    const item = document.createElement("li");
    item.textContent = part.label + ": " + part.value + "/" + part.max;
    listEl.append(item);
  }
  serviceContent.append(listEl);
  serviceButton("Back to the board", closeService, true);
}

function spawnRecurringTemplates() {
  const result = recurringDue(templates, localDay());
  if (!result.toSpawn.length) {
    return;
  }
  templates = result.templates;
  saveJSON(localStorage, templatesKey, templates);
  for (const entry of result.toSpawn) {
    for (const item of entry.items) {
      const parsed = parseTaskInput(item);
      addTask(parsed.due ? item : item + " today", input);
    }
  }
  announce(result.toSpawn.length + " recurring template(s) spawned.");
}

function templateManager() {
  const list = listTemplates(templates);
  openService(
    "🧾 Template manager",
    list.length
      ? list.length + " saved template(s)"
      : "No custom templates yet",
    "Load a template into the board, toggle daily respawn, or delete it. Save the current task input as a new template from here.",
  );
  for (const tpl of list) {
    serviceButton(
      "▶ Load “" + tpl.name + "” (" + tpl.items.length + ")",
      () => {
        for (const item of tpl.items) {
          addTask(item, input);
        }
        closeService();
        announce("Template “" + tpl.name + "” added.");
      },
    );
    serviceButton(
      tpl.recurring
        ? "🔁 “" + tpl.name + "” respawns daily — turn off"
        : "🔁 Make “" + tpl.name + "” respawn daily",
      () => {
        templates = setRecurring(templates, tpl.name, !tpl.recurring);
        saveJSON(localStorage, templatesKey, templates);
        closeService();
        templateManager();
      },
    );
    serviceButton("🗑 Delete “" + tpl.name + "”", () => {
      templates = deleteTemplate(templates, tpl.name);
      saveJSON(localStorage, templatesKey, templates);
      closeService();
      templateManager();
    });
  }
  serviceButton(
    "💾 Save task input as template",
    () => {
      const name = window.prompt("Template name:", "");
      if (!name) {
        return;
      }
      const items = input.value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
      const result = saveTemplate(templates, name, items);
      if (result.saved) {
        templates = result.templates;
        saveJSON(localStorage, templatesKey, templates);
        announce("Template “" + normalizeTemplateName(name) + "” saved.");
      } else {
        announce("Template needs a name and at least one task line.");
      }
      closeService();
      templateManager();
    },
    true,
  );
  serviceButton("Back to the board", closeService);
}

function smartSuggestions() {
  const today = localDay();
  const overdueCount = tasks.filter(
    (task) => !task.done && task.due && task.due < today,
  ).length;
  const openCount = tasks.filter((task) => !task.done).length;
  const completedTitles = activity
    .filter((entry) => entry.action === "complete")
    .map((entry) => entry.title);
  const suggestions = suggestTasks({
    hour: new Date().getHours(),
    completedTitles,
    overdueCount,
    openCount,
  });
  openService(
    "💡 Smart suggestions",
    "Based on the time and your history",
    suggestions.length
      ? suggestions.join("\n")
      : "Nothing to suggest right now.",
  );
  for (const suggestion of suggestions) {
    serviceButton("➕ " + suggestion, () => {
      addTask(suggestion, input);
      announce("Added “" + suggestion + "”");
    });
  }
  serviceButton("Back to the board", closeService, true);
}

function cycleDensity() {
  list.classList.toggle("dense");
  announce(
    list.classList.contains("dense") ? "Compact cards." : "Comfortable cards.",
  );
}

function toggleRelativeDates() {
  relativeDates = !relativeDates;
  saveJSON(localStorage, relativeDatesKey, relativeDates);
  render();
  announce("Relative due dates " + (relativeDates ? "on." : "off."));
}

function toggleQuietHours() {
  quietOn = !quietOn;
  saveJSON(localStorage, quietKey, quietOn);
  announce(
    quietOn
      ? "Quiet hours on (" + quietStart + ":00\u201308:00, no notifications)."
      : "Quiet hours off.",
  );
}

function cycleQuietStart() {
  quietStart =
    QUIET_STARTS[(QUIET_STARTS.indexOf(quietStart) + 1) % QUIET_STARTS.length];
  saveJSON(localStorage, quietStartKey, quietStart);
  announce("Quiet hours now start at " + quietStart + ":00.");
}

function showShortcuts() {
  openService(
    "⌨ Keyboard shortcuts",
    "Hands on deck",
    "Ctrl+K / ? — command palette\n/ — search · n — new task\nj / k — move between cards\ne — edit · d — delete · s — snooze focused card\nCtrl+Z — restore last deleted · f — focus timer · g — group mode · t — accent · m — sound · q — quick filters · h — horoscope · p — pause focus timer · a — next actionable · 1/2/3 — priority · x — complete focused · c — clear search · Esc — close dialogs",
  );
  serviceButton("Back to the board", closeService, true);
}

function focusCopy() {
  return (
    "Phase " +
    (focusState.phase === "work" ? "focus" : "break") +
    " · " +
    formatClock(focusState.remaining) +
    " left · " +
    focusState.cycles +
    " focus cycles done" +
    (focusState.running ? " · running" : " · paused")
  );
}

function stopFocusTimer() {
  if (focusTimerId) {
    clearInterval(focusTimerId);
    focusTimerId = null;
  }
  if (document.title !== baseTitle) {
    document.title = baseTitle;
  }
}

function focusStep() {
  const result = focusTick(focusState);
  focusState = result.state;
  if (result.event) {
    playCue(result.event === "break" ? "complete" : "add");
    if (result.event === "break") {
      focusSessions++;
      saveJSON(localStorage, focusSessionsKey, focusSessions);
      logActivity("focus", "focus block done");
    }
    announce(
      result.event === "break"
        ? "Focus block complete — break time."
        : "Break over — back to focus.",
    );
  }
  if (focusState.running) {
    document.title = "⏱ " + focusLabel(focusState) + " · " + baseTitle;
  }
  if (focusDialogOpen && service.open) {
    document.querySelector("#service-title").textContent =
      focusLabel(focusState);
    serviceContent.textContent = focusCopy();
  }
}

function focusDialog() {
  stopFocusTimer();
  focusDialogOpen = true;
  openService("⏱ Focus timer", focusLabel(focusState), focusCopy());
  for (const preset of FOCUS_PRESETS) {
    serviceButton(preset.name, () => {
      focusState = newFocusState(preset.id);
      closeService();
      focusDialog();
    });
  }
  serviceButton(
    focusState.running ? "⏸ Pause" : "▶ Start",
    () => {
      focusState = { ...focusState, running: !focusState.running };
      if (focusState.running) {
        focusTimerId = setInterval(focusStep, 1000);
      } else {
        stopFocusTimer();
      }
      closeService();
      focusDialog();
    },
    true,
  );
  serviceButton("↺ Reset", () => {
    focusState = newFocusState(focusState.preset);
    closeService();
    focusDialog();
  });
  serviceButton("Back to the board", closeService);
}

function customAccentCommand() {
  const active = effectiveThemeCfg();
  const input = window.prompt(
    "Custom accent color as hex (e.g. #ff8800). Leave blank to use the palette:",
    active.accentCustom || "",
  );
  if (input === null) {
    return;
  }
  const normalized = normalizeHexColor(input);
  if (input.trim() && !normalized) {
    announce("That is not a hex color — accent unchanged.");
    return;
  }
  persistTheme({ ...active, accentCustom: normalized || "" });
  applyThemeCfg();
  announce(
    normalized
      ? "Accent set to " + normalized + "."
      : "Accent reset to palette.",
  );
}

function saveBoardThemeCommand() {
  boardThemes = saveBoardTheme(boardThemes, boardId, effectiveThemeCfg());
  saveJSON(localStorage, boardThemesKey, boardThemes);
  announce("Theme saved for board " + boardThemeId(boardId) + ".");
}

function clearBoardThemeCommand() {
  boardThemes = deleteBoardTheme(boardThemes, boardId);
  saveJSON(localStorage, boardThemesKey, boardThemes);
  applyThemeCfg();
  announce("Saved board theme cleared; global theme applies.");
}

function widgetDialog() {
  openService(
    "👁 Widget visibility",
    "Show or hide homepage widgets",
    "Toggles apply immediately and save with your other flags.",
  );
  for (const widget of WIDGET_FLAGS) {
    serviceButton(
      (isEnabled(flags, widget.flag) ? "✅ " : "⬜ ") + widget.label,
      () => {
        flags = toggleFlag(flags, widget.flag);
        saveFlags();
        closeService();
        widgetDialog();
      },
    );
  }
  serviceButton("Back to the board", closeService, true);
}

function arcadeRecords() {
  openService(
    "🏆 Arcade records",
    "Your best cabinets",
    totalGames(gameScores)
      ? "Personal bests, locally sourced."
      : "No scores yet — open a cabinet and play.",
  );
  if (totalGames(gameScores)) {
    const listEl = document.createElement("ul");
    listEl.className = "stats-list";
    for (const [game] of Object.entries(gameScores).sort(
      (a, b) => bestFor(gameScores, b[0]) - bestFor(gameScores, a[0]),
    )) {
      const item = document.createElement("li");
      item.textContent = game + ": " + bestFor(gameScores, game);
      listEl.append(item);
    }
    serviceContent.append(listEl);
  }
  serviceButton("Back to the board", closeService, true);
}

function dailyChallengeCommand() {
  const challenge = dailyChallenge(localDay());
  const canvasGame = challenge.game === "snake" || challenge.game === "blocks";
  const button = document.querySelector(
    (canvasGame ? "[data-game=" : "[data-puzzle=") +
      '"' +
      challenge.game +
      '"]',
  );
  openService(
    "🏅 Daily challenge · " + challenge.date,
    "Today's cabinet: " + challenge.game,
    "Picked deterministically from seed " +
      challenge.seed +
      ". Open the cabinet and press Start — practice mode is off, so a strong run lands on the records board.",
  );
  if (button) {
    serviceButton(
      "Open the cabinet",
      () => {
        closeService();
        button.click();
      },
      true,
    );
  }
  serviceButton("Back to the board", closeService);
}

function capsuleWorkshop() {
  openService(
    "🛠 Capsule workshop",
    "Wishlist, trade-ups, dismantling",
    "Wishlisted specimens get 3× weight. Trade 3 of a tier for 1 of the next. Dismantle owned specimens for shards.",
  );
  const wishlist = club.wishlist || [];
  const wishLabel = document.createElement("p");
  wishLabel.textContent = "Wishlist: " + (wishlist.join(", ") || "(empty)");
  serviceContent.append(wishlist);
  const wishSelect = document.createElement("select");
  wishSelect.setAttribute("aria-label", "Pick a badge to wishlist");
  for (const badge of badges) {
    wishSelect.add(
      new Option(
        badge.icon + " " + badge.name + " (" + badge.tier + ")",
        badge.name,
      ),
    );
  }
  serviceContent.append(wishSelect);
  serviceButton("🎯 Add to wishlist (max 3)", () =>
    updateClub(() => {
      club.wishlist ??= [];
      if (
        !club.wishlist.includes(wishSelect.value) &&
        club.wishlist.length < 3
      ) {
        club.wishlist.push(wishSelect.value);
      }
      document.querySelector("#pull-result").textContent =
        "Wishlist: " + club.wishlist.join(", ");
    }),
  );
  for (const tier of ["Common", "Rare"]) {
    serviceButton("🔀 Trade up 3 " + tier.toLowerCase() + "s", () =>
      updateClub(() => {
        const result = tradeUpResult(badges, club.badges, tier);
        if (!result) {
          document.querySelector("#pull-result").textContent =
            "Need 3 owned " + tier + " specimens to trade up.";
          return;
        }
        for (const name of result.consumed) {
          club.badges[name] = Math.max(0, (club.badges[name] || 1) - 1);
        }
        club.badges[result.granted.name] =
          (club.badges[result.granted.name] || 0) + 1;
        document.querySelector("#pull-result").textContent =
          "Traded up to " +
          result.granted.icon +
          " " +
          result.granted.name +
          "!";
      }),
    );
  }
  const ownedSelect = document.createElement("select");
  ownedSelect.setAttribute("aria-label", "Pick a badge to dismantle");
  for (const badge of badges.filter((badge) => club.badges[badge.name])) {
    ownedSelect.add(new Option(badge.icon + " " + badge.name, badge.name));
  }
  if (ownedSelect.options.length) {
    serviceContent.append(ownedSelect);
    serviceButton("♻️ Dismantle for +2 shards", () =>
      updateClub(() => {
        const result = dismantleResult(club.badges, ownedSelect.value);
        if (!result) {
          return;
        }
        club.badges[result.name] -= 1;
        club.shards = (club.shards || 0) + result.shards;
        document.querySelector("#pull-result").textContent =
          "Dismantled " + result.name + " → +" + result.shards + " shards.";
      }),
    );
  }
  serviceButton("🎲 Simulate 100 pulls", () => {
    const counts = simulatePulls(badges, 100);
    const bonuses = setBonuses(badges, club.badges);
    const note = document.createElement("p");
    note.textContent =
      "100 pulls → Common ×" +
      counts.Common +
      " · Rare ×" +
      counts.Rare +
      " · Legendary ×" +
      counts.Legendary +
      " · set bonuses: " +
      (Object.entries(bonuses)
        .filter(([, complete]) => complete)
        .map(([tier]) => tier)
        .join(", ") || "none");
    serviceContent.append(note);
  });
  serviceButton("Back to the reef", closeService, true);
}

function publishSnapshot() {
  const payload = boardId ? { turn, tasks, chat: chatLog } : tasks;
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = "";
  for (let index = 0; index < bytes.length; index += 8192) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 8192));
  }
  const url = location.href.split("#")[0] + "#view=" + btoa(binary);
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(
      () => announce("Read-only link copied."),
      () => announce(url),
    );
  } else {
    announce(url);
  }
}

function chartsDialog() {
  openService(
    "📊 TN-Analytics · charts",
    "Charts",
    "Rendered on canvas, locally sourced.",
  );
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 320;
  canvas.setAttribute("role", "img");
  canvas.setAttribute(
    "aria-label",
    "Pie chart of task buckets, weekday histogram and 14-day completion trend",
  );
  const ctx = canvas.getContext("2d");
  const palette = ["#68faff", "#ff77bb", "#ffd75c", "#ac83ff", "#81ffb4"];
  const dist = bucketDistribution(tasks, buckets).filter(
    (entry) => entry.count,
  );
  const total = dist.reduce((sum, entry) => sum + entry.count, 0) || 1;
  let angle = -Math.PI / 2;
  dist.forEach((entry, index) => {
    ctx.fillStyle = palette[index % palette.length];
    ctx.beginPath();
    ctx.moveTo(110, 150);
    ctx.arc(110, 150, 100, angle, angle + (entry.count / total) * Math.PI * 2);
    ctx.fill();
    angle += (entry.count / total) * Math.PI * 2;
  });
  const weekdays = weekdayHistogram(doneDays);
  const maxWeek = Math.max(1, ...weekdays);
  weekdays.forEach((count, index) => {
    ctx.fillStyle = "#9fd8ff";
    ctx.fillRect(
      250 + index * 24,
      280 - (count / maxWeek) * 100,
      18,
      (count / maxWeek) * 100,
    );
  });
  const trend = completionTrend(doneDays, 14);
  ctx.strokeStyle = "#81ffb4";
  ctx.beginPath();
  trend.forEach((point, index) => {
    const x = 430 + index * 14;
    const y = 280 - point.count * 100;
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.stroke();
  serviceContent.append(canvas);
  const prediction = pacePrediction(tasks, doneDays);
  if (prediction) {
    const note = document.createElement("p");
    note.textContent =
      "Pace: " +
      prediction.perDay +
      " shipments/day · open board clears in ~" +
      prediction.daysLeft +
      " days.";
    serviceContent.append(note);
  }
  serviceButton("Back to the board", closeService, true);
}

function importIcs() {
  const picker = document.createElement("input");
  picker.type = "file";
  picker.accept = ".ics,text/calendar";
  picker.onchange = () => {
    const file = picker.files[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const events = parseIcs(String(reader.result));
      let added = 0;
      for (const event of events) {
        tasks.push(
          normalizeTask({
            id: taskId(),
            title: event.title,
            done: false,
            category: suggestBucket(event.title),
            createdDay: localDay(),
            due: event.due,
            repeat: event.repeat,
          }),
        );
        added++;
      }
      if (added) {
        save();
        render();
        announce("Imported " + added + " events from iCal.");
      } else {
        announce("No events found in that file.");
      }
    };
    reader.readAsText(file);
  };
  picker.click();
}

function wrappedDialog() {
  const year = new Date().getFullYear();
  const report = yearInReview({
    doneDays,
    activity,
    xp,
    badges: club.badges,
    tasks,
    year,
  });
  openService(
    "🎬 TN Rewind",
    year + " in review",
    "The Department of Upward Lines presents your year, wrapped.",
  );
  const list = document.createElement("ul");
  list.className = "stats-list";
  const rows = [
    ["Days active", report.daysActive],
    ["Tasks shipped", report.shipped],
    ["Best streak", report.bestStreak + " days"],
    ["Top department", report.topCategory || "—"],
    ["Level reached", "Lv " + report.level],
    ["Badges collected", report.badges],
    ["Still on deck", report.openTasks],
  ];
  for (const [label, value] of rows) {
    const item = document.createElement("li");
    item.textContent = label + ": " + value;
    list.append(item);
  }
  serviceContent.append(list);
  serviceButton("Back to the board", closeService, true);
}

function autoArchive(days = 30, silentEmpty = false) {
  const { keep, archived } = partitionArchived(tasks, localDay(), days);
  if (!archived.length) {
    if (!silentEmpty) {
      announce("Nothing old enough to archive.");
    }
    return;
  }
  const ledger = returnsLedger();
  for (const task of archived) {
    ledger.unshift({ task, index: tasks.indexOf(task) });
  }
  tasks = keep;
  save();
  saveReturns();
  render();
  announce(
    "Archived " +
      archived.length +
      " shipped tasks (>" +
      days +
      "d). Trash can restore them.",
  );
}

async function storageUsage() {
  let text = "Storage estimate unavailable in this browser.";
  if (navigator.storage?.estimate) {
    const { usage, quota } = await navigator.storage.estimate();
    const pct = percentUsed(usage, quota);
    text =
      "Using " +
      Math.round(usage / 1048576) +
      " MB of " +
      Math.round(quota / 1048576) +
      " MB" +
      (pct === null ? "" : " (" + pct + "%)");
  }
  openService("💾 Storage", "Local storage", text);
  serviceButton("Back to the board", closeService, true);
}

function rageQuit() {
  for (const meter of document.querySelectorAll(".combo-meter")) {
    meter.textContent = "⚡ Typing combo ×0";
    meter.classList.remove("power-on");
  }
  if (!achievements.includes("dramatic-exit")) {
    achievements.push("dramatic-exit");
    try {
      localStorage.setItem(achieveKey, JSON.stringify(achievements));
    } catch {
      // Keep the in-memory list.
    }
    announce("Achievement unlocked: Dramatic Exit 🚪");
  }
  announce("Rage quit. The board remains.");
}

function habitsView() {
  const habits = tasks.filter((task) => task.repeat && task.repeat !== "none");
  openService(
    "🔁 Habit reef",
    "Recurring habits",
    habits.length
      ? "These repeat. Keep them wet."
      : "No recurring tasks yet — set Repeat in a task's editor.",
  );
  if (habits.length) {
    const list = document.createElement("ul");
    list.className = "stats-list";
    for (const task of habits) {
      const item = document.createElement("li");
      item.textContent =
        task.title +
        " — every " +
        task.repeat +
        (task.due ? " · next due " + task.due : "") +
        (doneDays.includes(localDay())
          ? " · shipped today ✓"
          : " · not yet today");
      list.append(item);
    }
    serviceContent.append(list);
  }
  serviceButton("Back to the board", closeService, true);
}

function activityLog() {
  openService(
    "🕘 Activity log",
    "Latest " + Math.min(activity.length, 20) + " events",
    "Recorded on this device only.",
  );
  const list = document.createElement("ul");
  for (const entry of activity.slice(0, 20)) {
    const item = document.createElement("li");
    item.textContent =
      formatActivity(entry) + " · " + new Date(entry.at).toLocaleString();
    list.append(item);
  }
  serviceContent.append(list);
  serviceButton("Back to the board", closeService, true);
}

function showChangelog() {
  openService(
    "📣 What's new in the reef",
    "Changelog",
    "Recent changes, newest first.",
  );
  for (const entry of CHANGELOG) {
    const heading = document.createElement("h3");
    heading.textContent = "v" + entry.version + " · " + entry.date;
    const list = document.createElement("ul");
    for (const item of entry.items) {
      const li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    }
    serviceContent.append(heading, list);
  }
  serviceButton("Back to the board", closeService, true);
}

function blockedList() {
  const blocked = tasks.filter((task) => isBlocked(task, tasks));
  openService(
    "🔒 Blocked tasks",
    blocked.length + " blocked",
    "These tasks wait on an open blocker. Set blockers in Edit.",
  );
  const list = document.createElement("ul");
  for (const task of blocked) {
    const item = document.createElement("li");
    item.textContent = task.title;
    list.append(item);
  }
  serviceContent.append(list);
  serviceButton("Back to the board", closeService, true);
}

function webhookSettings() {
  openService(
    "🪝 Webhook settings",
    "Outgoing webhook",
    "POSTs a JSON payload on task add/edit/complete/move/delete. https only.",
  );
  const input = document.createElement("input");
  input.type = "url";
  input.placeholder = "https://example.com/hook";
  input.value = webhookUrl;
  input.style.width = "100%";
  const status = document.createElement("small");
  serviceContent.append(input, status);
  serviceButton(
    "Save webhook",
    () => {
      const check = validateWebhookUrl(input.value);
      if (!check.ok) {
        status.textContent = check.reason;
        return;
      }
      webhookUrl = check.url;
      saveJSON(localStorage, webhookKey, webhookUrl);
      status.textContent = "Saved.";
    },
    true,
  );
  serviceButton("Clear webhook", () => {
    webhookUrl = "";
    saveJSON(localStorage, webhookKey, webhookUrl);
    input.value = "";
    status.textContent = "Cleared.";
  });
  serviceButton("Back to the board", closeService, true);
}

function prestigeNow() {
  if (!canPrestige(levelFor(xp))) {
    announce(
      "Prestige unlocks at level " +
        10 +
        " (currently Lv " +
        levelFor(xp) +
        ")",
    );
    return;
  }
  xp = 0;
  saveJSON(localStorage, xpKey, xp);
  prestige++;
  saveJSON(localStorage, prestigeKey, prestige);
  awardCoins(prestigeReward(prestige));
  updateXpChip();
  announce(
    "✨ Prestige " +
      prestige +
      "! Level reset, +" +
      prestigeReward(prestige) +
      " coins",
  );
}

function mergeDialog() {
  if (tasks.length < 2) {
    announce("Need at least two tasks to merge");
    return;
  }
  openService(
    "🔀 Merge tasks",
    "Combine two tasks into one",
    "Tags, subtasks, blockers, earliest due date, and highest priority carry over.",
  );
  const first = document.createElement("select");
  const second = document.createElement("select");
  for (const task of tasks) {
    first.add(new Option(task.title, task.id));
    second.add(new Option(task.title, task.id));
  }
  second.selectedIndex = 1;
  serviceContent.append(first, document.createElement("br"), second);
  serviceButton(
    "Merge",
    () => {
      const a = tasks.find((task) => task.id === first.value);
      const b = tasks.find((task) => task.id === second.value);
      if (!a || !b || a === b) {
        return;
      }
      const merged = mergeTasks(a, b);
      tasks[tasks.indexOf(a)] = merged;
      tasks.splice(tasks.indexOf(b), 1);
      logActivity("edit", merged.title, merged);
      save();
      render();
      closeService();
      announce("Merged into “" + merged.title + "”");
    },
    true,
  );
  serviceButton("Back to the board", closeService, true);
}

function historyDialog() {
  openService(
    "🗒 Task history",
    "Latest " + Math.min(editHistory.length, 20) + " edits",
    "Recorded on this device only.",
  );
  const list = document.createElement("ul");
  for (const entry of editHistory.slice(0, 20)) {
    const item = document.createElement("li");
    item.textContent =
      formatHistory(entry) + " · " + new Date(entry.at).toLocaleString();
    const task = tasks.find((entryTask) => entryTask.id === entry.taskId);
    if (task) {
      const revert = document.createElement("button");
      revert.className = "secondary";
      revert.textContent = "↩ revert";
      revert.onclick = () => {
        const index = tasks.indexOf(task);
        tasks[index] = revertEntry(task, entry);
        logActivity("edit", task.title, tasks[index]);
        save();
        render();
        announce("Reverted " + entry.field + " on “" + task.title + "”");
        closeService();
        historyDialog();
      };
      item.append(" ", revert);
    }
    list.append(item);
  }
  serviceContent.append(list);
  serviceButton("Back to the board", closeService, true);
}

function privacyDialog() {
  const report = storageReport(localStorage);
  openService(
    "🔐 Privacy dashboard",
    report.length + " local keys · " + totalBytes(report) + " bytes",
    "Everything TaskNebula stores lives in this browser's localStorage. Nothing leaves the device unless you set a webhook.",
  );
  const table = document.createElement("table");
  for (const row of report) {
    const tr = document.createElement("tr");
    const key = document.createElement("td");
    key.textContent = row.key;
    const size = document.createElement("td");
    size.textContent = row.bytes + " B";
    tr.append(key, size);
    table.append(tr);
  }
  serviceContent.append(table);
  serviceButton("Back to the board", closeService, true);
}

function mvpDialog() {
  const mvp = mvpCategory(catLedger);
  openService(
    "🏆 Weekly MVP",
    mvp ? mvp.category : "No completions yet",
    mvp
      ? mvp.count + " tasks shipped in that lane in the last 7 days."
      : "Ship a task and the reef will pick a weekly MVP lane.",
  );
  serviceButton("Back to the board", closeService, true);
}

function suggestDialog() {
  const suggestion = habitSuggestion(catLedger);
  openService(
    "💡 Habit suggestion",
    suggestion
      ? "On this weekday you usually work in: " + suggestion.category
      : "Not enough history yet",
    suggestion
      ? suggestion.count + " past completions on this weekday."
      : "Complete a few tasks across different days and the reef will learn your rhythm.",
  );
  if (suggestion) {
    serviceButton(
      "Add a task in " + suggestion.category,
      () => {
        input.value =
          "#" +
          suggestion.category.toLowerCase().replace(/[^a-z0-9]+/g, "-") +
          " ";
        input.focus();
        closeService();
      },
      true,
    );
  }
  serviceButton("Back to the board", closeService, true);
}

function petDialog() {
  const streak = currentStreak();
  const stage = petStage(streak);
  const next = nextPetStage(streak);
  petCare = careDecay(petCare, localDay());
  saveJSON(localStorage, petKey, petCare);
  const mood = petMood(petCare);
  const outfit = outfitFor(petCare);
  openService(
    "🐾 Reef pet",
    petDisplay(petCare, stage) + " " + stage.name,
    (next
      ? "Next stage: " +
        next.emoji +
        " " +
        next.name +
        " at " +
        next.minStreak +
        " days. "
      : "Your pet has reached its final form. ") +
      "Mood: " +
      mood.emoji +
      " " +
      mood.label +
      ".",
  );
  const stats = document.createElement("ul");
  stats.className = "stats-list";
  for (const [label, value] of [
    ["Fullness", petCare.fullness],
    ["Cleanliness", petCare.cleanliness],
    ["Happiness", petCare.happiness],
  ]) {
    const item = document.createElement("li");
    item.textContent = label + " " + value + "/100";
    stats.append(item);
  }
  const outfitItem = document.createElement("li");
  outfitItem.textContent = "Outfit: " + outfit.name;
  stats.append(outfitItem);
  serviceContent.append(stats);
  const care = (action) => () => {
    petCare = petCareAction(petCare, action, localDay());
    saveJSON(localStorage, petKey, petCare);
    playCue("add");
    closeService();
    petDialog();
  };
  serviceButton("🍤 Feed", care("feed"), true);
  serviceButton("🫧 Groom", care("groom"));
  serviceButton("🎾 Play", care("play"));
  serviceButton("👕 Outfit: " + outfit.name, () => {
    petCare.outfit = nextOutfitId(petCare.outfit);
    saveJSON(localStorage, petKey, petCare);
    closeService();
    petDialog();
  });
  serviceButton("Back to the board", closeService);
}

function horoscopeDialog() {
  const today = dailyHoroscope(new Date());
  openService("🔮 Daily horoscope", today.sign, today.text);
  serviceButton("Back to the board", closeService, true);
}

function tarotDialog() {
  const card = drawCards(Math.random, 1)[0];
  openService("🃏 Task tarot", card, fortuneFor(card));
  serviceButton("Draw again", () => {
    closeService();
    tarotDialog();
  });
  serviceButton("Back to the board", closeService, true);
}

function rouletteDialog() {
  const chosen = pickChosenOne(tasks);
  if (!chosen) {
    announce("No open tasks to choose from. Suspiciously productive.");
    return;
  }
  openService(
    "🎰 Roulette mode",
    "The chosen one",
    "“" + chosen.title + "” — the reef has spoken.",
  );
  serviceButton(
    "Focus it",
    () => {
      searchBox.value = chosen.title;
      render();
      closeService();
    },
    true,
  );
  serviceButton("Back to the board", closeService, true);
}

function reviewDialog() {
  const review = performanceReview({
    shipped: tasks.filter((task) => task.done).length,
    open: tasks.filter((task) => !task.done).length,
    streak: currentStreak(),
  });
  openService(
    "🐬 Performance review",
    "Grade " + review.grade + " — " + review.title,
    review.text,
  );
  serviceButton("Back to the board", closeService, true);
}

function muteBrandsDialog() {
  openService(
    "🚫 Mute ad brands",
    "Muted: " + (mutedBrands.length || "none"),
    "Muted brands never enter the ad deck.",
  );
  const brands = [...new Set(commercials.map((c) => c.brand))];
  for (const brand of brands) {
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = isMuted(mutedBrands, brand);
    box.onchange = () => {
      mutedBrands = toggleMuted(mutedBrands, brand);
      saveJSON(localStorage, mutedKey, mutedBrands);
      adDeck = [];
    };
    label.append(box, " " + brand);
    serviceContent.append(label);
  }
  serviceButton("Back to the board", closeService, true);
}

const localeKey = KEYS.locale;
let locale = loadJSON(localStorage, localeKey, "en");
if (!LOCALES.includes(locale)) {
  locale = "en";
}
function applyLocale() {
  for (const el of document.querySelectorAll("[data-i18n]")) {
    el.textContent = t(locale, el.dataset.i18n);
  }
  for (const el of document.querySelectorAll("[data-i18n-placeholder]")) {
    el.placeholder = t(locale, el.dataset.i18nPlaceholder);
  }
  document.documentElement.lang = locale;
}

const pinKey = KEYS.pin;
let pinHash = loadJSON(localStorage, pinKey, "");
const pinLock = document.querySelector("#pin-lock");
function lockScreen() {
  if (!pinHash) {
    return;
  }
  pinLock.hidden = false;
  document.querySelector("#pin-input").focus();
}
document.querySelector("#pin-form").onsubmit = (event) => {
  event.preventDefault();
  const field = document.querySelector("#pin-input");
  const error = document.querySelector("#pin-error");
  if (pinMatches(field.value, pinHash)) {
    pinLock.hidden = true;
  } else {
    error.textContent = "Wrong PIN. The dolphin remembers.";
    field.value = "";
  }
};

function pinDialog() {
  openService(
    "🔒 PIN lock",
    pinHash ? "PIN is set" : "No PIN set",
    "A 4-8 digit PIN locks the app on every load. Obfuscation, not encryption.",
  );
  const field = document.createElement("input");
  field.type = "password";
  field.inputMode = "numeric";
  field.placeholder = "4-8 digits";
  field.style.width = "100%";
  const status = document.createElement("small");
  serviceContent.append(field, status);
  serviceButton(
    "Set PIN",
    () => {
      if (!validPin(field.value)) {
        status.textContent = "PIN must be 4-8 digits.";
        return;
      }
      pinHash = hashPin(field.value);
      saveJSON(localStorage, pinKey, pinHash);
      status.textContent = "PIN set. It will be required on next load.";
    },
    true,
  );
  serviceButton("Remove PIN", () => {
    pinHash = "";
    saveJSON(localStorage, pinKey, pinHash);
    status.textContent = "PIN removed.";
  });
  serviceButton("Back to the board", closeService, true);
}

function splitFirstOpen() {
  const task = tasks.find((entry) => !entry.done);
  if (!task) {
    announce("Nothing open to split.");
    return;
  }
  const parts = splitTitle(task.title);
  if (!parts) {
    announce(
      "“" + task.title + "” has no obvious split points (and/then/comma).",
    );
    return;
  }
  task.subtasks = parts.map((part) => ({ title: part, done: false }));
  task.touchedDay = localDay();
  logActivity("edit", task.title, task);
  save();
  render();
  announce("Split into " + parts.length + " subtasks.");
}

function maybeCredits() {
  if (
    catLedger.length >= 100 &&
    !loadJSON(localStorage, KEYS.creditsShown, false)
  ) {
    saveJSON(localStorage, KEYS.creditsShown, true);
    openService(
      "🎬 Credits",
      "100 tasks shipped",
      "Starring: you. Directed by: the Executive Dolphin. Sponsored by: everyone. No dolphins were harmed.",
    );
    serviceButton("Take a bow", closeService, true);
  }
}

function quoteDialog() {
  openService("💬 Quote of the day", randomQuote(Math.random), "");
  serviceButton("Another one", () => {
    closeService();
    quoteDialog();
  });
  serviceButton("Back to the board", closeService, true);
}

function skillTreeDialog() {
  const level = levelFor(xp);
  const branches = skillBranches(level);
  openService(
    "🌳 Skill tree",
    "Level " + level,
    Object.entries(branches)
      .map(([name, b]) => name + " " + b.unlocked + "/" + b.total)
      .join(" · "),
  );
  const list = document.createElement("ul");
  for (const skill of SKILLS) {
    const item = document.createElement("li");
    const unlocked = level >= skill.minLevel;
    item.textContent =
      (unlocked ? "✅ " : "🔒 Lv" + skill.minLevel + " ") +
      skill.branch +
      " — " +
      skill.name +
      ": " +
      skill.desc;
    list.append(item);
  }
  serviceContent.append(list);
  serviceButton("Back to the board", closeService, true);
}

const moodKey = KEYS.mood;
let moodLog = loadJSON(localStorage, moodKey, []);
const totdKey = "tasknebula.totd-salt.v1";
let totdState = loadJSON(localStorage, totdKey, { day: "", salt: 0 });
if (totdState.day !== localDay()) {
  totdState = { day: localDay(), salt: 0 };
  saveJSON(localStorage, totdKey, totdState);
}
function currentTaskOfDay(list, today) {
  if (totdState.taskId) {
    const pinned = list.find(
      (task) => task.id === totdState.taskId && !task.done,
    );
    if (pinned) {
      return pinned;
    }
  }
  return taskOfTheDay(list, today, totdState.salt);
}
const petKey = KEYS.petCare;
let petCare =
  loadJSON(localStorage, petKey, null) || defaultPetCare(localDay());
petCare = careDecay(petCare, localDay());
const baseTitle = document.title;
let focusState = newFocusState("pomodoro");
let focusTimerId = null;
let focusDialogOpen = false;
const focusSessionsKey = "tasknebula.focus-sessions.v1";
let focusSessions = Number(loadJSON(localStorage, focusSessionsKey, 0)) || 0;
const templatesKey = "tasknebula.templates.v1";
let templates = loadJSON(localStorage, templatesKey, {});
let selectedIds = new Set();
const habitsKey = "tasknebula.habits.v1";
let habits = loadJSON(localStorage, habitsKey, {});
const meetingNotesKey = "tasknebula.meeting-notes.v1";
let meetingStartedAt = 0;
let meetingTimerId = null;
const energyKey = KEYS.energy;
const ENERGY_LEVELS = ["low", "medium", "high"];
let energy = loadJSON(localStorage, energyKey, "medium");
if (!ENERGY_LEVELS.includes(energy)) {
  energy = "medium";
}

const NUDGES = [
  "The reef is quiet. Any task worth shipping?",
  "Idle hands are the dolphin's workshop.",
  "Your streak is watching you.",
  "A capsule pull is free once a day, you know.",
];
setInterval(() => {
  if (document.hidden || pinLock.hidden === false) {
    return;
  }
  if (Date.now() - lastActivityAt > 10 * 60 * 1000) {
    announce(NUDGES[Math.floor(Math.random() * NUDGES.length)]);
    lastActivityAt = Date.now();
  }
}, 60000);

function staleDialog() {
  const stale = staleTasks(tasks, localDay());
  openService(
    "🕸 Stale tasks",
    stale.length + " open for 30+ days",
    "Kill them, snooze them, or let them fossilize.",
  );
  const list = document.createElement("ul");
  for (const task of stale) {
    const item = document.createElement("li");
    item.textContent = task.title + " (since " + (task.createdDay || "?") + ")";
    list.append(item);
  }
  serviceContent.append(list);
  serviceButton("Back to the board", closeService, true);
}

function goalsDialog() {
  const stats = { shipped: catLedger.length, streak: currentStreak() };
  const progress = allGoalProgress(stats);
  openService(
    "🎯 Goals",
    progress.filter((p) => p.done).length + "/" + progress.length + " complete",
    "",
  );
  const list = document.createElement("ul");
  for (const p of progress) {
    const item = document.createElement("li");
    item.textContent =
      (p.done ? "✅ " : "⬜ ") +
      p.goal.label +
      " — " +
      p.value +
      "/" +
      p.target +
      " (" +
      p.pct +
      "%)";
    list.append(item);
  }
  serviceContent.append(list);
  serviceButton("Back to the board", closeService, true);
}

function moodDialog() {
  const trend = moodTrend(moodLog);
  const correlation = moodCorrelation(moodLog, doneDays);
  openService(
    "🌡 Mood log",
    trend ? "7-day average: " + trend.toFixed(1) + "/4" : "No moods logged",
    "How are you feeling today?" +
      (correlation === null
        ? ""
        : "\nMood vs shipped-day correlation: " +
          (correlation >= 0 ? "+" : "") +
          correlation.toFixed(2)),
  );
  const row = document.createElement("div");
  for (const mood of MOODS) {
    const button = document.createElement("button");
    button.className = "action";
    button.textContent = mood;
    button.onclick = () => {
      moodLog = recordMood(moodLog, mood);
      saveJSON(localStorage, moodKey, moodLog);
      announce("Mood logged: " + mood);
      closeService();
    };
    row.append(button);
  }
  serviceContent.append(row);
  serviceButton("Back to the board", closeService, true);
}

const splitKey = KEYS.split;
let split = loadJSON(localStorage, splitKey, false);
let detailTaskId = null;
const detailPane = document.querySelector("#task-detail");
const detailEmpty = document.querySelector("#task-detail-empty");
const detailBody = document.querySelector("#task-detail-body");

function applySplit() {
  document.documentElement.dataset.split = split ? "on" : "off";
  detailPane.hidden = !split;
  renderDetail();
}

function selectForDetail(task) {
  detailTaskId = task.id;
  renderDetail();
}

function renderDetail() {
  if (!split) {
    return;
  }
  const task = tasks.find((entry) => entry.id === detailTaskId);
  detailEmpty.hidden = Boolean(task);
  detailBody.hidden = !task;
  if (!task) {
    return;
  }
  const model = taskDetailModel(task, tasks, editHistory, localDay());
  detailBody.replaceChildren();
  const heading = document.createElement("h3");
  heading.textContent = model.title;
  const meta = document.createElement("dl");
  const rows = [
    ["Lane", model.category],
    ["Due", model.due ? model.due + (model.overdue ? " · overdue" : "") : "—"],
    ["Priority", model.priority],
    ["Repeat", model.repeat],
    ["Assignee", model.assignee || "—"],
    ["Age", model.age + "d (created " + model.createdDay + ")"],
    ["Subtasks", model.subtasksDone + "/" + model.subtasksTotal],
    ["Blocks", model.blockers.join(", ") || "—"],
    ["Blocked by", model.dependents.join(", ") || "—"],
    ["Reactions", reactionSummary(model.reactions) || "—"],
    [
      "Reading time",
      model.readingMinutes ? model.readingMinutes + " min" : "—",
    ],
    [
      "Status",
      model.done
        ? "shipped"
        : model.pinned
          ? "pinned"
          : model.starred
            ? "starred"
            : "open",
    ],
  ];
  for (const [term, value] of rows) {
    const dt = document.createElement("dt");
    dt.textContent = term;
    const dd = document.createElement("dd");
    dd.textContent = String(value);
    meta.append(dt, dd);
  }
  detailBody.append(heading, meta);
  if (model.tags.length) {
    const tagLine = document.createElement("p");
    tagLine.textContent = model.tags.map((tag) => "#" + tag).join(" ");
    detailBody.append(tagLine);
  }
  if (model.notes) {
    const notesTitle = document.createElement("h4");
    notesTitle.textContent = "Notes";
    const notes = document.createElement("p");
    notes.textContent = model.notes;
    detailBody.append(notesTitle, notes);
  }
  if (model.history.length) {
    const histTitle = document.createElement("h4");
    histTitle.textContent = "Recent edits";
    const list = document.createElement("ul");
    for (const entry of model.history) {
      const item = document.createElement("li");
      item.textContent = formatHistory(entry);
      list.append(item);
    }
    detailBody.append(histTitle, list);
  }
}

function paletteCommands() {
  const clickTab = (name) => () =>
    tabs.querySelector("[data-filter=" + name + "]").click();
  const setSort = (value) => () => {
    sortSelect.value = value;
    sortMode = value;
    render();
  };
  return [
    { label: "➕ New task", run: () => input.focus() },
    { label: "🔍 Search tasks", run: () => searchBox.focus() },
    { label: "🗂 Filter: all orders", run: clickTab("all") },
    { label: "🗂 Filter: on deck", run: clickTab("open") },
    { label: "🗂 Filter: shipped", run: clickTab("done") },
    { label: "🗂 Filter: due", run: clickTab("due") },
    { label: "🗂 Filter: overdue", run: clickTab("overdue") },
    { label: "🗂 Filter: due this week", run: clickTab("week") },
    { label: "🗂 Filter: untagged", run: clickTab("untagged") },
    { label: "🕘 Activity log", run: activityLog },
    { label: "🔒 Blocked tasks", run: blockedList },
    { label: "🪝 Webhook settings", run: webhookSettings },
    { label: "✨ Prestige (Lv 10+)", run: prestigeNow },
    { label: "🔀 Merge two tasks", run: mergeDialog },
    { label: "🗒 Task history", run: historyDialog },
    { label: "🔐 Privacy dashboard", run: privacyDialog },
    { label: "🏆 Weekly MVP lane", run: mvpDialog },
    { label: "💡 Habit suggestion", run: suggestDialog },
    { label: "🐾 Reef pet", run: petDialog },
    { label: "🔮 Daily horoscope", run: horoscopeDialog },
    { label: "🃏 Task tarot", run: tarotDialog },
    { label: "🎰 Roulette mode", run: rouletteDialog },
    { label: "🐬 Dolphin performance review", run: reviewDialog },
    { label: "🚫 Mute ad brands", run: muteBrandsDialog },
    {
      label: "🌐 Language: " + locale,
      run: () => {
        locale = nextLocale(locale);
        saveJSON(localStorage, localeKey, locale);
        applyLocale();
      },
    },
    { label: "🔒 PIN lock settings", run: pinDialog },
    {
      label: "🧑‍🎨 Density: " + density,
      run: () => {
        density =
          DENSITIES[(DENSITIES.indexOf(density) + 1) % DENSITIES.length];
        saveJSON(localStorage, densityKey, density);
        applyComfort();
      },
    },
    {
      label: "🎊 Confetti: " + CONFETTI_LEVELS[confettiLevel],
      run: () => {
        confettiLevel = (confettiLevel + 1) % 3;
        saveJSON(localStorage, confettiKey, confettiLevel);
      },
    },
    {
      label: "🔤 Font: " + (dyslexicFont ? "dyslexia-friendly" : "standard"),
      run: () => {
        dyslexicFont = !dyslexicFont;
        saveJSON(localStorage, dyslexicKey, dyslexicFont);
        applyComfort();
      },
    },
    { label: "💬 Quote of the day", run: quoteDialog },
    { label: "🌳 Skill tree", run: skillTreeDialog },
    { label: "🕸 Stale tasks (30+ days)", run: staleDialog },
    { label: "🎯 Goals", run: goalsDialog },
    { label: "🌡 Log mood", run: moodDialog },
    {
      label: "🪟 Split screen: " + (split ? "on" : "off"),
      run: () => {
        split = !split;
        saveJSON(localStorage, splitKey, split);
        applySplit();
      },
    },
    {
      label: "⚡ Energy: " + energy,
      run: () => {
        energy =
          ENERGY_LEVELS[
            (ENERGY_LEVELS.indexOf(energy) + 1) % ENERGY_LEVELS.length
          ];
        saveJSON(localStorage, energyKey, energy);
        announce("Energy level: " + energy);
      },
    },
    { label: "✂️ Split first open task", run: splitFirstOpen },
    {
      label: "🚩 Toggle privacy theater",
      run: () => {
        flags = toggleFlag(flags, "theater");
        saveFlags();
      },
    },
    {
      label: "🚩 Toggle ads",
      run: () => {
        flags = toggleFlag(flags, "ads");
        saveFlags();
      },
    },
    {
      label: "🚩 Toggle confetti",
      run: () => {
        flags = toggleFlag(flags, "confetti");
        saveFlags();
      },
    },
    {
      label: "🚩 Toggle arcade",
      run: () => {
        flags = toggleFlag(flags, "arcade");
        saveFlags();
      },
    },
    { label: "📣 What's new in the reef", run: showChangelog },
    { label: "↕ Sort: manual", run: setSort("manual") },
    { label: "↕ Sort: due date", run: setSort("due") },
    { label: "↕ Sort: priority", run: setSort("priority") },
    { label: "↕ Sort: oldest first", run: setSort("created") },
    { label: "↕ Sort: A–Z", run: setSort("alpha") },
    { label: "↕ Sort: estimate", run: setSort("est") },
    { label: "↕ Sort: tracked time", run: setSort("time") },
    ...views.map((view) => ({
      label: "🗂 View: " + view.name,
      run: () => applyView(view),
    })),
    { label: "💾 Save current view", run: saveCurrentView },
    { label: "📅 Push overdue tasks to tomorrow", run: rescheduleOverdue },
    { label: "✅ Ship everything on deck", run: completeOnDeck },
    { label: "🧾 Timesheet", run: timesheet },
    { label: "📄 Export tasks as CSV", run: exportCsv },
    { label: "📤 Export current view as CSV", run: exportViewCsv },
    { label: "🗓 Export due tasks as iCal", run: exportIcal },
    { label: "📥 Import CSV tasks", run: importCsv },
    {
      label: "🗂 Toggle group-by-status",
      run: toggleGroupMode,
    },
    { label: "🗓 Calendar", run: calendarView },
    { label: "📤 Share board", run: shareBoard },
    { label: "🎨 Cycle appearance", run: cycleAppearance },
    { label: "▶ Replay onboarding tour", run: onboardingTour },
    { label: "🔬 Deep analytics", run: deepAnalytics },
    { label: "🖼 Export stat card (PNG)", run: statsCard },
    { label: "🎰 Capsule odds & history", run: capsuleIntel },
    { label: "🎰 10-pull (10 tickets)", run: tenPull },
    { label: "🛒 Shop (coins)", run: shop },
    { label: "🎡 Lucky wheel", run: luckyWheel },
    { label: "🔁 Habits", run: habitsView },
    { label: "😤 Rage quit", run: rageQuit },
    { label: "🗑 Trash (restore/purge)", run: trashView },
    { label: "📦 Load starter template", run: loadTemplate },
    { label: "🧾 Template manager", run: templateManager },
    { label: "💡 Smart suggestions", run: smartSuggestions },
    { label: "☑ Bulk actions", run: bulkDialog },
    {
      label: "✅ Complete all visible tasks",
      run: () => {
        const query = searchBox.value.trim().toLowerCase();
        const today = localDay();
        const visible = tasks.filter(
          (task) =>
            !task.done &&
            matchesFilter(filter, task, today) &&
            matchesQuery(task, query, today),
        );
        if (!visible.length) {
          announce("Nothing visible to complete.");
          return;
        }
        if (
          !window.confirm("Complete " + visible.length + " visible task(s)?")
        ) {
          return;
        }
        selectedIds = new Set(visible.map((task) => task.id));
        applyBulk("complete");
      },
    },
    { label: "🕸 Dependency graph", run: graphDialog },
    { label: "⏱ Time report", run: timeReportDialog },
    { label: "✅ Habits", run: habitDialog },
    { label: "🏷 Tags overview", run: tagsDialog },
    { label: "📜 Activity feed", run: activityDialog },
    { label: "⚡ Quick filters", run: quickFiltersDialog },
    {
      label: "🧘 Toggle zen mode",
      run: () => {
        flags = toggleFlag(flags, "zen");
        saveFlags();
      },
    },
    {
      label: "🔀 Shuffle board order",
      run: () => {
        tasks = shuffleTasks(tasks, Date.now());
        save();
        render();
        playCue("move");
        announce("Board shuffled.");
      },
    },
    { label: "📋 Meeting mode", run: meetingDialog },
    { label: "🎯 Next actionable task", run: nextActionableCommand },
    { label: "⬆ Move focused task up", run: () => moveFocusedTask(-1) },
    { label: "⬇ Move focused task down", run: () => moveFocusedTask(1) },
    { label: "📅 Focused task due today", run: () => setFocusedDue(0) },
    { label: "📅+1 Focused task due tomorrow", run: () => setFocusedDue(1) },
    {
      label: "📌 Toggle pin on focused task",
      run: () => toggleFocusedFlag("pinned", "📌"),
    },
    {
      label: "⭐ Toggle star on focused task",
      run: () => toggleFocusedFlag("starred", "⭐"),
    },
    {
      label: "🏷 Set category of focused task…",
      run: () => {
        const row = document.activeElement?.closest?.(".task");
        const task = row && rowTasks.get(row);
        if (!task) {
          announce("Focus a task card first (j/k).");
          return;
        }
        const name = window.prompt(
          "Category (lane) for “" + task.title + "”:",
          task.category || "",
        );
        if (!name || !name.trim()) {
          return;
        }
        moveTask(task, name.trim());
      },
    },
    {
      label: "🔖 Add tag to focused task…",
      run: () => {
        const row = document.activeElement?.closest?.(".task");
        const task = row && rowTasks.get(row);
        if (!task) {
          announce("Focus a task card first (j/k).");
          return;
        }
        const name = window.prompt("Tag for “" + task.title + "” (no #):", "");
        const tag = (name || "").trim().replace(/^#/, "").toLowerCase();
        if (!tag) {
          return;
        }
        task.tags = [...new Set([...(task.tags || []), tag])];
        task.touchedDay = localDay();
        logActivity("edit", task.title, task);
        save();
        render();
        announce("Tagged #" + tag + ": “" + task.title + "”");
      },
    },
    {
      label: "📝 Append note to focused task…",
      run: () => {
        const row = document.activeElement?.closest?.(".task");
        const task = row && rowTasks.get(row);
        if (!task) {
          announce("Focus a task card first (j/k).");
          return;
        }
        const text = window.prompt(
          "Append to notes of “" + task.title + "”:",
          "",
        );
        if (!text || !text.trim()) {
          return;
        }
        task.notes = ((task.notes || "") + "\n" + text.trim()).trim();
        task.touchedDay = localDay();
        logActivity("edit", task.title, task);
        save();
        render();
        announce("Note appended to “" + task.title + "”.");
      },
    },
    {
      label: "📋 Copy focused task title",
      run: async () => {
        const row = document.activeElement?.closest?.(".task");
        const task = row && rowTasks.get(row);
        if (!task) {
          announce("Focus a task card first (j/k).");
          return;
        }
        try {
          await navigator.clipboard.writeText(task.title);
          announce("Copied “" + task.title + "”.");
        } catch {
          announce("Clipboard blocked.");
        }
      },
    },
    {
      label: "🔗 Copy focused task link",
      run: async () => {
        const row = document.activeElement?.closest?.(".task");
        const task = row && rowTasks.get(row);
        if (!task) {
          announce("Focus a task card first (j/k).");
          return;
        }
        const url =
          location.href.split("#")[0] + "#task-" + encodeURIComponent(task.id);
        history.replaceState(null, "", "#task-" + encodeURIComponent(task.id));
        try {
          await navigator.clipboard.writeText(url);
          announce("Link copied.");
        } catch {
          announce("Link: " + url);
        }
      },
    },
    {
      label: "📋 Copy focused task as JSON",
      run: async () => {
        const row = document.activeElement?.closest?.(".task");
        const task = row && rowTasks.get(row);
        if (!task) {
          announce("Focus a task card first (j/k).");
          return;
        }
        try {
          await navigator.clipboard.writeText(taskToJson(task));
          announce("Task JSON copied.");
        } catch {
          announce("Clipboard blocked.");
        }
      },
    },
    {
      label: "💬 Comment on focused task…",
      run: () => {
        const row = document.activeElement?.closest?.(".task");
        const task = row && rowTasks.get(row);
        if (!task) {
          announce("Focus a task card first (j/k).");
          return;
        }
        const text = window.prompt("Comment on “" + task.title + "”:", "");
        if (!text || !text.trim()) {
          return;
        }
        task.comments = [
          ...(task.comments || []),
          { text: text.trim(), day: localDay() },
        ];
        task.touchedDay = localDay();
        save();
        render();
        announce("Comment added.");
      },
    },
    {
      label: "📥 Import task from clipboard JSON",
      run: async () => {
        let text;
        try {
          text = await navigator.clipboard.readText();
        } catch {
          announce("Clipboard access denied.");
          return;
        }
        const parsed = parseTaskJson(text, localDay());
        if (!parsed) {
          announce("Clipboard does not contain a task JSON.");
          return;
        }
        tasks.unshift(parsed);
        logActivity("add", parsed.title, parsed);
        save();
        render();
        playCue("add");
        announce("Imported “" + parsed.title + "”.");
      },
    },
    {
      label: "🗄 Archive a whole lane…",
      run: () => {
        const name = window.prompt(
          "Archive every task in lane (current group mode: " + groupMode + "):",
          "",
        );
        const lane = (name || "").trim();
        if (!lane) {
          return;
        }
        const today = localDay();
        const affected = tasks.filter(
          (task) => laneKeyFor(task, groupMode, today) === lane,
        );
        if (!affected.length) {
          announce("No tasks in lane “" + lane + "”.");
          return;
        }
        if (
          !window.confirm(
            "Archive " +
              affected.length +
              " task(s) from “" +
              lane +
              "”? Ctrl+Z restores.",
          )
        ) {
          return;
        }
        const ledger = returnsLedger();
        for (const task of affected) {
          ledger.unshift({ task, index: tasks.indexOf(task) });
          logActivity("delete", task.title, task);
        }
        tasks = tasks.filter(
          (task) => laneKeyFor(task, groupMode, today) !== lane,
        );
        save();
        saveReturns();
        render();
        playCue("move");
        announce(
          "Archived " + affected.length + " task(s) from “" + lane + "”.",
        );
      },
    },
    {
      label: "🌟 Make focused task the task of the day",
      run: () => {
        const row = document.activeElement?.closest?.(".task");
        const task = row && rowTasks.get(row);
        if (!task) {
          announce("Focus a task card first (j/k).");
          return;
        }
        totdState.taskId = task.id;
        saveJSON(localStorage, totdKey, totdState);
        render();
        announce("Task of the day: “" + task.title + "”");
      },
    },
    {
      label: "🎟 Reroll task of the day",
      run: () => {
        totdState.salt++;
        delete totdState.taskId;
        saveJSON(localStorage, totdKey, totdState);
        render();
        const today = currentTaskOfDay(tasks, localDay());
        announce("Task of the day: “" + (today ? today.title : "none") + "”");
      },
    },
    {
      label: "🎲 Jump to a random open task",
      run: () => {
        const open = tasks.filter((task) => !task.done);
        if (!open.length) {
          announce("Nothing open.");
          return;
        }
        const pick = open[Math.floor(Math.random() * open.length)];
        locateTask(pick);
        announce("Random pick: “" + pick.title + "”");
      },
    },
    {
      label: "📋 Copy board summary",
      run: async () => {
        const today = localDay();
        const open = tasks.filter((task) => !task.done);
        const overdue = open.filter(
          (task) => task.due && task.due < today,
        ).length;
        const text =
          "TaskNebula board (" +
          today +
          "): " +
          tasks.length +
          " total, " +
          (tasks.length - open.length) +
          " shipped, " +
          open.length +
          " open, " +
          overdue +
          " overdue.";
        try {
          await navigator.clipboard.writeText(text);
          announce("Board summary copied.");
        } catch {
          announce("Clipboard blocked — " + text);
        }
      },
    },
    { label: "⏱ Focus on next actionable task", run: focusNextCommand },
    { label: "🗂 Collapse/expand all lanes", run: toggleAllLanes },
    { label: "🔍 Recent searches", run: searchHistoryDialog },
    {
      label: "🖥 Follow system theme",
      run: () => {
        appearanceIndex = appearances.indexOf("auto");
        try {
          localStorage.setItem(appearanceKey, "auto");
        } catch {
          // Keep the in-memory choice.
        }
        applyAppearance();
        announce("Appearance: auto (follows system theme).");
      },
    },
    { label: "🧍 Cycle card density", run: cycleDensity },
    {
      label:
        "🗓️ Toggle relative dates (" + (relativeDates ? "on" : "off") + ")",
      run: toggleRelativeDates,
    },
    {
      label: "🔕 Toggle quiet hours (" + (quietOn ? "on" : "off") + ")",
      run: toggleQuietHours,
    },
    {
      label: "🌙 Quiet-hours start (" + quietStart + ":00)",
      run: cycleQuietStart,
    },
    { label: "🎨 Cycle accent color", run: () => cycleTheme("accent") },
    { label: "⬜ Cycle corner radius", run: () => cycleTheme("radius") },
    { label: "⏩ Cycle animation speed", run: () => cycleTheme("speed") },
    { label: "🎨 Custom accent color…", run: customAccentCommand },
    {
      label: "🌗 Auto accent by time of day",
      run: () => {
        const active = effectiveThemeCfg();
        persistTheme({ ...active, autoByHour: !active.autoByHour });
        applyThemeCfg();
        announce(
          active.autoByHour
            ? "Auto accent off — back to saved accent."
            : "Auto accent on — accent follows the time of day.",
        );
      },
    },
    { label: "🎨 Save theme for this board", run: saveBoardThemeCommand },
    { label: "🎨 Clear saved board theme", run: clearBoardThemeCommand },
    { label: "👁 Widget visibility", run: widgetDialog },
    { label: "⌨ Keyboard shortcuts", run: showShortcuts },
    { label: "⏱ Focus timer", run: focusDialog },
    {
      label: "⏱ Custom focus length…",
      run: () => {
        const input = window.prompt("Focus minutes (1–240):", "25");
        const minutes = Number(input);
        if (!Number.isFinite(minutes) || minutes < 1 || minutes > 240) {
          announce("Enter a whole number between 1 and 240.");
          return;
        }
        focusState = {
          preset: "custom",
          phase: "work",
          remaining: Math.round(minutes * 60),
          running: false,
          cycles: 0,
        };
        focusDialog();
      },
    },
    { label: "🏆 Arcade records", run: arcadeRecords },
    { label: "🏅 Daily challenge", run: dailyChallengeCommand },
    { label: "🛠 Capsule workshop", run: capsuleWorkshop },
    { label: "📊 Charts & pace prediction", run: chartsDialog },
    { label: "📸 Board snapshots", run: snapshotsDialog },
    { label: "💚 Board health breakdown", run: healthDialog },
    { label: "🔥 Streak details", run: streakDialog },
    ...(readOnly
      ? []
      : [{ label: "🔗 Publish read-only link", run: publishSnapshot }]),
    ...(readOnly
      ? [{ label: "🍴 Fork this snapshot (editable)", run: forkSnapshot }]
      : []),
    { label: "🗳 New board poll", run: newPoll },
    {
      label: "🎉 Confetti burst (all tabs)",
      run: () => {
        celebrateCompletion();
        boardChannel.postMessage({ key: boardKey(), burst: true });
      },
    },
    { label: "📥 Import ICS calendar", run: importIcs },
    { label: "📋 Paste tasks from clipboard", run: pasteFromClipboard },
    { label: "🎬 Year in review", run: wrappedDialog },
    { label: "🗄 Auto-archive shipped (>30d)", run: () => autoArchive(30) },
    { label: "🧹 Archive all shipped now", run: () => autoArchive(0) },
    {
      label: "🧨 Delete all tasks (keep settings)",
      run: () => {
        if (
          !window.confirm(
            "Delete every task on this board? Settings, streak and scores are kept.",
          )
        ) {
          return;
        }
        tasks = [];
        save();
        render();
        announce("Board cleared.");
      },
    },
    {
      label: "🌱 Load demo tasks",
      run: () => {
        const demo = [
          "Try the command palette (Ctrl+K) today",
          "Set a task as recurring !p1",
          "Play one arcade game #fun",
          "Log your mood 🌡",
          "Drag a task to another lane",
        ];
        for (const title of demo) {
          addTask(title, input);
        }
        announce("Demo tasks added.");
      },
    },
    {
      label: "⚡ Boost overdue tasks to high",
      run: () => {
        const before = tasks.filter(
          (task) =>
            !task.done &&
            task.due &&
            task.due < localDay() &&
            (task.priority === "none" || task.priority === "low"),
        ).length;
        tasks = boostOverdue(tasks, localDay());
        save();
        render();
        playCue("move");
        announce(before + " overdue task(s) boosted to high.");
      },
    },
    {
      label: "😴 Clear all snoozes",
      run: () => {
        const count = tasks.filter(
          (task) => task.snoozedUntil > localDay(),
        ).length;
        tasks = clearSnoozes(tasks, localDay());
        save();
        render();
        announce(count + " snooze(s) cleared.");
      },
    },
    { label: "💾 Storage usage", run: storageUsage },
    { label: "🔊 Toggle sound", run: () => soundToggle.click() },
    { label: "🎤 Toggle Laser Karaoke theme", run: () => claim.click() },
    {
      label: "🎰 Scroll to capsule machine",
      run: () =>
        document
          .querySelector("#capsule-title")
          .scrollIntoView({ behavior: "instant", block: "start" }),
    },
    { label: "💾 Export backup", run: exportBackup },
    { label: "📥 Import backup", run: () => importFile.click() },
    { label: "🖨 Print board", run: () => window.print() },
    { label: "📲 Install app", run: installApp },
    { label: "🗑 Reset all local data", run: resetBoard },
    { label: "📄 Export tasks as Markdown", run: exportMarkdown },
    { label: "📥 Import Markdown checklist", run: importMarkdown },
    { label: "📊 Career stats", run: careerStats },
    { label: "🔤 Cycle text size", run: cycleFontScale },
    { label: "🖨 Print board", run: () => window.print() },
    { label: "🎯 Toggle focus mode", run: toggleFocusMode },
    { label: "🧹 Clear shipped tasks", run: clearShipped },
    { label: "🍅 Start 25-min focus timer", run: startPomodoro },
    { label: "📈 Weekly report", run: weeklyReport },
    {
      label:
        "🔔 Toggle due reminders (" + (remindersEnabled ? "on" : "off") + ")",
      run: toggleReminders,
    },
  ];
}

function filteredPaletteCommands() {
  const query = paletteInput.value.trim().toLowerCase();
  const all = paletteCommands();
  if (!query) {
    const recent = commandHistory
      .map((label) => all.find((command) => command.label === label))
      .filter(Boolean);
    return [...recent, ...all.filter((command) => !recent.includes(command))];
  }
  return all.filter((command) => command.label.toLowerCase().includes(query));
}

function renderPalette() {
  const commands = filteredPaletteCommands();
  paletteIndex = Math.min(paletteIndex, Math.max(commands.length - 1, 0));
  paletteList.replaceChildren();
  commands.forEach((command, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "option");
    button.textContent = command.label;
    button.setAttribute("aria-selected", index === paletteIndex);
    button.classList.toggle("active", index === paletteIndex);
    button.onclick = () => runPaletteCommand(command);
    paletteList.append(button);
  });
  if (!commands.length) {
    const empty = document.createElement("p");
    empty.textContent = "No matching commands.";
    paletteList.append(empty);
  }
}

function runPaletteCommand(command) {
  commandHistory = [
    command.label,
    ...commandHistory.filter((label) => label !== command.label),
  ].slice(0, 8);
  saveJSON(localStorage, commandHistoryKey, commandHistory);
  palette.close();
  command.run();
}

function openPalette() {
  paletteInput.value = "";
  paletteIndex = 0;
  renderPalette();
  if (!palette.open) {
    palette.showModal();
  }
  paletteInput.focus();
}

paletteInput.oninput = () => {
  paletteIndex = 0;
  renderPalette();
};
paletteInput.onkeydown = (event) => {
  const commands = filteredPaletteCommands();
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (commands.length) {
      paletteIndex =
        (paletteIndex +
          (event.key === "ArrowDown" ? 1 : -1) +
          commands.length) %
        commands.length;
      renderPalette();
      paletteList.children[paletteIndex]?.scrollIntoView({
        block: "nearest",
      });
    }
  } else if (event.key === "Enter") {
    event.preventDefault();
    if (commands[paletteIndex]) {
      runPaletteCommand(commands[paletteIndex]);
    }
  }
};
document.querySelector("#palette-close").onclick = () => palette.close();

const doNotPress = document.querySelector("#do-not-press");
if (doNotPress) {
  doNotPress.onclick = () => {
    announce("You pressed it. The dolphin saw that too.");
    playCue("add");
  };
}

const konami = createKonamiMatcher();
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstall = event;
});

function installApp() {
  if (deferredInstall) {
    deferredInstall.prompt();
    deferredInstall = null;
  } else {
    announce(
      "Use your browser's install menu to add TaskNebula to your home screen.",
    );
  }
}

document.addEventListener("keydown", (event) => {
  if (konami.push(event.key)) {
    launchConfetti(document.body);
    announce("🐬 Konami! Thirty dolphins descend.");
  }
  if (document.querySelector("dialog[open]")) {
    return;
  }
  const active = document.activeElement;
  const typing =
    active &&
    (active.tagName === "INPUT" ||
      active.tagName === "TEXTAREA" ||
      active.tagName === "SELECT" ||
      active.isContentEditable);
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openPalette();
    return;
  }
  if (
    (event.ctrlKey || event.metaKey) &&
    event.key.toLowerCase() === "z" &&
    !typing
  ) {
    event.preventDefault();
    const ledger = returnsLedger().filter(
      (entry) => !tasks.some((task) => task.id === entry.task.id),
    );
    if (ledger.length) {
      restoreReturn(ledger[0]);
      announce("Restored “" + ledger[0].task.title + "”");
    }
    return;
  }
  if (typing || event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  if (event.key === "/") {
    event.preventDefault();
    searchBox.focus();
  } else if (event.key === "?") {
    event.preventDefault();
    openPalette();
  } else if (event.key.toLowerCase() === "n") {
    event.preventDefault();
    input.focus();
  } else if (event.key === "j" || event.key === "k") {
    const boxes = [...list.querySelectorAll(".task input[type=checkbox]")];
    if (!boxes.length) {
      return;
    }
    event.preventDefault();
    const next = moveIndex(
      boxes.indexOf(document.activeElement),
      event.key === "j" ? 1 : -1,
      boxes.length,
    );
    boxes[next]?.focus();
  } else if (event.key.toLowerCase() === "f") {
    event.preventDefault();
    focusDialog();
  } else if (event.key.toLowerCase() === "g") {
    event.preventDefault();
    toggleGroupMode();
  } else if (event.key.toLowerCase() === "t") {
    event.preventDefault();
    cycleTheme("accent");
  } else if (event.key.toLowerCase() === "m") {
    event.preventDefault();
    soundToggle.click();
  } else if (event.key.toLowerCase() === "q") {
    event.preventDefault();
    quickFiltersDialog();
  } else if (event.key.toLowerCase() === "h") {
    event.preventDefault();
    horoscopeDialog();
  } else if (event.key.toLowerCase() === "a") {
    event.preventDefault();
    nextActionableCommand();
  } else if (["1", "2", "3"].includes(event.key)) {
    const row = document.activeElement?.closest?.(".task");
    const task = row && rowTasks.get(row);
    if (task) {
      event.preventDefault();
      task.priority = ["high", "medium", "low"][Number(event.key) - 1];
      task.touchedDay = localDay();
      logActivity("edit", task.title, task);
      save();
      render();
      announce("Priority: " + task.priority);
    }
  } else if (event.key.toLowerCase() === "p") {
    if (focusState.running || focusDialogOpen) {
      event.preventDefault();
      focusState = { ...focusState, running: !focusState.running };
      if (focusState.running) {
        focusTimerId = setInterval(focusStep, 1000);
      } else {
        stopFocusTimer();
      }
      announce(
        focusState.running ? "Focus timer resumed." : "Focus timer paused.",
      );
    }
  } else if (event.key === "x") {
    const row = document.activeElement?.closest?.(".task");
    if (row && rowTasks.has(row)) {
      event.preventDefault();
      row.querySelector("input").click();
    }
  } else if (event.key === "c") {
    if (searchBox.value || selectedIds.size) {
      event.preventDefault();
      searchBox.value = "";
      selectedIds.clear();
      render();
      announce("Search and selection cleared.");
    }
  } else if (["e", "d", "s"].includes(event.key)) {
    const row = document.activeElement?.closest?.(".task");
    const task = row && rowTasks.get(row);
    if (!task) {
      return;
    }
    event.preventDefault();
    if (event.key === "e") {
      editTask(task);
    } else if (event.key === "d") {
      row.querySelector(".remove").click();
    } else {
      row.querySelector(".snooze")?.click();
    }
  }
});

const pitchline = document.querySelector("#pitchline");
let pitchIndex = 0;
document.querySelector("#pitch-task").onclick = () => {
  const pending = tasks.filter((task) => !task.done);
  if (!pending.length) {
    pitchline.textContent =
      "Sold out! Add a task and our host will give it the hard sell.";
    return;
  }
  const task = pending[pitchIndex % pending.length];
  const pitches = [
    "For one easy payment of doing it, you too can",
    "Call in the next eight minutes and our operators will watch you",
    "Nine out of ten CEOs surveyed in our hot tub wake up ready to",
  ];
  pitchline.textContent =
    pitches[pitchIndex % pitches.length] + " “" + task.title + ".”";
  pitchIndex++;
};

const hype = document.querySelector("#hype");
const crowd = document.querySelector("#crowd");
const applause = document.querySelector("#applause");
applause.onclick = () => {
  hype.value = (hype.value % hype.max) + 1;
  const reactions = [
    "Polite golf clap.",
    "The front row is levitating.",
    "Standing ovation in aisle six!",
    "The sound engineer has ascended.",
  ];
  const reaction =
    reactions[Math.floor(((hype.value - 1) * reactions.length) / hype.max)];
  crowd.textContent = hype.value + "/10 · " + reaction;
  document.querySelector("#crawl").textContent =
    "✦ AUDIENCE REPORT /// " +
    reaction +
    " /// This applause was locally sourced ///";
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applause.animate(
      [{ transform: "rotate(-4deg) scale(1.1)" }, { transform: "none" }],
      { duration: 220 },
    );
  }
};

function paintProduct(time) {
  const canvas = document.querySelector(".product canvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(320, 208 + 6 * Math.sin(time / 1300));
  ctx.rotate(-0.18 + 0.05 * Math.sin(time / 2100));
  ctx.scale(1 + 0.06 * Math.sin(time / 1700), 1);
  const chrome = ctx.createLinearGradient(-80, -110, 80, 115);
  for (const [stop, color] of [
    [0, "#ecffff"],
    [0.22, "#8af4ff"],
    [0.39, "#aa8aff"],
    [0.48, "#fff7ff"],
    [0.52, "#502378"],
    [0.72, "#b4a3ff"],
    [0.88, "#a6fff2"],
    [1, "#8061ff"],
  ]) {
    chrome.addColorStop(stop, color);
  }
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.lineWidth = 29;
  for (let depth = 18; depth >= 0; depth -= 2) {
    ctx.strokeStyle = depth ? "#62418d" : chrome;
    ctx.beginPath();
    ctx.roundRect(-93 + depth, -92 + depth, 180, 180, 28);
    ctx.stroke();
  }
  ctx.lineWidth = 35;
  ctx.strokeStyle = "#472357";
  ctx.beginPath();
  ctx.moveTo(-45, 2);
  ctx.lineTo(-3, 45);
  ctx.lineTo(107, -73);
  ctx.stroke();
  ctx.translate(-4, -9);
  ctx.strokeStyle = chrome;
  ctx.stroke();
  ctx.restore();
}

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let frame;
function animateProduct(time) {
  paintProduct(time);
  if (
    !reducedMotion.matches &&
    !document.hidden &&
    !document.querySelector("#workspace").hidden
  ) {
    frame = requestAnimationFrame(animateProduct);
  }
}

function refreshProduct() {
  cancelAnimationFrame(frame);
  animateProduct(0);
}

document.addEventListener("visibilitychange", refreshProduct);
reducedMotion.addEventListener("change", refreshProduct);

const clubKey = KEYS.club;
const badges = BADGES;
const stationId = makeStationId();
let club = {
  stationId,
  inviter: "",
  referrals: [],
  tickets: 0,
  lastPull: "",
  badges: {},
  equipped: "",
};

function loadClub() {
  try {
    const saved = localStorage.getItem(clubKey);
    if (saved) {
      club = JSON.parse(saved);
    }
  } catch {
    document.querySelector("#storage").textContent = "Local save unavailable";
  }
}

const reveal = document.querySelector("#capsule-reveal");
const offer = document.querySelector("#capsule-offer");
const pullButton = document.querySelector("#pull");
const premiumOpens = PREMIUM_OPENS;
function remainingPremiumOpens() {
  if (!club.premium) {
    return 0;
  }
  return premiumOpens - (club.premiumDay === localDay() ? club.premiumUsed : 0);
}
function showDrop(badge) {
  reveal.dataset.tier = badge.tier;
  document.querySelector("#revealed-icon").textContent = badge.icon;
  document.querySelector("#revealed-tier").textContent = badge.tier + " drop";
  document.querySelector("#reveal-title").textContent = badge.name;
  document.querySelector("#reveal-offer-slot").append(offer);
  reveal.showModal();
  playCapsuleSound(badge.tier, reducedMotion.matches ? 0.2 : 0.91);
}
for (let index = 0; index < 24; index++) {
  const spark = document.createElement("i");
  spark.textContent = index % 2 ? "✦" : "◆";
  spark.style.setProperty("--angle", index * 15 + "deg");
  spark.style.setProperty("--travel", -(90 + Math.random() * 100) + "px");
  document.querySelector("#reef-sparks").append(spark);
}
document.querySelector("#finish-reveal").onclick = () => reveal.close();
reveal.addEventListener("close", () => {
  stopCapsuleSound();
  document.querySelector("#reef-offer-slot").append(offer);
  if (!offer.hidden) {
    document.querySelector("#refill").focus({ preventScroll: true });
  }
});
document.querySelector("#refill").onclick = () =>
  updateClub(() => {
    if (
      club.lastPull !== localDay() ||
      club.tickets > 0 ||
      remainingPremiumOpens() > 0
    ) {
      return;
    }
    club.tickets += 5;
    document.querySelector("#pull-result").textContent =
      "Five bonus opens added. Refill again whenever you run out.";
    playCue("purchase");
    if (reveal.open) {
      reveal.close();
    }
    requestAnimationFrame(() => pullButton.focus({ preventScroll: true }));
  });
document.querySelector("#get-premium").onclick = () =>
  updateClub(() => {
    club.premium = true;
    playCue("purchase");
    if (reveal.open) {
      reveal.close();
    }
    document.querySelector("#pull-result").textContent =
      "Reef Premium active. Three extra opens every day.";
    requestAnimationFrame(() => pullButton.focus({ preventScroll: true }));
  });

function renderClub() {
  document.querySelector("#invite-code").textContent = "TN-" + club.stationId;
  document.querySelector("#return-line").hidden = !club.inviter;
  document.querySelector("#return-code").textContent =
    "TN-" + club.inviter + "-" + club.stationId;
  const free = club.lastPull !== localDay();
  document.querySelector("#balance").textContent =
    (free ? "Daily pull ready" : "Daily pull used") +
    " · Bonus pulls: " +
    club.tickets;
  const premiumLeft = remainingPremiumOpens();
  if (club.premium) {
    document.querySelector("#balance").textContent +=
      " · Premium opens: " + premiumLeft + " / " + premiumOpens;
  }
  document.querySelector("#balance").textContent +=
    " · Guaranteed Rare in " + pityRemaining(club.pity || 0) + " pulls";
  const exhausted = !free && !club.tickets && !premiumLeft;
  offer.hidden = !exhausted;
  document.querySelector("#get-premium").hidden = Boolean(club.premium);
  document.querySelector("#premium-details").hidden = Boolean(club.premium);
  document.querySelector("#offer-title").textContent = club.premium
    ? "Out of opens? Refill your capsule machine."
    : "Out of opens? Refill or get Reef Premium at 90% off.";
  pullButton.disabled = exhausted;
  pullButton.textContent = exhausted
    ? "All capsules opened"
    : "✦ Crack a capsule";
  const album = document.querySelector(".album");
  album.replaceChildren();
  document.querySelector("#album-count").textContent =
    Object.keys(club.badges).length + " / " + badges.length + " collected";
  const onAir = document.querySelector("#on-air-badge");
  onAir.hidden = true;
  for (const badge of badges) {
    const count = club.badges[badge.name];

    const label = badge.icon + " " + badge.name;
    const equipped = club.equipped === badge.name;
    if (equipped) {
      onAir.textContent = label;
      onAir.hidden = false;
    }
    const button = document.createElement("button");
    const icon = document.createElement("span");
    icon.className = "specimen";
    icon.textContent = badge.icon;
    button.append(icon, badge.name);
    button.disabled = !count;
    const status = document.createElement("small");
    status.textContent = count
      ? badge.tier + " ×" + count
      : badge.tier + " · Locked";
    button.append(status);
    button.setAttribute("aria-pressed", equipped);
    button.onclick = () =>
      updateClub(() => {
        club.equipped = badge.name;
        document.querySelector("#pull-result").textContent =
          label + " is now on air.";
      });
    album.append(button);
  }
}

function updateClub(change) {
  function apply() {
    loadClub();
    if (change) {
      change();
    }
    try {
      localStorage.setItem(clubKey, JSON.stringify(club));
    } catch {
      document.querySelector("#storage").textContent = "Local save unavailable";
    }
    renderClub();
  }
  if (navigator.locks) {
    return navigator.locks.request(clubKey, apply);
  }
  apply();
}

document.querySelector("#pull").onclick = () =>
  updateClub(() => {
    if (reveal.open) {
      return;
    }
    const today = localDay();
    const result = document.querySelector("#pull-result");
    if (club.lastPull !== today) {
      club.lastPull = today;
    } else if (remainingPremiumOpens() > 0) {
      club.premiumUsed = premiumOpens - remainingPremiumOpens() + 1;
      club.premiumDay = today;
    } else if (club.tickets > 0) {
      club.tickets--;
    } else {
      result.textContent =
        "Out of capsules. Pick up a refill below, redeem a referral code, or come back tomorrow.";
      return;
    }
    const outcome = rollPull({ pity: club.pity || 0, roll: Math.random() });
    club.pity = outcome.pity;
    const badge = pickBadgeWishlist(
      badges,
      outcome.tier,
      Math.random(),
      club.wishlist || [],
    );
    club.badges[badge.name] = (club.badges[badge.name] || 0) + 1;
    if (club.badges[badge.name] > 1) {
      club.shards = (club.shards || 0) + 1;
    }
    club.history ??= [];
    club.history.unshift({ name: badge.name, tier: badge.tier, day: today });
    if (club.history.length > 30) {
      club.history = club.history.slice(0, 30);
    }
    if (!club.equipped) {
      club.equipped = badge.name;
    }
    result.textContent = badge.tier + " drop! " + badge.icon + " " + badge.name;
    showDrop(badge);
  });

document.querySelector("#redeem").onsubmit = (event) => {
  event.preventDefault();
  const field = document.querySelector("#friend-code");
  const parsed = parseInviteCode(field.value);
  const result = document.querySelector("#referral-result");
  updateClub(() => {
    if (!parsed) {
      result.textContent = "Paste the full TN invite or return code.";
      return;
    }
    const { inviter, friend } = parsed;
    if (friend) {
      if (inviter !== club.stationId || friend === club.stationId) {
        result.textContent =
          "This return code belongs to a different invitation.";
        return;
      }
      if (club.referrals.includes(friend)) {
        result.textContent = "You already collected this referral.";
        return;
      }
      club.referrals.push(friend);
      result.textContent = "Referral complete! One bonus pull is ready.";
    } else {
      if (inviter === club.stationId || club.inviter) {
        result.textContent =
          inviter === club.stationId
            ? "That's your own invite. Send it to a friend."
            : "You already accepted an invite. Your return code is above.";
        return;
      }
      club.inviter = inviter;
      result.textContent =
        "One bonus pull is ready! Send the return code to your inviter.";
    }
    club.tickets++;
    field.value = "";
  });
};

for (const copy of document.querySelectorAll("[data-copy]")) {
  copy.onclick = async () => {
    const code = document.getElementById(copy.dataset.copy).textContent;
    const status = document.querySelector("#referral-result");
    try {
      await navigator.clipboard.writeText(code);
      status.textContent = "Code copied.";
    } catch {
      status.textContent = "Select the displayed code and copy it manually.";
    }
  };
}

window.addEventListener("storage", (event) => {
  if (event.key === clubKey) {
    loadClub();
    renderClub();
  }
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    renderClub();
  }
});
updateClub();
let displayedClubDay = localDay();
setInterval(() => {
  if (displayedClubDay !== localDay()) {
    displayedClubDay = localDay();
    render();
    renderClub();
  }
}, 1000 * 30);

const halo = document.querySelector("#cursor-halo");
for (const card of document.querySelectorAll(
  ".panel, .broadcast, .deal, figure, .channels button, .metrics > div",
)) {
  card.classList.add("glow-surface");
}
let activeCard;
function clearGlow() {
  halo.hidden = true;
  if (activeCard) {
    activeCard.classList.remove("tracking");
    activeCard = null;
  }
}
document.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || reducedMotion.matches) {
    clearGlow();
    return;
  }
  const card = event.target.closest(".glow-surface");
  if (activeCard !== card) {
    clearGlow();
    activeCard = card;
  }
  halo.style.left = event.clientX + "px";
  halo.style.top = event.clientY + "px";
  halo.hidden = false;
  if (card) {
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--glow-x", event.clientX - bounds.left + "px");
    card.style.setProperty("--glow-y", event.clientY - bounds.top + "px");
    card.classList.add("tracking");
  }
});
document.documentElement.addEventListener("pointerleave", clearGlow);
window.addEventListener("scroll", clearGlow, {
  capture: true,
  passive: true,
});
window.addEventListener("blur", clearGlow);
reducedMotion.addEventListener("change", clearGlow);
const entranceQueue = new Set();
let entrance;
function playNextEntrance() {
  if (entrance || reducedMotion.matches) {
    return;
  }
  for (const card of entranceQueue) {
    entranceQueue.delete(card);
    const bounds = card.getBoundingClientRect();
    if (!bounds.height || bounds.bottom <= 0 || bounds.top >= innerHeight) {
      continue;
    }
    card.classList.remove("awaiting-entrance");
    entranceObserver.unobserve(card);
    const distance = card.dataset.side === "right" ? "26px" : "-26px";
    entrance = card.animate(
      [
        {
          opacity: 0,
          transform: "translateX(" + distance + ") scale(.99)",
        },
        { opacity: 1, transform: "translateX(0) scale(1)" },
      ],
      { duration: 220, easing: "cubic-bezier(.16,1,.3,1)" },
    );
    entrance.onfinish = () => {
      entrance = null;
      playNextEntrance();
    };
    break;
  }
}
const entranceObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entranceQueue.add(entry.target);
    } else {
      entranceQueue.delete(entry.target);
    }
  }
  playNextEntrance();
});
const revealCards = document.querySelectorAll(
  ".workspace-highlights,.arcade-counter,.reef-feature,.broadcast,.studio-extras,.integrations,.club,.pitch,.offer,.sponsor-strip,.reviews",
);
function configureEntrances() {
  entranceObserver.disconnect();
  entranceQueue.clear();
  if (entrance) {
    entrance.cancel();
    entrance = null;
  }
  revealCards.forEach((card, index) => {
    if (reducedMotion.matches) {
      card.classList.remove("awaiting-entrance");
    } else {
      card.dataset.side = index % 2 ? "right" : "left";
      card.classList.add("awaiting-entrance");
      entranceObserver.observe(card);
    }
  });
}
configureEntrances();
reducedMotion.addEventListener("change", configureEntrances);
document.addEventListener("focusin", (event) => {
  const card = event.target.closest(".awaiting-entrance");
  if (card) {
    entranceQueue.delete(card);
    entranceObserver.unobserve(card);
    card.classList.remove("awaiting-entrance");
  }
});

let scrollFrame = 0;
let destination = 0;
let lastWheelTime = -Infinity;
let lastDirection = 0;
let lastStepTime = -Infinity;
function stopGlide() {
  cancelAnimationFrame(scrollFrame);
  scrollFrame = 0;
  lastWheelTime = -Infinity;
}

window.addEventListener(
  "wheel",
  (event) => {
    if (
      reducedMotion.matches ||
      event.ctrlKey ||
      event.shiftKey ||
      !event.cancelable ||
      Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
      event.target.closest("dialog, [popover], select, textarea, pre")
    ) {
      return;
    }
    event.preventDefault();
    const now = performance.now();
    const direction = Math.sign(event.deltaY);
    const continuingGesture =
      direction === lastDirection &&
      now - lastWheelTime < 100 &&
      now - lastStepTime < 320;
    lastWheelTime = now;
    if (continuingGesture) {
      return;
    }
    lastStepTime = now;
    const start = scrollY;
    const base =
      scrollFrame && direction === lastDirection ? destination : start;
    const limit = document.documentElement.scrollHeight - innerHeight;
    destination = Math.max(0, Math.min(limit, base + direction * 720));
    lastDirection = direction;
    cancelAnimationFrame(scrollFrame);
    function glide(time) {
      const progress = Math.min(1, (time - now) / 320);
      const eased = 1 - (1 - progress) ** 3;
      window.scrollTo({
        top: start + (destination - start) * eased,
        behavior: "instant",
      });
      if (progress < 1) {
        scrollFrame = requestAnimationFrame(glide);
      } else {
        scrollFrame = 0;
      }
    }
    scrollFrame = requestAnimationFrame(glide);
  },
  { passive: false },
);
for (const action of [
  "pointerdown",
  "keydown",
  "touchstart",
  "hashchange",
  "blur",
]) {
  window.addEventListener(action, stopGlide);
}
reducedMotion.addEventListener("change", stopGlide);
document.querySelector("#jump-to-cart").onclick = () => {
  input.focus({ preventScroll: true });
  document.querySelector(".queue").scrollIntoView({ block: "center" });
};

{
  const cabinet = document.querySelector("#arcade-machine");
  const screen = cabinet.querySelector("canvas");
  const ctx = screen.getContext("2d");
  const run = cabinet.querySelector("#arcade-run");
  const score = cabinet.querySelector("#arcade-score");
  const status = cabinet.querySelector("#arcade-status");
  const cell = 16;
  let game;
  let mode;
  let state;
  let timer;
  let points;

  function award(amount) {
    points += amount;
    score.textContent = "Score " + points;
    playCue("add");
  }

  function finish(message) {
    clearInterval(timer);
    state = "over";
    status.textContent = message;
    run.textContent = "Play again";
    if (mode && !practiceMode && Number.isFinite(points)) {
      gameScores = recordGameScore(gameScores, mode, points);
      saveJSON(localStorage, scoresKey, gameScores);
    }
  }

  function tile(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x * cell + 1, y * cell + 1, cell - 2, cell - 2);
    ctx.fillStyle = "#ffffff55";
    ctx.fillRect(x * cell + 2, y * cell + 2, cell - 4, 2);
  }

  function snakeGame() {
    const size = 16;
    const body = [
      { x: 6, y: 8 },
      { x: 5, y: 8 },
      { x: 4, y: 8 },
    ];
    const directions = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1],
    };
    let direction = directions.right;
    let next = direction;
    let food = { x: 10, y: 8 };

    function step() {
      direction = next;
      const x = body[0].x + direction[0];
      const y = body[0].y + direction[1];
      const eating = x === food.x && y === food.y;
      const hitsBody = body.some(
        (part, index) =>
          (eating || index < body.length - 1) && part.x === x && part.y === y,
      );
      if (x < 0 || x >= size || y < 0 || y >= size || hitsBody) {
        finish("Snake out of warranty.");
        return;
      }
      body.unshift({ x, y });
      if (!eating) {
        body.pop();
        return;
      }
      award(10);
      const occupied = new Set(body.map((part) => part.y * size + part.x));
      const free = [];
      for (let position = 0; position < size * size; position++) {
        if (!occupied.has(position)) {
          free.push(position);
        }
      }
      if (!free.length) {
        food = null;
        finish("Inventory devoured!");
        return;
      }
      const pick = free[Math.floor(Math.random() * free.length)];
      food = { x: pick % size, y: Math.floor(pick / size) };
    }

    return {
      width: size,
      height: size,
      delay: 175,
      step,
      move(action) {
        const turn = directions[action];
        if (turn && !(turn[0] === -direction[0] && turn[1] === -direction[1])) {
          next = turn;
        }
      },
      draw() {
        if (food) {
          tile(food.x, food.y, "#ff9578");
        }
        body.forEach((part, i) =>
          tile(part.x, part.y, i ? "#67cfa0" : "#eafa8d"),
        );
      },
    };
  }

  function fallingBlocks() {
    const width = 10;
    const height = 20;
    const shapes = [
      ["IIII"],
      ["OO", "OO"],
      [".T.", "TTT"],
      [".SS", "SS."],
      ["ZZ.", ".ZZ"],
      ["J..", "JJJ"],
      ["..L", "LLL"],
    ];
    const colors = {
      I: "#6ce7ff",
      O: "#ffe778",
      T: "#cd9eff",
      S: "#82edaa",
      Z: "#ff8998",
      J: "#8baaff",
      L: "#ffb171",
    };
    const emptyRow = () => Array(width).fill("");
    let board = Array.from({ length: height }, emptyRow);
    let bag = [];
    let piece;
    let x;
    let y;

    function fits(shape, col, row) {
      return shape.every((line, dy) =>
        [...line].every(
          (square, dx) =>
            square === "." ||
            (col + dx >= 0 &&
              col + dx < width &&
              row + dy < height &&
              !board[row + dy][col + dx]),
        ),
      );
    }

    function spawn() {
      if (!bag.length) {
        bag = [...shapes];
      }
      const index = Math.floor(Math.random() * bag.length);
      [piece] = bag.splice(index, 1);
      x = Math.floor((width - piece[0].length) / 2);
      y = 0;
      if (!fits(piece, x, y)) {
        finish("Warehouse full.");
      }
    }

    function step() {
      if (fits(piece, x, y + 1)) {
        y++;
        return;
      }
      piece.forEach((line, dy) => {
        [...line].forEach((square, dx) => {
          if (square !== ".") {
            board[y + dy][x + dx] = square;
          }
        });
      });
      board = board.filter((row) => row.includes(""));
      const cleared = height - board.length;
      if (cleared) {
        award([0, 100, 300, 500, 800][cleared]);
        board.unshift(...Array.from({ length: cleared }, emptyRow));
      }
      spawn();
    }

    spawn();
    return {
      width,
      height,
      delay: 550,
      step,
      move(action) {
        if (action === "up") {
          const rotated = [...piece[0]].map((_, col) =>
            piece
              .map((line) => line[col])
              .reverse()
              .join(""),
          );
          for (const offset of [0, -1, 1, -2, 2]) {
            if (fits(rotated, x + offset, y)) {
              piece = rotated;
              x += offset;
              break;
            }
          }
        } else if (action === "left" || action === "right") {
          const col = x + (action === "left" ? -1 : 1);
          if (fits(piece, col, y)) {
            x = col;
          }
        } else {
          if (action === "drop") {
            while (fits(piece, x, y + 1)) {
              y++;
            }
          }
          step();
        }
      },
      draw() {
        function drawRow(row, col, top) {
          [...row].forEach((square, dx) => {
            if (colors[square]) {
              tile(col + dx, top, colors[square]);
            }
          });
        }
        board.forEach((row, dy) => drawRow(row, 0, dy));
        if (state !== "over") {
          piece.forEach((row, dy) => drawRow(row, x, y + dy));
        }
      },
    };
  }

  function paint() {
    ctx.clearRect(0, 0, screen.width, screen.height);
    game.draw();
  }

  function reset() {
    clearInterval(timer);
    state = "ready";
    points = 0;
    game = mode === "snake" ? snakeGame() : fallingBlocks();
    screen.width = game.width * cell;
    screen.height = game.height * cell;
    score.textContent = "Score 0";
    status.textContent = "Ready";
    run.textContent = "Start";
    paint();
  }

  function pause() {
    if (state === "playing") {
      clearInterval(timer);
      state = "paused";
      run.textContent = "Resume";
      status.textContent = "Paused";
    }
  }

  run.onclick = () => {
    if (state === "playing") {
      pause();
      return;
    }
    if (state === "over") {
      reset();
    }
    state = "playing";
    run.textContent = "Pause";
    status.textContent = "On air";
    timer = setInterval(() => {
      game.step();
      paint();
    }, game.delay);
  };

  function move(action) {
    if (state === "playing") {
      game.move(action);
      paint();
    }
  }

  const keys = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down",
  };
  cabinet.addEventListener("keydown", (event) => {
    if (!board.hidden) {
      const index = Array.prototype.indexOf.call(board.children, event.target);
      const steps = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -columns,
        ArrowDown: columns,
      };
      if (index >= 0 && event.key in steps) {
        event.preventDefault();
        board.children[index + steps[event.key]]?.focus();
      }
      return;
    }
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      move(action);
    } else if (mode === "blocks" && event.key.toLowerCase() === "d") {
      event.preventDefault();
      if (!event.repeat) {
        move("drop");
      }
    } else if (event.key.toLowerCase() === "p") {
      event.preventDefault();
      if (!event.repeat) {
        run.click();
      }
    }
  });
  for (const button of cabinet.querySelectorAll("[data-move]")) {
    button.onclick = () => move(button.dataset.move);
  }

  const board = cabinet.querySelector("#puzzle-board");
  const puzzleControls = cabinet.querySelector("#puzzle-controls");
  const flag = cabinet.querySelector("#puzzle-flag");
  const newGame = cabinet.querySelector("#puzzle-new");
  const help = cabinet.querySelector("#arcade-help");
  let columns;
  let finished;
  let startPuzzle;
  let sudokuNumber = 0;
  const claimReport = cabinet.querySelector("#mine-claim");

  function beginBoard(size, instructions) {
    claimReport.hidden = true;
    claimReport.onclick = null;
    columns = size;
    board.style.setProperty("--columns", size);
    board.replaceChildren();
    help.textContent = instructions;
    status.textContent = "";
    score.textContent = "";
    finished = false;
  }

  function endPuzzle(message) {
    finished = true;
    status.textContent = message;
    playCue("complete");
    const value = Number.parseFloat(score.textContent);
    if (mode && !practiceMode && Number.isFinite(value)) {
      gameScores = recordGameScore(gameScores, mode, value);
      saveJSON(localStorage, scoresKey, gameScores);
    }
  }

  function squareLabel(index, value) {
    return (
      "Row " +
      (Math.floor(index / columns) + 1) +
      ", column " +
      ((index % columns) + 1) +
      ": " +
      value
    );
  }

  function makeSquares(count, choose) {
    return Array.from({ length: count }, (_, index) => {
      const button = document.createElement("button");
      button.setAttribute("aria-label", squareLabel(index, "empty"));
      button.onclick = () => {
        if (!finished) {
          choose(index);
        }
      };
      board.append(button);
      return button;
    });
  }

  function startMines() {
    beginBoard(
      8,
      "Reveal every safe tile. Numbers count mines in the eight neighboring squares. Toggle Flag mode to mark a suspect.",
    );
    flag.hidden = false;
    const mineCount = 10;
    const moves = [];
    const marked = new Set();
    const opened = new Set();
    let mines;
    flag.setAttribute("aria-pressed", "false");
    score.textContent = "10 mines";
    const squares = makeSquares(64, choose);
    function neighbors(index) {
      const nearby = [];
      const centerRow = Math.floor(index / 8);
      const centerCol = index % 8;
      for (let row = centerRow - 1; row <= centerRow + 1; row++) {
        for (let col = centerCol - 1; col <= centerCol + 1; col++) {
          if (row < 0 || row >= 8 || col < 0 || col >= 8) {
            continue;
          }
          const other = row * 8 + col;
          if (other !== index) {
            nearby.push(other);
          }
        }
      }
      return nearby;
    }
    function offerClaim() {
      flag.hidden = true;
      claimReport.hidden = false;
      claimReport.textContent = "File insurance claim";
      let next = 0;
      claimReport.onclick = () => {
        if (next === 0) {
          for (const [i, square] of squares.entries()) {
            square.className = "";
            square.textContent = "";
            square.setAttribute("aria-label", squareLabel(i, "covered"));
          }
        }
        const move = moves[next++];
        for (const [i, symbol] of move.changes) {
          squares[i].textContent = symbol;
          squares[i].classList.toggle(
            "revealed",
            symbol !== "⚑" && symbol !== "",
          );
          squares[i].setAttribute(
            "aria-label",
            squareLabel(i, symbol || "covered"),
          );
        }
        score.textContent = "Claim exhibit " + next + " / " + moves.length;
        status.textContent = squareLabel(move.index, move.action);
        if (next === moves.length) {
          squares[move.index].classList.add("claim-circle");
          squares[move.index].classList.toggle(
            "double-circle",
            Boolean(club.premium),
          );
          status.textContent =
            "Adjuster: There was a mine here." +
            (club.premium ? " Premium covers a second circle." : "");
          next = 0;
          claimReport.textContent = "Replay claim";
        } else {
          claimReport.textContent = "Next click";
        }
      };
    }
    function choose(index) {
      if (opened.has(index)) {
        return;
      }
      if (flag.getAttribute("aria-pressed") === "true") {
        if (marked.has(index)) {
          marked.delete(index);
        } else {
          marked.add(index);
        }
        squares[index].textContent = marked.has(index) ? "⚑" : "";
        squares[index].setAttribute(
          "aria-label",
          squareLabel(index, marked.has(index) ? "flagged" : "covered"),
        );
        moves.push({
          index,
          action: marked.has(index) ? "placed flag" : "removed flag",
          changes: [[index, squares[index].textContent]],
        });
        score.textContent = "10 mines · " + marked.size + " flags";
        return;
      }
      if (marked.has(index)) {
        return;
      }
      if (!mines) {
        const safe = new Set([index, ...neighbors(index)]);
        mines = new Set(
          shuffled(squares.keys())
            .filter((cell) => !safe.has(cell))
            .slice(0, mineCount),
        );
      }
      if (mines.has(index)) {
        for (const cell of mines) {
          squares[cell].textContent = "✹";
          squares[cell].setAttribute("aria-label", squareLabel(cell, "mine"));
        }
        finished = true;
        status.textContent = "Mine hit. Recall the shipment.";
        moves.push({
          index,
          action: "hit mine",
          changes: [[index, "✹"]],
        });
        offerClaim();
        return;
      }
      const changes = [];
      const pending = [index];
      while (pending.length) {
        const cell = pending.pop();
        if (opened.has(cell) || marked.has(cell)) {
          continue;
        }
        opened.add(cell);
        const adjacent = neighbors(cell);
        const count = adjacent.filter((other) => mines.has(other)).length;
        squares[cell].classList.add("revealed");
        squares[cell].textContent = count || "·";
        changes.push([cell, squares[cell].textContent]);
        squares[cell].setAttribute(
          "aria-label",
          squareLabel(cell, count + " nearby mines"),
        );
        if (!count) {
          pending.push(...adjacent);
        }
      }
      moves.push({ index, action: "revealed tile", changes });
      if (opened.size === squares.length - mineCount) {
        endPuzzle("Warehouse cleared!");
      }
    }
  }

  const sudokus = [
    "530070000600195000098000060800060003400803001700020006060000280000419005000080079",
    "003020600900305001001806400008102900700000008006708200002609500800203009005010300",
    "200080300060070084030500209000105408000000000402706000301007040720040060004010003",
  ];
  function startSudoku() {
    beginBoard(
      9,
      "Enter 1–9 once in each row, column, and outlined 3×3 box. Red squares contain a repeated digit.",
    );
    const givens = sudokus[sudokuNumber];
    score.textContent =
      "Puzzle " + (sudokuNumber + 1) + " of " + sudokus.length;
    sudokuNumber = (sudokuNumber + 1) % sudokus.length;
    const fields = [...givens].map((digit, index) => {
      const field = document.createElement("input");
      field.type = "text";
      field.inputMode = "numeric";
      field.autocomplete = "off";
      field.readOnly = digit !== "0";
      field.value = field.readOnly ? digit : "";
      field.setAttribute(
        "aria-label",
        squareLabel(index, field.readOnly ? "given " + digit : "enter digit"),
      );
      field.onfocus = () => field.select();
      field.oninput = () => {
        field.value = field.value.replace(/[^1-9]/g, "").slice(-1);
        check();
      };
      board.append(field);
      return field;
    });
    function check() {
      let valid = true;
      for (const [index, field] of fields.entries()) {
        const row = Math.floor(index / 9);
        const col = index % 9;
        const duplicate =
          field.value &&
          fields.some((other, j) => {
            const otherRow = Math.floor(j / 9);
            const otherCol = j % 9;
            return (
              j !== index &&
              other.value === field.value &&
              (row === otherRow ||
                col === otherCol ||
                (Math.floor(row / 3) === Math.floor(otherRow / 3) &&
                  Math.floor(col / 3) === Math.floor(otherCol / 3)))
            );
          });
        field.setAttribute("aria-invalid", Boolean(duplicate));
        if (!field.value || duplicate) {
          valid = false;
        }
      }
      if (valid) {
        for (const field of fields) {
          field.readOnly = true;
        }
        endPuzzle("Every digit accounted for!");
      }
    }
  }

  function startNoughts() {
    beginBoard(
      3,
      "You are X. Get three in a row before the studio computer does.",
    );
    const marks = Array(9).fill("");
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    const squares = makeSquares(9, choose);
    function won(mark) {
      return lines.some((line) => line.every((index) => marks[index] === mark));
    }
    function evaluateMove(index, mark, depth) {
      marks[index] = mark;
      let value = 0;
      if (won(mark)) {
        value = mark === "O" ? 10 - depth : depth - 10;
      } else if (marks.includes("")) {
        const next = mark === "O" ? "X" : "O";
        const replies = [];
        for (const [i, square] of marks.entries()) {
          if (!square) {
            replies.push(evaluateMove(i, next, depth + 1));
          }
        }
        value = next === "O" ? Math.max(...replies) : Math.min(...replies);
      }
      marks[index] = "";
      return value;
    }
    function place(index, mark) {
      marks[index] = mark;
      squares[index].textContent = mark;
      squares[index].setAttribute("aria-label", squareLabel(index, mark));
      if (won(mark)) {
        endPuzzle(mark === "X" ? "You win!" : "The computer wins.");
      } else if (!marks.includes("")) {
        endPuzzle("Draw. Split the commission.");
      }
    }
    function choose(index) {
      if (marks[index]) {
        return;
      }
      place(index, "X");
      if (finished) {
        return;
      }
      let best;
      let highest = -Infinity;
      for (const [i, mark] of marks.entries()) {
        if (mark) {
          continue;
        }
        const value = evaluateMove(i, "O", 0);
        if (value > highest) {
          best = i;
          highest = value;
        }
      }
      place(best, "O");
      if (!finished) {
        status.textContent =
          "Computer took " + squareLabel(best, "O") + ". Your turn.";
      }
    }
  }

  function startMemory() {
    beginBoard(
      4,
      "Turn over two packages to find a pair. After a mismatch, choose another package to flip the pair back.",
    );
    const icons = ["🐬", "🧀", "🛒", "🎁", "📺", "🧃", "🍩", "🦐"];
    const deck = shuffled([...icons, ...icons]);
    const matched = new Set();
    let exposed = [];
    let attempts = 0;
    const squares = makeSquares(deck.length, choose);
    squares.forEach((_, index) => show(index, false));
    score.textContent = "Pairs 0 / 8";
    function show(index, visible) {
      squares[index].textContent = visible ? deck[index] : "?";
      squares[index].classList.toggle("revealed", visible);
      squares[index].setAttribute(
        "aria-label",
        squareLabel(index, visible ? deck[index] : "sealed package"),
      );
    }
    function choose(index) {
      if (matched.has(index)) {
        return;
      }
      if (exposed.length === 2) {
        exposed.forEach((i) => show(i, false));
        exposed = [];
      }
      if (exposed.includes(index)) {
        return;
      }
      exposed.push(index);
      show(index, true);
      if (exposed.length === 2) {
        attempts++;
        if (deck[exposed[0]] === deck[exposed[1]]) {
          exposed.forEach((i) => matched.add(i));
          exposed = [];
        }
        score.textContent =
          "Pairs " + matched.size / 2 + " / 8 · Tries " + attempts;
        if (matched.size === deck.length) {
          endPuzzle("All packages matched!");
        }
      }
    }
  }

  function startLights() {
    beginBoard(
      5,
      "Switch off every studio lamp. Each switch flips itself and its neighbors directly above, below, left, and right.",
    );
    const lamps = Array(25).fill(false);
    let moves = 0;
    function flip(index) {
      const cross = [index];
      if (index >= 5) {
        cross.push(index - 5);
      }
      if (index < 20) {
        cross.push(index + 5);
      }
      if (index % 5 !== 0) {
        cross.push(index - 1);
      }
      if (index % 5 !== 4) {
        cross.push(index + 1);
      }
      for (const cell of cross) {
        lamps[cell] = !lamps[cell];
      }
    }
    const squares = makeSquares(25, (index) => {
      flip(index);
      moves++;
      renderLamps();
      if (!lamps.includes(true)) {
        endPuzzle("Studio closed. Good night!");
      }
    });
    shuffled(squares.keys()).slice(0, 6).forEach(flip);
    if (!lamps.includes(true)) {
      flip(12);
    }
    function renderLamps() {
      squares.forEach((button, i) => {
        button.classList.toggle("lit", lamps[i]);
        button.textContent = lamps[i] ? "☀" : "·";
        button.setAttribute("aria-pressed", lamps[i]);
        button.setAttribute("aria-label", squareLabel(i, "lamp"));
      });
      score.textContent = "Switches " + moves;
    }
    renderLamps();
  }

  function start2048() {
    beginBoard(
      GRID_SIZE,
      "Merge tiles to reach 2048. Use the arrow pad below the board.",
    );
    let grid = addRandomTile(addRandomTile(newGrid(GRID_SIZE)));
    let total = 0;
    let celebrated = new Set();
    const squares = makeSquares(GRID_SIZE * GRID_SIZE, () => {});
    function paintGrid() {
      for (const [index, cell] of squares.entries()) {
        const value = grid[index];
        cell.textContent = value || "";
        cell.classList.toggle("filled", value > 0);
        cell.setAttribute("aria-label", squareLabel(index, value || "empty"));
      }
    }
    function doMove(dir) {
      const result = moveGrid(grid, dir, GRID_SIZE);
      if (!result.moved) {
        return;
      }
      grid = addRandomTile(result.grid);
      total += result.gained;
      score.textContent = String(total);
      for (const value of [128, 256, 512, 1024, 2048]) {
        if (grid.includes(value) && !celebrated.has(value)) {
          celebrated.add(value);
          awardXp(value / 8);
          status.textContent = "Tile " + value + "! +" + value / 8 + " XP";
        }
      }
      paintGrid();
      if (!canMove(grid, GRID_SIZE)) {
        endPuzzle("Game over. Final score " + total);
        awardXp(Math.floor(total / 20));
      }
    }
    const pad = document.createElement("div");
    pad.style.cssText =
      "display:flex;gap:.4rem;justify-content:center;margin-top:.6rem";
    for (const [dir, label] of [
      ["left", "◀"],
      ["up", "▲"],
      ["down", "▼"],
      ["right", "▶"],
    ]) {
      const button = document.createElement("button");
      button.className = "secondary";
      button.textContent = label;
      button.setAttribute("aria-label", dir);
      button.onclick = () => doMove(dir);
      pad.append(button);
    }
    board.append(pad);
    paintGrid();
  }

  function startTrivia() {
    const questions = pickQuestions(QUESTIONS, Math.random, 5);
    let index = 0;
    let correct = 0;
    beginBoard(
      1,
      "Five reef trivia questions. Wrong answers are legally binding.",
    );
    const statusLine = document.createElement("p");
    board.append(statusLine);
    function renderQuestion() {
      const question = questions[index];
      board.querySelectorAll("button").forEach((button) => button.remove());
      statusLine.textContent =
        "Q" + (index + 1) + "/" + questions.length + " · " + question.q;
      for (const [optionIndex, option] of question.options.entries()) {
        const button = document.createElement("button");
        button.className = "action";
        button.style.cssText = "width:100%;margin:.3rem 0";
        button.textContent = option;
        button.onclick = () => {
          if (optionIndex === question.answer) {
            correct++;
            statusLine.textContent = "Correct. The dolphin nods.";
          } else {
            statusLine.textContent =
              "Wrong. Correct answer: " + question.options[question.answer];
          }
          index++;
          if (index < questions.length) {
            renderQuestion();
          } else {
            board.querySelectorAll("button").forEach((b) => b.remove());
            statusLine.textContent =
              "Trivia complete: " + correct + "/" + questions.length;
            score.textContent = correct + "/" + questions.length;
            const xpEarned = correct * 4;
            awardXp(xpEarned);
            status.textContent =
              correct === questions.length
                ? "Perfect. The reef applauds."
                : "The reef has noted your score.";
            finished = true;
          }
        };
        board.append(button);
      }
    }
    renderQuestion();
  }

  function startHigherLower() {
    beginBoard(
      1,
      "Guess whether the next card is higher, lower, or equal. Streaks pay XP.",
    );
    const deck = shuffleDeck(buildDeck(), Math.random);
    let current = deck.pop();
    let streak = 0;
    const statusLine = document.createElement("p");
    const cardLine = document.createElement("p");
    cardLine.style.cssText = "font-size:2.4rem;text-align:center";
    board.append(statusLine, cardLine);
    function paint() {
      cardLine.textContent = cardLabel(current);
      statusLine.textContent = "Streak " + streak;
      score.textContent = String(streak);
    }
    function guess(kind) {
      if (finished) {
        return;
      }
      const next = deck.pop();
      if (!next) {
        endPuzzle("Deck exhausted. Final streak " + streak);
        awardXp(streak * 2);
        return;
      }
      if (compareGuess(current, next, kind)) {
        streak++;
        current = next;
        paint();
      } else {
        endPuzzle(
          "Wrong. " +
            cardLabel(next) +
            " was not " +
            kind +
            " than " +
            cardLabel(current) +
            ". Streak " +
            streak,
        );
        awardXp(streak);
      }
    }
    const row = document.createElement("div");
    row.style.cssText =
      "display:flex;gap:.4rem;justify-content:center;margin-top:.6rem";
    for (const [kind, label] of [
      ["higher", "▲ Higher"],
      ["equal", "= Equal"],
      ["lower", "▼ Lower"],
    ]) {
      const button = document.createElement("button");
      button.className = "action";
      button.textContent = label;
      button.onclick = () => guess(kind);
      row.append(button);
    }
    board.append(row);
    paint();
  }

  function startTyping() {
    beginBoard(1, "Type the sentence exactly. Speed and accuracy pay XP.");
    const sentence = pickSentence(Math.random);
    const text = document.createElement("p");
    text.textContent = sentence;
    const field = document.createElement("input");
    field.type = "text";
    field.style.width = "100%";
    field.setAttribute("aria-label", "Type the sentence");
    const started = { at: 0 };
    board.append(text, field);
    field.oninput = () => {
      if (!started.at) {
        started.at = performance.now();
      }
      if (field.value === sentence) {
        const elapsed = performance.now() - started.at;
        const speed = wpm(sentence, elapsed);
        const acc = accuracy(sentence, field.value);
        score.textContent = speed + " wpm · " + acc + "%";
        endPuzzle(
          "Done in " +
            (elapsed / 1000).toFixed(1) +
            "s — " +
            speed +
            " wpm, " +
            acc +
            "% accurate",
        );
        awardXp(Math.max(5, speed) + Math.floor(acc / 10));
        field.disabled = true;
      }
    };
    field.focus();
  }

  function startWhack() {
    beginBoard(
      3,
      "Whack the deadline mole before it buries your tasks. 20 seconds.",
    );
    let hits = 0;
    let timeLeft = 20;
    let mole = -1;
    const squares = makeSquares(9, (index) => {
      if (index === mole && !finished) {
        hits++;
        score.textContent = "Hits " + hits;
        mole = -1;
        paint();
      }
    });
    const timerLine = document.createElement("p");
    board.append(timerLine);
    function paint() {
      for (const [index, cell] of squares.entries()) {
        cell.textContent = index === mole ? "🐹" : "";
      }
      timerLine.textContent = timeLeft + "s left · hits " + hits;
    }
    const moleTimer = setInterval(() => {
      if (finished) {
        return;
      }
      mole = Math.floor(Math.random() * 9);
      paint();
    }, 700);
    const clock = setInterval(() => {
      timeLeft--;
      if (timeLeft <= 0) {
        clearInterval(clock);
        clearInterval(moleTimer);
        endPuzzle("Time! " + hits + " moles whacked");
        awardXp(hits * 3);
      } else {
        timerLine.textContent = timeLeft + "s left · hits " + hits;
      }
    }, 1000);
    paint();
  }

  const puzzles = {
    mines: startMines,
    sudoku: startSudoku,
    noughts: startNoughts,
    memory: startMemory,
    lights: startLights,
    reaction: startReaction,
    trivia: startTrivia,
    2048: start2048,
    cards: startHigherLower,
    typing: startTyping,
    whack: startWhack,
  };
  function showPuzzleMode(active) {
    puzzleControls.hidden = !active;
    board.hidden = !active;
    screen.hidden = active;
    run.parentElement.hidden = active;
  }

  for (const button of document.querySelectorAll("[data-puzzle]")) {
    button.onclick = () => {
      mode = button.dataset.puzzle;
      showPuzzleMode(true);
      cabinet.querySelector("#arcade-name").textContent = button.textContent;
      flag.hidden = mode !== "mines";
      startPuzzle = puzzles[mode];
      startPuzzle();
      cabinet.showModal();
      (
        board.querySelector("input:not([readonly])") || board.firstElementChild
      ).focus();
    };
  }
  flag.onclick = () =>
    flag.setAttribute(
      "aria-pressed",
      flag.getAttribute("aria-pressed") !== "true",
    );
  newGame.onclick = () => {
    startPuzzle();
    (
      board.querySelector("input:not([readonly])") || board.firstElementChild
    ).focus();
  };
  for (const button of document.querySelectorAll("[data-game]")) {
    button.onclick = () => {
      showPuzzleMode(false);
      mode = button.dataset.game;
      const snake = mode === "snake";
      const title = snake ? "Checkout Snake" : "Falling Blocks";
      cabinet.querySelector("#arcade-name").textContent = title;
      screen.setAttribute("aria-label", title + " playfield");
      cabinet.querySelector("#arcade-help").textContent = snake
        ? "Steer with the arrows. Eat the orange price tags. Avoid the walls and your tail. P pauses."
        : "Move with ← →, rotate with ↑, and descend with ↓. D drops the piece. Fill a row to ship it. P pauses.";
      const up = cabinet.querySelector('[data-move="up"]');
      up.textContent = snake ? "▲" : "Rotate";
      up.setAttribute("aria-label", snake ? "Up" : "Rotate clockwise");
      cabinet.querySelector('[data-move="drop"]').hidden = snake;
      reset();
      cabinet.showModal();
      run.focus();
    };
  }
  cabinet.querySelector("#arcade-exit").onclick = () => cabinet.close();
  const muteButton = cabinet.querySelector("#arcade-mute");
  const practiceButton = cabinet.querySelector("#arcade-practice");
  muteButton.onclick = () => {
    arcadeMuted = !arcadeMuted;
    muteButton.textContent = arcadeMuted ? "🔇" : "🔊";
    muteButton.setAttribute("aria-pressed", String(arcadeMuted));
  };
  practiceButton.onclick = () => {
    practiceMode = !practiceMode;
    practiceButton.setAttribute("aria-pressed", String(practiceMode));
    status.textContent = practiceMode ? "Practice mode — scores not saved" : "";
  };
  cabinet.addEventListener("close", () => {
    arcadeMuted = false;
    practiceMode = false;
    muteButton.textContent = "🔊";
    muteButton.setAttribute("aria-pressed", "false");
    practiceButton.setAttribute("aria-pressed", "false");
    pause();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pause();
    }
  });
  window.addEventListener("blur", pause);
}

const commercials = [
  {
    title: "Hot singles in your area",
    pitch: "Three individually wrapped cheeses are 84°F and getting warmer.",
    brand: "Curd Radar",
    cta: "Meet a single",
    result: "Brie, 29°C, is typing with the rind.",
    icon: "🧀",
    hue: 334,
  },
  {
    title: "FREE Club Penguin download 2026!!",
    pitch: "One penguin. One club. Broadband fish connection required.",
    brand: "Igloo Driver Warehouse",
    cta: "Start download",
    result: "Delivery complete: 🐧🏌️. He brought his own nine iron.",
    icon: "🐧",
    hue: 202,
  },
  {
    title: "Sumpbräu",
    pitch: "All the flavor of shouting at a forklift.",
    brand: "Municipal lager",
    cta: "Inspect the brew",
    result: "Cold-filtered through a second, smaller forklift.",
    icon: "SUMP",
    art: "sump-ad",
    prop: "sump-can",
  },
  {
    title: "Hallway Plus",
    pitch:
      "Someone is outside. Upgrade to find out which side of the door you’re on.",
    brand: "Residential optics",
    cta: "Check peephole",
    result: "Oh good. From this side it looks like you’re home.",
    icon: "",
    art: "peephole-ad",
  },
  {
    title: "Congratulations, Visitor #6",
    pitch: "The first five declined the boat. Their loss.",
    brand: "Dock Claims Office",
    cta: "Claim boat",
    result: "Your bathtub has been reclassified as a marina.",
    icon: "🛶",
    hue: 48,
  },
  {
    title: "Gravy Minutes",
    pitch: "Pour 400 minutes of hot beef talk onto any phone.",
    brand: "Cellular catering",
    cta: "Check coverage",
    result: "Full bars in the stockroom. One bouillon cube everywhere else.",
    icon: "GRAVY",
    art: "gravy-ad",
  },
  {
    title: "Download more elbows",
    pitch: "Doctors hate how much sleeve this one trick fills.",
    brand: "Joint Installer",
    cta: "Get third elbow",
    result: "Installed halfway down your least favorite cardigan.",
    icon: "💪",
    hue: 271,
  },
  {
    title: "Local moth wants your lamp",
    pitch: "One dusty bachelor within fluttering distance.",
    brand: "Porchlight Personals",
    cta: "Read message",
    result: "hey is that a 60 watt or are you just happy to see me",
    icon: "🦋",
    hue: 316,
  },
  {
    title: "BLINKLEASE®",
    pitch: "Your first 20 blinks are free. Winking counts as two transactions.",
    brand: "Ocular financing",
    cta: "Check balance",
    result: "You blinked while reading the terms. Nineteen remain.",
    icon: "",
    art: "blink-ad",
    prop: "blink-lens",
  },
  {
    title: "Your fridge has a voicemail",
    pitch: "It called from inside the apartment. Again.",
    brand: "Cold Caller ID",
    cta: "Play message",
    result: "“The light goes out for you, too, right?”",
    icon: "🧊",
    hue: 184,
  },
  {
    title: "Get rich by Tuesday*",
    pitch: "Own a controlling interest in the office swear jar.",
    brand: "Desk Capital",
    cta: "Read the asterisk",
    result: "*We bought the rights to the word Tuesday. It now means never.",
    icon: "🫙",
    hue: 112,
  },
  {
    title: "Mouth Census",
    pitch: "Our records show 31 teeth. Count again. We can wait.",
    brand: "Dental reconciliation",
    cta: "Dispute count",
    result: "The missing tooth has already filed separately.",
    icon: "🦷🦷",
    art: "teeth-ad",
  },
  {
    title: "Printer ink near you",
    pitch: "Lonely cartridges seeking long-term contractual commitment.",
    brand: "Toner Mingle",
    cta: "Meet cyan",
    result: "Cyan wants to know if magenta can come too.",
    icon: "🖨️",
    hue: 190,
  },
  {
    title: "Pocket Foreman",
    pitch:
      "A tiny man who leans on your phone and says “big job.” Now unionized.",
    brand: "Portable supervision",
    cta: "Get an estimate",
    result: "He sucked air through his teeth. That’ll be forty bucks.",
    icon: "👷",
    art: "foreman-ad",
  },
  {
    title: "HAMFAX 2000",
    pitch: "Dial 9 for an outside lunch. Load mustard in tray 2.",
    brand: "Office catering",
    cta: "Fax one slice",
    result: "Payroll received your ham and deducted it as income.",
    icon: "1 OF 1 LB",
    art: "ham-ad",
    prop: "ham-slip",
  },
  {
    title: "Unclaimed shadow?",
    pitch: "A silhouette matching your outline was found leaving early.",
    brand: "Lost & Foundry",
    cta: "Identify shadow",
    result: "It knows the walk. It asked us not to give you the address.",
    icon: "👤",
    hue: 254,
  },
  {
    title: "FREE roof inspection",
    pitch: "An accredited pigeon is already standing by.",
    brand: "Gutter Witness",
    cta: "Read report",
    result: "Roof present. Sandwich absent. Two stars.",
    icon: "🐦",
    hue: 31,
  },
  {
    title: "Cancel your subscription to stairs",
    pitch: "Get back the time you spend being slightly higher up.",
    brand: "FloorZero",
    cta: "See my savings",
    result: "Your upstairs is now a separate billing address.",
    icon: "🪜",
    hue: 267,
  },
  {
    title: "Your pillow won a dashcam",
    pitch: "See eight hours of footage from the other side.",
    brand: "Sleep Evidence",
    cta: "Preview footage",
    result: "At 03:14 the pillow gets up for a glass of water.",
    icon: "🛏️",
    hue: 229,
  },
  {
    title: "You could be owed soup",
    pitch: "Worked near a ladle between 1998 and lunchtime?",
    brand: "Broth Settlement Group",
    cta: "Estimate payout",
    result: "After legal fees, your share is one damp crouton.",
    icon: "🥣",
    hue: 15,
  },
];

const creativeTemplate = document.querySelector("#sponsor-creative");
const airspace = document.querySelector("#ad-airspace");
const adScore = document.querySelector("#ad-score");
const adVictory = document.querySelector("#ad-victory");
let adDeck = [];
let adsClosed = 0;
let spawnTimer = null;
let standbyAds = 10;
let racePace = 1;
let slowdownAt = 0;
const adPaceKey = KEYS.adPace;
const adPaceSlider = document.querySelector("#ad-pace");
let adPaceIndex = Number(loadJSON(localStorage, adPaceKey, 1));
if (!Number.isInteger(adPaceIndex)) {
  adPaceIndex = 1;
}
adPaceSlider.value = String(adPaceIndex);
adPaceSlider.oninput = () => {
  adPaceIndex = Number(adPaceSlider.value);
  saveJSON(localStorage, adPaceKey, adPaceIndex);
  announce("Ad pace: " + paceByIndex(adPaceIndex).label);
};
function adSpeed() {
  return paceByIndex(adPaceIndex).speed;
}

function applyAdPace(slot) {
  for (const animation of slot.getAnimations()) {
    animation.updatePlaybackRate(racePace);
  }
}

airspace.addEventListener("animationstart", (event) => {
  if (racePace < 1 && event.target.matches(".bouncing-ad")) {
    applyAdPace(event.target);
  }
});

const mutedKey = KEYS.mutedBrands;
let mutedBrands = loadJSON(localStorage, mutedKey, []);

function drawCommercial() {
  if (!adDeck.length) {
    adDeck = shuffled(filterCommercials(commercials, mutedBrands));
  }
  return adDeck.pop();
}

function floatAd(slot) {
  slot.style.setProperty("--ad-x", Math.random() * 100 + "%");
  slot.style.setProperty("--ad-y", Math.random() * 100 + "%");
  const motion = Math.random();
  if (motion < 0.55) {
    slot.classList.add("bouncing-ad");
    const crossTime = 2.5 + Math.random() * 6;
    const riseTime = 2 + Math.random() * 5;
    slot.style.setProperty("--cross-time", crossTime + "s");
    slot.style.setProperty("--rise-time", riseTime + "s");
    slot.style.setProperty(
      "--cross-delay",
      -Math.random() * crossTime * 2 + "s",
    );
    slot.style.setProperty("--rise-delay", -Math.random() * riseTime * 2 + "s");
  } else if (motion < 0.85) {
    enableAdDodge(slot);
  }
  airspace.append(slot);
}

function enableAdDodge(slot) {
  const close = slot.querySelector(".spot-heading button");
  let nextDodge = 0;
  slot.addEventListener("pointermove", (event) => {
    if (
      event.pointerType !== "mouse" ||
      event.buttons ||
      reducedMotion.matches ||
      slot.matches(":focus-within") ||
      performance.now() < nextDodge
    ) {
      return;
    }
    const button = close.getBoundingClientRect();
    if (
      event.target === close ||
      Math.hypot(
        event.clientX - (button.left + button.width / 2),
        event.clientY - (button.top + button.height / 2),
      ) > 110
    ) {
      return;
    }

    const x = parseFloat(slot.style.getPropertyValue("--ad-x"));
    const y = parseFloat(slot.style.getPropertyValue("--ad-y"));
    slot.style.setProperty("--ad-x", (x < 50 ? x + 20 : x - 20) + "%");
    slot.style.setProperty("--ad-y", (y < 50 ? y + 15 : y - 15) + "%");
    nextDodge = performance.now() + 3000 / racePace;
  });
}

function spawnAd() {
  if (!isEnabled(flags, "ads")) {
    return;
  }
  const slot = document.createElement("article");
  slot.className = "studio-spot";
  displayCommercial(slot, drawCommercial(), true);
  floatAd(slot);
}

function updateAdScore() {
  const headline =
    racePace < 1
      ? "Ad race! Sponsors on a coffee break"
      : "Ad race! Close them all";
  adScore.textContent = `${headline} · ${airspace.childElementCount} on air · ${standbyAds} on standby · ${adsClosed} closed`;
}

function airNextAd() {
  if (racePace === 1 && performance.now() >= slowdownAt) {
    racePace = 0.8;
    for (const slot of airspace.querySelectorAll(".bouncing-ad")) {
      applyAdPace(slot);
    }
  }
  if (!document.hidden && airspace.childElementCount < 12) {
    spawnAd();
  }
  updateAdScore();
  spawnTimer = setTimeout(airNextAd, adDelayMs(1600 / racePace, adSpeed()));
}

function closeAd(slot) {
  slot.remove();
  adsClosed++;
  if (spawnTimer === null) {
    spawnAd();
    spawnAd();
    if (adsClosed < 3) {
      return;
    }
    for (const remaining of document.querySelectorAll(
      ".studio-sidebar .studio-spot",
    )) {
      floatAd(remaining);
    }
    slowdownAt = performance.now() + 8000;
    spawnTimer = setTimeout(airNextAd, 1600);
  } else if (standbyAds > 0) {
    standbyAds--;
    spawnAd();
  }
  if (airspace.childElementCount) {
    updateAdScore();
    return;
  }

  clearTimeout(spawnTimer);
  spawnTimer = null;
  adScore.textContent = "";
  document.querySelector("#ad-receipt").textContent =
    `You closed ${adsClosed} ads. Our entire sales department is now on hold.`;
  adVictory.showModal();
  launchConfetti(adVictory);
}

function displayCommercial(slot, commercial, raceAd) {
  slot.append(creativeTemplate.content.cloneNode(true));
  const close = slot.querySelector(".spot-heading button");
  const art = slot.querySelector(".spot-art");
  const icon = art.querySelector("span");
  const offer = slot.querySelector(".spot-copy button");
  const response = slot.querySelector("output");
  const report = document.createElement("button");
  report.type = "button";
  report.textContent = "⚑";
  report.setAttribute("aria-label", "Report this ad");
  report.onclick = () => {
    openService(
      "⚑ Ad complaint desk",
      "Report filed against “" + commercial.brand + "”",
      "Our compliance dolphin reviewed your report and filed it under “noted”. The ad keeps airing out of spite.",
    );
    serviceButton("Back to the airwaves", closeService, true);
  };
  slot.querySelector(".spot-heading").append(report);

  function tuneCommercial() {
    slot.setAttribute("aria-label", "Sponsored: " + commercial.title);
    close.setAttribute(
      "aria-label",
      "Close " + commercial.title + (raceAd ? "" : " and show the next ad"),
    );
    art.className = "spot-art " + (commercial.art || "spot-poster");
    art.style.setProperty("--poster-hue", commercial.hue ?? 0);
    icon.className = commercial.prop || "";
    icon.textContent = commercial.icon;
    slot.querySelector(".spot-copy strong").textContent = commercial.title;
    slot.querySelector(".spot-copy p").textContent = commercial.pitch;
    slot.querySelector(".spot-copy small").textContent = commercial.brand;
    offer.textContent = commercial.cta;
    response.textContent = "";
  }

  close.onclick = () => {
    if (raceAd) {
      closeAd(slot);
      return;
    }
    commercial =
      commercials[(commercials.indexOf(commercial) + 1) % commercials.length];
    tuneCommercial();
  };
  offer.onclick = () => {
    response.textContent = commercial.result;
  };
  tuneCommercial();
}

for (const slot of document.querySelectorAll("[data-spot]")) {
  const sidebar = Boolean(slot.closest(".studio-sidebar"));
  const commercial = sidebar
    ? drawCommercial()
    : commercials[Number(slot.dataset.spot)];
  displayCommercial(slot, commercial, sidebar);
}

const hintedClose = document.querySelector(
  ".studio-sidebar .spot-heading button",
);
const dismissTip = document.createElement("small");
dismissTip.id = "ad-dismiss-tip";
dismissTip.setAttribute("role", "tooltip");
dismissTip.textContent = "Tap × to dismiss this ad. ↑";
hintedClose.setAttribute("aria-describedby", dismissTip.id);
hintedClose.parentElement.after(dismissTip);

const cookieNotice = document.querySelector("#cookie-notice");
const cookieKey = KEYS.cookieNotice;
function showCookieNotice() {
  try {
    cookieNotice.hidden = Boolean(localStorage.getItem(cookieKey));
  } catch {
    cookieNotice.hidden = false;
  }
}
for (const button of cookieNotice.querySelectorAll("button")) {
  button.onclick = () => {
    cookieNotice.inert = true;
    cookieNotice.hidden = true;
    try {
      localStorage.setItem(cookieKey, button.value);
    } catch {
      // Dismiss for this visit when storage is unavailable.
    }
  };
}

const newsletter = document.querySelector("#newsletter");
const subscribe = document.querySelector("#subscribe");
const newsletterCopy = document.querySelector("#newsletter-copy");
function showIssue() {
  newsletterCopy.textContent =
    "Issue 001 · Behind the glass. Our chrome checkbox owes its shine to eight gradient stops and one overworked dolphin. Visit the plug-in lagoon for today's producer briefing.";
  subscribe.hidden = true;
}

let showInvitation = true;
try {
  if (localStorage.getItem("tasknebula.ripple") === "subscribed") {
    showIssue();
    showInvitation = false;
  }
  if (sessionStorage.getItem("tasknebula.ripple.seen")) {
    showInvitation = false;
  }
} catch {
  // The newsletter also works for the current visit without storage.
}
let invitationTimer;
function showStudioNotices() {
  showCookieNotice();
  if (showInvitation) {
    invitationTimer = setTimeout(() => newsletter.showPopover(), 6500);
  }
}

const promotion = document.querySelector("#reef-ad");
let firstVisit = true;
try {
  firstVisit = !localStorage.getItem("tasknebula.reef-intro");
} catch {
  // Show the promotion for this visit if browser storage is unavailable.
}
if (firstVisit) {
  promotion.showModal();
  try {
    localStorage.setItem("tasknebula.reef-intro", "seen");
  } catch {
    // The dialog still opens only once during this visit.
  }
  promotion.addEventListener("close", showStudioNotices, { once: true });
} else {
  showStudioNotices();
}
promotion.querySelector(".ad-close").onclick = () => promotion.close();
promotion.querySelector(".ad-skip").onclick = () => promotion.close();
document.querySelector("#visit-reef").onclick = () => {
  promotion.close();
  if (location.hash === "#sale") {
    history.pushState(null, "", "#workspace");
    showPage();
  }
  const pull = document.querySelector("#pull");
  pull.focus({ preventScroll: true });
  document.querySelector(".reef-feature").scrollIntoView({ block: "start" });
};
newsletter.addEventListener("toggle", (event) => {
  if (event.newState === "open") {
    clearTimeout(invitationTimer);
    try {
      sessionStorage.setItem("tasknebula.ripple.seen", "yes");
    } catch {
      // The cleared timer already suppresses repeat invitations on this page.
    }
  }
});
subscribe.onclick = () => {
  showIssue();
  try {
    localStorage.setItem("tasknebula.ripple", "subscribed");
  } catch {
    newsletterCopy.textContent += " Your subscription lasts for this visit.";
  }
};

function showPage() {
  const onSale = location.hash === "#sale";
  document.querySelector("#workspace").hidden = onSale;
  document.querySelector("#sale").hidden = !onSale;
  const page = onSale ? "sale" : "workspace";
  for (const link of document.querySelectorAll("nav a")) {
    if (link.hash === "#" + page) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
  document.title = onSale
    ? "Black Friday | TaskNebula AI"
    : "Mission Control | TaskNebula AI";
  window.scrollTo({ top: 0, behavior: "instant" });
  refreshProduct();
}

window.addEventListener("hashchange", showPage);
showPage();

const claim = document.querySelector("#claim");
function setLaserKaraoke(active) {
  document.body.classList.toggle("laser-karaoke", active);
  claim.textContent = active
    ? "Return to Afterglow"
    : "Activate Laser Karaoke ✦";
}

try {
  setLaserKaraoke(localStorage.getItem("tasknebula.theme") === "laser-karaoke");
} catch {
  setLaserKaraoke(false);
}

claim.onclick = () => {
  const active = !document.body.classList.contains("laser-karaoke");
  setLaserKaraoke(active);
  const receipt = document.querySelector("#receipt");
  receipt.textContent = active
    ? "Laser Karaoke is live. Your grocery list has requested a second microphone."
    : "Back to Afterglow. House lights up.";
  try {
    localStorage.setItem(
      "tasknebula.theme",
      active ? "laser-karaoke" : "afterglow",
    );
  } catch {
    receipt.textContent += " Theme applies for this visit.";
  }
};

const invite = document.querySelector("#invite");
const inviteLink = document.querySelector("#invite-link");
const solo = document.querySelector("#solo");
const joinForm = document.querySelector("#join-form");
const turnInput = document.querySelector("#turn-code");
const login = document.querySelector("#login");
const loginDialog = document.querySelector("#login-dialog");
const leagueStatus = document.querySelector("#league-status");

function showBoardAddress() {
  const url = new URL(location.href);
  url.searchParams.set("board", boardId);
  url.hash = "workspace";
  history.replaceState(null, "", url);
  showPage();
  solo.hidden = false;
  invite.textContent = "🔗 Pass the board";
}

function receiveTurn(code) {
  try {
    const bytes = Uint8Array.from(atob(code), (char) => char.charCodeAt(0));
    const packet = JSON.parse(new TextDecoder().decode(bytes));
    if (
      !/^[a-f0-9]{32}$/.test(packet.board) ||
      !Number.isSafeInteger(packet.turn) ||
      packet.turn < 1 ||
      !Array.isArray(packet.tasks) ||
      !packet.tasks.every(
        (task) =>
          task &&
          typeof task.title === "string" &&
          typeof task.done === "boolean" &&
          typeof task.id === "string" &&
          lanes.has(task.category) &&
          (task.due === undefined || typeof task.due === "string"),
      )
    ) {
      throw new Error();
    }
    const saved = JSON.parse(
      localStorage.getItem("tasknebula.coop." + packet.board),
    );
    boardId = packet.board;
    const newer = !saved || packet.turn > saved.turn;
    tasks = newer ? packet.tasks : saved.tasks;
    for (const task of tasks) {
      normalizeTask(task);
    }
    if (service.open) {
      closeService();
    }
    turn = newer ? packet.turn : saved.turn;
    if (Array.isArray(packet.chat)) {
      chatLog = packet.chat
        .filter((message) => message && typeof message.text === "string")
        .slice(-50);
    } else if (saved && Array.isArray(saved.chat)) {
      chatLog = saved.chat.slice(-50);
    }
    save();
    searchBox.value = "";
    tabs.querySelector("[data-filter=all]").click();
    showBoardAddress();
    joinForm.hidden = true;
    inviteLink.hidden = true;
    roomStatus.textContent = newer
      ? "Your turn. Edit the shared board, then pass it back."
      : "Opened your latest saved turn.";
  } catch {
    roomStatus.textContent = "That turn code could not be opened.";
  }
}

function readTurnHash() {
  if (location.hash.startsWith("#turn=")) {
    receiveTurn(location.hash.slice(6));
  }
}
if (boardId) {
  solo.hidden = false;
  invite.textContent = "🔗 Pass the board";
  roomStatus.textContent = "Co-op board · pass a copy after your turn.";
}
readTurnHash();
window.addEventListener("hashchange", readTurnHash);

invite.onclick = async () => {
  if (!boardId) {
    boardId = taskId();
    showBoardAddress();
  }
  turn++;
  save();
  const bytes = new TextEncoder().encode(
    JSON.stringify({ board: boardId, turn, tasks, chat: chatLog }),
  );
  const code = btoa(
    Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""),
  );
  const url = new URL(location.href);
  url.hash = "turn=" + code;
  const localFile = location.protocol === "file:";
  inviteLink.value = localFile ? code : url.href;
  inviteLink.hidden = false;
  inviteLink.select();
  const instruction = localFile
    ? "Send this code to your friend to paste into “Open a friend’s turn” in their copy."
    : "Send this link to your friend. They can pass their edited board back.";
  try {
    await navigator.clipboard.writeText(inviteLink.value);
    roomStatus.textContent = "Copied! " + instruction;
  } catch {
    roomStatus.textContent = instruction;
  }
};
document.querySelector("#join-turn").onclick = () => {
  joinForm.hidden = !joinForm.hidden;
  if (!joinForm.hidden) {
    turnInput.focus();
  }
};
joinForm.onsubmit = (event) => {
  event.preventDefault();
  receiveTurn(turnInput.value.trim().split("#turn=").pop());
};

const providers = [
  ["google", "Google", "4285f4"],
  ["facebook", "Facebook", "1877f2"],
  ["discord", "Discord", "5865f2"],
  ["1password", "1Password", "1265ed"],
  ["openai", "ChatGPT", "151515"],
  ["roblox", "Roblox", "20252b"],
  ["lego", "LEGO", "cd1812"],
  ["fortnite", "Fortnite", "222222"],
  ["googleplus", "Google+", "d64c3d"],
  ["clubpenguin", "Club Penguin", "174dad"],
  ["brazzers", "Brazzers", "191919"],
  ["gelbooru", "Gelbooru", "3967a6"],
  ["duolingo", "Duolingo", "479700"],
  ["tinder", "Tinder", "ff4458"],
  ["onlyfans", "OnlyFans", "009ddb"],
  ["4chan", "4chan", "448331"],
  ["thepiratebay", "The Pirate Bay", "473324"],
  ["n26", "Online banking (N26)", "176e66"],
  ["visa", "Visa", "173694"],
  ["mastercard", "Mastercard", "cb4818"],
  ["ikea", "IKEA", "0058a3"],
  ["lidl", "Lidl Plus", "0755a3"],
  ["ebay", "eBay", "c33135"],
  ["aliexpress", "AliExpress", "d92919"],
  ["letterboxd", "Letterboxd", "17794d"],
  ["myanimelist", "MyAnimeList", "2e51a2"],
  ["soul", "your Soul", "8841a8"],
  ["wifi", "Neighbours Wi-Fi", "3864ae"],
  ["burger", "Your cat’s burger account", "be633b"],
  ["fax", "the fax machine at city hall", "586e83"],
];
const svgNamespace = "http://www.w3.org/2000/svg";
function providerIcon([slug, name, color]) {
  const icon = document.createElement("span");
  icon.className = "provider-icon";
  icon.classList.toggle(
    "wide-mark",
    ["brazzers", "clubpenguin", "fortnite"].includes(slug),
  );
  icon.ariaHidden = "true";
  icon.style.setProperty("--brand", "#" + color);
  const svg = document.createElementNS(svgNamespace, "svg");
  const use = document.createElementNS(svgNamespace, "use");
  use.setAttribute("href", "#logo-" + slug);
  svg.append(use);
  icon.append(svg);
  icon.title = name;
  return icon;
}
for (const slug of ["google", "1password", "lego", "onlyfans", "clubpenguin"]) {
  const provider = providers.find(([id]) => id === slug);
  document.querySelector("#provider-preview").append(providerIcon(provider));
}
login.onclick = () => loginDialog.showModal();
document.querySelector("#dismiss-login").onclick = () => loginDialog.close();
for (const provider of providers) {
  const button = document.createElement("button");
  button.append(providerIcon(provider), "Log in with " + provider[1]);
  button.onclick = () => {
    player = {
      name: "sidequest_" + taskId().slice(0, 4),
      completed: [],
    };
    savePlayer();
    loginDialog.close();
    renderLeague();
  };
  document.querySelector("#providers").append(button);
}

const playerKey = "tasknebula.parody-player.v1";
let player = null;
try {
  player = JSON.parse(localStorage.getItem(playerKey));
} catch {
  leagueStatus.textContent = "Leaderboard profile unavailable.";
}
function savePlayer() {
  try {
    localStorage.setItem(playerKey, JSON.stringify(player));
  } catch {
    document.querySelector("#storage").textContent = "Local save unavailable";
  }
}

function playerAvatar(name) {
  const svg = document.createElementNS(svgNamespace, "svg");
  svg.setAttribute("viewBox", "0 0 7 7");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("player-avatar");
  let seed = 5381;
  for (const char of name) {
    seed = (Math.imul(seed, 33) ^ char.charCodeAt(0)) >>> 0;
  }
  svg.style.fill = `hsl(${seed % 360} 85% 76%)`;
  for (let y = 1; y <= 5; y++) {
    for (let x = 1; x <= 3; x++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      if (seed < 0x80000000) {
        continue;
      }
      for (const column of x === 3 ? [3] : [x, 6 - x]) {
        const pixel = document.createElementNS(svgNamespace, "rect");
        pixel.setAttribute("x", column);
        pixel.setAttribute("y", y);
        pixel.setAttribute("width", 1);
        pixel.setAttribute("height", 1);
        svg.append(pixel);
      }
    }
  }
  return svg;
}

function renderLeague() {
  const entries = [
    ["mantikafasi", 1337],
    ["Vendicated", 1204],
    ["Gamergirl72", 981],
    ["xX_BetterThanYouYT_Xx", 842],
    ["itsJustPacketLoss", 420],
    ["laundrySmurf", 209],
    ["julesOnMute", 96],
    ["pingWasFine", 67],
    ["crouchEnjoyer", 36],
    ["kevinFromLAN", 18],
    ["afk4dinner", 4],
    ["altTabAndy", 1],
  ];
  if (player) {
    entries.unshift([player.name, player.completed.length]);
  }
  entries.sort((a, b) => b[1] - a[1]);
  login.hidden = Boolean(player);
  leagueStatus.textContent = player
    ? "Playing as " + player.name
    : "Join the board to start scoring.";
  const rows = entries.map(([name, score], index) => {
    const item = document.createElement("li");
    const rank = document.createElement("span");
    rank.className = "rank";
    rank.textContent = "#" + (index + 1);
    const handle = document.createElement("strong");
    const isPlayer = player && name === player.name;
    handle.textContent = isPlayer ? name + " (you) · Lv " + levelFor(xp) : name;
    item.classList.toggle("my-rank", Boolean(isPlayer));
    const points = document.createElement("span");
    points.className = "points";
    points.textContent = score.toLocaleString() + " pts";
    item.append(rank, playerAvatar(name), handle, points);
    return item;
  });
  document.querySelector("#podium").replaceChildren(...rows.slice(0, 3));
  document.querySelector("#score-list").replaceChildren(...rows.slice(3));
}

function recordScore(id) {
  if (!player.completed.includes(id)) {
    player.completed.push(id);
    savePlayer();
    renderLeague();
  }
}
renderLeague();

if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
