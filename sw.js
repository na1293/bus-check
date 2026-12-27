// Lưu trang và dữ liệu để mở khi mất mạng. Có mạng thì luôn lấy bản mới.
const CACHE = 'vinbus-v2';       // trang + dữ liệu (nút Cập nhật làm mới), phải trùng với index.html
const LIB_CACHE = 'vinbus-lib-v1'; // thư viện, phông chữ (đổi số khi đổi thư viện)
const APP_FILES = ['./', 'index.html', 'bus-data.js'];
const LIBS = [
  'https://cdn.tailwindcss.com/3.4.17',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',
  'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap'
];
const LIB_HOSTS = ['cdn.tailwindcss.com', 'unpkg.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const app = await caches.open(CACHE);
    await app.addAll(APP_FILES.map(f => new Request(f, { cache: 'reload' })));
    const lib = await caches.open(LIB_CACHE);
    // Một thư viện tải lỗi cũng không làm hỏng việc cài đặt
    await Promise.allSettled(LIBS.map(async url => {
      const req = new Request(url, { mode: 'no-cors' });
      await lib.put(req, await fetch(req));
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(k => k.startsWith('vinbus-') && k !== CACHE && k !== LIB_CACHE)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  // 'no-store' là yêu cầu của nút Cập nhật: để đi thẳng ra mạng
  if (req.method !== 'GET' || req.cache === 'no-store') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy)));
          }
          return res;
        })
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || Response.error())
    );
  } else if (LIB_HOSTS.includes(url.hostname)) {
    // Thư viện có số phiên bản cố định: ưu tiên bản đã lưu
    e.respondWith((async () => {
      const cache = await caches.open(LIB_CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') e.waitUntil(cache.put(req, res.clone()));
      return res;
    })());
  }
});
