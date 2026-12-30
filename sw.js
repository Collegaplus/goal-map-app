"use strict";
const CACHE = "goalmap-local-standalone-v2";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "title.woff2", "art/calm.jpg", "art/create.jpg", "art/debt.jpg", "art/family.jpg", "art/feel-healthy.jpg", "art/home.jpg", "art/invest.jpg", "art/learn.jpg", "art/love.jpg", "art/move.jpg", "art/network.jpg", "art/quit.jpg", "art/save.jpg", "art/sleep.jpg", "art/travel.jpg", "art/work.jpg"];
const allowed = new Set(FILES.map(path => new URL(path, self.registration.scope).href));
self.addEventListener("install", event => {
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("goalmap-local-standalone-") && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
 const url = new URL(event.request.url);
 if(event.request.method !== "GET" || !allowed.has(url.href)) return;
 event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request)).then(response => response || fetch(event.request)));
});
