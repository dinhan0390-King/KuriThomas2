const CACHE_PREFIX = 'kuri-thomas-2-';
const CACHE = 'kuri-thomas-2-v14';
const SHELL = [
  './', './index.html', './styles.css', './lab-data.js', './hd-tracks.js', './game.js', './manifest.webmanifest',
  './assets/offline-manifest.json',
  './assets/vendor/three.min.js', './assets/vendor/OBJLoader.js', './assets/vendor/fflate.min.js',
  './assets/offline-data.js', './assets/images/logo.png', './assets/images/splash.jpg',
  './assets/images/app-icon-192.png', './assets/images/app-icon-512.png', './assets/images/apple-touch-icon.png'
];
const CORE_RE = /\/($|index\.html$|styles\.css$|lab-data\.js$|hd-tracks\.js$|game\.js$|manifest\.webmanifest$|assets\/offline-manifest\.json$)/i;
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || /\.(apk|xapk|obb)$/i.test(url.pathname)) return;
  if (request.mode === 'navigate' || CORE_RE.test(url.pathname)) {
    event.respondWith(fetch(request, { cache: 'no-cache' }).then(response => {
      if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(request, copy)); }
      return response;
    }).catch(() => caches.open(CACHE).then(cache => cache.match(request).then(c => c || cache.match('./index.html') || new Response('', { status: 503, statusText: 'Offline' })))));
    return;
  }
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok && !request.headers.has('range')) {
      const copy = response.clone(); cache.put(request, copy);
    }
    return response;
  }).catch(() => new Response('', { status: 503, statusText: 'Offline' })))));
});
