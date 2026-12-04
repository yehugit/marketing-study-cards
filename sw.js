/* Offline cache. Bump VERSION whenever any file changes so phones pick up the update. */
const VERSION = "study-cards-v14";
const FILES = ["./", "index.html", "manifest.webmanifest", "data/chapters.js", "data/ch01.js", "data/ch02.js", "data/ch03.js", "data/ch04.js", "data/ch05.js", "data/ch06.js", "data/ch07.js", "data/ch08.js", "data/ch09.js", "data/ch10.js", "data/ch11.js", "data/ch12.js", "data/ch13.js",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    if (res.ok && (new URL(e.request.url).origin === location.origin || e.request.url.includes("fonts.g"))) caches.open(VERSION).then(c => c.put(e.request, copy));
    return res;
  }).catch(() => hit)));
});
