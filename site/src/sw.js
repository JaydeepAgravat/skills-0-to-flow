// Offline support: app shell + content cached; library pages cached on first open.
const VERSION = '__VERSION__';
const CACHE = 's0f-' + VERSION;
const SHELL = ['./', 'index.html', 'styles.css', 'content.json', 'manifest.webmanifest', 'icon.svg', 'icon-192.png',
  'js/app.js', 'js/schedule.js', 'js/store.js', 'js/today.js', 'js/pages.js', 'js/util.js', 'js/tour.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// network first (so edits show up), fall back to cache when offline
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('index.html')))
  );
});
