const CACHE = 'english-station-v52-blending';
const scope = new URL('./', self.location.href);
const assetPaths = /* OFFLINE_ASSETS_START */["activities-data.js","activities-upgrade.css","activities.html","assets/README.md","assets/guide.webp","assets/illustrations/adventure-v1.webp","assets/illustrations/animals-v1.webp","assets/illustrations/craft-v1.webp","assets/illustrations/daily-v1.webp","assets/illustrations/food-v1.webp","assets/illustrations/friends-v1.webp","assets/illustrations/manifest.json","assets/illustrations/school-v1.webp","assets/illustrations/words-v1.webp","assets/qr/activity-animal-bingo.png","assets/qr/activity-badge.png","assets/qr/activity-clock-listener.png","assets/qr/activity-food-listener.png","assets/qr/activity-fruit-market.png","assets/qr/activity-hello-profile.png","assets/qr/activity-pizza-shop.png","assets/qr/activity-town-guide.png","assets/qr/manifest.json","assets/qr/studio-bento.png","assets/qr/studio-dress.png","assets/qr/studio-monster.png","assets/qr/studio-parfait.png","assets/qr/studio-pet.png","assets/qr/studio-pizza.png","assets/qr/studio-robot.png","assets/qr/studio-room.png","blend.html","curriculum-data.js","family-data.js","family.css","family.html","family.js","guide.html","index.html","lessons-data.js","manifest.webmanifest","offline-assets.json","preflight.css","preflight.html","preflight.js","resources/family-cards.html","resources/family-cards.pdf","resources/privacy.md","resources/source-and-updates.md","resources/support.md","resources/teacher-pack.html","resources/teacher-pack.pdf","resources/teaching-guide.md","skills-data.js","skills.css","skills.html","skills.js","station-tools.css","station-tools.js","station.css","station.svg","studio-library.js","teach.css","teach.html","teach.js","trial.html","trial.js"]/* OFFLINE_ASSETS_END */;
const assets = assetPaths.map(path => new URL(path, scope).href);
const pages = new Set(assetPaths.filter(path => path.endsWith('.html')).map(path => new URL(path, scope).href));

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
  const canonical = new URL(url.pathname === scope.pathname ? 'index.html' : url.pathname, scope).href;
  if (event.request.mode === 'navigate') {
    // Each page and download owns its offline entry; query strings only select client-side content.
    const entry = assets.includes(canonical) ? canonical : null;
    event.respondWith((async () => {
      try {
        const response = await fetch(event.request);
        if (response.status >= 500 && entry) {
          const saved = await caches.match(entry);
          if (saved) return saved;
        }
        const kind = response.headers.get('Content-Type') || '';
        const expectedType = !pages.has(entry) || kind.includes('text/html');
        const finalURL = response.url ? new URL(response.url) : null;
        const sameEntry = !finalURL || (finalURL.origin === scope.origin && new URL(finalURL.pathname === scope.pathname ? 'index.html' : finalURL.pathname, scope).href === entry);
        if (entry && response.ok && expectedType && sameEntry) {
          try { const cache = await caches.open(CACHE); await cache.put(entry, response.clone()); }
          catch { /* Quota must never stop an online page from opening. */ }
        }
        return response;
      } catch {
        if (entry) { const saved = await caches.match(entry); if (saved) return saved; }
        return new Response('このページはまだ保存されていません。オンラインで一度開いてから、もう一度お試しください。', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
      }
    })());
    return;
  }
  if (assets.includes(canonical)) event.respondWith(caches.match(canonical).then(response => response || fetch(event.request)));
});
