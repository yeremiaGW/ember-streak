// Berry Streak offline cache. Bump VERSION whenever any file below changes.
const VERSION = 'berry-v8';
// What the update pop-up says about this version: up to five short lines.
const NOTES = [
  'A brand-new Berry who grows up like in a fairy tale, with a little storybook film',
  'A closet for her gowns and 375 looks: bows, tiaras, wings, scenes and little friends',
  'Soft music and sounds for every flavour',
  'Pick your own three workouts from 143',
  'Everything you logged and earned came along'
];
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png',
  './fonts/fredoka-latin-500-normal.woff2', './fonts/fredoka-latin-600-normal.woff2', './fonts/fredoka-latin-700-normal.woff2',
  './fonts/nunito-latin-400-normal.woff2', './fonts/nunito-latin-600-normal.woff2',
  './fonts/nunito-latin-700-normal.woff2', './fonts/nunito-latin-800-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('berry-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Page: network first so updates arrive. Offline, on a server error, or after 3.5 s of waiting, the saved copy opens instead.
    // Only a good copy of the app's own page is ever saved.
    const path = new URL(req.url).pathname, home = new URL('./', location).pathname;
    const own = path === home || path === home + 'index.html';
    // The app's own page is always checked with the server, so an update shows on the first reload.
    const net = (own ? fetch(req.url, { cache: 'no-cache' }) : fetch(req)).then(res => {
      if (!res.ok || !own) return res;
      const copy = res.clone();
      return caches.open(VERSION).then(c => c.put('./index.html', copy)).then(() => res, () => res);
    });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match('./index.html').then(saved => {
      if (!saved) return net;
      const wait = new Promise(done => setTimeout(done, 3500, null));
      return Promise.race([net.catch(() => null), wait]).then(res => res && res.status < 500 ? res : saved);
    }));
    return;
  }
  // Icons and fonts: cache first.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
