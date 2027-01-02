// İzbe Köy'ün bilgisayar köylüleri. Hile yapmazlar: yalnız kendi rollerinin bildiğini (bl), meydanda söyleneni (id, ri) ve açıklanan rolleri kullanırlar.
// K[n].zi: kişiye özel sezgi, K[n].bl: gece öğrendikleri, K[n].nt: gizli pusulaların bıraktığı kuşku, S.id: iddialar [{n,h,k:'s'|'t',z,r,nd,g}], S.ri: kim hangi rolüm dedi
// S.og: geçmiş sürgünler, S.iz: bu gecenin gölgeleri, S.izL: bütün gölgeler, S.nd: gölgesi görünenin gerçek sebebi, S.dg: gece kim ne diye seslendi, S.gd: cevap bekleyen sorular, S.sy: günün konuşma defteri, S.niy: kim kime oy vereceğini söyledi
// Konuşmayı konu() yürütür: o an en çok söylenmesi gereken sözü, onu söylemesi en doğal köylüye verir. Sözler koy/soz.js'ten kurulur: { m: yazı, s: okunacak ses parçaları, id, h }
(function (g) {
  'use strict';
  const X = g.KOY, D = g.KOY_SOZ, M = D.M, tr = s => String(s).toLocaleLowerCase('tr'), taraf = k => X.B[k.rol].t, sagL = S => S.K.map((k, n) => n).filter(n => S.K[n].sag), say = (L, x) => L.filter(y => y === x).length;
  const ADLAR = D.ADLAR;
  const UNVAN = ['dayı', 'teyze', 'usta', 'nine', 'abla', 'gelin', 'hala', 'amca', 'kaptan', 'çoban', 'bakkal', 'demirci', 'terzi'];
  const rnd = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; }, sec = L => L[Math.floor(rnd() * L.length)], kar = L => { const a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ad = (S, n) => S.K[n].ad, enb = (L, f) => { let e = null, v = -1e9; L.forEach(x => { const p = f(x); if (p > v) { v = p; e = x; } }); return e; };
  const rolAd = { muhtar: 'Muhtarım', sifaci: 'Şifacıyım', bekci: 'Bekçiyim', jandarma: 'Jandarmayım', aga: 'Ağayım', avci: 'Avcıyım', falci: 'Falcıyım', kahveci: 'Kahveciyim', koylu: 'Köylüyüm' };

  /* ---------- şüphe ---------- */
  const De = S => (id, ...K) => ({ ...D.de(n => ad(S, n), id, ...K), id, ...(Number.isInteger(K[0]) ? { h: K[0] } : {}), ...(M[id] || {}) });
  // Rolüm dediği şey olabilir mi: '' olur, 'yok' köyde öyle rol yok, 'olu' o rolün sahibi ölü çıktı, 'cok' iki kişi birden sahipleniyor
  function rolDur(S, h) { const r = S.ri[h]; if (!r) return ''; const a = say(S.rl, r); if (!a) return 'yok'; const o = S.K.filter((q, m) => m !== h && !q.sag && q.rol === r).length; if (o >= a) return 'olu'; return o + S.K.filter((q, m) => m !== h && q.sag && S.ri[m] === r).length >= a ? 'cok' : ''; }
  // Gece "evdeyim" diye seslenip evinden çıkan
  const celis = (S, h) => !!(S.dg[h] && S.dg[h].g === S.tur && S.dg[h].k === 'gs_ev' && (S.iz || []).some(q => q[0] === 'c' && q[1] === h));
  function puan(S, n) {
    const k = S.K[n], v = taraf(k) === 'v', A = sagL(S).filter(m => m !== n), P = {}, es = m => v && taraf(S.K[m]) === 'v', NT = k.nt || {};
    const celiski = h => { const r = S.ri[h]; if (!r) return 0; if (k.rol === r && say(S.rl, r) === 1) return 10; return { '': -.6, yok: 4, olu: 6, cok: 2.2 }[rolDur(S, h)]; };
    A.forEach(h => { P[h] = (k.zi[h] || 0) + (k.bl[h] || 0) + Math.max(-1.6, Math.min(1.6, NT[h] || 0)) + celiski(h) - (S.K[h].mh ? 9 : 0) + (celis(S, h) ? 1.2 : 0) + (S.ss[h] || 0) * .25; S.og.forEach(o => { if (o.t === 'k' && o.su.includes(h)) P[h] += .5; if (o.t === 'v') { if (o.su.includes(h)) P[h] -= .9; if (o.sz.includes(h)) P[h] += 1.1; } }); });
    // Fenersiz çıkan ağır, fenerli çıkan hafif kuşku; kabul edilen açıklama yarıya indirir
    const IZ = {}; S.izL.forEach(q => { if (q.y === 'c' && P[q.e] !== undefined) IZ[q.e] = (IZ[q.e] || 0) + (q.f ? .2 : .8) * (q.g === S.tur ? 1 : .7) * ((S.sb[q.e] || {})[q.g] === 'i' ? .5 : 1); }); for (const h in IZ) P[h] += Math.min(2, IZ[h]);
    const P0 = { ...P }; S.id.forEach(q => {
      if (q.n === n || q.r && k.rol !== 'falci') return; const m = S.K[q.n]; let w; if (q.h === n) { if (q.k === 's' && m.sag && taraf(k) === 'k' && P[q.n] !== undefined) P[q.n] += q.nd === 'jan' ? 9 : q.z ? .25 : 1.2; return; } if (P[q.h] === undefined) return;
      // Gölgeyi herkes gördü, onu dile getirmek yeni kanıt değildir
      const ort = ['iz', 'ev', 'oy', 'sz', 'kat', 'yal', 'sus', 'vs', 'cel', 'is'].includes(q.nd);
      if (!m.sag) { const t = taraf(m); w = t === 'k' ? q.z ? ort ? .2 : .6 : ['jandarma', 'bekci'].includes(m.rol) ? 6 : 2 : t === 'v' ? -1.4 : .2; } else { const b = ['jan', 'bek'].includes(q.nd) && !q.z; w = (b ? rolDur(S, q.n) ? .9 : 2.4 : ort ? .15 : q.z ? .3 : 1) * Math.max(0, Math.min(1.2, 1 - (P0[q.n] || 0) / 6)); }
      P[q.h] += q.k === 's' ? w : -w * .8;
    });
    if (S.niy[n] !== undefined && P[S.niy[n]] !== undefined) P[S.niy[n]] += .5;
    // Meydana konan sözler: çelişen iki kişiden biri yalancı. Kendi gördüğüne ters düşen söz daha ağırdır. Birbirini doğrulayanlar hafifler
    const art = (h, v) => { if (P[h] !== undefined) P[h] += v; }, BU = (S.idd || []).filter(q => q.g === S.tur), B_ = ((S.def || {})[n] || []).filter(c => c.g === S.tur); (S.cel || []).filter(c => c.g === S.tur).forEach(c => { if (c.a === c.b) return art(c.a, 1); if (c.a !== n && c.b !== n) { art(c.a, .4); art(c.b, .4); } });
    const YL = new Set(); BU.forEach(q => { if (q.n !== n && !YL.has(q.n) && B_.some(c => D.celisir(n, c, q.n, q) >= 0)) { YL.add(q.n); art(q.n, 1.1); } if (q.k === 'gac' && BU.some(x => x.k === 'gel' && x.n === q.h && x.h === q.n)) { art(q.n, -.25); art(q.h, -.25); } });
    // Kapısında ya da yolda gördüğü kılık, evinden çıkan gölgeyle aynıysa onu tanır
    B_.forEach(c => { if (c.k === 'kil') (S.iz || []).forEach(q => { if (q[0] === 'c' && q[3] === c.v) art(q[1], c.gy ? 2.2 : .5); }); });
    (S.isr || []).forEach(q => { if (q[1] === 'ters') art(q[0], .8); if (q[1] === 'kapi') art(q[0], -.6); }); (S.yzs || []).filter(q => q.g === S.tur).forEach(q => { if (q.oa !== q.ob) art(q.oa > q.ob ? q.b : q.a, .5); });
    A.forEach(h => { if (es(h)) P[h] = -30; }); return P;
  }
  const enSup = (S, n) => { const P = puan(S, n), A = Object.keys(P).map(Number); return [enb(A, h => P[h]), P]; };

  /* ---------- gece ---------- */
  // q: isi() sonucu. İnsan cin bir ev seçtiyse bilgisayar eşi ona uyar
  function geceSec(S, n, q) {
    const k = S.K[n], P = puan(S, n), H = q.h || [], A = sagL(S), insan = A.filter(m => !S.K[m].bot), is_ = k.is_ && k.is_.g === S.tur ? k.is_ : null, ist = (c, h) => is_ && is_.c === c && is_.o === h ? 2.6 * is_.w : 0;
    if (q.t === 'tutsak') return 'bekle'; if (q.t === 'mahzen') return q.can && P[S.zn] >= 4.5 - Math.max(0, S.tur - 5) * .6 ? 'oldur' : 'birak'; if (q.t === 'muska') return rnd() < (is_ && is_.c === 'uyar' ? .95 : .5) ? 'tak' : 'takma'; if (!H.length) return -1; const r = h => P[h] + rnd() * .8;
    if (q.t === 'gez') return -1; const degerli = h => S.K[h].mh ? 4 : { jandarma: 3.5, sifaci: 3, bekci: 2.5, aga: 2.5, kahveci: 2.5, falci: 2, avci: 1.5 }[(taraf(k) === 'v' && S.vb[h]) || S.ri[h]] || 0;
    // tek başına oynayan kişi ilk cinayette seçilmez, oyunun tadına varsın
    const koru = h => S.tur < 3 && insan.length === 1 && insan[0] === h && S.K.filter(x => !x.bot).length === 1, av = h => degerli(h) * .8 - P[h] * .35 + S.id.filter(y => y.n === h && y.k === 's' && !y.z && taraf(S.K[y.h]) === 'v').length * 1.5 + rnd() * 2.2 - (koru(h) ? 50 : 0);
    if (['karakon', 'cin'].includes(k.rol)) { const e = A.find(m => !S.K[m].bot && taraf(S.K[m]) === 'v' && H.includes(S.sec[m]) && ['karakon', 'cin'].includes(S.K[m].rol)); return e !== undefined ? S.sec[e] : enb(H, av); }
    if (k.rol === 'buyucu') return enb(H, av); if (k.rol === 'jandarma') return enb(H, h => (k.bl[h] ? -20 : 0) + r(h) + ist('bak', h)); if (k.rol === 'sifaci') return enb(H, h => degerli(h) - P[h] * .5 + (h === n ? 1 + (is_ && is_.c === 'uyar' ? 2.5 : 0) : 0) + rnd() * 2 + ist('koru', h)); if (k.rol === 'bekci') return enb(H, h => degerli(h) * .7 + rnd() * 2.4 + ist('bak', h) + ist('koru', h));
    if (k.rol === 'kahveci') return enb(H, h => P[h] + (S.izL.some(x => x.y === 'c' && x.e === h && !x.f) ? .6 : 0) + rnd() * 1.2); if (k.rol === 'avci') { const h = enb(H, x => P[x]); return P[h] >= 4 ? h : -1; } if (k.rol === 'korsak') return enb(H, h => (k.bl[h] !== undefined ? -20 : 0) + rnd()); if (k.rol === 'basan') return enb(H, h => degerli(h) + rnd() * 2); return enb(H, r);
  }
  /* ---------- akşam ve gece yarısı ---------- */
  // Nereye: çoğu dışarı çıkar. Misafirliğe ya merak ettiğine ya güvendiğine gider; cin de kalabalığa karışır
  function nereye(S, n) { const k = S.K[n], H = sagL(S).filter(m => m !== n), x = rnd(); if (x < (k.rol === 'deli' ? .1 : .3)) return 'ev'; if (x < .66 && H.length) { const P = puan(S, n), y = rnd() < .5 ? 1 : -.4; return enb(H, h => P[h] * y * .5 + rnd() * 2.2); } return x < .79 ? 'ces' : x < .92 ? 'kah' : 'mez'; }
  function tepki(S, n, e) { const v = taraf(S.K[n]) === 'v', x = rnd(); if (e.t === 'k') return x < (v ? .55 : .42) ? 'ac' : x < .75 ? 'bak' : 'acma'; if (e.t === 'y') return v ? x < .45 ? 'sel' : x < .85 ? 'sak' : 'tak' : x < .4 ? 'sel' : x < .65 ? 'sak' : 'tak'; if (e.t === 'n') return x < .55 ? 'bak' : x < .9 ? 'din' : 'don'; return x < .45 ? 'pen' : x < .9 ? 'din' : 'uyu'; }
  // Cinlerin sahte ters ayak izi: şüphesi büyümeye hazır bir masumun eşiğine
  function sahte(S, n) { if (rnd() > .4) return -1; const P = puan(S, n); return enb(sagL(S).filter(m => m !== n && taraf(S.K[m]) !== 'v' && !S.K[m].mh), m => P[m] * .5 + rnd() * 1.5); }
  const kartSoz = (S, c) => { const de = De(S), z = c.k === 'kil' ? { ...D.bir(de('kt_kil'), de('kl_' + c.v)), id: 'kt_kil' } : c.h === undefined ? de('kt_' + c.k) : de('kt_' + c.k, c.h); return { ...z, cv: 'iz', kt: c.k === 'kil' ? { k: 'kil', v: c.v } : { k: c.k, ...(c.h === undefined ? {} : { h: c.h }) } }; };
  const koydu = (S, n, c) => S.idd.some(q => q.g === S.tur && q.n === n && q.k === c.k && q.h === c.h && q.v === c.v), defim = (S, n) => ((S.def || {})[n] || []).filter(c => c.g === S.tur), YERK = ['ev', 'ces', 'kah', 'mez', 'mhz', 'gac', 'gyo', 'gse', 'gel', 'gla'];
  // Kendi gecesini anlatan gerçek kartı
  const yerim = (S, n) => defim(S, n).find(c => YERK.includes(c.k));
  // Yalancının uydurduğu: köyden birini dışarıda görmüş ya da evde bulamamış gibi yapar. Günde bir kez kurar
  function uydur(S, n) { const k = S.K[n]; if (k.uy && k.uy.g === S.tur) return k.uy.c; const P = puan(S, n), h = enb(sagL(S).filter(m => m !== n && taraf(S.K[m]) !== 'v' && !S.K[m].mh), m => P[m] + rnd() * 1.5), c = rnd() < .5 && h !== null ? { k: Z_(['gor', 'gyo', 'gmz']), h } : null; k.uy = { g: S.tur, c }; return c; }
  const Z_ = L => L[Math.floor(rnd() * L.length)];

  /* ---------- vasiyet ---------- */
  // Son nefeste yazılır: yalnız o an köyde olanlar, kanıtıyla. rl: söyleyeceği rol (insan isterse başkasını seçer)
  function vasiyet(S, n, rl) {
    const k = S.K[n], de = De(S), t = taraf(k), P = [], top = () => D.bir(...P); if (!k.bot || t === 'k') {
      const r = rl || (t === 'k' ? k.rol : yalanRol(S, n) || 'koylu'); P.push(de('rl_' + r)); const H = (S.hb[n] || []).filter(h => h.v && S.K[h.v.h] && S.K[h.v.h].sag && ['s', 't'].includes(h.v.k)), G = {}; H.forEach(h => { G[h.v.h] = h; }); const L = Object.values(G).sort((a, b) => (a.v.k === 't') - (b.v.k === 't') || b.g - a.g).slice(0, 3);
      if (r === k.rol) L.forEach(h => { if (k.rol === 'bekci') return P.push(de('v_b', h.v.h)); P.push(de(h.v.k === 't' ? 'v_t' : 'v_s', h.v.h)); if (h.g < 9) P.push(de('vg' + h.g)); });
      if (P.length < 2 && k.rol === 'kahveci' && r === k.rol) { const h = (S.hb[n] || []).filter(x => x.v && x.v.k === 'tuttu' && x.bos && S.K[x.v.h].sag).pop(); if (h) P.push(de('v_k', h.v.h)); }
      if (P.length < 2) { const [b, q] = enSup(S, n); if (b !== null && q[b] > .9) { P.push(de('v_su', b)); P.push(de(S.izL.some(x => x.y === 'c' && x.e === b && !x.f) ? 'vr_iz' : S.og.some(o => o.t === 'k' && o.su.includes(b)) ? 'vr_oy' : 'vr_ic')); } else P.push(de('v_y')); } return top();
    }
    if (k.rol === 'deli') return top(P.push(de('v_de'))); if (k.rol === 'buyucu') return top(P.push(de('v_bu'))); if (k.rol === 'kacak') return top(P.push(de('v_ka'))); if (k.rol === 'kanli') return top(P.push(S.K[k.hs].sag ? de('v_kn', k.hs) : de('v_y')));
    // Giden cin yerine göre tehdit eder ya da bir masumu kendinden gösterir
    const es = sagL(S).filter(m => m !== n && taraf(S.K[m]) === 'v').length, [b] = enSup(S, n); P.push(de(!es ? 'v_c3' : b !== null && rnd() < .45 ? 'v_c2' : 'v_c1', b)); return top();
  }
  // Yalancının rolü: köyde olan, sahibi çıkmamış, ölmemiş bir rol. Uygunu yoksa söylemez
  function yalanRol(S, n) { const k = S.K[n], bos = r => say(S.rl, r) > S.K.filter((q, m) => m !== n && (q.sag ? S.ri[m] === r : q.rol === r)).length; if (S.ri[n]) return S.ri[n]; if (k.yr && bos(k.yr)) return k.yr; const L = [...new Set(S.rl)].filter(r => X.B[r].t === 'k' && !['muhtar', 'jandarma'].includes(r) && bos(r)); return k.yr = L.length ? L.includes('koylu') && rnd() < .5 ? 'koylu' : sec(L) : null; }

  /* ---------- meydan ---------- */
  // Aynı söz iki gün içinde kimsenin ağzından bir daha çıkmaz
  const taze = (S, L, zor) => { const A = [].concat(L).filter(id => !(S.sy.T[id] > S.tur - 2)); return A.length ? sec(A) : zor ? enb([].concat(L), id => -S.sy.T[id] + rnd() * .5) : null; };
  const konustu = (S, h) => (S.sy.c[h] || 0) > 0, rolSoz = (S, n, r, once) => ({ ...D.bir(...(once ? [De(S)(once)] : []), De(S)('rl_' + r)), id: 'rl_' + r, cv: 'rol', rol: r });
  // Bir kişiden şüphelenmenin dile gelecek sebepleri, ağırdan hafife
  function neden(S, n, h) {
    const L = [], r = rolDur(S, h), iz = S.iz.some(q => q[0] === 'c' && q[1] === h && !q[2]), fr = S.iz.some(q => q[0] === 'c' && q[1] === h && q[2]), o = S.og[S.og.length - 1]; if (r === 'yok') L.push(['yr_r2']); if (r === 'olu') L.push(['yr_r3']); if (celis(S, h)) L.push(['iz_ev']); if (S.izL.filter(q => q.y === 'c' && q.e === h).length > 1) L.push(['iz_cok']); if (iz) L.push(['iz_s1', 'iz_s2', 'sp_k2']); if (o && o.g === S.tur - 1 && o.t === 'v' && o.sz.includes(h)) L.push(['dn_c1']); if (S.og.some(q => q.t === 'k' && q.su.includes(h) && !q.su.includes(n))) L.push(o && o.g === S.tur - 1 ? ['dn_k2', 'sp_o1'] : ['sp_o1']); if (S.id.some(q => q.h === h && q.k === 's' && q.g === S.tur && q.n !== n && S.K[q.n].sag)) L.push(['sp_k1']); if (fr) L.push(['iz_f1', 'iz_f2', 'sp_k2']); if (!konustu(S, h) && S.sy.n > 5 && !S.bag.includes(h)) L.push(['sp_s1']); L.push(['sp_z1', 'sp_z2', 'sp_z3']); return L;
  }
  // Sıradaki söz: { n, z, key }. o.son: gün kapanıyor, yalnız cevaplar, ağır konular ve oy sözleri kalır
  function konu(S, o) {
    const sy = S.sy, A = sagL(S), dil = n => !S.bag.includes(n), B = A.filter(n => S.K[n].bot && dil(n)), de = De(S), C = [], t = S.tur, PU = {}, pn = n => PU[n] || (PU[n] = puan(S, n)), cin = n => taraf(S.K[n]) === 'v', kor = (n, h) => cin(n) && cin(h) || !cin(n) && (S.K[n].bl[h] || 0) <= -4 || S.K[n].rol === 'kahveci' && S.K[n].ks === h;
    const ek = (p, n, key, f) => { if (n === undefined || n === null || n < 0 || !B.includes(n) || key && sy.K.includes(key)) return; C.push([p - (sy.c[n] || 0) * 7 - (sy.son === n ? 26 : 0) + rnd() * 9, n, key, f]); }, her = (p, key, f, su) => B.forEach(n => { if (!su || su(n)) ek(p, n, key, () => f(n)); }), L1 = (L, h) => { const id = taze(S, L); return id ? de(id, h) : null; };
    /* 1. cevap bekleyenler */
    S.gd.forEach(q => {
      const h = q.h; if (!S.K[h].sag) return; if (q.t === 'yargi') { her(74, 'yr' + h, n => { const p = pn(n)[h]; if (q.cv === 'deli') return L1('yr_de'); if (q.jan) return p > 2.6 ? L1('yr_j1', h) : q.jan2 ? null : L1('yr_j2'); if (['son', 'kim', 'oy'].includes(q.cv)) return null; return p < .9 ? L1(['yr_i1', 'yr_i2']) : p > 1.5 ? L1(['yr_k1', 'yr_k2']) : null; }, n => n !== h && !(cin(n) && cin(h)) && S.K[n].rol !== 'deli'); return; }
      if (!dil(h)) return her(88, 'dl' + h, () => L1('yr_d1', h), n => n !== h); if (S.K[h].bot) return ek(210, h, '', () => cevap(S, h, q)); if (q.sb) her(62, 'su' + h, () => L1('yr_s1', h), n => n !== h);
    });
    /* 2. gece öğrenilenler */
    B.forEach(n => {
      const k = S.K[n], H = (S.hb[n] || []).filter(x => x.v && S.K[x.v.h].sag), dedi = (h, kk) => S.id.some(q => q.n === n && q.h === h && q.k === kk && !q.z), suclu = h => S.id.some(q => q.h === h && q.k === 's' && q.g === t && q.n !== n);
      if (k.rol === 'jandarma') { const s = H.filter(x => x.v.k === 's' && !dedi(x.v.h, 's')).pop(); if (s) ek(150, n, 'bl' + n, () => L1(['jan_s1', 'jan_s2'], s.v.h)); H.filter(x => x.v.k === 't' && !dedi(x.v.h, 't')).forEach(x => { if (suclu(x.v.h)) ek(112, n, 't' + x.v.h, () => L1(['jan_t2', 'jan_t1'], x.v.h)); else if (x.g === t && S.ri[n]) ek(56, n, 't' + x.v.h, () => L1('jan_t1', x.v.h)); }); }
      if (k.rol === 'bekci') { const s = H.filter(x => x.v.k === 's' && x.g === t && !dedi(x.v.h, 's')).pop(); if (s) ek(146, n, 'bl' + n, () => L1(['bek_s1', 'bek_s2'], s.v.h)); }
      if (k.rol === 'kahveci' && t > 1) { const u = H.find(x => x.v.k === 'tuttu' && x.g === t); if (u) { if (!S.ol.length) ek(S.sz > 1 ? 104 : 78, n, 'kh', () => L1('kah_s1', u.v.h)); else if (suclu(u.v.h)) ek(96, n, 'kh', () => L1('kah_t1', u.v.h)); } }
      if (k.rol === 'sifaci' && H.some(x => x.v.k === 'kurtardi' && x.g === t)) ek(72, n, 'sf', () => L1('sif_1')); if (k.rol === 'avci' && k.av === t) ek(76, n, 'av', () => L1('avc_1')); if (k.rol === 'muhtar' && k.mh) ek(40, n, 'mu', () => L1('mu_1'));
      if (k.rol === 'falci') { const r = S.id.filter(q => q.r && q.k === 's' && S.K[q.h].sag && !dedi(q.h, 's')).pop(); if (r) ek(82, n, 'fl', () => L1('fal_1', r.h)); }
      if (k.rol === 'deli') { if (S.iz.some(q => q[0] === 'c' && !q[2])) ek(86, n, 'd6', () => L1('del6')); ek(48, n, 'de', () => { const id = taze(S, ['del1', 'del2', 'del3', 'del4', 'del5']); return id && de(id, enb(A.filter(m => m !== n), () => rnd())); }); }
      if (k.rol === 'kanli' && S.K[k.hs].sag && !S.kz.includes(n)) ek(t > 1 ? 90 : 52, n, 'kn', () => L1(S.iz.some(q => q[0] === 'c' && q[1] === k.hs) ? ['kan2'] : ['kan1', 'kan3'], k.hs));
      // Jandarma çıkmadıysa cinlerden biri bir kez onun yerine geçebilir
      if (cin(n) && t > 1 && !S.yj && S.rl.includes('jandarma') && !Object.values(S.ri).includes('jandarma') && !S.K.some(q => !q.sag && q.rol === 'jandarma') && !S.ri[n] && rnd() < .05) { const h = enb(A.filter(m => m !== n && !cin(m) && !S.K[m].mh), m => pn(n)[m] + rnd()); if (h !== null) ek(120, n, 'bl' + n, () => { S.yj = 1; return L1(['jan_s1', 'jan_s2'], h); }); }
      if (k.pm && S.K[k.pm.h === undefined ? n : k.pm.h].sag) { const q = k.pm; ek(70, n, 'ps' + n, () => { k.pm = null; return q.k === 's' ? L1('ps_s1', q.h) : q.k === 't' ? L1('ps_t1', q.h) : L1('ps_1'); }); }
    });
    /* gece defteri: kim nereye gitti, kim kimi gördü */
    const KA = { gyo: 82, gse: 62, gor: 78, gcs: 56, gkh: 40, gmz: 80, bos: 88, cal: 58, kil: 74, kap: 42, gel: 50, gac: 52, gla: 60, ces: 32, kah: 32, mez: 36, ev: 22, mhz: 62 }, kad = S.idd.filter(q => q.g === t && S.K[q.n].bot).length; if (kad < Math.min(6, 2 + B.length * .6)) B.forEach(n => { if (S.idd.some(q => q.g === t && q.n === n)) return; const k = S.K[n], w = cin(n) ? uydur(S, n) : null, gizli_ = ['sifaci', 'jandarma', 'bekci'].includes(k.rol) ? 26 : 0; (w ? [w] : defim(S, n)).forEach(c => { if (koydu(S, n, c) || c.h !== undefined && (!S.K[c.h].sag && c.k !== 'gel' || kor(n, c.h) && !['gac', 'gel'].includes(c.k))) return; const sc = c.h !== undefined && S.id.some(q => q.h === c.h && q.k === 's' && q.g === t); ek(KA[c.k] - gizli_ - kad * 7 + (sc && ['gac', 'gel'].includes(c.k) ? 40 : 0), n, 'kt' + n, () => kartSoz(S, c)); }); });
    S.cel.filter(c => c.g === t).forEach(c => { if (c.a === c.b) { if (S.K[c.a].sag) her(104, 'cl' + c.a + '.' + c.b, () => L1('sp_y1', c.a), n => n !== c.a && !kor(n, c.a)); } else her(112, 'cl' + c.a + '.' + c.b, n => { const h = n === c.a ? c.b : n === c.b ? c.a : pn(n)[c.a] + rnd() > pn(n)[c.b] + rnd() ? c.a : c.b; return S.K[h].sag && !kor(n, h) ? L1(['cel_1', 'cel_2'], h) : null; }); });
    S.isr.forEach(([e, y]) => { if (!S.K[e].sag) return; if (y === 'ters') her(90, 'ist', () => L1('is_t', e), n => n !== e && !kor(n, e)); if (y === 'kapi') her(56, 'isk', () => L1('is_k', e), n => n !== e); });
    if ((S.kug || []).some(q => q.g === t)) her(46, 'kf', () => L1('kf_1'), n => !S.kug.some(q => q.g === t && (q.a === n || q.b === n)));
    /* 3. gece ölenler, dünkü karar, vasiyet */
    if (S.ol.length > 1) her(118, 'cn', () => L1('ol_21')); else if (!S.ol.length) her(t === 1 ? 84 : 98, 'ol', () => L1(t === 1 ? 'ol_03' : ['ol_01', 'ol_02']));
    S.ol.forEach(m => { const k = S.K[m], tr_ = taraf(k); her(S.ol.length > 1 ? 80 : 118, 'ol' + m, n => L1(tr_ === 'v' ? 'ol_c1' : tr_ === 'y' ? 'ol_y1' : ['jandarma', 'bekci', 'falci'].includes(k.rol) ? 'ol_g1' : k.rol === 'sifaci' ? 'ol_s1' : ['muhtar', 'aga'].includes(k.rol) ? 'ol_m1' : ['ol_k1', 'ol_k2'], m), n => !(tr_ === 'v' && S.K[n].rol === 'avci')); });
    const og = S.og[S.og.length - 1]; if (og && og.g === t - 1) { if (og.rol === 'deli') her(94, 'dn', () => L1('dn_d1')); else if (og.t === 'k') her(94, 'dn', n => { const i = og.ilk, s = og.su.filter(h => h !== n && S.K[h].sag && !kor(n, h)); return i !== undefined && i !== n && S.K[i].sag && og.su.includes(i) && !og.su.includes(n) && !kor(n, i) ? L1('dn_k1', i) : s.length && !og.su.includes(n) ? L1('dn_k2', enb(s, h => pn(n)[h])) : L1('dn_k3'); }, n => S.K[n].rol !== 'deli'); else if (og.t === 'v') her(94, 'dn', n => { const s = og.sz.filter(h => h !== n && S.K[h].sag && !kor(n, h)); return s.length && og.su.includes(n) ? L1('dn_c1', enb(s, h => pn(n)[h])) : og.kal ? L1('dn_c2') : null; }); }
    S.id.filter(q => q.vs && !S.K[q.n].sag && !q.z && !q.r && taraf(S.K[q.n]) === 'k' && S.K[q.h].sag && S.K[q.n].cik && (S.ol.includes(q.n) || S.K[q.n].cik.n === 'surgun' && S.K[q.n].cik.g === t - 1)).forEach(q => { if (q.k === 's') her(106, 'vs' + q.h, () => L1(['vs_s1', 'vs_s2'], q.h), n => n !== q.h && !kor(n, q.h)); else if (S.id.some(x => x.h === q.h && x.k === 's' && x.g === t)) her(84, 'vt' + q.h, () => L1('vs_t1', q.h), n => n !== q.h && !S.id.some(x => x.n === n && x.h === q.h && x.k === 's')); });
    /* 4. çelişen roller: rolün gerçek sahibi yalanı bilir */
    A.forEach(h => { if (S.ri[h] && say(S.rl, S.ri[h]) === 1) her(141, 'yl' + h, () => { const z = L1('yr_b1', h); return z && { ...z, rol: S.ri[h] }; }, n => n !== h && S.K[n].rol === S.ri[h]); const r = rolDur(S, h); if (r === 'yok' || r === 'olu') her(132, 'yl' + h, () => L1(r === 'yok' ? 'yr_r2' : 'yr_r3', h), n => n !== h && !kor(n, h)); if (r === 'cok') her(92, 'ck' + S.ri[h], () => L1('yr_r1'), n => S.ri[n] !== S.ri[h]); });
    /* 5. gecenin gölgeleri */
    S.iz.forEach((q, i) => {
      const [y, e, f] = q; if (y === 'm') return her(80, 'izm', () => L1('iz_m1'), n => S.K[n].rol !== 'buyucu'); const sag = S.K[e].sag; if (y === 'c' && sag) { if (celis(S, e)) her(99, 'iz' + e, () => L1('iz_ev', e), n => n !== e && !kor(n, e)); her(f ? 60 : 92, 'iz' + e, () => L1(f ? ['iz_f1', 'iz_f2'] : ['iz_s1', 'iz_s2'], e), n => n !== e && !kor(n, e)); if (sy.K.includes('iz' + e)) her(44, 'ik' + e, n => pn(n)[e] > 1 ? L1('sp_k2', e) : null, n => n !== e && !kor(n, e)); }
      if (y === 'g') { if (sag) her(f ? 50 : 66, 'iz' + e, () => L1(f ? 'iz_g1' : 'iz_g2', e), n => n !== e); else if (S.ol.includes(e)) her(90, 'iz' + e, () => L1('iz_o1', e), n => !(S.K[n].rol === 'bekci')); } if (y === 'b' && sag) her(48, 'iz' + e, () => L1('iz_b1', e), n => n !== e && S.K[n].rol !== 'bekci');
    }); if (S.kv && !Object.values(S.ri).includes('kahveci')) her(54, 'kv', () => L1('iz_k1'), n => S.K[n].rol !== 'kahveci');
    /* 6. gerekçeli şüphe, karşı çıkma, sorular */
    B.forEach(n => { const P = pn(n), b = enb(A.filter(m => m !== n), h => P[h]); if (b === null || S.K[n].rol === 'deli') return; if (P[b] > 1.1 && !S.id.some(q => q.n === n && q.h === b && q.k === 's' && !q.z && q.g === t)) ek(50 + Math.min(18, P[b] * 3), n, 'sp' + b, () => { for (const L of neden(S, n, b)) { const z = L1(L, b); if (z) return z; } return null; }); else if (P[b] > .5) ek(20, n, 'ic' + (sy.ic || 0), () => { if ((sy.ic || 0) > 1) return null; const z = L1(['sp_z1', 'sp_z2', 'sp_z3'], b); if (z) sy.ic = (sy.ic || 0) + 1; return z; });
      const sv = S.id.filter(q => q.k === 's' && q.g === t && q.h !== n && S.K[q.h].sag && q.n !== n && (P[q.h] < -.5 || kor(n, q.h) && rnd() < .2) && q.nd !== 'jan').pop(); if (sv) ek(46, n, 'tt' + sv.h, () => L1(['sp_t1', 'sp_t2'], sv.h)); });
    if (sy.n > 3 && (sy.sr || 0) < 3) { const sor = (p, h, L) => her(p, 'sr' + h, () => { const z = L1(L, h); if (z) sy.sr = (sy.sr || 0) + 1; return z; }, n => n !== h && !kor(n, h)); A.filter(h => !konustu(S, h) && dil(h)).forEach(h => sor(S.K[h].bot ? 34 : 64, h, ['sr_1', 'sr_2'])); A.filter(h => !S.K[h].bot && konustu(S, h)).forEach(h => sor(36, h, S.ri[h] ? ['sr_4', 'sr_2'] : ['sr_4', 'sr_3', 'sr_2'])); A.filter(h => S.K[h].bot && !S.ri[h] && t > 1).forEach(h => sor(24, h, ['sr_3', 'sr_4'])); }
    if (sy.n > 1) her(12, 'bs', () => L1(['bos1', 'bos2', 'bos3', 'bos4', 'bos5', 'bos6']));
    /* 7. oylamadan önce kim kime oy verecek */
    if (o.son) { const e = esik(S); let hic = 1; B.forEach(n => { if (S.niy[n] !== undefined || S.K[n].rol === 'deli' || B.filter(m => S.niy[m] !== undefined).length > 2) return; const P = pn(n), b = enb(A.filter(m => m !== n), h => P[h]); if (b === null || P[b] < e) return; hic = 0; ek(30 + P[b], n, 'oy' + Object.keys(S.niy).length, () => L1(['oy_1', 'oy_2'], b)); }); if (hic && !Object.keys(S.niy).length) her(26, 'oyb', () => L1('oy_3')); }
    C.sort((a, b) => b[0] - a[0]); const esik_ = o.son ? 0 : 16; for (const [p, n, key, f] of C) { if (p < esik_) break; if (o.son && p < 84 && key.slice(0, 2) !== 'oy') continue; const z = f(); if (z) { if (key) sy.K.push(key); return { n, z, key }; } } return null;
  }
  // Suçlanan ya da soru sorulan bilgisayarın cevabı: kendi gecesini bilir, yalancı inandırıcı bir bahane bulur
  function cevap(S, n, q) {
    const k = S.K[n], t = taraf(k), de = De(S), f = (L, h) => de(taze(S, L, 1), h); if (k.rol === 'deli') return { ...f(['cde1', 'cde2']), cv: 'deli' }; const nd = q.nd, sr = q.sr, cik = S.iz.some(x => x[0] === 'c' && x[1] === n), r = t === 'k' ? k.rol : yalanRol(S, n), cok = S.id.filter(x => x.h === n && x.k === 's' && x.g === S.tur).length > 1, rol = once => rolSoz(S, n, r, once), kimS = q.kim !== undefined && q.kim !== n && S.K[q.kim] && S.K[q.kim].sag && !(S.gd || []).some(x => x.h === q.kim) ? q.kim : null;
    // Kendi gecesi: gerçek kartını söyler. Gece yarısı gücüyle gezen köylü işini saklar, cin akşam nerede göründüyse onu, yoksa bir bahane söyler
    const kend = () => { const c = yerim(S, n); return c && !koydu(S, n, c) ? kartSoz(S, c) : de('cv_ce1'); }, sebep = () => { const s = S.nd[n]; if (s === 'kahve') return de('cv_ka'); if (s === 'is') { if (t === 'k') return cok && r ? rol('cv_rol') : f(['cv_isi', 'cv_sak']); const c = yerim(S, n); return c && c.k !== 'ev' ? kend() : S.idd.some(q => q.g === S.tur && q.n === n) ? f(['cv_ce1', 'cv_if1']) : kartSoz(S, { k: Z_(['ces', 'kah', 'ev']) }); } return kend(); };
    if (nd === 'cel') return f(t === 'k' ? ['cv_ce1', 'cv_ce2'] : ['cv_ce1', 'cv_ce2', 'cv_if1']); if (nd === 'is') return f(['cv_is', 'cv_if1']);
    if (sr === 'rol') { if (S.ri[n]) return de('cv_son'); if (!r || ['jandarma', 'sifaci', 'bekci', 'kahveci', 'muhtar'].includes(r) && rnd() < .65) return de('cv_sak'); return rol('cv_rol'); }
    if (sr === 'kim') { const [b, P] = enSup(S, n); return b !== null && P[b] > .5 ? de('cv_kim', b) : de('cv_bil'); } if (sr === 'gir') { const c = defim(S, n).find(x => ['gel', 'gla', 'bos', 'cal'].includes(x.k) && !koydu(S, n, x)); return c && (t === 'k' || c.k === 'gel') ? kartSoz(S, c) : f(['cv_gi1', 'cv_gi2']); } if (sr === 'sus' || nd === 'sus') return cik || rnd() < .6 ? sebep() : f(['cv_sus']); if (sr === 'gece') return sebep();
    if (nd === 'iz') return sebep(); if (nd === 'ev') return S.nd[n] && rnd() < .7 ? de('cv_bas') : sebep(); if (nd === 'oy') return de('cv_oy'); if (nd === 'sz') return de('cv_sz');
    if (nd === 'jan') return k.rol === 'jandarma' ? { ...de('cv_jy2', q.kim), z: 0, nd: 'yal' } : t === 'v' && kimS !== null && !S.yj && !S.K.some(x => !x.sag && x.rol === 'jandarma') && rnd() < .35 ? de('cv_jy2', q.kim) : r && t === 'k' && !S.ri[n] ? rol(taze(S, ['cv_if1', 'cv_if2'], 1)) : de('cv_jy1');
    if (nd === 'bek') { if (k.rol === 'sifaci') return rol('cv_rol'); if (t !== 'k' && !S.ri[n] && say(S.rl, 'sifaci') > S.K.filter((x, m) => m !== n && (x.sag ? S.ri[m] === 'sifaci' : x.rol === 'sifaci')).length) { k.yr = 'sifaci'; return rolSoz(S, n, 'sifaci', 'cv_rol'); } return f(['cv_if1', 'cv_if2']); }
    if (r && !S.ri[n] && (cok || r === 'koylu') && rnd() < .7) return rol(taze(S, ['cv_if1', 'cv_if2'], 1)); return kimS !== null && rnd() < .35 ? f(['cv_sen'], kimS) : f(['cv_if1', 'cv_if2']);
  }
  // Sanığın son sözü: rolü, elindeki bilgi, suçlandığı şeye cevap
  function savun(S, n) {
    const k = S.K[n], t = taraf(k), de = De(S); if (k.rol === 'deli') return de(taze(S, ['sde1', 'sde2'], 1)); const r = t === 'k' ? k.rol : yalanRol(S, n), P = [], [b, pu] = enSup(S, n), s = S.id.filter(q => q.h === n && q.k === 's' && q.g === S.tur), H = (S.hb[n] || []).filter(h => h.v && S.K[h.v.h] && S.K[h.v.h].sag && h.v.k === 's').pop();
    if (r && !S.ri[n]) P.push(de('rl_' + r)); let z = {}; if (t === 'k' && H && ['jandarma', 'bekci'].includes(k.rol)) { z = k.rol === 'bekci' ? de('bek_s2', H.v.h) : de('sv_6', H.v.h); if (k.rol === 'jandarma') z = { ...z, z: 0, nd: 'jan' }; } else { const o = S.iz.find(q => q[0] === 'c' && !q[2] && q[1] !== n && S.K[q[1]].sag && !(t === 'v' && taraf(S.K[q[1]]) === 'v')), i = s.length ? s[0].n : -1; z = s.some(q => ['iz', 'ev'].includes(q.nd)) && !S.sy.T.sv_4 ? de('sv_4') : o && rnd() < .6 ? de('sv_5', o[1]) : b !== null && pu[b] > 1.2 ? de('sv_6', b) : i >= 0 && S.K[i].sag && rnd() < .4 ? de('sv_7', i) : de(taze(S, ['sv_1', 'sv_2', 'sv_3'], 1)); }
    P.push(z); return { ...D.bir(...P), id: z.id, h: z.h, k: z.k, z: z.z, nd: z.nd, ...(r && !S.ri[n] ? { rol: r } : {}) };
  }

  /* ---------- yüzleşme ve kuyu başı ---------- */
  // Bilgisayarlar çelişen iki kişiyi karşı karşıya getirir; çağıran bilgisayar olur
  function yuzCagir(S) { const L = S.cel.filter(c => c.g === S.tur && c.a !== c.b && S.K[c.a].sag && S.K[c.b].sag && !S.bag.includes(c.a) && !S.bag.includes(c.b) && (S.K[c.a].bot || S.K[c.b].bot) && !(taraf(S.K[c.a]) === 'v' && taraf(S.K[c.b]) === 'v')); if (!L.length) return null; const c = sec(L); return S.K[c.a].bot && (!S.K[c.b].bot || rnd() < .5) ? [c.a, c.b] : [c.b, c.a]; }
  function yuzSoz(S, n, i) { const de = De(S), f = L => de(taze(S, L, 1)), h = S.yz.a === n ? S.yz.b : S.yz.a; if (S.K[n].rol === 'deli') return f(['cde1', 'cde2', 'del4']); if (i === 0) return de('yz_c', h); if (i === 1) { const c = yerim(S, n); if (c && taraf(S.K[n]) === 'k' && !koydu(S, n, c) && !['sifaci', 'jandarma', 'bekci'].includes(S.K[n].rol)) return kartSoz(S, c); return f(['yz_1', 'yz_3', 'yz_4']); } return f(['yz_1', 'yz_2', 'yz_4']); }
  function yuzOy(S, n) { const P = puan(S, n), { a, b } = S.yz, x = P[b] - P[a]; if (S.K[n].rol === 'deli') return sec(['a', 'b', 'i']); if (Math.abs(x) < .35) return rnd() < .5 ? 'i' : x > 0 ? 'a' : 'b'; return x > 0 ? 'a' : 'b'; }
  // Kuyu başında fısıltı: köylü bildiğini ya da şüphesini, cin yalanını söyler
  function fisAc(S, n, h) {
    const k = S.K[n], t = taraf(k), P = puan(S, n), A = sagL(S).filter(m => m !== n && m !== h), b = enb(A.filter(m => !(t === 'v' && taraf(S.K[m]) === 'v')), m => P[m] + rnd() * .4); if (k.rol === 'deli') return 'Kuyunun dibinde biri yaşıyor. Bana selam söyledi.'; if (b === null) return 'İkimiz kaldık sayılır. Sen ne düşünüyorsun?';
    const H = (S.hb[n] || []).filter(x => x.v && S.K[x.v.h] && S.K[x.v.h].sag && x.v.h !== h && ['s', 't'].includes(x.v.k)).pop(); if (t === 'k' && H && ['jandarma', 'bekci'].includes(k.rol)) return H.v.k === 's' ? `Kimseye deme, ben ${RAD(k.rol)}. ${ad(S, H.v.h)}, gece onu yakaladım. Oyunu ona ver.` : `Kimseye deme, ben ${RAD(k.rol)}. ${ad(S, H.v.h)}, temiz çıktı.`;
    const c = t === 'k' ? defim(S, n).find(x => x.h === b || ['bos', 'kil'].includes(x.k)) : null; if (c) return `${kartSoz(S, c).m} Meydanda söylemedim, sana söylüyorum.`; if (t === 'v' && rnd() < .4) return `Gece ${ad(S, b)} evinden çıkarken gördüm. Meydanda söylersem bana sararlar, sen söyle.`; return `Benim gözüm ${ad(S, b)} üstünde. Sen ne dersin?`;
  }
  function fisCevap(S, n, h, m) {
    const k = S.K[n], t = taraf(k), P = puan(S, n), R = oku(S, h, m), r = t === 'k' ? k.rol : yalanRol(S, n), x = R.id.find(q => q.h !== n); if (k.rol === 'deli') return sec(['Yavaş konuş, kuyu duyar.', 'Ben padişahım, sen kimsin?']); const nt = k.nt = k.nt || {}; if (x) nt[x.h] = Math.max(-1.6, Math.min(1.6, (nt[x.h] || 0) + (x.k === 's' ? .7 : -.7)));
    if (R.id.some(q => q.h === n && q.k === 's')) return 'Beni buraya suçlamaya mı çağırdın? Yanlış kapıdasın.'; if (/kimsin|rolün|nesin/.test(tr(m))) return P[h] < .4 && r && rnd() < .6 ? `Ben ${rolAd[r]}. Aramızda kalsın.` : 'Kim olduğumu söyleyemem. Ama köyden yanayım.'; if (/nerede|gece|gördün|ne yaptın/.test(tr(m))) { const c = yerim(S, n); return c ? kartSoz(S, c).m : 'Gece evden çıkmadım.'; }
    if (x) return x.k === 's' ? P[x.h] > -.3 ? `${ad(S, x.h)}, ben de ondan işkilliyim. Oyum onunla.` : `${ad(S, x.h)}, bana temiz geliyor. Acele etme.` : P[x.h] > 1 ? `${ad(S, x.h)}, ben o kadar emin değilim.` : 'Tamam, onun üstüne gitmem.'; if (/kim(den|i|e)?|şüphe|oy/.test(tr(m))) return fisAc(S, n, h); return sec(['Aklımda. Meydanda belli etme.', 'Dikkat et, bize bakıyorlar.', 'Anladım. Oylamada görüşürüz.']);
  }

  /* ---------- gece seslenmesi ve gizli pusula ---------- */
  function seslen(S, n) { const k = S.K[n], f = L => { const id = taze(S, L); return id && De(S)(id); }; if (k.rol === 'deli') return f(['gs_del']); const ev = (S.cik[n] === undefined || S.cik[n] === 'ev') && !(Number.isInteger(S.sec[n]) && S.sec[n] >= 0) || taraf(k) === 'v' && rnd() < .6, L = ['gs_gor', 'gs_ac', 'gs_kop', 'gs_ses']; if (S.tur > 1) L.push('gs_kap', 'gs_kork'); if (S.tur % 2 === 0 && S.rl.includes('buyucu')) L.push('gs_mez', 'gs_mez'); if (S.rl.includes('avci') && (k.rol === 'avci' || rnd() < .3)) L.push('gs_tuf'); if (ev && rnd() < .5) return f(['gs_ev']) || f(L); return f(L); }
  const RAD = r => X.B[r].ad, PM = (S, c, o) => { const q = D.PUS.find(x => x[0] === c); return q ? q[1].replace('#', o >= 0 ? ad(S, o) : '') : ''; };
  // Bilgisayarın yollayacağı pusula: { h: kime, c: söz, o: kim hakkında, im: imza }. Köylü güvendiğine doğruyu, cin gözüne kestirdiğine yalanı yazar
  function pusula(S, n, gece) {
    const k = S.K[n], t = taraf(k), P = puan(S, n), A = sagL(S).filter(m => m !== n), H = (S.hb[n] || []).filter(x => x.v && S.K[x.v.h] && S.K[x.v.h].sag && ['s', 't'].includes(x.v.k)).pop(), guv = enb(A.filter(m => t === 'v' ? taraf(S.K[m]) !== 'v' : !H || m !== H.v.h), m => (S.K[m].bot ? 0 : 1.4) - P[m] * .6 + rnd() * 1.6); if (guv === null) return null; const o = enb(A.filter(m => m !== guv), m => P[m] + rnd() * .5);
    if (t === 'k') { if (H && k.rol === 'jandarma') return { h: guv, c: H.v.k === 's' ? 'sup' : 'tem', o: H.v.h, im: 'r_jandarma' }; if (H && k.rol === 'bekci') return { h: guv, c: 'sup', o: H.v.h, im: 'r_bekci' }; if (gece) return rnd() < .5 && S.rl.includes('sifaci') && Object.keys(S.ri).length ? { h: guv, c: 'koru', o: enb(A.filter(m => m !== guv && S.ri[m]), m => -P[m]) ?? guv, im: '' } : { h: guv, c: 'kim', im: 'a_' + n }; return o !== null && P[o] > .8 ? { h: guv, c: rnd() < .5 ? 'oy' : 'sup', o, im: rnd() < .5 ? 'a_' + n : '' } : { h: guv, c: 'dost', im: 'a_' + n }; }
    if (t === 'v') { const M_ = A.filter(m => m !== guv && taraf(S.K[m]) !== 'v'), y = enb(M_, m => P[m] + rnd()); if (gece) return rnd() < .5 ? { h: guv, c: 'uyar', im: '' } : { h: guv, c: 'bil', im: '' }; if (y === null) return null; const jan = S.rl.includes('jandarma') && !S.K.some(q => !q.sag && q.rol === 'jandarma'); return { h: guv, c: rnd() < .6 ? 'sup' : 'oy', o: y, im: jan && rnd() < .55 ? 'r_jandarma' : '' }; }
    if (k.rol === 'kanli' && S.K[k.hs].sag && guv !== k.hs) return { h: guv, c: 'sup', o: k.hs, im: '' }; if (k.rol === 'deli') return { h: guv, c: 'bil', im: '' }; return { h: guv, c: 'dost', im: 'a_' + n };
  }
  // Pusula alan bilgisayar: imzaya göre inanır, aklının bir köşesine yazar, bazen cevap verir
  function pusulaAl(S, n, p) {
    const k = S.K[n], P = puan(S, n), im = p.im || '', rl = im.slice(0, 2) === 'r_' ? im.slice(2) : '', a = im.slice(0, 2) === 'a_' ? +im.slice(2) : -1, guc = rl ? say(S.rl, rl) && !S.K.some(q => !q.sag && q.rol === rl) && rl !== k.rol ? ['jandarma', 'bekci'].includes(rl) ? 1 : .6 : 0 : a >= 0 ? S.K[a] && S.K[a].sag ? Math.max(.1, Math.min(.9, .6 - P[a] * .2)) : 0 : .4, nt = k.nt = k.nt || {}, ekle = (h, v) => { if (h >= 0 && h !== n) nt[h] = Math.max(-1.6, Math.min(1.6, (nt[h] || 0) + v * guc)); };
    if (p.c === 'sup') ekle(p.o, 1); if (p.c === 'tem') ekle(p.o, -1); if (p.c === 'oy') ekle(p.o, .7); if (p.c === 'oyma') ekle(p.o, -.7); if (p.c === 'dost' && a >= 0) ekle(a, -.4); if (['koru', 'bak', 'uyar'].includes(p.c)) k.is_ = { g: S.tur + (S.faz === 'gece' ? 0 : 1), c: p.c, o: p.o, w: guc }; const metinden = p.c === 'soz' ? oku(S, p.kim, p.m) : null; if (metinden) metinden.id.forEach(q => ekle(q.h, q.k === 's' ? .8 : -.8));
    if (rnd() < .5 && guc < 1) k.pm = p.o === n ? { k: 'x' } : p.c === 'sup' || p.c === 'oy' ? { k: 's', h: p.o } : p.c === 'tem' ? { k: 't', h: p.o } : { k: 'x' };
    // Cevap
    const t = taraf(k), r = t === 'k' ? k.rol : k.rol === 'deli' ? null : yalanRol(S, n); if (k.rol === 'deli') return sec(['Pusulanı keçi yedi.', 'Ben padişahım, sen kimsin?']); if (p.c === 'kim') return guc > .45 && r && rnd() < (t === 'k' ? .55 : .7) ? `Ben ${rolAd[r]}. Aramızda kalsın.` : a < 0 && !rl ? 'Önce sen kendini söyle.' : 'Kim olduğumu yazamam. Ama köyden yanayım.'; if (p.c === 'dost') return P[a] > 1 ? 'Ben öyle düşünmüyorum.' : 'Ben de öyle düşünüyorum. Gözüm sende.'; if (p.c === 'bil') return t === 'v' ? 'Hiçbir şey bildiğin yok.' : 'Biliyorsan sakla. Köyden yanayım.';
    if (['sup', 'oy'].includes(p.c)) return guc < .5 ? sec(['Kim olduğunu yazmamışsın. Neden inanayım?', 'Kanıtın ne?']) : P[p.o] > -.4 ? `${ad(S, p.o)}, ben de ona bakıyordum.` : `${ad(S, p.o)} bana temiz geliyor.`; if (p.c === 'tem' || p.c === 'oyma') return guc < .5 ? 'Kefil oluyorsan adını yaz.' : 'Tamam, üstüne gitmem.'; if (p.c === 'koru') return k.rol === 'sifaci' && guc > .5 ? 'Anladım. Elimden geleni yaparım.' : 'Ben koruyamam, ama aklımda.'; if (p.c === 'bak') return ['jandarma', 'bekci', 'kahveci'].includes(k.rol) && guc > .5 ? 'Bakarım.' : 'Kapımdan çıkmam gece.'; if (p.c === 'uyar') return 'Kapımı açmam. Nereden biliyorsun?'; return rnd() < .5 ? 'Okudum. Aklımda.' : null;
  }

  // Cin eşe, mahzene ve ruhlara yazılanlar: yalnız ilgili telefonda görünür, okunmaz
  const gizli = (S, n, o) => { const k = S.K[n], [b, P] = enSup(S, n), rl = r => rolAd[r]; if (o === 'v') { const s = S.sec[n]; return Number.isInteger(s) && s >= 0 && S.tur > 1 ? sec([`Ben ${ad(S, s)} dedim, sen ne dersin?`, `${ad(S, s)}, bu gece onun kapısı.`]) : sec(['Gündüz birbirimize bakmayalım, anlarlar.', 'Lambanın altında durma, gölgen yok.', 'Ayaklarını gizle. Çocuklar bakıyor.']); } if (o === 'z') return S.zn === n ? sec([`Ağam etme, ben ${rl(taraf(k) === 'k' ? k.rol : k.rol === 'deli' ? 'koylu' : yalanRol(S, n) || 'koylu')}. Bırak beni.`, `Yanlış kişiyi kapattın ağam. Ben ${rl(taraf(k) === 'k' ? k.rol : yalanRol(S, n) || 'koylu')}.`]) : sec(['Söyle bakalım, kimsin sen? Gece ne yaparsın?', 'Ayakkabını çıkar da bir bakalım.']); return b !== null && P[b] > .3 ? sec([`Buradan her şey görünüyor. ${ad(S, b)}, ona dikkat edin.`, `Benim aklım ${ad(S, b)} üstünde kaldı.`]) : 'Burası soğuk. Bir şey göremedim.'; };

  /* ---------- oy ---------- */
  // Köyde gün geçtikçe sabır azalır, kimse ölmese de birinden şüphelenilir
  const esik = S => (S.tur === 1 ? 1.6 : 1.2) - Math.min(3, Math.max(0, S.tur - 2) * .12 + Math.max(0, (S.sz || 0) - 1) * .5);
  function oy(S, n, son) {
    const k = S.K[n], P = puan(S, n), A = Object.keys(P).map(Number), V = {}; for (const m in S.oy) if (+m !== n) V[S.oy[m]] = (V[S.oy[m]] || 0) + 1;
    if (k.rol === 'kanli' && !S.kz.includes(n) && S.K[k.hs].sag) return k.hs; if (k.rol === 'deli') return sec(A);
    if (son) { const T = Object.keys(V).map(Number).filter(h => h !== n), t = enb(T, h => V[h] + (h < 0 ? .1 : P[h] * .25)); if (t === null) return -1; if (t < 0) return P[S.oy[n]] > 4 ? S.oy[n] : -1; return P[t] > -.4 || rnd() < .25 ? t : S.oy[n] === undefined ? -1 : S.oy[n]; }
    const h = enb(A, x => P[x] + (V[x] || 0) * .3); if (S.niy[n] !== undefined && P[S.niy[n]] !== undefined && P[S.niy[n]] > P[h] - .9) return S.niy[n]; return h !== null && P[h] + (V[h] || 0) * .3 >= esik(S) ? h : -1;
  }
  function karar(S, n) { const k = S.K[n], P = puan(S, n), s = S.san; if (taraf(k) === 'v' && taraf(S.K[s]) === 'v') return rnd() < .3 ? 's' : 'z'; if (k.rol === 'kanli' && k.hs === s) return 's'; if (k.rol === 'deli') return rnd() < .5 ? 's' : 'z'; if (taraf(k) === 'v') return P[s] > -1.5 || rnd() < .5 ? 's' : 'z'; return P[s] >= Math.min(.9, esik(S)) ? 's' : 'z'; }
  const kapat = (S, n) => { const P = puan(S, n), h = enb(Object.keys(P).map(Number).filter(x => x !== S.zs), x => P[x] + rnd()); return h !== null && P[h] > .2 ? h : -1; };

  /* ---------- insanların yazdığını anlama ---------- */
  function adlar(S) { const L = []; S.K.forEach((k, n) => { const w = tr(k.ad).split(/\s+/).filter(x => x), a = [tr(k.ad)].concat(w.length > 1 ? w.filter(x => !UNVAN.includes(x)) : []); a.filter(x => x.length > 1).forEach(x => L.push([x, n])); }); return L.filter(([x, n]) => !L.some(([y, m]) => y === x && m !== n)).sort((a, b) => b[0].length - a[0].length); }
  function bul(L, c) { const B = []; let s = ` ${c} `; L.forEach(([a, n]) => { const r = new RegExp(`(^|[^a-zçğıöşüâîû])${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(['’][a-zçğıöşü]+|(?:y?[ıiuüae]|n[ıiuü]n|d[ae]n?|t[ae]n?|l[ae]r?|[ıiuü]n)?)(?=[^a-zçğıöşüâîû]|$)`, 'g'); if (r.test(s)) { if (!B.includes(n)) B.push(n); s = s.replace(r, '$1 '); } }); return [B, s]; }
  const ROLK = { muhtar: 'muhtar', sifaci: 'şifacı', bekci: 'bekçi', jandarma: 'jandarma', aga: 'ağa', avci: 'avcı', falci: 'falcı', kahveci: 'kahveci', koylu: 'köylü' };
  function oku(S, n, m) {
    const L = adlar(S), R = { id: [], rol: null, soru: [], and: [], sr: {}, cv: '' }; let once = [], vir = 0; for (const c of tr(m).match(/[^.!?;,\n]+[.!?;,\n]?/g) || []) {
      const [N, s] = bul(L, c), soru = /\?|(^|\s)m[ıiuü](s[ıiuü]n)?(\s|$|\?)|neredeydin|kimsin|nesin|ne yaptın/.test(c), H = (N.length ? N : vir || /(^|\s)sen(in)?(\s|$)|s[ıiuü]n(\s|$|[.!?])/.test(c) ? once : []).filter(h => h !== n); if (N.length) once = N; vir = /,$/.test(c) && (N.length || vir) ? 1 : 0; N.forEach(h => { if (h !== n && !R.and.includes(h)) R.and.push(h); });
      if (soru) { const sr = /kimsin|nesin|rolün|kim(in)? oldu/.test(c) ? 'rol' : /nerede|gece|ne yaptın|nereye|niye çıktın|neden çıktın/.test(c) ? 'gece' : /kimden|kime|kimi/.test(c) ? 'kim' : /sus/.test(c) ? 'sus' : 'rol'; H.forEach(h => { if (!R.soru.includes(h)) R.soru.push(h); R.sr[h] = sr; }); continue; }
      const iz = /fenersiz|gölge|gezi|çıktı|çıkan|dışarıda|girdi/.test(s); const dg = /değil/.test(s);
      if (!N.length) { if (/çeşme|suya|odun|ahır|hayvan|kahveye|kahvede/.test(s)) R.cv = 'iz'; else if (/evdeydim|evimdeydim|uyuyordum|çıkmadım|uyudum|görmedim/.test(s)) R.cv = R.cv || 'yok'; else if (/iftira|ben değilim|suçsuzum|masumum/.test(s)) R.cv = R.cv || 'ift'; }
      if (!N.length) for (const r in ROLK) if (new RegExp(`${ROLK[r]}(y[ıiuü]m|m)(?![a-zçğıöşü])`).test(s) || new RegExp(`(^|\\s)ben (bir )?${ROLK[r]}(?![a-zçğıöşü])`).test(s)) { if (!dg) R.rol = r; }
      if (/suçsuz|temiz|masum|kefil|güven|bizden|iyi biri/.test(s)) H.forEach(h => R.id.push({ h, k: dg || /güvenm|güvenilm/.test(s) ? 's' : 't' })); else if (/şüphe|cin(?![a-zçğıöşü])|cindir|cinin|üç harfli|karakoncolos|karakorşak|karabasan|ayağı ters|ayakları ters|gölgesi yok|vampir|katil|yalan|suçlu|hain|sürelim|sürün|sürülsün|gitsin|gitmeli|gidecek|kan izi|büyücü|oyum|gördüm|o yaptı|fenersiz|yanlış konuş|saklıyor/.test(s)) H.forEach(h => R.id.push({ h, k: dg ? 't' : 's', ...(iz ? { nd: 'iz', z: 1 } : {}) }));
    } return R;
  }
  g.KOY_ZEKA = { ADLAR, De, puan, rolDur, geceSec, nereye, tepki, sahte, kartSoz, yuzCagir, yuzSoz, yuzOy, fisAc, fisCevap, vasiyet, konu, cevap, savun, seslen, pusula, pusulaAl, PM, gizli, oy, karar, kapat, oku, rnd, kar, sec, rolAd };
})(globalThis);
