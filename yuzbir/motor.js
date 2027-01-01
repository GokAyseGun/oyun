// 101 kuralları: perlerin okunuşu ve değeri, çift, taş işleme, eldeki en iyi dizilim. Taşlar okeyinkidir (okey/motor.js). Telefon, TV ve sunucu aynı dosyayı kullanır.
(function (g) {
  'use strict';
  const M = g.OKEY, sayi = d => d % 13 + 1, renk = d => d / 13 | 0;
  // Sırayla dizilmiş taşlar per mi? Seri: aynı renkten artan (101'de 13'ten sonra 1 gelmez). Grup: aynı sayıdan ayrı renkler. Okey durduğu yerin sayısıdır; iki türlü okunabiliyorsa değeri büyük olan geçerlidir
  function oku(L, ok) {
    const n = L.length; if (n < 3) return null; const D = L.map(t => M.degeri(t, ok)), i0 = D.findIndex(d => d >= 0); if (i0 < 0) return null; const G = D.filter(d => d >= 0), s = sayi(D[i0]), c = renk(D[i0]), b = s - i0; let R = null;
    if (b > 0 && b + n - 1 < 14 && D.every((d, i) => d < 0 || renk(d) === c && sayi(d) === b + i)) R = { t: 's', c, b, n, p: n * b + n * (n - 1) / 2 };
    if (n < 5 && G.every(d => sayi(d) === s) && new Set(G.map(renk)).size === G.length && (!R || n * s > R.p)) R = { t: 'g', s, n, rn: G.map(renk), p: n * s }; return R;
  }
  const ciftMi = (L, ok) => { if (L.length !== 2) return false; const [a, b] = L.map(t => M.degeri(t, ok)); return a < 0 || b < 0 || a === b; };
  const deger = (t, ok) => { const d = M.degeri(t, ok); return d < 0 ? 101 : sayi(d); }, toplam = (H, ok) => H.reduce((a, t) => a + deger(t, ok), 0);
  // Taş bu pere işlenir mi: 'sol', 'sag' ya da boş. Çiftlere taş işlenmez. Okey, yer varsa her pere gider
  function yeri(p, t, ok) {
    if (p.c) return ''; const q = oku(p.L, ok), d = M.degeri(t, ok); if (!q) return ''; if (q.t === 'g') return q.n < 4 && (d < 0 || sayi(d) === q.s && !q.rn.includes(renk(d))) ? 'sag' : ''; if (d < 0) return q.b + q.n < 14 ? 'sag' : q.b > 1 ? 'sol' : '';
    if (renk(d) !== q.c) return ''; return sayi(d) === q.b + q.n ? 'sag' : sayi(d) === q.b - 1 ? 'sol' : '';
  }
  const yerler = (mas, t, ok) => mas.map((p, i) => yeri(p, t, ok) ? i : -1).filter(i => i >= 0), ekle = (p, t, y) => ({ ...p, L: y === 'sol' ? [t, ...p.L] : [...p.L, t] });

  const PER = M.PER.filter(p => !p.s || p.k[0] % 13 + p.n < 14), IC = Array.from({ length: 52 }, () => []); PER.forEach((p, i) => { p.p = p.k.reduce((a, k) => a + sayi(k), 0); p.k.forEach(k => IC[k].push(i)); }); IC.forEach(L => L.sort((a, b) => PER[b].p - PER[a].p));
  // Değeri en büyük dizilim: birbirine karışmayan perler. Okeyler eksik taşın yerine geçer. hesap: 'puan' ya da 'tas' (en çok taş)
  function enIyi(H, ok, hesap) {
    const { c, j: J } = M.say(H, ok), v = new Float64Array(52); let R = 0; for (let k = 0; k < 52; k++) { v[k] = hesap === 'tas' ? 20 + sayi(k) * .01 : sayi(k); R += c[k] * v[k]; } let en = -1, sc = [], dg = 0; const Y = [], jv = hesap === 'tas' ? 20 : 0;
    const ara = (i, u, kal, j) => {
      while (i < 52 && !c[i]) i++; if (u > en) { en = u; sc = Y.slice(); } if (i === 52 || u + kal + j * (jv || 13) <= en || ++dg > 24000) return;
      for (const a of IC[i]) { const p = PER[a]; let y = 0, al = 0, m = 0; for (let q = 0; q < p.n; q++) { const k = p.k[q]; if (c[k]) { al += v[k]; m |= 1 << q; } else y++; } if (y > j) continue; for (let q = 0; q < p.n; q++) if (m >> q & 1) c[p.k[q]]--; Y.push([a, m]); ara(i, u + (jv ? al + y * jv : p.p) - y * .01, kal - al, j - y); Y.pop(); for (let q = 0; q < p.n; q++) if (m >> q & 1) c[p.k[q]]++; }
      c[i]--; ara(i, u, kal - v[i], j); c[i]++;
    }; ara(0, 0, R, J);
    const E = H.slice(), cek = d => E.splice(E.findIndex(t => M.degeri(t, ok) === d), 1)[0], per = sc.map(([a, m]) => PER[a].k.map((k, q) => cek(m >> q & 1 ? k : -1))); return { p: per.reduce((t, L) => t + oku(L, ok).p, 0), per, tek: E };
  }
  function ciftler(H, ok) { const { c } = M.say(H, ok), E = H.slice(), cek = d => E.splice(E.findIndex(t => M.degeri(t, ok) === d), 1)[0], per = []; for (let k = 0; k < 52; k++) if (c[k] > 1) per.push([cek(k), cek(k)]); const J = E.filter(t => M.degeri(t, ok) < 0), tk = E.filter(t => M.degeri(t, ok) >= 0).sort((a, b) => deger(b, ok) - deger(a, ok)); while (J.length && tk.length) per.push([tk.shift(), J.shift()]); return { per, tek: tk.concat(J) }; }
  // Yan yana duran taşları perlere böler: ıstakada aralık bırakmak gerekmez
  function bol(L, ok, cift) { const n = L.length, D = Array(n + 1).fill(null); D[0] = { p: 0, k: -1, g: 0 }; for (let i = 1; i <= n; i++) { D[i] = { p: D[i - 1].p, k: i - 1, g: 0 }; for (let b = cift ? 2 : 3; b <= (cift ? 2 : 13) && b <= i; b++) { const P = L.slice(i - b, i), q = cift ? ciftMi(P, ok) ? { p: 1 } : null : oku(P, ok); if (q && D[i - b].p + q.p > D[i].p) D[i] = { p: D[i - b].p + q.p, k: i - b, g: 1 }; } } const R = []; for (let i = n; i > 0; i = D[i].k) if (D[i].g) R.unshift([D[i].k, i]); return { p: D[n].p, ar: R }; }
  // Eli dizer: perler (ya da çiftler), sonra birbirine yakın tek taşlar
  function diz(H, ok, cift) {
    if (cift) { const q = ciftler(H.filter(t => M.degeri(t, ok) >= 0), ok), J = H.filter(t => M.degeri(t, ok) < 0); return { ob: q.per, tek: q.tek.sort((a, b) => M.degeri(a, ok) - M.degeri(b, ok)).concat(J) }; } const q = enIyi(H, ok), E = q.tek.slice(), ob = q.per.sort((a, b) => b.length - a.length);
    const d = t => M.degeri(t, ok), yak = (a, b) => d(a) >= 0 && d(b) >= 0 && (renk(d(a)) === renk(d(b)) ? Math.abs(d(a) - d(b)) < 3 && d(a) !== d(b) : sayi(d(a)) === sayi(d(b))); E.sort((a, b) => (d(a) < 0 ? 99 : d(a)) - (d(b) < 0 ? 99 : d(b))); const iki = [], tek = []; while (E.length) { const a = E.shift(), i = E.findIndex(b => yak(a, b)); if (i < 0) tek.push(a); else iki.push([a, E.splice(i, 1)[0]]); } return { ob: ob.concat(iki), tek };
  }
  // İşlek taş uyarısı açıkken atılamayan taş: masadaki pere işlenebilen. Son taş her zaman atılır; eli açılmamış oyuncunun bütün taşları işlekse de atılır ki oyun kilitlenmesin
  const atilmaz = (H, mas, t, ok, acti) => H.length > 1 && yerler(mas, t, ok).length > 0 && (!!acti || H.some(x => !yerler(mas, x, ok).length)), uyarVar = A => !!A.cz && A.uy !== 0;
  // Elden masaya işlenebilecek taşların en iyisi: [[taş, per], ...] sırayla. Değeri en büyük takım aranır, atmaya bir taş kalır. koru: dokunulmayacak taşlar (elde per olanlar), sol: soldan alınan, mutlaka kullanılacak taş
  // Okey elde tutulur; ancak işlenince el bitiyorsa ya da orta tükenmek üzereyse (kal) o da gider
  function hepsi(H, mas, ok, o = {}) {
    const koru = new Set(o.koru || []), jk = t => M.okeyMi(t, ok), L = H.filter(t => !jk(t) && !koru.has(t)), J = H.filter(t => jk(t) && !koru.has(t)); let en = { p: 0, y: [], m: mas }, dg = 0; const gor = new Set();
    const ara = (K, m, y, p) => { if (p > en.p) en = { p, y, m }; if (y.length >= H.length - 1 || ++dg > 1200) return; for (const t of K) for (const i of yerler(m, t, ok)) { const y2 = [...y, [t, i]], a = y2.map(q => q.join()).sort().join(' '); if (gor.has(a)) continue; gor.add(a); ara(K.filter(x => x !== t), m.map((q, x) => x === i ? ekle(q, t, yeri(q, t, ok)) : q), y2, p + deger(t, ok) + 1 + (t === o.sol ? 900 : 0)); } }; ara(L, mas, [], 0);
    let { y, m } = en; if (J.length && (H.length - y.length - J.length < 2 || o.kal !== undefined && o.kal < 6 || J.includes(o.sol))) for (const t of J) { if (y.length >= H.length - 1) break; const i = yerler(m, t, ok)[0]; if (i === undefined) break; y = [...y, [t, i]]; const q = i; m = m.map((z, x) => x === q ? ekle(z, t, yeri(z, t, ok)) : z); } return y;
  }
  g.YUZBIR = { oku, ciftMi, deger, toplam, yeri, yerler, ekle, hepsi, atilmaz, uyarVar, enIyi, ciftler, bol, diz };
})(typeof globalThis !== 'undefined' ? globalThis : window);
