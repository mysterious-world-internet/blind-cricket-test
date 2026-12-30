/* Blind Cricket Pro Ultimate - service worker
   Keeps the game and the sounds it has already played on the device, so a
   match can be played with no internet.

   Two rules this file keeps:
   1. It only ever touches its own caches. Cache Storage belongs to the whole
      origin (for example mysterious-world-internet.github.io), and other
      projects may keep their own caches there, so only names that start with
      blind-cricket- are deleted, and only when they are an older version.
   2. It only answers requests inside its own scope, the folder the service
      worker is registered from. Anything outside that folder is left alone.

   Bump VERSION when index.html changes: the new cache is filled on install and
   the older blind-cricket- caches are removed on activate. */

const VERSION = "v11";
const CACHE_PREFIX = "blind-cricket-";
const CACHE = CACHE_PREFIX + VERSION;

const SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./sounds/extra/hit.mp3",
  "./sounds/extra/b_g_m.mp3"
];

function scopeUrl() {
  const scope = (self.registration && self.registration.scope) || self.location.href;
  return scope.endsWith("/") ? scope : scope + "/";
}

function inScope(url) {
  try {
    return url.href.startsWith(scopeUrl());
  } catch (err) {
    return false;
  }
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // One missing file must not stop the install.
    await Promise.all(SHELL.map(url => cache.add(url).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    const mine = names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE);
    await Promise.all(mine.map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

function isSound(url) {
  return url.pathname.includes("/sounds/") || url.pathname.includes("/icons/");
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch (err) {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (!inScope(url)) return;

  // The page itself: try the network first so a new build is picked up, and
  // fall back to the saved copy when there is no internet.
  if (request.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("index.html")) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        const cache = await caches.open(CACHE);
        if (fresh && fresh.ok) cache.put(request, fresh.clone());
        return fresh;
      } catch (err) {
        const cache = await caches.open(CACHE);
        const saved = (await cache.match(request)) || (await cache.match("./index.html")) || (await cache.match("./"));
        if (saved) return saved;
        throw err;
      }
    })());
    return;
  }

  // Sounds and icons never change, so serve the saved copy first. The first
  // fetch asks for the whole file, so a partial (206) answer is never stored.
  if (isSound(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const saved = await cache.match(request);
      if (saved) return saved;
      try {
        const fresh = await fetch(new Request(request.url, { method: "GET", credentials: "same-origin" }));
        if (fresh && fresh.status === 200) cache.put(request, fresh.clone());
        return fresh;
      } catch (err) {
        return saved || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request);
    try {
      const fresh = await fetch(request);
      if (fresh && fresh.ok) cache.put(request, fresh.clone());
      return fresh;
    } catch (err) {
      if (saved) return saved;
      throw err;
    }
  })());
});
