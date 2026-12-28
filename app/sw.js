/* نجوم البيت — service worker
   الصفحة: الشبكة أولًا (علشان أي تحديث يوصل فورًا) والكاش لو مفيش نت.
   الملفات: من الكاش فورًا، والتحديث بيوصل لأن كل إصدار بيغيّر ?v= في index.html */
const CACHE = 'stars-home-v25';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest', 'icon.svg', 'adhan-full.mp3',
  'audio.js?v=2026.12.28.24', 'app.js?v=2026.12.28.24'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(SHELL.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res && res.ok) c.put('index.html', res.clone());
        return res;
      } catch (err) {
        const hit = (await c.match('index.html')) || (await c.match('./'));
        if (hit) return hit;
        throw err;
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res && res.ok) c.put(req, res.clone());
    return res;
  })());
});
