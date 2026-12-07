/* Service worker: lets the site be installed on a phone.
   It always tries the internet first, so visitors see the newest version,
   and uses its saved copy only when there is no connection. */
const CACHE = "tsps-v1";
const CORE = ["./", "index.html", "gallery.html", "join.html", "committee.html", "thanks.html", "idcard.html",
  "styles.css", "script.js", "site.js", "search.js", "pwa.js", "join.js", "gallery.js", "idcard.js",
  "logo.png", "favicon.png", "manifest.webmanifest"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;   // photos, videos, forms: untouched
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || caches.match("index.html")))
  );
});
