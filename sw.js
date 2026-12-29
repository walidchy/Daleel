// Cache only this guide, never the portfolio or government portal.
const prefix = 'daleel-' + self.registration.scope + '-';
const cacheName = prefix + 'v11';
const assets = ['./', './index.html', './style.css', './doors.js', './guides.js', './services.js', './tools.js', './planner.js', './key.js', './qrcode.js', './transfer.js', './counter.js', './letters.js', './app.js', './mark.svg', './site.webmanifest', './icon-192.png', './icon-512.png', './favicon.ico', './apple-touch-icon.png',
  './fonts/alexandria-latin.woff2', './fonts/alexandria-arabic.woff2', './fonts/readex-latin.woff2', './fonts/readex-arabic.woff2']
  .map(file => new URL(file, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  if (request.method !== 'GET' || !assets.includes(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    try {
      const response = await fetch(request);
      if (response.ok && !response.redirected) {
        try { await cache.put(url.href, response.clone()); } catch { /* Storage full. */ }
      }
      return response;
    } catch (error) {
      const cached = await cache.match(url.href);
      if (cached) return cached;
      throw error;
    }
  })());
});
