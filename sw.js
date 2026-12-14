/* Offline support: pages and assets are cached on first visit.
   Network first (so updates appear immediately when online), cache as fallback.
   Bump VERSION when files are renamed or removed.
   Only this site's own caches are cleared on update — the Hugging Face model
   cache used by Ask JRC ("transformers-cache") is left alone. */
const VERSION = "jrc-salem-v2";
const CORE = [
  "./", "index.html", "about.html", "first-aid.html", "learn.html", "calendar.html", "join.html", "404.html",
  "manifest.webmanifest", "assets/css/styles.css",
  "assets/js/config.js", "assets/js/icons.js", "assets/js/i18n-ta.js", "assets/js/app.js", "assets/js/ask.js",
  "assets/js/data-days.js", "assets/js/data-firstaid.js", "assets/js/data-quiz.js",
  "assets/js/page-home.js", "assets/js/page-about.js", "assets/js/page-firstaid.js",
  "assets/js/page-learn.js", "assets/js/page-calendar.js", "assets/js/page-join.js",
  "assets/img/favicon.svg", "assets/img/icon-192.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("jrc-salem-") && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !fonts) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res && (res.ok || res.type === "opaque")) {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === "navigate" ? caches.match("index.html") : undefined)))
  );
});
