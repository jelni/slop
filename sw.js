const CACHE = "tasknebula-v2";
const ASSETS = [
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./assets/styles.css",
  "./js/main.js",
  "./js/core/dates.js",
  "./js/core/streak.js",
  "./js/core/xp.js",
  "./js/core/tasks.js",
  "./js/core/id.js",
  "./js/core/gacha.js",
  "./js/core/storage.js",
  "./js/core/nlp.js",
  "./js/core/filters.js",
  "./js/core/activity.js",
  "./js/core/changelog.js",
  "./js/core/search.js",
  "./js/core/dependencies.js",
  "./js/core/webhooks.js",
  "./js/core/flags.js",
  "./js/core/trivia.js",
  "./js/core/boss.js",
  "./js/core/ads.js",
  "./js/core/twenty48.js",
  "./js/core/prestige.js",
  "./js/core/merge.js",
  "./js/core/konami.js",
  "./js/core/csv.js",
  "./js/core/history.js",
  "./js/core/privacy.js",
  "./js/core/groups.js",
  "./js/core/health.js",
  "./js/core/schedule.js",
  "./js/core/awards.js",
  "./js/core/milestones.js",
  "./js/core/ranks.js",
  "./js/core/pet.js",
  "./js/core/stats.js",
  "./js/core/priority.js",
  "./js/core/theme.js",
  "./js/core/keys.js",
  "./js/core/scores.js",
  "./js/core/horoscope.js",
  "./js/core/tarot.js",
  "./js/core/roulette.js",
  "./js/core/review.js",
  "./js/core/cards.js",
  "./js/core/typing.js",
  "./js/core/i18n.js",
  "./js/core/pin.js",
  "./js/core/reactions.js",
  "./js/core/split.js",
  "./js/core/quotes.js",
  "./js/core/skills.js",
  "./js/core/coop.js",
  "./js/core/stale.js",
  "./js/core/goals.js",
  "./js/core/mood.js",
  "./js/core/migrate.js",
  "./js/core/ics.js",
  "./js/core/wrapped.js",
  "./js/core/detail.js",
  "./js/core/arcade.js",
  "./js/core/focus.js",
  "./js/core/templates.js",
  "./js/core/suggest.js",
  "./js/core/bulk.js",
  "./js/core/backup.js",
  "./js/core/graph.js",
  "./js/core/time.js",
  "./js/core/dnd.js",
  "./js/core/habits.js",
  "./js/core/tags.js",
  "./js/core/quickfilters.js",
  "./js/core/shuffle.js",
  "./js/core/meeting.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }
  event.respondWith(
    caches.match(event.request).then(
      (hit) =>
        hit ||
        fetch(event.request)
          .then((response) => {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
            return response;
          })
          .catch(() => caches.match("./index.html")),
    ),
  );
});
