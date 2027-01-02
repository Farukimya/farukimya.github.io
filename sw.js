const KAB = 'farukimya-v166';
const DOSYA = 'farukimya-dosya2';   // açılan dosyalar; sürüm değişince silinmez
const KABUK = ['./', 'index.html', 'cihaz.js', 'icerik.json', 'bilim.json', 'haber.json', 'manifest.webmanifest', 'ikon/amblem192.png', 'ikon/amblem512.png', 'ikon/amblem_yazili.png', 'ikon/soz.svg?2', 'ikon/slogan.svg', 'animasyon/tepkime_hizi.html', 'animasyon/elementler.html', 'animasyon/dengeye_ulasma.html', 'animasyon/kimyasal_denge.html', 'animasyon/gaz_yasalari.html', 'animasyon/cinko_bakir_pili.html', 'animasyon/titrasyon.html', 'animasyon/cozunurluk.html', 'animasyon/molekul_sekli.html', 'animasyon/bag_turleri.html', 'animasyon/sinirlayici_bilesen.html', 'animasyon/tepkime_enerji.html', 'animasyon/elektroliz.html', 'animasyon/periyodik_ozellikler.html', 'animasyon/sivilar.html', 'animasyon/yuzey_gerilimi.html', 'animasyon/cozunme_etkilesim.html', 'oku.html', 'ogretmen.js', 'coz.html', 'test/11-ortalama-hiz.json', 'test/9-periyodik-ozellikler.json', 'test/10-tepkime-turleri.json', 'test/9-periyodik-yer-iyon.json', 'gunluk.json', 'test/9-kimyasal-baglar.json', 'test/ayt-elektroliz.json', 'test/11-hiz-faktorleri.json', 'test/tyt-kimya-bilimi.json', 'test/10-mol-stokiyometri.json', 'gizlilik.html', 'telif.html', 'tanitim.html', 'tanitim/metal_orguleri.png', 'lib/pdf.min.js', 'lib/pdf.worker.min.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(KAB).then(c => c.addAll(KABUK))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== KAB && k !== DOSYA).map(k => caches.delete(k)))));
  self.clients.claim();
});
// İçerik ve sayfa: önce ağ (yeni yazılı hemen görünsün), çevrimdışıysa önbellek. PDF'ler açıldıkça önbelleğe girer.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || /\.mp4$/.test(e.request.url)) return; // video önbelleğe alınmaz
  // Sayfa ve liste her açılışta sunucudan sorulur; PDF'ler normal önbellekle gelir.
  const taze = e.request.mode === 'navigate' || /\.json$/.test(e.request.url);
  e.respondWith((taze ? fetch(e.request.url, {cache: 'no-cache'}) : fetch(e.request)).then(r => {
    if (r.status === 200) { const k = r.clone(); caches.open(/\/dosya\//.test(e.request.url) ? DOSYA : KAB).then(c => c.put(e.request, k)); } return r;
  }).catch(() => caches.match(e.request)));
});
