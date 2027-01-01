// Tavlanın kuralları. Telefon, TV ve sunucu aynı dosyayı kullanır; burada zar atılmaz, yalnız hamleler hesaplanır.
// Dizilim: [kişi0, kişi1], her biri 26 hane: 1–24 kendi gözünden (1–6 evi), 25 kırık taşlar, 0 toplanan taşlar. Rakibin h hanesi bende 25−h'dir.
(function (g) {
  'use strict';
  const kur = () => { const a = Array(26).fill(0); a[24] = 2; a[13] = 5; a[8] = 3; a[6] = 5; return [a, a.slice()]; };
  const kop = P => [P[0].slice(), P[1].slice()];
  const sayi = a => { let t = 0; for (let i = 1; i < 26; i++) t += i * a[i]; return t; };
  const enGeri = a => { let i = 25; while (i > 0 && !a[i]) i--; return i; };
  // Tek taşı oynatır. Kırdıysa true
  function oyna(P, k, f, t) { const a = P[k], b = P[1 - k]; a[f]--; a[t]++; if (t > 0 && b[25 - t] === 1) { b[25 - t] = 0; b[25]++; return true; } return false; }
  // z zarıyla f hanesinden nereye gidilir; gidilemezse −1. vur: bu elde kendi evinde kırılan haneler (vur-kaç yasağı)
  function hedef(P, k, f, z, vur) {
    const a = P[k]; if (!a[f] || a[25] && f !== 25) return -1; if (vur && a[f] < 2 && vur.indexOf(f) >= 0) return -1; const t = f - z;
    if (t > 0) return P[1 - k][25 - t] > 1 ? -1 : t; const e = enGeri(a); if (e > 6) return -1; return t === 0 || e === f ? 0 : -1;
  }
  const vurEk = (vur, t, v) => vur && v && t <= 6 ? vur.concat(t) : vur;
  const anah = (P, n, vur) => P[0].join() + '|' + P[1].join() + '|' + n + '|' + (vur ? vur.join() : '');
  // Kalan zarlarla en çok kaç zar oynanabilir
  function derin(P, k, zl, vur, M) {
    if (!zl.length) return 0; const c = anah(P, zl.join(), vur); if (M.has(c)) return M.get(c); let en = 0;
    for (let i = 0; i < zl.length && en < zl.length; i++) { if (i && zl[i] === zl[i - 1]) continue; const r = zl.slice(0, i).concat(zl.slice(i + 1));
      for (let f = 25; f > 0 && en < zl.length; f--) { const t = hedef(P, k, f, zl[i], vur); if (t < 0) continue; const Q = kop(P), v = oyna(Q, k, f, t); en = Math.max(en, 1 + derin(Q, k, r, vurEk(vur, t, v), M)); } }
    M.set(c, en); return en;
  }
  const zarlar = z => z[0] === z[1] ? [z[0], z[0], z[0], z[0]] : [Math.max(z[0], z[1]), Math.min(z[0], z[1])];
  // El: bir atışın oynanışı. L oynanan taşlar [f, t, zar, kırdı mı]. Kural: oynanabilen en çok zar oynanır, tek zar oynanacaksa büyüğü
  function el(P, k, z, vk) {
    const M = new Map(), B = kop(P), Z = zarlar(z), top = derin(B, k, Z, vk ? [] : null, M); let L = [];
    const durum = () => { const Q = kop(B); let zl = Z.slice(), vur = vk ? [] : null; for (const [f, t, d] of L) { const v = oyna(Q, k, f, t); vur = vurEk(vur, t, v); zl.splice(zl.indexOf(d), 1); } return { P: Q, zl, vur }; };
    function sonraki() {
      const { P: Q, zl, vur } = durum(), R = []; if (L.length >= top) return R;
      for (let i = 0; i < zl.length; i++) { if (i && zl[i] === zl[i - 1]) continue; const r = zl.slice(0, i).concat(zl.slice(i + 1)); for (let f = 25; f > 0; f--) { const t = hedef(Q, k, f, zl[i], vur); if (t < 0) continue; const N = kop(Q), v = oyna(N, k, f, t); if (L.length + 1 + derin(N, k, r, vurEk(vur, t, v), M) === top) R.push([f, t, zl[i], v ? 1 : 0]); } }
      if (top === 1 && Z.length === 2) { const b = R.filter(h => h[2] === Z[0]); if (b.length) return b; } return R;
    }
    // Bir taşın gidebileceği bütün yerler, birkaç zarı art arda kullanarak: { hedef: [hamleler] }
    function yollar(f) { const Y = {}, sakla = L; const git = (h, yol) => { L = sakla.concat(yol); for (const m of sonraki()) if (m[0] === h) { const y = yol.concat([m]); if (!Y[m[1]] || Y[m[1]].length > y.length || Y[m[1]].length === y.length && !Y[m[1]].some(q => q[3]) && y.some(q => q[3])) Y[m[1]] = y; if (m[1] > 0 && y.length < 4) git(m[1], y); } L = sakla; }; git(f, []); L = sakla; return Y; }
    return { top, L: () => L, P: () => durum().P, zl: () => durum().zl, sonraki, yollar, ekle(m) { const h = sonraki().find(x => x[0] === m[0] && x[1] === m[1] && (m[2] === undefined || x[2] === m[2])); if (!h) return null; L = L.concat([h]); return h; }, geri() { const h = L[L.length - 1]; L = L.slice(0, -1); return h; }, sifirla() { L = []; }, tamam: () => L.length === top, kur(x) { L = []; return x.every(m => this.ekle(m)); } };
  }
  // Bilgisayar için: bir atışla varılabilen bütün farklı dizilimler ve birer yolu
  function hepsi(P, k, z, vk) {
    const Z = zarlar(z), G = new Map(); let top = 0;
    const git = (Q, zl, vur, yol, son) => {
      let n = 0; for (let i = 0; i < zl.length; i++) { if (i && zl[i] === zl[i - 1]) continue; const r = zl.slice(0, i).concat(zl.slice(i + 1)); for (let f = zl.length < 4 && Z.length === 4 && !vur ? son : 25; f > 0; f--) { const t = hedef(Q, k, f, zl[i], vur); if (t < 0) continue; n++; const N = kop(Q), v = oyna(N, k, f, t); git(N, r, vurEk(vur, t, v), yol.concat([[f, t, zl[i], v ? 1 : 0]]), f); } }
      if (!n || !zl.length) { const u = yol.length; if (u < top) return; if (u > top) { top = u; G.clear(); } const c = Q[0].join() + '|' + Q[1].join(); if (!G.has(c)) G.set(c, { P: Q, L: yol }); }
    };
    const gor = new Set(), git0 = git; void git0; void gor; git(kop(P), Z, vk ? [] : null, [], 25); let R = [...G.values()];
    if (top === 1 && Z.length === 2) { const b = R.filter(x => x.L[0][2] === Z[0]); if (b.length) R = b; } return top ? R : [];
  }
  const bitti = (P, k) => P[k][0] === 15;
  // Kaybeden hiç taş toplamadıysa mars
  const mars = (P, k) => P[1 - k][0] === 0;
  // Zarların kahvehane adları: büyük zar önce
  const AD = { 11: 'Hep yek', 21: 'İki bir', 22: 'Dubara', 31: 'Se yek', 32: 'Seba-i dü', 33: 'Düse', 41: 'Cihar-ı yek', 42: 'Cihar-ı dü', 43: 'Cihar-ı se', 44: 'Dört cihar', 51: 'Penc-i yek', 52: 'Penc-i dü', 53: 'Penc-ü se', 54: 'Cihar-ü penc', 55: 'Dübeş', 61: 'Şeş-i yek', 62: 'Şeş-i dü', 63: 'Şeş-ü se', 64: 'Şeş cihar', 65: 'Şeş beş', 66: 'Düşeş' };
  const zarNo = z => Math.max(z[0], z[1]) * 10 + Math.min(z[0], z[1]), zarAd = z => AD[zarNo(z)];
  g.TAVLA = { kur, kop, sayi, enGeri, oyna, hedef, el, hepsi, bitti, mars, zarAd, zarNo, zarlar };
})(typeof globalThis !== 'undefined' ? globalThis : window);
