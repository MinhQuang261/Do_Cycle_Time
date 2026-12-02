// Service worker: cho phép cài như app và chạy khi mất mạng.
// Khi sửa index.html, tăng số phiên bản dưới đây để máy người dùng nhận bản mới.
const V = 'do-ct-v5';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  // lưu từng file; thiếu một file cũng không làm hỏng cả bản lưu
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const withTimeout = (p, ms) => new Promise((res, rej) => {
  const t = setTimeout(() => rej(new Error('timeout')), ms);
  p.then(v => { clearTimeout(t); res(v); }, err => { clearTimeout(t); rej(err); });
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  // Trang chính: lấy bản mới khi có mạng, mất mạng thì dùng bản đã lưu
  if (r.mode === 'navigate') {
    e.respondWith(
      withTimeout(fetch(r), 4000)
        .then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put('./index.html', c)); } return res; })
        .catch(() => caches.match('./index.html').then(h => h || fetch(r)))
    );
    return;
  }
  // File của app và font chữ: dùng bản đã lưu, cập nhật ngầm
  if (url.origin === location.origin || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(r).then(hit => {
      const net = fetch(r).then(res => {
        if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    }));
  }
});
