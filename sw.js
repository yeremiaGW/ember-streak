// Ember Streak offline cache. Bump VERSION whenever any file below changes.
const VERSION = 'ember-v11';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png',
  './fonts/archivo-latin-400-normal.woff2', './fonts/archivo-latin-600-normal.woff2',
  './fonts/archivo-latin-800-normal.woff2', './fonts/archivo-latin-900-normal.woff2',
  './fonts/jetbrains-mono-latin-500-normal.woff2', './fonts/jetbrains-mono-latin-700-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ember-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Berry Streak lives in berry/ with its own offline worker: leave its pages and files alone.
  if (new URL(req.url).pathname.startsWith(new URL('./berry/', location).pathname)) return;
  if (req.mode === 'navigate') {
    // Page: try the network first so updates arrive, fall back to the cached copy offline.
    e.respondWith(fetch(req)
      .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Icons and fonts: cache first.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
