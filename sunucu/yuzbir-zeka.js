// 101'de bilgisayar oyuncu: soldan alma, açma, işleme ve atma kararları. Yalnız kendi elini ve masada açık olanı bilir.
(function (g) {
  'use strict';
  const M = g.OKEY, Y = g.YUZBIR, r = Math.random, sayi = d => d % 13 + 1, renk = d => d / 13 | 0;
  function kalan(S, H) { const k = new Int8Array(52).fill(2), cik = t => { const d = M.degeri(t, S.ok); if (d >= 0) k[d]--; }; H.forEach(cik); cik(S.gos); S.at.forEach(L => L.forEach(cik)); S.mas.forEach(p => p.L.forEach(cik)); return k; }
  // Açılacak perler; atmaya en az bir taş kalır
  function kes(per, H, serbest) { const n = per.reduce((a, L) => a + L.length, 0); if (n < H.length) return per; if (!serbest) return per.slice(0, -1); const i = per.findIndex(L => L.length > 3); return i >= 0 ? per.map((L, x) => x === i ? L.slice(1) : L) : per.slice(0, -1); }
  function ac(S, y) {
    const H = S.H[y], a = S.ac[y]; if (a === 2) { const q = kes(Y.ciftler(H, S.ok).per, H); return q.length ? { c: 1, per: q } : null; }
    const q = Y.enIyi(H, S.ok), per = kes(q.per, H, 1), p = per.reduce((t, L) => t + (Y.oku(L, S.ok) || { p: -999 }).p, 0); if (a === 1) return per.length ? { c: 0, per } : null; if (p >= S.en) return { c: 0, per };
    const c = kes(Y.ciftler(H, S.ok).per, H); return c.length >= S.cen ? { c: 1, per: c } : null;
  }
  // Bir sonraki işlenecek taş. Okey en sona kalır: son taş olarak atılırsa iki kat sayılır, ama taşlar biterken elde tutulmaz
  function isle(S, y, t0) { const H = S.H[y]; if (!S.ac[y] || H.length < 2) return null; const o = t => M.okeyMi(t, S.ok) ? 1 : 0, L = t0 === undefined ? H.slice().sort((a, b) => o(a) - o(b) || Y.deger(b, S.ok) - Y.deger(a, S.ok)) : [t0]; for (const t of L) { if (o(t) && H.length > 2 && S.D.length > 5) continue; const m = Y.yerler(S.mas, t, S.ok); if (m.length) return { t, m: m[0] }; } return null; }
  // Soldaki taş ancak o turda kullanılabiliyorsa alınır
  function cek(S, y, sev) {
    const A = S.at[(y + 3) % 4], t = A[A.length - 1], a = S.ac[y]; if (t === undefined || r() < (sev === 1 ? .35 : sev === 2 ? .1 : 0)) return 0; const H = S.H[y].concat(t); if (M.okeyMi(t, S.ok)) return ac({ ...S, H: S.H.map((h, i) => i === y ? H : h) }, y) && !a ? 1 : 0;
    if (a && Y.yerler(S.mas, t, S.ok).length) return 1; const q = ac({ ...S, H: S.H.map((h, i) => i === y ? H : h) }, y); return q && q.per.some(L => L.includes(t)) ? 1 : 0;
  }
  const islek = (S, t) => S.mas.length > 0 && Y.yerler(S.mas, t, S.ok).length > 0;
  function at(S, y, sev, ceza) {
    const H = S.H[y]; if (H.length === 1) return H[0]; const ok = S.ok, kal = kalan(S, H); let L = H.filter(t => !M.okeyMi(t, ok)); if (!L.length) return H[0]; if (ceza) { const q = L.filter(t => !islek(S, t)); if (q.length) L = q; }
    if (sev === 1 && r() < .18) return L[Math.floor(r() * L.length)]; const a = S.ac[y], son = S.D.length < 9, C = Y.ciftler(H.filter(t => !M.okeyMi(t, ok)), ok), q = Y.enIyi(H, ok), J = H.filter(t => M.okeyMi(t, ok)).length, cift = a === 2 || !a && C.per.length + J >= 4 && (q.p < 62 || C.per.length + J >= S.cen);
    const per = new Set((cift ? C.per : q.per).flat()), bosta = L.filter(t => !per.has(t)), D = bosta.length ? bosta : L, c = new Int8Array(52); H.forEach(t => { const d = M.degeri(t, ok); if (d >= 0) c[d]++; });
    const puan = t => { const d = M.degeri(t, ok), s = sayi(d), r0 = renk(d); if (cift) return kal[d] * 3 - s * .1 + r() * .5; let w = 0; for (let x = 0; x < 4; x++) if (x !== r0 && c[x * 13 + s - 1]) for (let z = 0; z < 4; z++) if (z !== r0 && z !== x) w += kal[z * 13 + s - 1]; for (const v of [-2, -1, 1, 2]) { const n = s + v; if (n < 1 || n > 13 || !c[r0 * 13 + n - 1]) continue; if (Math.abs(v) === 2) w += kal[r0 * 13 + s + v / 2 - 1] * 1.1; else { if (n + v > 0 && n + v < 14) w += kal[r0 * 13 + n + v - 1]; if (s - v > 0 && s - v < 14) w += kal[r0 * 13 + s - v - 1]; } }
      // Açmadan önce büyük sayılar değerlidir, açtıktan sonra elde kalırsa yazar
      return (a ? w * 1.6 - s * (son ? 1.6 : .8) : w * (.6 + s * .09) + s * .12) + r() * (sev > 2 ? .05 : sev === 2 ? 1.6 : 5); };
    const R = D.map(t => [t, puan(t)]).sort((p, q) => p[1] - q[1]); if (sev < 3 || cift) return R[0][0];
    // Zor: en iyi adaylar için bir sonraki çekişte elin ne olacağı hesaplanır
    let en = null; for (const [t] of R.slice(0, 6)) { const G = H.filter(x => x !== t); let v = 0, n = 0; for (let k = 0; k < 52; k++) { if (kal[k] < 1) continue; const q = Y.enIyi(G.concat(k === ok ? 104 : k * 2), ok); v += kal[k] * (a ? -Y.toplam(q.tek, ok) : q.p + (q.p >= S.en ? 130 : 0)); n += kal[k]; } v /= n; if (!en || v > en.v) en = { v, t }; } return en.t;
  }
  g.YUZBIR_ZEKA = { cek, ac, isle, at, islek };
})(globalThis);
