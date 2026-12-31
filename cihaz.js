// Farklı cihaz sayımı (31.12.2026): site bir cihazda ilk açıldığında bir kez cihaz/telefon ya da cihaz/bilgisayar kaydı düşer.
// Cihaza yalnız "sayıldı" işareti yazılır; kimlik üretilmez, gönderilmez.
(() => {
  try {
    if (location.hostname !== 'farukimya.github.io' || navigator.onLine === false || localStorage.getItem('cihazSayildi')) return;
    const u = navigator.userAgent, tel = /Android|iPhone|iPad|iPod|Mobile/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1);
    const yol = 'cihaz/' + (tel ? 'telefon' : 'bilgisayar');
    localStorage.setItem('cihazSayildi', '1');
    fetch('https://farukimya.goatcounter.com/count?' + new URLSearchParams({p: yol, t: 'Yeni cihaz: ' + (tel ? 'telefon ya da tablet' : 'bilgisayar'), e: 'true', s: screen.width, rnd: Math.random().toString(36).slice(2)}), {method: 'POST', mode: 'no-cors', keepalive: true})
      .catch(() => localStorage.removeItem('cihazSayildi')); // gönderilemezse sonraki girişte yeniden denenir
  } catch {}
})();
