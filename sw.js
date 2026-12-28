// giữ sẵn trang trên máy: ảnh và tệp có số phiên bản lấy từ máy trước, trang chính luôn hỏi mạng trước
const K = 'scorpio-12';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k.startsWith('scorpio-') && k != K).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url); if (r.method != 'GET' || u.origin != location.origin) return;
  const net = () => fetch(r).then(x => { if (x.ok) { const c = x.clone(); e.waitUntil(caches.open(K).then(k => k.put(r, c))) } return x });
  e.respondWith(r.mode == 'navigate' ? net().catch(() => caches.match(r, { ignoreSearch: true })) : u.search || u.pathname.includes('/img/') ? caches.match(r).then(x => x || net()) : net().catch(() => caches.match(r))) });
