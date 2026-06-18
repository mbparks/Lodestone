/*
  LODESTONE service worker
  Cache-first for the app shell so it opens cold with no signal.
  Map tiles are served cache-first from their own cache, which survives
  app updates so a packed hunt stays packed.
  Bump CACHE when you ship a change so the new version reaches the field.
  License: GPL-3.0
*/
const CACHE = "lodestone-v0.0.3";
const TILES = "lodestone-tiles";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {}));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE && k !== TILES).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function isTile(url) {
  return /tile\.openstreetmap\.org|basemaps|cartocdn|\.tile\./i.test(url.host + url.pathname);
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  // map tiles: serve from the tiles cache first, fall back to network
  if (isTile(url)) {
    e.respondWith(
      caches.open(TILES).then((c) =>
        c.match(e.request).then((hit) =>
          hit || fetch(e.request).then((res) => {
            try { c.put(e.request, res.clone()); } catch (x) {}
            return res;
          }).catch(() => hit)
        )
      )
    );
    return;
  }

  // app shell: cache first
  e.respondWith(
    caches.match(e.request).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        if (url.origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
