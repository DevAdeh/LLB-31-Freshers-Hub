const CACHE = "llb31-v5";
const ASSETS = [
  "index.html",
  "news.html",
  "voice.html",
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
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
