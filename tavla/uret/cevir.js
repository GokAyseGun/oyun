// Öğrenilen ağırlıkları sunucu dosyasına çevirir
const fs=require('fs');const A=JSON.parse(fs.readFileSync(process.argv[2]));const c=L=>{const m=Math.max(...L.map(Math.abs)),b=Buffer.from(Int16Array.from(L.map(x=>Math.round(x/m*32767))).buffer).toString('base64');return [m,b];};const [mw,w]=c(A.W),[mv,v]=c(A.V);
fs.writeFileSync(__dirname+'/../../sunucu/tavla-zeka.js',`// Tavlada bilgisayar oyuncu. Ağırlıklar kendi kendine oynanan oyunlardan öğrenildi; dizilimin kazanma ve mars olasılığını verir.
(function (g) {
  'use strict';
  const M = g.TAVLA, H = ${A.H}, G = 196, coz = (m, s) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return Float64Array.from(new Int16Array(u.buffer), x => x / 32767 * m); };
  const W = coz(${mw}, '${w}'), V = coz(${mv}, '${v}');
  // P dizilimine hamlesini yeni yapan k oyuncusunun gözünden bakar: [kazanır, mars yapar, mars olur]
  function bak(P, k) {
    const h = new Float64Array(H); for (let j = 0; j < H; j++) h[j] = W[G * H + j]; const ek = (i, v) => { const b = i * H; for (let j = 0; j < H; j++) h[j] += W[b + j] * v; };
    for (let s = 0; s < 2; s++) { const a = P[s ? 1 - k : k], o = s * 98; for (let i = 1; i < 25; i++) { const c = a[i]; if (!c) continue; const b = o + (i - 1) * 4; ek(b + (c === 1 ? 0 : 1), 1); if (c >= 3) ek(b + 2, 1); if (c > 3) ek(b + 3, (c - 3) / 2); } if (a[25]) ek(o + 96, a[25] / 2); if (a[0]) ek(o + 97, a[0] / 15); }
    for (let j = 0; j < H; j++) h[j] = 1 / (1 + Math.exp(-h[j])); return [0, 1, 2].map(o => { let t = V[H * 3 + o]; for (let j = 0; j < H; j++) t += h[j] * V[j * 3 + o]; return 1 / (1 + Math.exp(-t)); });
  }
  const puan = (P, k, mars) => { if (M.bitti(P, k)) return mars && M.mars(P, k) ? 2 : 1; const y = bak(P, k); return 2 * y[0] - 1 + (mars ? y[1] - y[2] : 0); };
  // Bir adım ileri: rakibin 21 zarının hepsine vereceği en iyi cevabın ortalaması
  function ileri(P, k, vk, mars) { if (M.bitti(P, k)) return puan(P, k, mars); let t = 0; for (let a = 1; a < 7; a++) for (let b = 1; b <= a; b++) { const L = M.hepsi(P, 1 - k, [a, b], vk); let en = L.length ? -9 : puan(P, 1 - k, mars); for (const x of L) { const d = puan(x.P, 1 - k, mars); if (d > en) en = d; } t -= en * (a === b ? 1 : 2); } return t / 36; }
  // sev 1 kolay: sık sık ikinci, üçüncü hamleyi seçer. 2 orta: ilk bakışta en iyisi. 3 zor: rakibin cevabını da hesaplar
  function sec(P, k, z, vk, sev, mars) {
    const L = M.hepsi(P, k, z, vk).map(x => ({ ...x, d: puan(x.P, k, mars) })).sort((a, b) => b.d - a.d); if (!L.length) return []; if (sev === 1) { L.forEach(x => { x.d += (Math.random() + Math.random() - 1) * .55; }); L.sort((a, b) => b.d - a.d); }
    else if (sev > 2 && L.length > 1) { const Y = L.slice(0, 6).filter(x => x.d > L[0].d - .16); if (Y.length > 1) { Y.forEach(x => { x.e = ileri(x.P, k, vk, mars); }); Y.sort((a, b) => b.e - a.e); return Y[0].L; } } return L[0].L;
  }
  // Sırası gelen k'nin durumu, rakibin yeni oynadığı dizilimden okunur
  const sans = (P, k) => 1 - bak(P, 1 - k)[0];
  const katla = (P, k) => { const s = sans(P, k); return s > .70 && s < .87; }, alir = (P, k, mars) => { const y = bak(P, k); return y[0] > .235 + (mars ? Math.max(0, y[2] - .2) * .4 : 0); };
  g.TAVLA_ZEKA = { bak, puan, sec, sans, katla, alir };
})(typeof globalThis !== 'undefined' ? globalThis : window);
`);console.log('tamam',fs.statSync(__dirname+'/../../sunucu/tavla-zeka.js').size);
