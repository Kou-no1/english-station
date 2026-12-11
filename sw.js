const CACHE = 'english-station-v29-conversation-creations';
const scope = new URL('./', self.location.href);
const assets = ['index.html', 'activities.html', 'activities-data.js', 'station.css', 'assets/guide.webp', 'manifest.webmanifest', 'station.svg'].map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(assets)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('english-station-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (event.request.mode === 'navigate') {
    const activity = url.pathname === new URL('activities.html', scope).pathname;
    const entry = new URL(activity ? 'activities.html' : 'index.html', scope).href;
    event.respondWith((async () => {
      try {
        const response = await fetch(event.request);
        if (response.ok && response.headers.get('Content-Type')?.includes('text/html')) {
          try {
            const cache = await caches.open(CACHE);
            await cache.put(entry, response.clone());
          } catch {
            // Cache quota must not prevent an online navigation.
          }
        }
        return response;
      } catch {
        return await caches.match(entry) || Response.error();
      }
    })());
    return;
  }
  if (assets.includes(url.href)) event.respondWith(caches.match(event.request).then(response => response || fetch(event.request)));
});
