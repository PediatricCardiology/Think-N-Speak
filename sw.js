/* Think & Speak service worker: cache the whole app so it runs offline (cache-first). */
const CACHE = 'thinkspeak-v2.3.0';
const FILES = ['./', './index.html', './styles.css', './manifest.webmanifest', './content1.js', './content2.js', './content3.js', './content4.js', './content5.js', './content6.js', './content7.js', './content8.js', './content9.js',
  './app-core.js', './app-runner.js', './app-speak.js', './app-ai.js', './app-coach.js', './app-speakit.js', './app-views.js', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res && res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
