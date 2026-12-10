/* توب ليزر — service worker */
var V = 'tl-v9';
var SHELL = [
  './',
  'index.html',
  'app.css',
  'app.js',
  'manifest.webmanifest',
  'data/catalogue.json',
  'assets/logo-lockup.webp',
  'assets/fonts/9ff27b8a0a8f3dc0.woff2',
  'assets/fonts/d41831e24743a3c1.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(V).then(function (c) {
      return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // app shell + data: cache first, refresh in background
  if (req.mode === 'navigate' || /\.(html|json|css|js|webmanifest)$/.test(url.pathname)) {
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then(function (hit) {
        var net = fetch(req).then(function (res) {
          if (res && res.ok) caches.open(V).then(function (c) { c.put(req, res.clone()); });
          return res;
        }).catch(function () { return hit || caches.match('index.html'); });
        return hit || net;
      })
    );
    return;
  }

  // images and fonts: cache first, fill on demand
  if (/\.(webp|png|jpg|jpeg|svg|woff2)$/.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res && res.ok) caches.open(V).then(function (c) { c.put(req, res.clone()); });
          return res;
        });
      })
    );
  }
});
