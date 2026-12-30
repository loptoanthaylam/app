// Lưu khung trang để mở nhanh; luôn thử bản mới trước, mất mạng mới dùng bản lưu.
const BAN = 'k3hs-20261230-162635';
self.addEventListener('install', e => { e.waitUntil(caches.open(BAN).then(c => c.addAll(['./', './manifest.webmanifest']))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('k3hs-') && k !== BAN).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('version.json')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(BAN).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request)));
});
