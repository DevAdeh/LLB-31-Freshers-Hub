const CACHE = "llb31-v6";
const ASSETS = [
  "index.html",
  "news.html",
  "voice.html",
  "profile.html",
  "style.css",
  "update.css",
  "site.js",
  "countdown.js",
  "notices.js",
  "calendar.js",
  "courses.js",
  "mindset.js",
  "steps.js",
  "checklist.js",
  "welfare.js",
  "contacts.js",
  "logo.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((clients) => clients.forEach((client) => client.postMessage({ type: "UPDATE_AVAILABLE" })))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
