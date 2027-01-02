// İzbe Köy'ün gecesi: kim nereye gitti, kapılar çalınınca ne oldu, yolda kim kimi gördü, sabah eşiklerde ne kaldı, meydana konan sözler nerede çelişiyor.
// Buradaki her şey gizlidir. Yayına yalnız çalınan kapılar (cal), aralanan perdeler (per), sabah işaretleri (isr), meydana konan sözler (idd) ve çelişkiler (cel) çıkar.
// S.cik: kişinin seçtiği yer ('ev', 'ces', 'kah', 'mez' ya da ev numarası), S.nr: gerçekte bulunduğu yer, S.fn: feneri yanıyor mu, S.kl: o gecelik kılığı, S.gel: gece yarısı başına gelen, S.tp: buna verdiği karşılık, S.def: gece defteri
(function (g) {
  'use strict';
  const X = g.KOY, D = g.KOY_SOZ, Z = g.KOY_ZEKA, YER = ['ces', 'kah', 'mez'], FEN = ['sifaci', 'jandarma', 'bekci'], sagL = S => S.K.map((k, n) => n).filter(n => S.K[n].sag), ev = Number.isInteger;
  const yeni = () => ({ cik: {}, nr: {}, fn: {}, kl: {}, gel: {}, tp: {}, cal: [], per: [], def: {}, di: 0, idd: [], cel: [], isr: [], si: -1, sih: 2, yz: null, yzs: [], yzd: 0, ku: [], kuh: {} });
  // Şifacı, Jandarma ve Bekçi gücünü kullanınca o eve kendi gider; gücü ziyaretinin içindedir
  const gucle = (S, n) => FEN.includes(S.K[n].rol) && ev(S.sec[n]) && S.sec[n] >= 0 && S.sec[n] !== n;
  function nere(S, n) { if (S.zn === n) return 'mah'; if (gucle(S, n)) return S.sec[n]; const c = S.cik[n]; return ev(c) && c !== n && S.K[c] && S.K[c].sag ? c : YER.includes(c) ? c : 'ev'; }
  const TEP = { k: ['ac', 'bak', 'acma'], y: ['sel', 'sak', 'tak'], n: ['bak', 'din', 'don'], e: ['pen', 'din', 'uyu'] };

  // Gece yarısı: kapılar çalınır, yoldakiler karşılaşır. G: gecenin güçleri (gidis). Herkese tek olay düşer
  function kur(S, G) {
    const A = sagL(S), P = {}, GY = {}, havuz = []; S.nr = {}; S.fn = {}; S.kl = {}; S.gel = {}; S.tp = {}; S.per = [];
    Z.kar(A).forEach((n, i) => { S.kl[n] = i % 6; }); A.forEach(n => { S.nr[n] = nere(S, n); S.fn[n] = gucle(S, n) || Z.rnd() < .66 ? 1 : 0; }); const bek = n => S.K[n].rol === 'bekci' && gucle(S, n);
    A.forEach(n => { const h = S.nr[n]; if (ev(h) && !bek(n)) (P[h] = P[h] || []).push(n); }); ['korsak', 'basan'].forEach(r => G.hep(r).forEach(([n, h]) => { if (h !== S.zn) (GY[h] = GY[h] || []).push(n); })); if (G.can && G.can[1] !== S.zn) (GY[G.can[1]] = GY[G.can[1]] || []).push(G.can[0]);
    S.cal = Z.kar([...new Set(Object.keys(P).concat(Object.keys(GY)).map(Number))]);
    A.forEach(n => {
      const evde = S.nr[n] === 'ev', m = evde ? P[n] || [] : [], gy = (GY[n] || []).filter(k => evde || !(G.can && G.can[0] === k)); if (S.nr[n] === 'mah') S.gel[n] = { t: 'm' }; else if (m.length || gy.length) S.gel[n] = { t: 'k', m, gy, ...(evde ? {} : { dn: 1 }) }; else if (evde) S.gel[n] = { t: 'e' }; else if (bek(n)) S.gel[n] = { t: 'n' }; else havuz.push(n);
    });
    const esle = (a, b) => { S.gel[a] = { t: 'y', o: b }; S.gel[b] = { t: 'y', o: a }; }; let L = havuz; ['ces', 'mez'].forEach(y => { const Q = Z.kar(L.filter(n => S.nr[n] === y)); while (Q.length > 1) { const a = Q.pop(), b = Q.pop(); esle(a, b); L = L.filter(n => n !== a && n !== b); } });
    L = Z.kar(L); while (L.length) { const a = L.pop(); if (L.length && Z.rnd() < .75) esle(a, L.pop()); else S.gel[a] = { t: 'n' }; }
  }

  // Sonuçlar: herkesin gece defterine yalnız kendi gördüğü yazılır. hab(n, söz): kart olmayan haber
  function coz(S, G, hab) {
    const A = sagL(S), ad = n => S.K[n].ad, tp = (n, v) => { const t = S.gel[n] && S.gel[n].t, x = S.tp[n]; return t && TEP[t] && TEP[t].includes(x) ? x : v; };
    const ek = (n, k, h, v, o) => { const L = S.def[n] = S.def[n] || []; if (L.some(c => c.g === S.tur && c.k === k && c.h === h && c.v === v)) return; L.push({ id: S.di = (S.di || 0) + 1, g: S.tur, k, ...(h === undefined ? {} : { h }), ...(v === undefined ? {} : { v }), ...(o || {}) }); };
    // m yüzü seçilerek görüldü; yeri belliyse yeriyle yazılır
    const gordum = (n, m, yerli) => { const y = S.nr[m]; ek(n, yerli && YER.includes(y) ? { ces: 'gcs', kah: 'gkh', mez: 'gmz' }[y] : 'gor', m); }, secemedi = (n, m, o) => ek(n, 'kil', undefined, S.kl[m], o);
    const gezen = A.filter(n => S.nr[n] !== 'ev' && S.nr[n] !== 'mah').map(n => [n, S.fn[n]]); G.V.forEach(([k]) => { if (!gezen.some(q => q[0] === k)) gezen.push([k, 0]); });
    const bak = n => { const Q = Z.kar(gezen.filter(q => q[0] !== n && S.nr[n] !== q[0])); if (!Q.length) return hab(n, 'Uzun uzun baktın. Yoldan kimse geçmedi.'); const [m, f] = Q[0]; if (f) gordum(n, m); else secemedi(n, m); }, din = n => { const Q = S.cal.filter(h => h !== n && S.nr[n] !== h); if (Q.length) ek(n, 'kap', Z.sec(Q)); else hab(n, 'Kulak kesildin. Köyde çıt yoktu.'); };
    A.forEach(n => {
      const q = S.gel[n] || { t: 'e' }, y = S.nr[n];
      if (y === 'mah') return ek(n, 'mhz');
      // gidilen yer
      if (YER.includes(y)) { ek(n, y); if (y === 'kah') Z.kar(A.filter(m => m !== n && S.nr[m] === 'kah')).slice(0, 2).forEach(m => ek(n, 'gkh', m)); if (y === 'mez') { const b = G.V.find(z => S.K[z[0]].rol === 'buyucu' && z[0] !== n); if (b) { hab(n, 'Mezarlıkta bir karaltı toprağı eşeliyordu. Seni görmedi.', 'kotu'); secemedi(n, b[0]); } } }
      else if (ev(y)) { if (S.K[n].rol === 'bekci' && gucle(S, n)) A.filter(m => m !== n && S.nr[m] === y).forEach(m => gordum(n, m)); else ek(n, S.nr[y] !== 'ev' ? 'gyo' : tp(y, 'acma') === 'ac' ? 'gac' : 'gse', y); }
      // kapı
      if (q.t === 'k') {
        const c = tp(n, 'acma'); if (c === 'acma') ek(n, 'cal'); q.m.forEach(m => { if (c === 'ac') ek(n, 'gel', m); else if (c === 'bak') { if (S.fn[m]) ek(n, 'gla', m); else secemedi(n, m); } });
        if (q.gy.length) { if (c === 'ac') ek(n, 'bos'); else if (c === 'bak') { secemedi(n, q.gy[0], { gy: 1 }); hab(n, 'Gece yarısı kapında fenersiz biri dikildi. Ayakları geriye bakıyordu.', 'kotu'); } }
      }
      if (y === 'ev' && !(S.def[n] || []).some(c => c.g === S.tur && ['gel', 'gla'].includes(c.k))) ek(n, 'ev');
      // ev içi, yalnız yol
      if (q.t === 'e') { const c = tp(n, 'uyu'); if (c === 'pen') { S.per.push(n); bak(n); } else if (c === 'din') din(n); }
      if (q.t === 'n') { const c = tp(n, 'don'); if (c === 'bak') bak(n); else if (c === 'din') din(n); }
      // karşılaşma
      if (q.t === 'y') {
        const o = q.o, a = tp(n, 'sak'), b = tp(o, 'sak'), ay = S.nr[o] === y || a === 'tak'; if (a === 'tak' && b === 'sak') { hab(n, 'Peşine düştün ama karanlıkta izini kaybettin.'); if (S.fn[o]) gordum(n, o, ay); else secemedi(n, o); }
        else if (a === 'sel' && b === 'sak') { hab(n, 'Selam verdin. Karşındaki cevap vermeden duvarın arkasına saklandı.'); if (S.fn[o]) gordum(n, o, ay); else secemedi(n, o); }
        else if (a === 'sak' && b === 'sak' && !S.fn[o]) { hab(n, 'İkiniz de saklandınız, kimse ses etmedi.'); secemedi(n, o); } else { if (a === 'sel' && b === 'sel') hab(n, `${ad(o)} ile selamlaştınız, iki çift laf ettiniz.`, 'iyi'); gordum(n, o, ay); }
        if (b === 'tak') hab(n, a === 'sak' ? 'Arkandan ayak sesi geldi. Saklandın, geçip gitti.' : `${ad(o)} bir süre arkandan yürüdü.`, 'kotu');
      }
    });
  }

  // Karabasan ile Karakorşak kapı açılmadıysa eli boş döner. Ölüm buna bakmaz: açmak öldürmez, açmamak korumaz
  const engel = (S, h, rol) => { const q = S.gel[h]; if (!q || q.t !== 'k') return false; const c = S.tp[h]; return rol === 'basan' ? c === 'bak' || c === 'acma' : c === 'acma'; };

  // Sabah köyde görülenler: [ev, ne]. ayak: kapısı çalınmış, kapi: açık kalmış, fener: yolda sönmüş, ters: ters ayak izi (gerçek ya da cinlerin oyunu)
  function isaretle(S, G, kal) {
    const L = [], sag = n => S.K[n] && S.K[n].sag; S.cal.forEach(h => L.push([h, 'ayak'])); const K_ = S.cal.filter(h => sag(h) && S.gel[h] && S.gel[h].t === 'k' && S.gel[h].gy.length && S.tp[h] === 'ac'); if (K_.length) L.push([Z.sec(K_), 'kapi']);
    const F = sagL(S).filter(n => S.nr[n] !== 'ev' && S.nr[n] !== 'mah' && !S.fn[n] && !S.iz.some(q => q[0] === 'c' && q[1] === n)); if (F.length && Z.rnd() < .5) L.push([Z.sec(F), 'fener']);
    if (S.si >= 0 && sag(S.si)) { L.push([S.si, 'ters']); S.sih--; kal(`Cinler sahte ters ayak izi bıraktı: ${S.K[S.si].ad}`); } else if (G.can && sag(G.can[0]) && Z.rnd() < .3) { L.push([G.can[0], 'ters']); kal(`Eşiğinde gerçek ters ayak izi kaldı: ${S.K[G.can[0]].ad}`); } S.si = -1; S.isr = L;
  }

  /* ---------- meydana konan sözler ---------- */
  const dogru = (S, n, c) => (S.def[n] || []).some(q => q.g === S.tur && q.k === c.k && (c.h === undefined || q.h === c.h) && (c.k !== 'kil' || q.v === c.v));
  // Söz konur; eskileriyle çelişiyorsa çelişki yazılır. Döner: { q: söz, y: yeni çelişkiler }
  function koy(S, n, c, simdi) {
    if (S.idd.some(q => q.g === S.tur && q.n === n && q.k === c.k && q.h === c.h && q.v === c.v)) return null; const q = { id: S.idd.length + 1, n, k: c.k, ...(c.h === undefined ? {} : { h: c.h }), ...(c.v === undefined ? {} : { v: c.v }), g: S.tur, an: simdi, d: dogru(S, n, c) ? 1 : 0 }, y = [];
    S.idd.forEach(e => { if (e.g !== S.tur) return; const k = D.celisir(n, q, e.n, e); if (k < 0) return; const a = Math.min(n, e.n), b = Math.max(n, e.n); if (S.cel.some(x => x.g === S.tur && x.a === a && x.b === b) || y.some(x => x.a === a && x.b === b)) return; y.push({ a, b, k, g: S.tur, n: S.idd.length }); }); S.idd.push(q); S.cel.push(...y); return { q, y };
  }
  g.KOY_YOL = { yeni, gucle, nere, kur, coz, engel, isaretle, koy, dogru, TEP, YER };
})(globalThis);
