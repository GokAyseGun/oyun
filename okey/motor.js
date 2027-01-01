// Okey kuralları: taşlar, per denetimi, çift, el dizme ve ele kaç taş kaldığı. Telefon, TV ve sunucu aynı dosyayı kullanır.
// Taş numarası 0–105: 0–103 her taştan iki tane (numara / 2 = çeşit), 104 ve 105 sahte okey. Çeşit = renk * 13 + sayı - 1. Renkler: kırmızı, sarı, mavi, siyah.
(function (g) {
  'use strict';
  const cesit = t => t >> 1, RENK = ['Kırmızı', 'Sarı', 'Mavi', 'Siyah'], tas = t => t > 103 ? { s: 1 } : { c: cesit(t) / 13 | 0, n: cesit(t) % 13 + 1 };
  // Göstergenin bir fazlası okeydir, 13'ten sonra 1 gelir
  const okeyi = gos => { const k = cesit(gos); return k % 13 === 12 ? k - 12 : k + 1; };
  const okeyMi = (t, ok) => t < 104 && cesit(t) === ok, degeri = (t, ok) => t > 103 ? ok : cesit(t) === ok ? -1 : cesit(t);
  const ad = (t, ok) => t > 103 ? 'Sahte okey' : okeyMi(t, ok) ? 'Okey' : `${RENK[tas(t).c]} ${tas(t).n}`;

  // Bütün perler: aynı renkten sıralı 3, 4, 5 taş (12-13-1 olur, 13-1-2 olmaz) ve aynı sayıdan ayrı renkte 3, 4 taş. Daha uzun seri bunlara bölünür
  const PER = [], ICEREN = Array.from({ length: 52 }, () => []); const per = (k, s) => { PER.push({ k, s, n: k.length }); k.forEach(x => ICEREN[x].push(PER.length - 1)); };
  for (let b = 3; b < 6; b++) for (let c = 0; c < 4; c++) for (let n = 0; n + b <= 14; n++) per(Array.from({ length: b }, (_, i) => c * 13 + (n + i) % 13), 1);
  for (let n = 0; n < 13; n++) { per([0, 1, 2, 3].map(c => c * 13 + n), 0); for (let y = 0; y < 4; y++) per([0, 1, 2, 3].filter(c => c !== y).map(c => c * 13 + n), 0); }
  // Büyük perler önce denenir
  ICEREN.forEach(L => L.sort((a, b) => PER[b].n - PER[a].n));
  const say = (L, ok) => { const c = new Uint8Array(52); let j = 0; for (const t of L) { const d = degeri(t, ok); if (d < 0) j++; else c[d]++; } return { c, j }; };

  // 14 taş biter mi? Bitiyorsa perleri (ya da çiftleri) taş numaralarıyla verir
  function bitis(L, ok) {
    if (L.length !== 14) return null; const { c, j } = say(L, ok); return seriBitis(L, ok, c, j) || ciftBitis(L, ok, c, j);
  }
  function seriBitis(L, ok, c, J) {
    const Y = []; let n = 0; const bul = (bas, j) => {
      if (++n > 60000) return false; while (bas < 52 && !c[bas]) bas++; if (bas === 52) { if (!j) return true; let k = j; for (const q of Y) { const p = PER[q.p]; while (k && (p.s ? p.n + q.ek < 13 : p.n + q.ek < 4)) { q.ek++; k--; } } if (!k) return true; Y.forEach(q => { q.ek = 0; }); return false; }
      for (const p of ICEREN[bas]) { const K = PER[p].k; let y = 0; for (const x of K) if (!c[x]) y++; if (y > j) continue; const al = K.map(x => c[x] ? 1 : 0); K.forEach((x, i) => { c[x] -= al[i]; }); Y.push({ p, al, ek: 0 }); if (bul(bas, j - y)) return true; Y.pop(); K.forEach((x, i) => { c[x] += al[i]; }); } return false;
    };
    if (!bul(0, J)) return null; const E = L.slice(), cek = d => { const i = E.findIndex(t => degeri(t, ok) === d); return E.splice(i, 1)[0]; };
    return { cift: 0, per: Y.map(q => { const p = PER[q.p], R = p.k.map((x, i) => q.al[i] ? cek(x) : cek(-1)); let son = p.k[p.n - 1] % 13; for (let i = 0; i < q.ek; i++) { if (!p.s || p.k[0] % 13 + R.length < 13 && son !== 0) { R.push(cek(-1)); son++; } else R.unshift(cek(-1)); } return R; }) };
  }
  function ciftBitis(L, ok, c, J) {
    let tek = 0; for (let i = 0; i < 52; i++) tek += c[i] & 1; if (tek > J) return null; const E = L.slice(), cek = d => E.splice(E.findIndex(t => degeri(t, ok) === d), 1)[0], R = [];
    for (let i = 0; i < 52; i++) { for (let n = c[i]; n > 0; n -= 2) R.push(n > 1 ? [cek(i), cek(i)] : [cek(i), cek(-1)]); } while (E.length) R.push([E.pop(), E.pop()]); return { cift: 1, per: R };
  }

  // alt verilirse yalnız ondan iyisi aranır, bulunmazsa alt döner (hızlı yoklama)
  // Bitişe en yakın dizilim: 14 taş her zaman dört per demektir (4+4+3+3 ya da 5+3+3+3). Elde kaç taşın bu dizilimde yeri olduğunu bulur
  const kova = Array.from({ length: 52 }, () => []);
  function yakin(c0, sec, alt) {
    const c = c0, K = kova; for (let i = 0; i < 52; i++) K[i].length = 0; let top = 0; for (let i = 0; i < 52; i++) top += c[i];
    for (let i = 0; i < PER.length; i++) { const p = PER[i], k = p.k; let var_ = 0; for (let q = 0; q < p.n; q++) if (c[k[q]]) var_++; const y = p.n - var_; if (y > 1 || y && p.n > 3 && (!p.s || !c[k[0]] || !c[k[p.n - 1]])) continue; for (let q = 0; q < p.n; q++) if (c[k[q]]) K[k[q]].push(i); }
    for (let i = 0; i < 52; i++) if (K[i].length > 1) K[i].sort((a, b) => PUAN(b) - PUAN(a)); function PUAN(i) { let v = 0; for (const x of PER[i].k) if (c[x]) v++; return v * 4 + (PER[i].n === v ? 2 : 0) - PER[i].n; }
    let en = alt === undefined ? -1 : alt, sc = []; const Y = []; let dugum = 0;
    const ara = (i, u, k, e, s, kal) => {
      while (i < 52 && !c[i]) i++; if (i === 52 || k === 4) { const v = u + Math.min(4 - k, s + kal); if (v > en) { en = v; if (sec) sc = Y.slice(); } return; } if (u + Math.min(kal + Math.min(4 - k, s), 14 - 3 * k - e) <= en || ++dugum > 9000) return;
      for (const a of K[i]) { const p = PER[a]; if (e + p.n - 3 > 2) continue; let al = 0, m = 0; for (let q = 0; q < p.n; q++) if (c[p.k[q]]) { al++; m |= 1 << q; } if (p.n - al > 1) continue; for (let q = 0; q < p.n; q++) if (m >> q & 1) c[p.k[q]]--; Y.push([a, m]); ara(i, u + al, k + 1, e + p.n - 3, s, kal - al); Y.pop(); for (let q = 0; q < p.n; q++) if (m >> q & 1) c[p.k[q]]++; }
      c[i]--; ara(i, u, k, e, s + 1, kal - 1); c[i]++;
    };
    ara(0, 0, 0, 0, 0, top); return sec ? { o: en, sec: sc } : en;
  }
  const ciftO = c => { let p = 0, s = 0; for (let i = 0; i < 52; i++) { if (c[i] > 1) p++; if (c[i] & 1) s++; } return p > 6 ? 14 : 2 * p + Math.min(7 - p, s); };
  // Bitmesi için değişmesi gereken taş sayısı: seri ve çift ayrı ayrı
  const uzak = (c, j) => [Math.max(0, 14 - j - yakin(c)), Math.max(0, 14 - j - ciftO(c))];

  // Istakadaki bitişik taşlar geçerli bir per mi? (soldan sağa)
  function perMi(L, ok) {
    const n = L.length; if (n < 3) return 0; const D = L.map(t => degeri(t, ok)), G = D.filter(d => d >= 0); if (!G.length) return n < 5 ? 1 : 0; const sy = G[0] % 13; if (n < 5 && G.every(d => d % 13 === sy) && new Set(G.map(d => d / 13 | 0)).size === G.length) return 1;
    const c = G[0] / 13 | 0, i0 = D.findIndex(d => d >= 0); if (!G.every(d => (d / 13 | 0) === c)) return 0; let b = D[i0] % 13 - i0; if (b < 0 && D[i0] % 13 === 0) b = 13 - i0; if (b < 0 || b + n > 14) return 0; return D.every((d, i) => d < 0 || d % 13 === (b + i) % 13) ? 1 : 0;
  }
  // Eli kendiliğinden dizer: öbekler ve tek kalanlar
  function diz(L, ok, cift) {
    const E = L.slice(), cek = d => { const i = E.findIndex(t => degeri(t, ok) === d); return i < 0 ? -1 : E.splice(i, 1)[0]; }, sira = t => { const d = degeri(t, ok); return d < 0 ? 99 : d; }, tek = () => E.slice().sort((a, b) => sira(a) - sira(b)), { c } = say(L, ok);
    if (cift) { const R = []; for (let i = 0; i < 52; i++) if (c[i] > 1) R.push([cek(i), cek(i)]); return { ob: R, tek: tek() }; }
    for (let i = 0; i < L.length; i++) if (L.length === 15 && (i === 0 || L[i] !== L[i - 1])) { const b = bitis(L.filter((_, x) => x !== i), ok); if (b && !b.cift) return { ob: b.per, tek: [L[i]], bit: 1 }; }
    if (L.length === 14) { const b = bitis(L, ok); if (b && !b.cift) return { ob: b.per, tek: [], bit: 1 }; }
    const y = yakin(c, 1), ob = y.sec.map(([a, m]) => PER[a].k.filter((_, q) => m >> q & 1).map(cek)); ob.sort((a, b) => b.length - a.length); return { ob, tek: tek() };
  }
  g.OKEY = { RENK, tas, cesit, okeyi, okeyMi, degeri, ad, say, bitis, yakin, ciftO, uzak, perMi, diz, PER };
})(typeof globalThis !== 'undefined' ? globalThis : window);
