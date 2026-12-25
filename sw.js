// Ember Streak offline cache. Bump VERSION whenever any file below changes.
const VERSION = 'ember-v292';
// What the update pop-up and the Android notification say about this version: up to five short lines.
const NOTES = [
  'Tap Ember: every form has a move of its own now, made for its new look',
  'Horns ram, fists slam, the volcano erupts, the Abyss turns off the light',
  'The Phoenix burns to ash and rises again. Level 50 is huge, and behind the gate it is greater still',
  'From the first of the four on, a tap on Ember gets hold of the app itself',
  'Fixed: three workouts to track again, never a fourth one squeezed in'
];
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png',
  './fonts/archivo-latin-400-normal.woff2', './fonts/archivo-latin-600-normal.woff2',
  './fonts/archivo-latin-800-normal.woff2', './fonts/archivo-latin-900-normal.woff2',
  './fonts/jetbrains-mono-latin-500-normal.woff2', './fonts/jetbrains-mono-latin-700-normal.woff2',
  './film/effects.webm', './film/music.webm',
  './duo/scene.js', './duo/berry.js',
  './journey/scene.js',
  './four/scene.js', './four/forms.js'
];

self.addEventListener('install', e => {
  // The film may have just loaded its sound: ask whether it changed instead of downloading it twice.
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: f.startsWith('./film/') ? 'no-cache' : 'reload' })))).then(() => self.skipWaiting()));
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
  // Icons, fonts and the sound of the film: cache first.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
