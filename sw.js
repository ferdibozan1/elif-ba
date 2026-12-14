/* Elif-Ba static GitHub Pages service worker. */
const CACHE_NAME = 'elifba-static-v1-2-1';
const APP_SHELL = ['./', './index.html', './data/bayram-kandil-mesajlari.js'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const path of APP_SHELL) {
      try { await cache.add(new Request(path, { cache: 'reload' })); } catch (_) {}
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('elifba-static-') && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const isLetterAudio = url.pathname.includes('/audio/harfler/') && /\.mp3$/i.test(url.pathname);
  const isAppFile = url.pathname.endsWith('/index.html') || url.pathname.endsWith('/bayram-kandil-mesajlari.js') || url.pathname.endsWith('/');
  if (!isLetterAudio && !isAppFile) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') await cache.put(request, response.clone());
      return response;
    } catch (error) {
      return cached || Response.error();
    }
  })());
});
