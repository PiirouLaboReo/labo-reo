// Toujours la version en ligne ; la copie gardée ne sert que sans réseau.
// Les échanges avec Google (envois, notes) ne sont jamais interceptés.
var CACHE = 'labo-reo-1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(r).then(function (rep) {
      if (rep.ok) { var copie = rep.clone(); caches.open(CACHE).then(function (c) { c.put(r, copie); }); }
      return rep;
    }).catch(function () { return caches.match(r); })
  );
});
