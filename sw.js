const KAB = 'farukimya-v8';
const KABUK = ['./', 'index.html', 'icerik.json', 'manifest.webmanifest', 'ikon/amblem192.png', 'ikon/amblem512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(KAB).then(c => c.addAll(KABUK))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== KAB).map(k => caches.delete(k)))));
  self.clients.claim();
});
// İçerik ve sayfa: önce ağ (yeni yazılı hemen görünsün), çevrimdışıysa önbellek. PDF'ler açıldıkça önbelleğe girer.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Sayfa ve liste her açılışta sunucudan sorulur; PDF'ler normal önbellekle gelir.
  const taze = e.request.mode === 'navigate' || /\.json$/.test(e.request.url);
  e.respondWith((taze ? fetch(e.request.url, {cache: 'no-cache'}) : fetch(e.request)).then(r => {
    if (r.status === 200) { const k = r.clone(); caches.open(KAB).then(c => c.put(e.request, k)); } return r;
  }).catch(() => caches.match(e.request)));
});
