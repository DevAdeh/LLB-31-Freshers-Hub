// Network-first service worker: visitors always get the newest pages when they are
// online, and the last saved copy when they are offline. Bump CACHE when you change this file.
const CACHE = "llb31-v10";
const ASSETS = [
  "index.html", "news.html", "profile.html", "wrap.html",
  "style.css", "update.css", "site.js", "countdown.js", "notices.js",
  "calendar.js", "courses.js", "mindset.js", "steps.js",
  "checklist.js", "welfare.js", "wrap.js", "contacts.js", "logo.png"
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
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Only handle normal page and file requests from our own site.
  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
        return response;
      })
      .catch(() => caches.match(request))
  );
});
