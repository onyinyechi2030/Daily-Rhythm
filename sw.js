// Keeps the app opening without a connection. Always tries for the newest version first.
const CACHE = 'daily-rhythm-v1';
const FILES = ['./', 'index.html', 'firebase-config.js', 'manifest.json', 'icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const mine = u.href.startsWith(self.registration.scope);
  const sdk = u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/');
  if (e.request.method !== 'GET' || !(mine || sdk)) return;
  const net = () => fetch(e.request, mine ? { cache: 'no-cache' } : {}).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  });
  e.respondWith(sdk ? caches.match(e.request).then(r => r || net())
                    : net().catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
