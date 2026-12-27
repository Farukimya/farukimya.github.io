'use strict';
// Öğretmen Köşesi şifresi. Dosyalar sunucuda şifrelidir (.og); anahtar paroladan türetilir ve yalnız bu cihazda saklanır.
const Ogretmen = (() => {
  const AD = 'ogrAnahtar';
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), hex = u => [...u].map(x => x.toString(16).padStart(2, '0')).join('');
  async function cozAnahtarla(h, b){
    const k = await crypto.subtle.importKey('raw', Uint8Array.from(h.match(/../g), x => parseInt(x, 16)), 'AES-GCM', false, ['decrypt']);
    return crypto.subtle.decrypt({name: 'AES-GCM', iv: b.slice(0, 12)}, k, b.slice(12));
  }
  const acik = () => /^[0-9a-f]{64}$/.test(localStorage.getItem(AD) || '');
  // Parola doğruysa anahtarı saklar ve true döndürür. Büyük/küçük harf ayrımı yoktur.
  async function dene(parola, ayar){
    const temel = await crypto.subtle.importKey('raw', new TextEncoder().encode(parola.trim().toLowerCase()), 'PBKDF2', false, ['deriveBits']);
    const h = hex(new Uint8Array(await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: b64(ayar.tuz), iterations: ayar.tur}, temel, 256)));
    try { await cozAnahtarla(h, b64(ayar.kontrol)); } catch { return false; }
    localStorage.setItem(AD, h); return true;
  }
  const coz = b => cozAnahtarla(localStorage.getItem(AD), b);
  const kilitle = () => localStorage.removeItem(AD);
  // Şifreli dosyayı çözüp indirir.
  async function indir(yol){
    const r = await fetch(yol, {cache: 'no-cache'}); if(!r.ok) throw new Error(r.status);
    const ad = yol.split('/').pop().replace(/\.og$/, ''), tur = ad.endsWith('.docx') ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/pdf';
    const u = URL.createObjectURL(new Blob([await coz(await r.arrayBuffer())], {type: tur})), a = document.createElement('a');
    a.href = u; a.download = ad; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  }
  return {acik, dene, coz, kilitle, indir};
})();
