// İzbe Köy: gece herkes gizlice seçer, sabah ölenler açıklanır, gündüz konuşulur, oylanır, yargılanır. Hepsi burada yürür.
// Roller, gece seçimleri, gizli yazışmalar, pusulalar, tahmin defterleri ve yaşayanların vasiyeti yayına girmez; herkes yalnız kendininkini 'benim' alanında alır.
// Meydanda söylenen her söz anla() içinden geçer: kim kimi neyle suçladı, kime ne soruldu, kim cevap verdi. Sıradaki sözü Z.konu() seçer.
(function (g) {
  'use strict';
  const { sart, temiz, KOPUK } = g.CEKIRDEK.ARAC, X = g.KOY, Z = g.KOY_ZEKA, SZ = g.KOY_SOZ, YOL = g.KOY_YOL, EN = 15, AZ = 4, MAH = 1; // günde bir yargılama: önce kim cinlikle suçlanıyor, sonra köyden kovulsun mu
  const SR = { n: { rol: 60, gece: 60, yol: 35, konus: 160, yuz: 55, oyla: 60, savun: 40, karar: 30 }, h: { rol: 35, gece: 35, yol: 20, konus: 80, yuz: 35, oyla: 35, savun: 25, karar: 20 }, y: {} };
  const rs = n => { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; };
  const metin = (s, n) => String(s == null ? '' : s).normalize('NFC').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ').replace(/ +/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);

  function kur({ islem: cIslem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }) {
    // Eski adlarla (Vampir, Kurt Adam) başlamış oyun yeni adlara çevrilir, yarım kalan oyun bozulmaz
    const ESKI = { bas: 'karakon', vampir: 'cin', buyucu: 'korsak', dilbag: 'basan', kurt: 'buyucu' }, NE = { vampir: 'cin', kurt: 'buyu' }, es = x => ESKI[x] || x;
    function goc(T) { const S = T.S, Q = T.sonuc, kisi = k => { k.rol = es(k.rol); if (k.ilk) k.ilk = es(k.ilk); if (k.cik) k.cik.n = NE[k.cik.n] || k.cik.n; }; if (S && !S.s2) { S.s2 = 1; S.K.forEach(kisi); S.rl = S.rl.map(es); for (const h in S.vb || {}) S.vb[h] = es(S.vb[h]); } if (Q && !Q.s2) { Q.s2 = 1; Q.K.forEach(kisi); Q.trf = es(Q.trf); } if (S && !S.s3) { Object.assign(S, yeniDefter(), { s3: 1, iz: (S.iz || []).map(q => [q[0], q[1], 1]) }); S.og = []; S.bz = (S.bz || []).filter(q => !['soz', 'cevap'].includes(q.k)); if (S.faz === 'konus') S.bz.push({ t: 0, n: -1, k: 'yon' }); S.K.forEach(k => { if (!k.c) k.c = SZ.cinsi(k.ad); }); } if (S && !S.s4) Object.assign(S, YOL.yeni(), { s4: 1 }); }
    // Konuşma ve gölge defterleri; koy-zeka.js başında anlatılır
    const yeniDefter = () => ({ sy: { K: [], T: {}, c: {}, n: 0, son: -1 }, gd: [], niy: {}, ilk: {}, dg: {}, ps: [], izL: [], nd: {}, sb: {}, ss: {} });
    const islem = (bul, fn) => cIslem(bul, (r, T, simdi) => { goc(T); return fn(r, T, simdi); }, 'koy'), sirasi = (r, no) => r.kisi.findIndex(k => k.no === no);
    const yeniKisi = (r, ad, ek) => ({ no: r.veri.no = (r.veri.no || 0) + 1, ad, g: 0, ...ek });
    const adimYaz = (T, t, ek) => T.adim.push({ t, ...ek }), taraf = k => X.B[k.rol].t, sagL = S => S.K.map((k, n) => n).filter(n => S.K[n].sag), rolu = (S, rol) => S.K.findIndex(k => k.sag && k.rol === rol);
    const kopuk = (r, S, n, simdi) => { if (S.K[n].bot) return false; const i = sirasi(r, S.K[n].no); return i < 0 || simdi - (r.gor[i] || 0) > KOPUK; }, haber = (S, n, m, c, v) => (S.hb[n] = S.hb[n] || []).push({ g: S.tur, m, ...(c ? { c } : {}), ...(v ? { v } : {}) });
    const hizi = T => T.ayar.sr === 'yok' ? 'y' : T.ayar.sr, carp = T => X.HIZ[hizi(T)] || 1, insanlar = S => sagL(S).filter(n => !S.K[n].bot);
    // Bilgisayar sayısı: seçilmediyse az kişide köy 8 kişiye tamamlanır
    const botSay = (r, T) => { const n = r.kisi.length, b = T.ayar.bs; return Number.isInteger(b) ? Math.max(0, AZ - n, Math.min(EN - n, b)) : n < AZ ? 8 - n : 0; }, botAd = (r, T) => { const K = r.kisi.map(k => k.ad.toLocaleLowerCase('tr')); return (T.bad || Z.ADLAR).filter(a => !K.includes(a.toLocaleLowerCase('tr'))).slice(0, botSay(r, T)); };
    const cinler = S => sagL(S).filter(n => taraf(S.K[n]) === 'v'), kayit = (S, m) => { const L = S.kay; if (!L.length || L[L.length - 1].g !== S.tur) L.push({ g: S.tur, L: [] }); L[L.length - 1].L.push(m); };

    /* ---------- faz geçişleri ---------- */
    function faz(r, T, f, simdi, ms) { const S = T.S; if (S.faz === 'oyla') for (const n in S.oy) if (S.oy[n] >= 0) (S.sp[n] = S.sp[n] || []).push(S.oy[n]); if (S.faz === 'konus') S.ku = S.ku.filter(k => k.d === 'b'); S.faz = f; S.bas = simdi; S.hz = {}; S.hk = carp(T); T.kn++; const s = ms || (SR[hizi(T)][f] || 0) * 1000; S.biter = s ? simdi + s : 0; S.sure = s; S.bz = []; planla(T, simdi); uyar(T); adimYaz(T, 'faz', { f, ...(S.geri ? { d: 1 } : {}) }); }
    // Sunucu sıradaki işe uyanır: bölümün sonu ya da bir bilgisayarın hamlesi
    const uyar = T => { const S = T.S, b = S.bz && S.bz.length ? Math.min(...S.bz.map(q => q.t)) : 0; T.uyan = S.biter && b ? Math.min(S.biter, b) : S.biter || b; };
    function basla(r, T, simdi) {
      const L = r.kisi.map(k => ({ no: k.no, ad: k.ad, c: k.c || SZ.cinsi(k.ad) })).concat(botAd(r, T).map((ad, i) => ({ no: -1 - i, ad, bot: 1, c: SZ.cinsi(ad) }))), n = L.length, A = T.ayar; sart(n >= AZ, `En az ${AZ} kişi gerekir`); let D;
      if (A.dg === 'sec') { D = []; for (const x of X.R) for (let i = 0; i < (A.rl[x.id] || 0); i++) D.push(x.id); sart(D.length <= n, `${D.length} rol seçili ama ${n} kişi var`); while (D.length < n) D.push('koylu'); const v = D.filter(d => X.B[d].t === 'v').length; sart(v > 0 || D.includes('buyucu'), 'En az bir cin seç'); sart(v * 2 < n, 'Cin sayısı çok, köyün şansı kalmaz'); sart(D.some(d => X.B[d].t === 'k'), 'En az bir köylü rolü olmalı'); if (v && !D.includes('cin') && !D.includes('karakon')) D[D.findIndex(d => X.B[d].t === 'v')] = 'cin'; } else D = X.dagit(n, rs);
      const Q = D.slice(); for (let i = n - 1; i > 0; i--) { const j = rs(i + 1); [Q[i], Q[j]] = [Q[j], Q[i]]; } const cok = n >= 9 ? 2 : 1;
      T.mac++; T.sonuc = null; const S = T.S = { s2: 1, s3: 1, s4: 1, ...yeniDefter(), ...YOL.yeni(), K: L.map((k, i) => ({ no: k.no, ad: k.ad, c: k.c, ...(k.bot ? { bot: 1 } : {}), bl: {}, zi: L.map(() => Math.round((Z.rnd() - .5) * 130) / 100), rol: Q[i], ilk: Q[i], sag: 1, ...(Q[i] === 'avci' ? { fs: cok } : Q[i] === 'aga' ? { id: cok } : Q[i] === 'kacak' ? { ms: cok + 1 } : {}) })), rl: D, tur: 0, gz: 0, mah: 0, zn: -1, san: -1, oy: {}, kar: {}, sec: {}, bag: [], Y: [], hb: {}, ol: [], kay: [], sp: {}, kz: [], sn: null, id: [], ri: {}, og: [], vb: {}, bz: [], agir: n >= 9 ? 3 : 2 };
      S.K.forEach(k => { if (k.rol === 'kanli') { const H = S.K.map((q, i) => i).filter(i => taraf(S.K[i]) === 'k' && S.K[i].rol !== 'muhtar'), HH = H.length ? H : S.K.map((q, i) => i).filter(i => taraf(S.K[i]) === 'k'); k.hs = HH[rs(HH.length)]; } });
      r.durum = 'oyun'; faz(r, T, 'rol', simdi); adimYaz(T, 'mac', { n: T.mac });
    }
    function geceBasla(r, T, simdi) { const S = T.S; S.tur++; S.sec = {}; S.oy = {}; S.kar = {}; S.san = -1; S.ol = []; S.mah = 0; S.bag = []; S.gd = []; S.niy = {}; S.ilk = {}; S.nd = {}; Object.assign(S, { cik: {}, nr: {}, gel: {}, tp: {}, cal: [], per: [], isr: [], si: -1, yz: null, yzd: 0, ku: [], kuh: {} }); if (S.zn >= 0 && (rolu(S, 'aga') < 0 || !S.K[S.zn].sag)) S.zn = -1; faz(r, T, 'gece', simdi); if (S.zn >= 0) { haber(S, S.zn, 'Ağa seni mahzenine kapattı.', 'kotu'); } S.gz++; }
    const agirlik = (S, n) => S.K[n].mh ? S.agir : 1;
    // Gereken oy: bağlantısı kopan ve oy vermeyen kişi çoğunluğu engellemez
    const gereken = (r, S, simdi) => { const t = sagL(S).filter(n => S.oy[n] !== undefined || !kopuk(r, S, n, simdi)).reduce((a, n) => a + agirlik(S, n), 0); return Math.floor(t / 2) + 1; };
    function oylaBasla(r, T, simdi) { const S = T.S; S.oy = {}; S.kar = {}; S.san = -1; S.sn = null; S.yo = 0; if (S.faz === 'konus') insanlar(S).forEach(n => { if (!S.sy.c[n] && !S.bag.includes(n)) S.ss[n] = Math.min(3, (S.ss[n] || 0) + 1); }); faz(r, T, 'oyla', simdi); }
    function bittiMi(S) { const A = sagL(S), v = cinler(S).length, kr = rolu(S, 'buyucu') >= 0; if (!A.length) return 'yok'; if (kr) return A.length <= 2 ? 'buyucu' : ''; if (!v) return A.some(n => taraf(S.K[n]) === 'k') ? 'koy' : 'yok'; return v * 2 >= A.length ? 'cin' : ''; }
    function bitir(r, T, trf) {
      const S = T.S, kz = S.K.map((k, n) => n).filter(n => { const k = S.K[n]; return S.kz.includes(n) || trf === 'koy' && taraf(k) === 'k' || trf === 'cin' && taraf(k) === 'v' || trf === 'buyucu' && k.rol === 'buyucu' || trf !== 'yarim' && k.rol === 'kacak' && k.sag; }); kz.forEach(n => { const i = sirasi(r, S.K[n].no); if (i >= 0) r.kisi[i].g++; });
      let bur = -1, en = 0; S.K.forEach((k, n) => { if (taraf(k) !== 'k') return; const a = (S.sp[n] || []).filter(h => taraf(S.K[h]) === 'v' || S.K[h].rol === 'buyucu').length; if (a > en) { en = a; bur = n; } });
      const DF = S.K.map(k => { let p = 0; for (const h in k.df || {}) { const q = S.K[h], d = k.df[h]; if (!q) continue; if (d === q.rol || d === q.ilk) p += 2; else if (['k', 'v', 'y'].includes(d) ? d === taraf(q) : X.B[d].t === taraf(q)) p += 1; } return p; }), dfE = Math.max(0, ...DF);
      const YL = S.K.map((k, n) => S.idd.filter(q => q.n === n && !q.d).length), ylE = Math.max(0, ...YL); T.sonuc = { s2: 1, kt: S.idd.map(q => ({ n: q.n, k: q.k, g: q.g, d: q.d, ...(q.h === undefined ? {} : { h: q.h }), ...(q.v === undefined ? {} : { v: q.v }) })), yl: ylE, ylK: ylE ? S.K.map((k, n) => n).filter(n => YL[n] === ylE) : [], ps: S.ps.map(p => ({ kim: p.kim, h: p.h, im: p.im, m: p.m, g: p.g, ...(p.cv ? { cv: p.cv } : {}) })), df: dfE, dfK: dfE ? S.K.map((k, n) => n).filter(n => DF[n] === dfE) : [], trf, kz, tur: S.tur, K: S.K.map(k => ({ no: k.no, ad: k.ad, rol: k.rol, ...(k.bot ? { bot: 1 } : {}), ...(k.ilk !== k.rol ? { ilk: k.ilk } : {}), sag: k.sag, cik: k.cik || null, hs: k.hs })), kay: S.kay, bur, burN: en }; r.durum = 'son'; T.uyan = 0; T.kn++; adimYaz(T, 'macson', { trf });
    }
    // Can alan cin kalmadıysa kalanlardan biri cin olur
    function terfi(S) { const V = cinler(S); if (V.length && !V.some(n => ['karakon', 'cin'].includes(S.K[n].rol))) { const n = V[0]; kayit(S, `${S.K[n].ad} artık Cin`); S.K[n].rol = 'cin'; haber(S, n, 'Can alan kalmadı. Artık kapıyı çalan sensin: rolün Cin oldu.', 'kotu'); } }
    function oldu(S, n, ned) { const k = S.K[n]; if (!k.sag) return; if (k.bot || k.vo) { const v = Z.vasiyet(S, n, k.bot ? null : k.vo); k.vs = v.m; k.vp = v.s; } k.sag = 0; olenSoz(S, n); k.cik = { g: S.tur, n: ned, c: rs(X.NED[ned].length) }; delete S.oy[n]; delete S.sec[n]; for (const m in S.oy) if (S.oy[m] === n) delete S.oy[m]; if (S.zn === n) S.zn = -1; if (ned !== 'surgun') { const d = S.K.findIndex(q => q.sag && q.rol === 'kanli' && q.hs === n); if (d >= 0 && !S.kz.includes(d)) { S.K[d].rol = 'deli'; haber(S, d, `Hasmın ${k.ad} senden önce gitti. Aklını kaçırdın: artık Köyün Delisi’sin, sürülürsen kazanırsın.`, 'kotu'); kayit(S, `${S.K[d].ad} aklını kaçırdı, Köyün Delisi oldu`); } } }

    /* ---------- gece ---------- */
    // Bu gece kişiden ne beklendiği; h: seçebilecekleri, gec: boş geçebilir mi
    // c: dışarı çıkışı nasıl seçer. t: tek kararı nereye gideceği, z: gücü ziyaretinde (ya ev ya yer), g: gücü gece yarısı, akşamı ayrıca seçer
    function isi(S, n) {
      const k = S.K[n]; if (!k.sag) return null; if (S.zn === n) return { t: 'tutsak', c: '' }; const H = sagL(S).filter(m => m !== n), gez = { t: 'gez', c: 't', h: H }, ilk = S.tur < 2, guc = (h, c) => ({ t: 'guc', c: c || 'g', h, gec: 1 });
      if (k.rol === 'aga' && S.zn >= 0) return { t: 'mahzen', c: '', can: k.id > 0 ? 1 : 0 };
      if (k.rol === 'sifaci') return guc(sagL(S).filter(m => m !== k.sk && (m !== n || !k.kk)), 'z');
      if (['bekci', 'jandarma'].includes(k.rol)) return guc(H, 'z'); if (k.rol === 'kahveci') return guc(H.filter(m => m !== k.ks && ((k.kt || {})[m] || 0) < 2));
      if (['korsak', 'basan'].includes(k.rol)) return guc(H.filter(m => taraf(S.K[m]) !== 'v'));
      if (['karakon', 'cin'].includes(k.rol)) return ilk ? { ...gez, ilk: 1 } : guc(H.filter(m => taraf(S.K[m]) !== 'v'));
      if (k.rol === 'avci' && k.fs > 0 && !ilk) return guc(H);
      if (k.rol === 'buyucu' && S.tur % 2 === 0) return guc(H);
      if (k.rol === 'kacak' && k.ms > 0 && !ilk) return { t: 'muska', c: 'g' };
      return gez;
    }
    // Gecenin gidişleri, hiçbir şeyi değiştirmeden: V [[kim, hangi ev]], tut: kahvede lafa tutulanlar, can: [can alan, gittiği ev]
    function gidis(S) {
      const sec = n => { if (n < 0) return -1; const q = isi(S, n), s = S.sec[n]; return q && q.t === 'guc' && Number.isInteger(s) && q.h.includes(s) ? s : -1; }, A = sagL(S), ham = rol => A.filter(n => S.K[n].rol === rol).map(n => [n, sec(n)]).filter(q => q[1] >= 0), tut = {}, V = [];
      ham('kahveci').forEach(([n, h]) => { if (h !== S.zn) tut[h] = n; }); const hep = rol => ham(rol).filter(q => tut[q[0]] === undefined), B = hep('karakon')[0], W = hep('cin')[0], hd = B ? B[1] : W ? W[1] : -1; let can = null, kacan = -1;
      if (hd >= 0) { const y = A.find(n => S.K[n].rol === 'cin' && n !== S.zn), k = y === undefined ? B[0] : y; if (tut[k] === undefined) can = [k, hd]; else kacan = k; } else { const k = A.find(n => S.K[n].rol === 'cin' && tut[n] !== undefined); if (k !== undefined && S.tur > 1) kacan = k; }
      for (const rol of ['sifaci', 'avci', 'jandarma', 'korsak', 'basan', 'bekci', 'buyucu']) hep(rol).forEach(q => V.push(q)); if (can) V.push(can); return { V, tut, hep, can, kacan, sec };
    }
    // Gölgeler gerçekten gidilen yollardan çıkar. iz: [yön, ev, fener]. Yön: c evinden çıkan, g eve giren, b kapıda bekleyen (Bekçi), m mezarlıkta gezen (Büyücü)
    // Şifacı, Jandarma, Bekçi ve kahveye çağrılan fenerle gider. Cinler, Avcı ve Büyücü feneri yakmaz; ama masumun da fenerini rüzgâr söndürebilir
    // Bir gidişin yalnız bir ucu görünür. Dördüncü değer o gecelik kılık: her gece rastgele dağılır ama gece boyunca değişmez, yolda ya da kapıda görülen kılık gölgeyle eşleşebilir. S.nd: gölgesi görünenin gerçek sebebi; köylüye sabah söylenir ki kendini anlatabilsin
    function izler(S) {
      const { V, tut } = gidis(S), A = sagL(S).filter(n => n !== S.zn), L = [], top = S.K.length, var_ = e => L.some(q => q[1] === e), ek = (y, e, f, sb, k, kim) => { if (e >= 0 && var_(e) || L.some(q => S.kl[q[3]] !== undefined && S.kl[q[3]] === S.kl[kim])) return 0; L.push([y, e, f, kim]); if (sb) S.nd[k] = sb; return 1; }, FEN = ['sifaci', 'jandarma', 'bekci'];
      const buy = V.find(q => S.K[q[0]].rol === 'buyucu'), G = Z.kar(V.filter(q => q[0] !== q[1] && S.K[q[0]].rol !== 'buyucu')); V.forEach(q => { S.nd[q[0]] = 'is'; }); Object.keys(tut).forEach(h => { S.nd[h] = 'kahve'; }); if (buy) L.push(['m', -1, 0, buy[0]]);
      const say = top >= 12 ? 3 : 2; let n = 0; for (const [k, h] of G) { if (n >= say) break; const rol = S.K[k].rol, f = FEN.includes(rol) ? 1 : 0; if (rol === 'bekci' && Z.rnd() < .6 ? ek('b', h, 1, 0, 0, k) : Z.rnd() < (f ? .5 : .22) ? ek('c', k, f, 0, 0, k) : ek('g', h, f, 0, 0, k)) n++; }
      const T_ = Object.keys(tut).map(Number).filter(h => h !== S.zn); if (T_.length && n < say && Z.rnd() < .6) ek('c', T_[0], 1, 0, 0, T_[0]);
      // Akşam gerçekten dışarı çıkanlar: çeşmeye, kahveye, mezarlığa, misafirliğe
      const SB = { ces: 'su', kah: 'kh', mez: 'mz' }, B = Z.kar(A.filter(m => S.nd[m] === undefined && S.nr[m] !== undefined && S.nr[m] !== 'ev' && !var_(m))), m = (L.length > 1 ? 1 : 2) + (top > 8 && Z.rnd() < .5 ? 1 : 0); let k_ = 0; for (const e of B) { if (k_ >= Math.min(m, 5 - L.length + k_)) break; const h = S.nr[e]; if (ek('c', e, S.fn[e], SB[h] || 'mi', e, e)) k_++; }
      // Hiç masum gölge yoksa fenersiz çıkan kendini ele verir; o gece yalnız giren görünür
      if (!k_) for (let i = L.length - 1; i >= 0; i--) if (L[i][0] === 'c' && !L[i][2]) L.splice(i, 1);
      S.iz = Z.kar(L).map((q, i) => [q[0], q[1], q[2], S.kl[q[3]] === undefined ? i % 6 : S.kl[q[3]]]); S.kv = T_.length ? 1 : 0; S.iz.forEach(q => { if (q[0] === 'c') S.izL.push({ g: S.tur, y: 'c', e: q[1], f: q[2] }); });
    }
    const YERI = { ces: 'çeşmede', kah: 'kahvede', mez: 'mezarlıkta' };
    function yolBasla(r, T, simdi) { const S = T.S, G = gidis(S); YOL.kur(S, G); const L = sagL(S).filter(n => S.nr[n] !== 'ev' && S.nr[n] !== 'mah'); if (L.length) kayit(S, `Akşam gezenler: ${L.map(n => `${S.K[n].ad} ${YERI[S.nr[n]] || `(${S.K[S.nr[n]].ad} evine)`}`).join(', ')}`); S.gz++; faz(r, T, 'yol', simdi); }
    function izBasla(r, T, simdi) { const S = T.S; if (Object.keys(S.gel).length) YOL.coz(S, gidis(S), (n, m, c) => haber(S, n, m, c)); izler(S); S.gz++; faz(r, T, 'iz', simdi, X.izS(S.iz, S.kv, carp(T)).top); }
    const SEB = { su: 'Çeşmeye inerken', kh: 'Kahveye giderken', mz: 'Mezarlığa giderken', mi: 'Misafirliğe giderken' };
    function geceCoz(r, T, simdi) {
      const S = T.S, { V, tut, hep, can, kacan, sec } = gidis(S), ad = n => S.K[n].ad, Sal = [], A = sagL(S), zn = S.zn;
      for (const h in tut) { const n = tut[h]; haber(S, +h, 'Gece Kahveci seni kahvede lafa tuttu, gücünü kullanamadın.', 'kotu'); haber(S, n, `${ad(h)} gece yarısına kadar karşında oturdu, hiçbir yere gidemedi.`, '', { h: +h, k: 'tuttu' }); kayit(S, `Kahveci ${ad(n)} lafa tuttu: ${ad(h)}`); } A.forEach(n => { if (S.K[n].rol === 'kahveci') { const k = S.K[n], h = k.ks = sec(n); if (h >= 0) { k.kt = k.kt || {}; k.kt[h] = (k.kt[h] || 0) + 1; } } });
      const aga = rolu(S, 'aga'); let idam = -1; if (aga >= 0 && zn >= 0) { kayit(S, `Ağa ${ad(aga)} mahzene kapattı: ${ad(zn)}`); if (S.sec[aga] === 'oldur' && S.K[aga].id > 0 && tut[aga] === undefined) idam = zn; }
      // birden fazla aynı rol seçilmiş olabilir, hepsi tek tek işlenir
      const koru = {}, muska = {}, bek = [];
      for (const [n, h] of hep('sifaci')) { koru[h] = n; if (h === n) S.K[n].kk = 1; kayit(S, `Şifacı ${ad(n)} korudu: ${ad(h)}`); } A.forEach(n => { if (S.K[n].rol === 'sifaci') S.K[n].sk = sec(n); });
      A.forEach(n => { const k = S.K[n]; if (k.rol === 'kacak' && S.sec[n] === 'tak' && tut[n] === undefined && isi(S, n).t === 'muska') { k.ms--; muska[n] = 1; kayit(S, `Kaçak ${ad(n)} muskasını taktı`); } });
      if (can) { Sal.push({ h: can[1], ned: 'cin', k: can[0] }); kayit(S, `Cin ${ad(can[0])} kapısını çaldı: ${ad(can[1])}`); } else if (kacan >= 0) kayit(S, `Cin ${ad(kacan)} kahveden kalkamadı, o gece can almadı`);
      for (const [n, h] of hep('avci')) { S.K[n].fs--; Sal.push({ h, ned: 'avci', k: n }); kayit(S, `Avcı ${ad(n)} ateş etti: ${ad(h)}`); }
      for (const [n, h] of hep('jandarma')) { const s = ['cin', 'korsak', 'basan', 'buyucu'].includes(S.K[h].rol); haber(S, n, s ? `${ad(h)} şüpheli. Eşiğinde ters ayak izi buldun.` : `${ad(h)} temiz çıktı. Evinde bir şey bulamadın.`, s ? 'kotu' : 'iyi', { h, k: s ? 's' : 't' }); S.K[n].bl[h] = s ? 11 : -5; kayit(S, `Jandarma ${ad(n)} evini aradı: ${ad(h)}, ${s ? 'şüpheli' : 'temiz'}`); }
      for (const [n, h] of hep('korsak')) { if (YOL.engel(S, h, 'korsak')) { haber(S, n, `${ad(h)} kapısını açmadı. Sesine kanmadı, kim olduğunu öğrenemedin.`, 'kotu'); kayit(S, `Karakorşak ${ad(n)} kapıdan döndü: ${ad(h)}`); continue; } S.vb[h] = S.K[h].rol; S.K[n].bl[h] = 0; cinler(S).forEach(v => haber(S, v, `Kapıyı açtı, sesinden tanındı: ${ad(h)}, ${X.B[S.K[h].rol].ad}.`)); kayit(S, `Karakorşak ${ad(n)} kimliğini öğrendi: ${ad(h)}`); }
      for (const [n, h] of hep('basan')) { if (YOL.engel(S, h, 'basan')) { haber(S, n, `${ad(h)} kapısını açmadı, içeri giremedin.`, 'kotu'); kayit(S, `Karabasan ${ad(n)} kapıdan döndü: ${ad(h)}`); continue; } if (h !== zn) S.bag.push(h); kayit(S, `Karabasan ${ad(n)} göğsüne çöktü: ${ad(h)}`); }
      for (const [n, h] of hep('buyucu')) { kayit(S, `Büyücü ${ad(n)} muskaya adını yazdı: ${ad(h)}`); if (h !== zn) { Sal.push({ h, ned: 'buyu', k: n }); V.forEach(([k, y]) => { if (y === h && k !== n) Sal.push({ h: k, ned: 'buyu', k: n }); }); } }
      for (const [n, h] of hep('bekci')) { const L = [...new Set(V.filter(q => q[1] === h && q[0] !== n).map(q => ad(q[0])))]; bek.push([n, h, [...new Set(V.filter(q => q[1] === h && q[0] !== n).map(q => q[0]))]]); haber(S, n, L.length ? `Gece bu eve gelenler (${ad(h)}): ${L.join(', ')}.` : `${ad(h)}: gece boyu kapısına kimse gelmedi.`, L.length ? 'kotu' : 'iyi'); kayit(S, `Bekçi ${ad(n)} gözetledi: ${ad(h)}`); }
      S.iz.forEach(([y, e, f]) => { if (y !== 'c') return; const q = S.nd[e]; haber(S, e, q === 'kahve' ? 'Kahveye giderken gölgen göründü.' : q === 'is' ? `Evinden ${f ? 'fenerle' : 'fenersiz'} çıkarken gölgen göründü, sorarlarsa hazırlıklı ol.` : `${SEB[q] || 'Yolda'} gölgen göründü${f ? '' : ', fenerini rüzgâr söndürmüştü'}. Sorarlarsa hazırlıklı ol.`); });
      const olen = {}; if (idam >= 0) { olen[idam] = 'aga'; const k = S.K[aga]; if (taraf(S.K[idam]) === 'k') { k.id = 0; haber(S, aga, `${ad(idam)} masummuş. Bir daha kimseye el kaldıramazsın.`, 'kotu'); } else k.id--; }
      const kurtaran = new Set(); for (const s of Sal) {
        if (olen[s.h]) continue; if (s.h === zn) { haber(S, s.k, 'Gittiğin evde kimse yoktu.'); continue; } if (s.ned === 'cin' && S.K[s.h].rol === 'buyucu') { haber(S, s.k, `${ad(s.h)}: eşiğini aşamadın. Evi tılsımlı, bu kişi büyüyle uğraşıyor.`, 'kotu'); haber(S, s.h, 'Gece kapını üç harfliler çaldı. Eşikteki tılsım onları tuttu.', 'iyi'); continue; }
        if (koru[s.h] !== undefined) { if (!kurtaran.has(s.h)) { kurtaran.add(s.h); haber(S, s.h, 'Gece saldırıya uğradın, Şifacı yetişti.', 'iyi'); if (koru[s.h] !== s.h) { haber(S, koru[s.h], `Gece ${ad(s.h)} saldırıya uğradı, sen kurtardın.`, 'iyi', { h: s.h, k: 'kurtardi' }); S.K[koru[s.h]].bl[s.h] = -4; } kayit(S, `Kurtuldu: ${ad(s.h)}`); } continue; }
        if (muska[s.h]) { haber(S, s.h, 'Gece saldırıya uğradın, muskan seni korudu.', 'iyi'); kayit(S, `Muska korudu: ${ad(s.h)}`); continue; } olen[s.h] = s.ned; if (s.ned === 'avci' && taraf(S.K[s.h]) === 'v') S.K[s.k].av = S.tur; if (s.ned === 'avci' && taraf(S.K[s.h]) === 'k') { S.K[s.k].fs = 0; haber(S, s.k, `${ad(s.h)} köydendi. Tüfeğini gömdün.`, 'kotu'); }
      }
      bek.forEach(([n, h, L]) => { if (olen[h] && olen[h] !== 'aga') L.forEach(m => { S.K[n].bl[m] = (S.K[n].bl[m] || 0) + 6 / L.length; (S.hb[n] = S.hb[n] || []).forEach(q => { if (q.g === S.tur && !q.v) q.v = { h: m, k: 's' }; }); }); });
      S.ol = Object.keys(olen).map(Number); for (const h in tut) (S.hb[tut[h]] || []).forEach(q => { if (q.g === S.tur && q.v && q.v.k === 'tuttu' && !S.ol.length && S.tur > 1) q.bos = 1; }); S.sz = S.ol.length ? 0 : (S.sz || 0) + 1; for (const h in tut) if (S.tur > 1) S.K[tut[h]].bl[h] = (S.K[tut[h]].bl[h] || 0) + (S.ol.length ? -1 : 2.2); S.ol.forEach(n => { kayit(S, `Öldü: ${ad(n)}, ${X.B[S.K[n].rol].ad}`); oldu(S, n, olen[n]); }); terfi(S); S.bag = S.bag.filter(n => S.K[n].sag); S.bag.forEach(n => haber(S, n, 'Gece göğsüne Karabasan çöktü. Bugün sesin çıkmıyor, meydanda tek söz etme.', 'kotu')); YOL.isaretle(S, { V, can }, m => kayit(S, m)); S.zs = S.zn; S.zn = -1; S.gz++;
      faz(r, T, 'sabah', simdi, X.sabah(S.ol.map(n => ({ vs: (S.K[n].vs || '').length })), carp(T)).top);
    }

    /* ---------- gündüz ---------- */
    function oySay(r, T, simdi) {
      const S = T.S, P = {}; for (const n in S.oy) P[S.oy[n]] = (P[S.oy[n]] || 0) + agirlik(S, n); const gr = gereken(r, S, simdi);
      for (const h in P) if (P[h] >= gr) { if (+h < 0) { adimYaz(T, 'bosgec', {}); geceBasla(r, T, simdi); return; } S.san = +h; S.mah++; faz(r, T, 'savun', simdi); return; }
      if (!sagL(S).every(n => S.oy[n] !== undefined || kopuk(r, S, n, simdi))) return;
      // Oylar bölündü: bilgisayarlar önce birbirine uyar, sonra geceye geçilir
      const B = sagL(S).filter(n => S.K[n].bot), c = carp(T); if (B.length && S.yo < 2 && !S.bz.length) { S.yo++; Z.kar(B).forEach((n, i) => S.bz.push({ t: Math.round(simdi + (2200 + i * 900) * c), n, k: 'oy2' })); if (S.biter) S.biter = Math.max(S.biter, simdi + (4000 + B.length * 900) * c); return uyar(T); }
      if (S.bz.length) return; if (S.biter) S.biter = Math.min(S.biter, simdi + 9000); else if (insanlar(S).length < 2) S.biter = simdi + 15000; uyar(T);
    }
    function kararVer(r, T, simdi) {
      const S = T.S, L = s => Object.keys(S.kar).filter(n => S.kar[n] === s).map(Number), su = L('s'), sz = L('z'), a = su.reduce((t, n) => t + agirlik(S, n), 0), b = sz.reduce((t, n) => t + agirlik(S, n), 0), n = S.san, k = S.K[n], sur = a > b;
      S.sn = { n, su, sz, a, b, sur: sur ? 1 : 0, ...(sur && k.rol === 'deli' ? { deli: 1 } : {}) }; if (sur) { S.og.push({ t: taraf(k), su, sz, g: S.tur, h: n, rol: k.rol, ...(S.ilk[n] !== undefined ? { ilk: S.ilk[n] } : {}), kal: cinler(S).filter(m => m !== n).length }); kayit(S, `Köyden sürüldü: ${k.ad}, ${X.B[k.rol].ad}`); if (k.rol === 'deli') S.kz.push(n); const d = S.K.findIndex(q => q.sag && q.rol === 'kanli' && q.hs === n); if (d >= 0) { S.kz.push(d); haber(S, d, `Hasmın ${k.ad} sürüldü. Davan bitti, kazandın!`, 'iyi'); S.gz++; } oldu(S, n, 'surgun'); terfi(S); S.gz++; }
      faz(r, T, 'sonuc', simdi, X.sonucS({ sur, vs: (k.vs || '').length, deli: S.sn.deli }, carp(T)));
    }
    // Süre dolunca ya da masayı açan ilerletince
    function ilerle(r, T, simdi) {
      const S = T.S, f = S.faz; if (f === 'rol') return geceBasla(r, T, simdi); if (f === 'gece') return yolBasla(r, T, simdi); if (f === 'yol') return izBasla(r, T, simdi); if (f === 'yuz') return yuzBit(r, T, simdi); if (f === 'iz') return geceCoz(r, T, simdi);
      if (f === 'sabah') { const b = bittiMi(S); if (b) return bitir(r, T, b); S.hz = {}; S.gd = []; S.sy = { K: [], T: S.sy.T, c: {}, n: 0, son: -1 }; return faz(r, T, 'konus', simdi); }
      if (f === 'konus') return oylaBasla(r, T, simdi); if (f === 'oyla') return geceBasla(r, T, simdi); if (f === 'savun') return faz(r, T, 'karar', simdi); if (f === 'karar') return kararVer(r, T, simdi);
      if (f === 'sonuc') { const b = bittiMi(S); if (b) return bitir(r, T, b); if (S.sn.sur || S.mah >= MAH) return geceBasla(r, T, simdi); return oylaBasla(r, T, simdi); }
    }
    // Oylamayı yalnız insanlar ister; bilgisayarlar acele ettirmez
    const istek = (r, S, simdi) => { const t = insanlar(S).filter(n => S.hz[n] || !kopuk(r, S, n, simdi)).length; return t ? Math.floor(t / 2) + 1 : 99; };
    // Yüzleşme: iki kişi köyün önünde karşı karşıya, ötekiler kime inandığını seçer. Bitince meydan kaldığı yerden sürer
    const yuzHak = (S, n) => S.yzd < 2 && !(S.yzk || []).some(q => q.g === S.tur && q.n === n);
    function yuzBasla(r, T, a, b, simdi) { const S = T.S; S.kal = S.biter ? Math.max(30000, S.biter - simdi) : 0; S.khz = S.hz; S.yzd++; (S.yzk = S.yzk || []).push({ g: S.tur, n: a }); S.yz = { a, b, v: {} }; faz(r, T, 'yuz', simdi); }
    function yuzBit(r, T, simdi) { const S = T.S, q = S.yz || { v: {} }, t = s => Object.keys(q.v).filter(n => q.v[n] === s).length, y = { g: S.tur, a: q.a, b: q.b, oa: t('a'), ob: t('b'), i: t('i') }; S.yz = null; if (y.a !== undefined) { S.yzs.push(y); adimYaz(T, 'yuzS', y); } S.geri = 1; const hz = S.khz || {}; faz(r, T, 'konus', simdi, S.kal || 0); S.geri = 0; S.hz = hz; }
    const yuzOy = S => sagL(S).filter(n => n !== S.yz.a && n !== S.yz.b);
    function herkes(r, T, simdi) {
      const S = T.S, A = sagL(S), hz = n => S.hz[n] || kopuk(r, S, n, simdi); if (S.faz === 'rol' && A.every(hz)) return geceBasla(r, T, simdi); if (S.faz === 'gece' && A.every(hz)) { const t = Math.max(simdi + (insanlar(S).length ? 5000 : 1500), S.bas + 11000 * carp(T)); if (!S.biter || S.biter > t) S.biter = t; uyar(T); return; }
      if (S.faz === 'yol' && A.every(n => hz(n) || S.gel[n] && S.gel[n].t === 'm')) { const t = Math.max(simdi + 1800, S.bas + 9000 * carp(T)); if (!S.biter || S.biter > t) S.biter = t; return uyar(T); }
      if (S.faz === 'yuz' && yuzOy(S).every(n => S.yz.v[n] || kopuk(r, S, n, simdi)) && [S.yz.a, S.yz.b].every(n => S.K[n].bot || hz(n))) { const t = Math.max(simdi + 1500, S.bas + 15000 * carp(T)); if (!S.biter || S.biter > t) S.biter = t; return uyar(T); }
      if (S.faz === 'konus' && A.filter(n => S.hz[n]).length >= istek(r, S, simdi)) return oylaBasla(r, T, simdi); if (S.faz === 'karar' && A.every(n => n === S.san || S.kar[n] || kopuk(r, S, n, simdi))) return kararVer(r, T, simdi);
    }

    /* ---------- bilgisayar köylüler ---------- */
    function mesaj(S, n, o, m, simdi, s, ek) { const L = S.Y.filter(y => y.k === o); S.Y.push({ k: o, i: n, m, an: Math.max(simdi, L.length ? L[L.length - 1].an + 1 : 0), g: S.tur, ...(s ? { s } : {}), ...(ek || {}) }); if (L.length > 59) S.Y.splice(S.Y.indexOf(L[0]), 1); }
    // İddia defteri: aynı kişinin aynı ev için son sözü geçerlidir, kanıtlı söz kanıtsızla silinmez
    function iddia(S, n, q) { if (q.rol) S.ri[n] = q.rol; if (Number.isInteger(q.h) && q.h >= 0 && q.h !== n && (q.k === 's' || q.k === 't')) { const e = S.id.find(x => x.n === n && x.h === q.h), y = { n, h: q.h, k: q.k, g: S.tur, ...(q.z ? { z: 1 } : {}), ...(q.r ? { r: 1 } : {}), ...(q.vs ? { vs: 1 } : {}), ...(q.nd ? { nd: q.nd } : {}) }; if (q.k === 's' && S.ilk[q.h] === undefined) S.ilk[q.h] = n; if (e) { if (e.k === q.k && !e.z && q.z) { e.g = S.tur; return; } S.id.splice(S.id.indexOf(e), 1); } S.id.push(y); } }
    // Söylenen sözün anlamı: iddia, rol, oy niyeti, verilen cevap, yeni soru. ek: aynı mesajın ikinci parçası, söz sayılmaz
    function anla(S, n, z, simdi, ek) {
      const sy = S.sy, h = Number.isInteger(z.h) ? z.h : -1; if (!ek) { sy.n++; sy.c[n] = (sy.c[n] || 0) + 1; sy.son = n; if (z.id) sy.T[z.id] = S.tur; } if (z.rol) iddia(S, n, { rol: z.rol }); if (z.k) iddia(S, n, z); if (z.oy === 1 && h >= 0) S.niy[n] = h;
      const b = S.gd.filter(q => q.h === n && q.t !== 'yargi'); if (b.length && !ek && (z.cv || !S.K[n].bot)) { S.gd = S.gd.filter(q => !b.includes(q)); if (z.cv) { const jan = b.some(q => q.nd === 'jan'); S.gd.push({ t: 'yargi', h: n, cv: z.cv, kim: b[0].kim, n: sy.n, ...(jan ? { jan: 1 } : {}), ...(z.id === 'cv_jy2' ? { jan2: 1 } : {}) }); } }
      if (z.yr) { const q = S.gd.find(x => x.t === 'yargi' && x.h !== n); if (q) { (S.sb[q.h] = S.sb[q.h] || {})[S.tur] = z.yr; S.gd.splice(S.gd.indexOf(q), 1); } }
      if (h >= 0 && h !== n && S.K[h].sag && (z.sr || z.k === 's') && ['konus', 'oyla'].includes(S.faz) && !S.gd.some(q => q.h === h && q.t !== 'yargi') && (S.K[h].bot ? (sy.cv || {})[h] || 0 : 0) < 3) { sy.cv = sy.cv || {}; sy.cv[h] = (sy.cv[h] || 0) + 1; S.gd.push({ t: z.sr ? 'soru' : 'suc', h, kim: n, an: simdi, m: z.m || '', ...(z.nd ? { nd: z.nd } : {}), ...(z.sr ? { sr: z.sr } : {}) }); }
    }
    // Sözün içinde gece defterinden bir kart varsa meydana konmuş sayılır; 'evimden çıkmadım' demek de bir karttır
    const KTS = { cv_ev: { k: 'ev' }, cv_gor: { k: 'ev' }, cv_su: { k: 'ces' } };
    function kartKoy(T, n, c, simdi) { const S = T.S, y = YOL.koy(S, n, c, simdi); if (!y) return; adimYaz(T, 'kart', { n, id: y.q.id }); y.y.forEach(q => adimYaz(T, 'celis', { a: q.a, b: q.b })); }
    function soyle(T, n, z, simdi) { const S = T.S; mesaj(S, n, 'm', z.m, simdi, z.s, z.kt ? { kt: 1 } : null); anla(S, n, z, simdi); const c = z.kt || KTS[z.id]; if (c) kartKoy(T, n, c, simdi); }
    // İnsan konuşunca sıradaki söz öne alınır
    function durt(T, simdi, ms) { const S = T.S, c = carp(T), t = Math.round(simdi + (ms || 2600) * c), q = S.bz.find(x => x.k === 'yon'); if (!S.K.some(k => k.bot) || !['konus', 'oyla'].includes(S.faz)) return; if (q) q.t = Math.min(q.t, t); else S.bz.push({ t, n: -1, k: 'yon' }); uyar(T); }
    // Ölenin bildikleri vasiyetiyle köye kalır
    function olenSoz(S, n) { const k = S.K[n]; if (k.bot) { if (taraf(k) === 'k') (S.hb[n] || []).forEach(h => { if (h.v && ['jandarma', 'bekci'].includes(k.rol)) iddia(S, n, { ...h.v, vs: 1, nd: k.rol === 'jandarma' ? 'jan' : 'bek' }); }); } else if (k.vs) Z.oku(S, n, k.vs).id.forEach(q => iddia(S, n, { ...q, vs: 1 })); }
    const ara = (a, b) => a + Z.rnd() * (b - a);
    function planla(T, simdi) {
      const S = T.S, f = S.faz, c = carp(T), B = sagL(S).filter(n => S.K[n].bot), ek = (t, n, k, v) => S.bz.push({ t: Math.round(simdi + t * c), n, k, ...(v || {}) }); if (!B.length && !S.K.some(k => k.bot)) return;
      if (f === 'rol') { if (B.length) ek(1500, -1, 'hazir'); return; }
      if (f === 'yol') { B.forEach(n => ek(ara(1800, 7200), n, 'tep')); return; }
      if (f === 'yuz') { const { a, b } = S.yz, ins = !S.K[a].bot || !S.K[b].bot; if (S.K[a].bot) ek(1900, a, 'yzs', { i: 0 }); if (S.K[b].bot) ek(7600, b, 'yzs', { i: 1 }); if (S.K[a].bot) ek(ins ? 15000 : 12500, a, 'yzs', { i: 2 }); B.filter(n => n !== a && n !== b).forEach(n => ek(ins ? ara(15000, 25000) : ara(9000, 15000), n, 'yzo')); return; }
      if (f === 'gece') { B.forEach(n => ek([2600, 5200, 8200][['karakon', 'cin'].includes(S.K[n].rol) ? 2 : Math.floor(Z.rnd() * 3)], n, 'sec')); const v = cinler(S); if (v.some(n => !S.K[n].bot)) { const e = Z.kar(v.filter(n => S.K[n].bot && n !== S.zn))[0]; if (e !== undefined) ek(4200, e, 'gizli', { o: 'v' }); } if (S.zn >= 0) { const a = rolu(S, 'aga'); if (S.K[S.zn].bot !== S.K[a].bot) ek(3200, S.K[S.zn].bot ? S.zn : a, 'gizli', { o: 'z' }); } const D_ = Z.kar(B.filter(n => n !== S.zn)); if (D_.length && Z.rnd() < .9) ek(ara(4600, 6400), D_[0], 'ses'); if (D_.length > 4 && Z.rnd() < .45) ek(ara(8000, 9400), D_[1], 'ses'); if (D_.length > 1 && insanlar(S).length && Z.rnd() < .7) ek(ara(3000, 5600), D_[D_.length - 1], 'pus'); return; }
      if (f === 'konus') {
        if (S.geri) return ek(4200, -1, 'yon'); if (B.length) { const P = Z.kar(B), I = Z.kar(insanlar(S)); if (I.length && Z.rnd() < .6) ek(ara(16000, 30000), P[0], 'kuyu', { h: I[0] }); if (P.length > 3 && Z.rnd() < .4) ek(ara(14000, 36000), P[1], 'kuyu', { h: P[2] }); ek(ara(38000, 52000), P[P.length - 1], 'yuzc'); } ek(6200, -1, 'yon'); const a = rolu(S, 'aga'), m = rolu(S, 'muhtar'); if (a >= 0 && S.K[a].bot) ek(23000, a, 'kapat'); if (m >= 0 && S.K[m].bot && !S.K[m].mh && (S.tur > 2 || S.tur === 2 && Z.rnd() < .5)) ek(15500, m, 'muhur'); if (insanlar(S).length && B.length) { const P = Z.kar(B); if (Z.rnd() < .8) ek(ara(12000, 24000), P[0], 'pus'); if (P.length > 4 && Z.rnd() < .4) ek(ara(30000, 42000), P[1], 'pus'); } return;
      }
      if (f === 'oyla') { let t = 4200; Z.kar(B).forEach(n => { ek(t, n, 'oy'); t += ara(900, 2000); }); return; }
      if (f === 'savun') { if (S.K[S.san].bot) { if (!S.bag.includes(S.san)) ek(6400, S.san, 'savun'); ek(16500, S.san, 'sustum'); } return; }
      if (f === 'karar') B.filter(n => n !== S.san).forEach(n => ek([2200, 4000, 6000][Math.floor(Z.rnd() * 3)], n, 'karar'));
    }
    // Sırası gelen hamleler tek tek oynanır; bölüm değişirse kalanlar silinmiş olur
    function zaman(r, T, simdi) {
      const S = T.S, kn = T.kn; let oldu_ = 0; for (let i = 0; i < 40 && T.kn === kn && r.durum === 'oyun'; i++) { const L = S.bz.filter(q => q.t <= simdi + 60).sort((a, b) => a.t - b.t)[0]; if (!L) break; S.bz.splice(S.bz.indexOf(L), 1); oldu_ = 1; oynat(r, T, L, simdi); if (['oy', 'oy2', 'yon', 'ses', 'savun', 'yzs'].includes(L.k)) break; }
      if (T.kn !== kn || r.durum !== 'oyun') return; if (S.biter && simdi >= S.biter - 40 && !(oldu_ && S.bz.some(q => q.t <= simdi + 60))) return ilerle(r, T, simdi); uyar(T); if (T.uyan && T.uyan < simdi + 350) T.uyan = simdi + 350;
    }
    function oynat(r, T, q, simdi) {
      const S = T.S, n = q.n, k = n >= 0 ? S.K[n] : null, f = S.faz; if (k && (!k.sag && q.o !== 'r' || !k.bot)) return; const de = z => { if (!z || !z.m || S.bag.includes(n)) return; soyle(T, n, z, simdi); };
      if (q.k === 'hazir') { sagL(S).forEach(m => { if (S.K[m].bot) S.hz[m] = 1; }); return herkes(r, T, simdi); }
      if (q.k === 'gec') return ilerle(r, T, simdi);
      if (q.k === 'sec') { const w = isi(S, n); if (!w) return; let s = Z.geceSec(S, n, w); if (w.h && s !== -1 && !w.h.includes(s)) s = w.gec ? -1 : w.h[0]; if (s === -1 && !w.gec && w.h) s = w.h[0]; S.sec[n] = s === undefined || s === null ? -1 : s; if (w.c === 't' || w.c === 'g' || w.c === 'z' && S.sec[n] < 0) S.cik[n] = Z.nereye(S, n); if (taraf(k) === 'v' && S.tur > 1 && S.sih > 0 && S.si < 0) { const h = Z.sahte(S, n); if (h >= 0) S.si = h; } S.hz[n] = 1; if (taraf(k) === 'v') S.gz++; return herkes(r, T, simdi); }
      if (q.k === 'tep') { const e = S.gel[n]; if (f !== 'yol' || !e || e.t === 'm') return; S.tp[n] = Z.tepki(S, n, e); S.hz[n] = 1; return herkes(r, T, simdi); }
      if (q.k === 'yzs') { if (f !== 'yuz' || S.bag.includes(n)) return; const z = Z.yuzSoz(S, n, q.i); if (z) soyle(T, n, z, simdi); return; }
      if (q.k === 'yzo') { if (f !== 'yuz') return; S.yz.v[n] = Z.yuzOy(S, n); return herkes(r, T, simdi); }
      if (q.k === 'yuzc') { if (f !== 'konus' || S.bag.includes(n)) return; const c = Z.yuzCagir(S); if (c && S.yzd < 1) yuzBasla(r, T, c[0], c[1], simdi); return; }
      if (q.k === 'kuyu') { if (f === 'konus' && !S.kuh[n] && S.K[q.h].sag && !kuyuda(S, n) && !kuyuda(S, q.h)) kuyuCagir(T, n, q.h, simdi); return; }
      if (q.k === 'kuk') { const e = S.ku.find(x => x.id === q.i && x.d === 'c'); if (e && f === 'konus') kuyuAc(T, e, simdi, Z.puan(S, n)[e.a] < 4); return; }
      if (q.k === 'kuf') { const e = S.ku.find(x => x.id === q.i && x.d === 'a'); if (!e || f !== 'konus') return; const h = e.a === n ? e.b : e.a, de_ = S.Y.filter(y => y.k === 'f' && y.ku === e.id && y.i === n).map(y => y.m); let m = q.ac ? Z.fisAc(S, n, h) : Z.fisCevap(S, n, h, q.m || ''); if (de_.includes(m)) m = ['Söyledim ya, aklım hep onda. Sen de bir şey anlat.', 'Başka bildiğim yok. Oylamada belli olur.', 'Uzun kaldık, bakıyorlar. Hadi dönelim.'].find(x => !de_.includes(x)); if (m) { mesaj(S, n, 'f', m, simdi, null, { ku: e.id }); S.gz++; } return; }
      if (q.k === 'kub') { const e = S.ku.find(x => x.id === q.i && x.d !== 'b'); if (e) { e.d = 'b'; S.gz++; } return; }
      if (q.k === 'gizli') { if (!odalar(S, n).includes(q.o)) return; mesaj(S, n, q.o, q.m || Z.gizli(S, n, q.o), simdi); S.gz++; return; }
      if (q.k === 'yon') return yonet(T, simdi);
      if (q.k === 'ses') { if (f !== 'gece' || n === S.zn) return; const z = Z.seslen(S, n); if (z) bagir(S, n, z, simdi); return; }
      if (q.k === 'pus') { if (n === S.zn || (S.ph || {})[n] === S.tur || !['gece', 'konus', 'oyla'].includes(f)) return; const z = Z.pusula(S, n, f === 'gece'); if (!z || !S.K[z.h].sag) return; (S.ph = S.ph || {})[n] = S.tur; pusYaz(T, n, { ...z, m: Z.PM(S, z.c, z.o) }, simdi); return; }
      if (q.k === 'pcev') { const p = S.ps.find(x => x.id === q.p); if (!p || p.cv) return; const m = Z.pusulaAl(S, n, p); if (m) { p.cv = m; p.ca = simdi; S.gz++; } return; }
      if (q.k === 'kapat') { if (S.zn < 0) S.zn = Z.kapat(S, n); return; }
      if (q.k === 'muhur') { if (k.rol !== 'muhtar' || k.mh) return; k.mh = 1; adimYaz(T, 'muhur', { n }); kayit(S, `Muhtar ${k.ad} mührünü gösterdi`); return; }
      if (q.k === 'oy' || q.k === 'oy2') { if (f !== 'oyla') return; const e = S.oy[n], s = Z.oy(S, n, q.k === 'oy2'); if (s === -1 || S.K[s] && S.K[s].sag && s !== n) { S.oy[n] = s; if (e !== s) { adimYaz(T, 'oy', { a: n, b: s }); if (q.k === 'oy2' && s >= 0 && S.oyS !== S.tur + '.' + S.mah && !S.bag.includes(n) && !(S.sy.T.oy_4 > S.tur - 2) && Z.rnd() < .5) { S.oyS = S.tur + '.' + S.mah; soyle(T, n, Z.De(S)('oy_4', s), simdi); S.gd = S.gd.filter(x => x.kim !== n); } } } return oySay(r, T, simdi); }
      if (q.k === 'savun') { const z = Z.savun(S, n); return de(z); } if (q.k === 'sustum') return faz(r, T, 'karar', simdi);
      if (q.k === 'karar') { if (n === S.san) return; S.kar[n] = Z.karar(S, n); return herkes(r, T, simdi); }
    }
    // Meydanın akışı: cevap bekleyen varsa o, yoksa en çok konuşulması gereken konu. Söz uzunluğu kadar ara verilir
    function yonet(T, simdi) {
      const S = T.S, f = S.faz, c = carp(T), sy = S.sy, B = sagL(S).filter(n => S.K[n].bot && !S.bag.includes(n)), ek = (ms, k) => S.bz.push({ t: Math.round(simdi + ms * c), n: -1, k: k || 'yon' }); if (!['konus', 'oyla'].includes(f) || !B.length) { if (f === 'konus' && !insanlar(S).length) ek(4000, 'gec'); return; }
      S.gd = S.gd.filter(q => S.K[q.h].sag && (q.t !== 'yargi' || sy.n - q.n < 3)); if (f === 'oyla') { const q = S.gd.find(x => x.t !== 'yargi' && B.includes(x.h)); S.gd = S.gd.filter(x => x.t !== 'yargi'); if (q) { soyle(T, q.h, Z.cevap(S, q.h, q), simdi); if (S.gd.some(x => x.t !== 'yargi' && B.includes(x.h))) ek(5200); } return; }
      S.gd.forEach(q => { if (!S.K[q.h].bot && q.t !== 'yargi' && simdi - q.an > 17000 * c) q.sb = 1; }); const son = sy.n >= Math.min(15, 5 + Math.round(B.length * 1.15)) ? 1 : 0, w = Z.konu(S, { son }) || (son ? null : Z.konu(S, { son: 1 }));
      if (w) { const kk = w.key.slice(0, 2), h = +w.key.slice(2); soyle(T, w.n, w.z, simdi); if (kk === 'yr') S.gd = S.gd.filter(q => !(q.t === 'yargi' && q.h === h)); if (kk === 'dl') S.gd = S.gd.filter(q => q.h !== h); if (kk === 'su') { S.gd = S.gd.filter(q => q.h !== h); S.ss[h] = Math.min(3, (S.ss[h] || 0) + 1); sy.K.push('sr' + h); } return ek(2500 + w.z.m.length * 74); }
      if (!insanlar(S).length) return ek(2500, 'gec'); const b = S.gd.filter(q => !S.K[q.h].bot && q.t !== 'yargi' && !q.sb); if (b.length) ek(Math.max(3000, 17500 - (simdi - b[0].an) / c));
    }
    // Gece pencereden seslenme: bütün köy duyar, evin üstünde görünür
    function bagir(S, n, z, simdi) { S.dg[n] = { g: S.tur, k: z.id || 'x' }; if (z.id) S.sy.T[z.id] = S.tur; mesaj(S, n, 'm', z.m, simdi, z.s, { gs: 1 }); }
    // Kuyu başı: iki kişi çekilip fısıldaşır. Kimlerin fısıldaştığını bütün köy görür, ne dediklerini yalnız ikisi. d: c çağrı, a açık, b bitti
    const kuyuda = (S, n) => S.ku.some(k => k.d !== 'b' && (k.a === n || k.b === n && k.d === 'a'));
    function kuyuCagir(T, a, b, simdi) { const S = T.S, e = { id: S.ku.length ? S.ku[S.ku.length - 1].id + 1 : S.tur * 100, a, b, d: 'c', an: simdi, g: S.tur }; S.ku.push(e); S.kuh[a] = 1; S.gz++; if (S.K[b].bot) { S.bz.push({ t: Math.round(simdi + 1700 * carp(T)), n: b, k: 'kuk', i: e.id }); uyar(T); } return e; }
    function kuyuAc(T, e, simdi, ok) { const S = T.S, c = carp(T), ek = (t, n, k, v) => S.bz.push({ t: Math.round(simdi + t * c), n, k, i: e.id, ...(v || {}) }); S.gz++; if (!ok) { e.d = 'b'; e.ret = 1; return; } e.d = 'a'; (S.kug = S.kug || []).push({ g: S.tur, a: e.a, b: e.b }); adimYaz(T, 'kuyu', { a: e.a, b: e.b }); if (S.K[e.a].bot && S.K[e.b].bot) ek(15000, e.a, 'kub'); else if (S.K[e.a].bot) ek(1500, e.a, 'kuf', { ac: 1 }); uyar(T); }
    // Gizli pusula: yalnız alan görür, gerçek yazan oyun sonunda açılır
    function pusYaz(T, n, z, simdi) { const S = T.S, p = { id: S.ps.length ? S.ps[S.ps.length - 1].id + 1 : 1, kim: n, h: z.h, c: z.c, im: z.im || '', m: z.m, g: S.tur, an: simdi, ...(Number.isInteger(z.o) && z.o >= 0 ? { o: z.o } : {}) }; S.ps.push(p); S.gz++; if (S.K[z.h].bot) { S.bz.push({ t: Math.round(simdi + ara(3500, 7500) * carp(T)), n: z.h, k: 'pcev', p: p.id }); uyar(T); } return p; }
    // İnsanın yazdığını bilgisayarlar duyar; adı geçen ya da suçlanan cevap verir
    function duy(T, n, o, m, simdi) {
      const S = T.S, c = carp(T), q = Z.oku(S, n, m), ek = (t, k, v) => { S.bz.push({ t: Math.round(simdi + t * c), ...k, ...v }); uyar(T); };
      if (o === 'm') { const L = q.id.map(x => ({ ...x, m })).concat(q.soru.map(h => ({ h, sr: q.sr[h] || 'rol', m }))), b = { ...(q.rol ? { rol: q.rol, cv: 'rol' } : q.cv ? { cv: q.cv } : {}) }; anla(S, n, { ...b, ...(L[0] || {}) }, simdi); L.slice(1).forEach(z => anla(S, n, z, simdi, 1)); durt(T, simdi); }
      if (!S.K.some(k => k.bot)) return; if (o === 'm') return; if (o === 'f') { const e = S.ku.find(k => k.d === 'a' && (k.a === n || k.b === n)), h = e && (e.a === n ? e.b : e.a); if (e && S.K[h].bot) ek(2300, { n: h, k: 'kuf' }, { i: e.id, m }); return; }
      if (o === 'r') { if (!S.K[n].sag) q.id.forEach(x => iddia(S, n, { ...x, r: 1 })); else if (S.K[n].rol === 'falci') { const B = S.K.map((k, i) => i).filter(i => S.K[i].bot && !S.K[i].sag); if (B.length && !S.bz.some(x => x.o === 'r')) ek(2600, { n: Z.sec(B), k: 'gizli' }, { o: 'r' }); } }
      else if (o === 'z') { const a = rolu(S, 'aga'), h = n === a ? S.zn : a; if (S.K[h] && S.K[h].bot && !S.bz.some(x => x.o === 'z')) ek(2400, { n: h, k: 'gizli' }, { o: 'z' }); }
      else if (o === 'v' && q.and.length) esUy(T, n, q.and.find(h => taraf(S.K[h]) !== 'v'), simdi);
    }
    // İnsan cin bir ev seçince ya da yazınca bilgisayar eşi ona uyar
    function esUy(T, n, s, simdi) { const S = T.S; if (S.tur < 2 || !Number.isInteger(s) || s < 0 || !S.K[s] || !S.K[s].sag || taraf(S.K[s]) === 'v') return; cinler(S).filter(m => m !== n && S.K[m].bot && m !== S.zn && ['karakon', 'cin'].includes(S.K[m].rol)).forEach(m => { S.bz = S.bz.filter(q => !(q.n === m && q.k === 'sec')); if (S.sec[m] !== s) { S.sec[m] = s; mesaj(S, m, 'v', `Tamam, ${S.K[s].ad}.`, simdi); } S.hz[m] = 1; S.gz++; }); uyar(T); }
    // Hız oyun sürerken değişince içinde bulunulan bölümün süresi yeniden kurulur
    function hizDegis(r, T, simdi) { const S = T.S; if (['iz', 'sabah', 'sonuc'].includes(S.faz)) return; if (S.faz === 'yuz') S.kal = hizi(T) === 'y' ? 0 : S.kal || 60000; const s = (SR[hizi(T)][S.faz] || 0) * 1000, e = S.hk || 1, c = carp(T); S.hk = c; S.sure = s; S.biter = s ? Math.max(simdi + 8000, S.bas + s) : 0; S.bz.forEach(q => { q.t = Math.round(simdi + Math.max(0, q.t - simdi) * c / e); }); uyar(T); adimYaz(T, 'hiz', { h: hizi(T) }); if (S.faz === 'oyla') oySay(r, T, simdi); else herkes(r, T, simdi); }

    /* ---------- görünüm ---------- */
    function gorunum(r, simdi, A) {
      const T = r.veri, S = T.S; goc(T); if (T.ayar.sr === 'yok') T.ayar.sr = 'y'; const oy = S && r.durum === 'oyun', Q = T.sonuc;
      return { oyun: 'koy', id: r.id, v: r.v, durum: r.durum, simdi, ayar: T.ayar, mac: T.mac, kn: T.kn, uyan: T.uyan || 0, sy: sahipsiz(r, simdi), A: A || [], kisi: r.kisi.map((k, i) => ({ no: k.no, ad: k.ad, ...(k.c ? { c: k.c } : {}), ev: k.ev ? 1 : 0, g: k.g, yok: simdi - (r.gor[i] || 0) > KOPUK ? 1 : 0 })),
        sonuc: Q || null, ...(oy ? {} : { bot: botAd(r, T) }),
        S: oy ? { K: S.K.map(k => ({ no: k.no, ad: k.ad, c: k.c, sag: k.sag, ...(k.bot ? { bot: 1 } : {}), ...(k.mh ? { mh: 1 } : {}), ...(k.sag ? {} : { rol: k.rol, cik: k.cik, vs: k.vs || '', ...(k.vp ? { vp: k.vp } : {}) }) })), rl: S.rl, tur: S.tur, faz: S.faz, bas: S.bas, biter: S.biter, sure: S.sure, gz: S.gz, hk: S.hk || 1, ...(S.faz === 'konus' ? { ist: istek(r, S, simdi) } : {}), mah: S.mah, san: S.san, agir: S.agir, hz: S.faz === 'gece' || S.faz === 'yol' ? sagL(S).filter(n => S.hz[n]).length : sagL(S).filter(n => S.hz[n]), sagN: sagL(S).length, ol: S.ol,
          ...(S.faz === 'oyla' ? { oy: S.oy, gr: gereken(r, S, simdi) } : {}), ...(S.faz === 'karar' ? { kv: Object.keys(S.kar).map(Number) } : {}), ...(S.san >= 0 && S.bag.includes(S.san) ? { dil: 1 } : {}), sn: S.faz === 'sonuc' ? S.sn : null, ...(S.faz === 'iz' ? { iz: S.iz, kv: S.kv, per: S.per } : {}), ...(S.faz === 'yol' ? { cal: S.cal } : {}), ...(['rol', 'gece', 'yol', 'iz'].includes(S.faz) ? {} : { isr: S.isr, idd: S.idd.filter(q => q.g === S.tur).map(q => ({ id: q.id, n: q.n, k: q.k, h: q.h, v: q.v, an: q.an })), cel: S.cel.filter(q => q.g === S.tur).map(q => ({ a: q.a, b: q.b, k: q.k })), kuy: S.ku.filter(k => k.d === 'a').map(k => [k.a, k.b]), yzs: S.yzs.filter(q => q.g === S.tur), yzd: S.yzd }), ...(S.faz === 'yuz' ? { yz: { a: S.yz.a, b: S.yz.b, n: Object.keys(S.yz.v).length } } : {}), Y: S.Y.filter(y => y.k === 'm').slice(-40) } : null };
    }
    const pusHak = (S, n) => Math.max(0, 3 - S.ps.filter(p => p.kim === n && p.g === S.tur).length);
    const nerede = (r, no) => { const S = r.veri.S; return S ? S.K.findIndex(k => k.no === no) : -1; };
    // Hangi gizli yazışmalara girebilir: v cinler, r ruhlar, z mahzen
    function odalar(S, n) { const k = S.K[n], gc = S.faz === 'gece', L = []; if (!k.sag) { L.push('r'); return L; } if (S.faz === 'konus' && S.ku.some(e => e.d === 'a' && (e.a === n || e.b === n))) L.push('f'); if (!gc) return L; if (S.zn === n) return ['z']; if (taraf(k) === 'v') L.push('v'); if (k.rol === 'falci') L.push('r'); if (k.rol === 'aga' && S.zn >= 0) L.push('z'); return L; }
    // Gece yarısı başına gelen: kim olduğu söylenmez, yalnız karanlıkta seçilen kadarı
    const olayim = (S, n) => { const q = S.gel[n]; if (!q) return {}; const y = S.nr[n]; return { gel: { t: q.t, y: Number.isInteger(y) ? 'm' : y, ...(Number.isInteger(y) ? { h: y } : {}), ...(q.dn ? { dn: 1 } : {}), ...(q.t === 'y' ? { f: S.fn[q.o], v: S.kl[q.o] } : {}) }, tp: S.tp[n] || null }; };
    function benim(r, i) {
      const T = r.veri, S = T.S, k = r.kisi[i]; goc(T); if (!k) return { kod: r.kod, no: 0 }; const n = r.durum === 'oyun' ? nerede(r, k.no) : -1, b = { kod: r.kod, no: k.no, n }; if (n < 0) return b; const q = S.K[n], O = odalar(S, n);
      return { ...b, rol: q.rol, sag: q.sag, ...(q.hs !== undefined ? { hs: q.hs } : {}), ...(q.fs !== undefined ? { fs: q.fs } : {}), ...(q.ms !== undefined ? { ms: q.ms } : {}), ...(q.id !== undefined ? { id: q.id } : {}), vs: q.vs || '', vo: q.vo || '', hb: (S.hb[n] || []).slice(-30), df: q.df || {}, dg: S.dg[n] && S.dg[n].g === S.tur ? 1 : 0, ph: pusHak(S, n), pa: S.ps.filter(p => p.h === n).slice(-20).map(p => ({ id: p.id, im: p.im, m: p.m, g: p.g, an: p.an, ...(p.cv ? { cv: p.cv } : {}) })), pg: S.ps.filter(p => p.kim === n).slice(-20).map(p => ({ id: p.id, h: p.h, im: p.im, m: p.m, g: p.g, ...(p.cv ? { cv: p.cv, ca: p.ca } : {}) })), sor: S.gd.filter(x => x.h === n && x.t !== 'yargi').map(x => ({ kim: x.kim, m: x.m, t: x.t, nd: x.nd || '', sr: x.sr || '' })), ...(S.kz.includes(n) ? { kz: 1 } : {}), ...(S.bag.includes(n) ? { bag: 1 } : {}), od: O, gz: S.gz,
        yz: S.Y.filter(y => O.includes(y.k) && (y.k !== 'r' || !q.sag || y.g === S.tur || S.tur - y.g < 2) && (y.k !== 'z' || y.g === S.tur) && (y.k !== 'f' || S.ku.some(e => e.d === 'a' && e.id === y.ku))).slice(-50).map(y => y.k === 'z' && S.K[y.i].rol === 'aga' ? { ...y, i: -1 } : y),
        ...(S.faz === 'gece' && q.sag ? { is: isi(S, n), sec: S.sec[n] === undefined ? null : S.sec[n], cik: S.cik[n] === undefined ? null : S.cik[n], ...(taraf(q) === 'v' ? { sih: S.sih, si: S.si } : {}) } : {}), ...(S.faz === 'yol' && q.sag ? olayim(S, n) : {}), def: (S.def[n] || []).slice(-24).map(c => ({ ...c, ...(S.idd.some(x => x.g === c.g && x.n === n && x.k === c.k && x.h === c.h && x.v === c.v) ? { ok: 1 } : {}) })), ...(q.sag && S.faz === 'konus' ? { yzh: yuzHak(S, n) ? 1 : 0, kuh: S.kuh[n] ? 0 : 1, kuc: S.ku.filter(k => k.d === 'c' && k.b === n).map(k => ({ id: k.id, a: k.a })), kua: S.ku.filter(k => k.d === 'a' && (k.a === n || k.b === n)).map(k => ({ id: k.id, h: k.a === n ? k.b : k.a }))[0] || null, kub: S.ku.filter(k => k.a === n && k.d !== 'a').map(k => ({ h: k.b, ret: k.ret ? 1 : 0, d: k.d })).pop() || null } : {}), ...(S.faz === 'yuz' && S.yz.v[n] ? { yzo: S.yz.v[n] } : {}), ...(taraf(q) === 'v' ? { es: S.K.map((e, m) => ({ m, e })).filter(x => taraf(x.e) === 'v' && x.m !== n).map(x => ({ n: x.m, rol: x.e.rol, ...(S.faz === 'gece' && S.zn === x.m ? { zin: 1 } : S.faz === 'gece' && Number.isInteger(S.sec[x.m]) && S.sec[x.m] >= 0 && S.tur > 1 ? { sec: S.sec[x.m] } : {}) })) } : {}),
        ...(q.rol === 'aga' ? { zn: S.zn, zs: S.zs === undefined ? -1 : S.zs } : {}), ...(S.faz === 'karar' && S.kar[n] ? { kr: S.kar[n] } : {}) };
    }

    function ayarAl(T, a, lobi) { if (!a || typeof a !== 'object') return; const A = T.ayar; if (typeof a.tv === 'boolean') A.tv = a.tv ? 1 : 0; if (['y', 'n', 'h', 'yok'].includes(a.sr)) A.sr = a.sr === 'yok' ? 'y' : a.sr; if (!lobi) return; if (a.bs === null) A.bs = null; else if (Number.isInteger(a.bs) && a.bs >= 0 && a.bs < EN) A.bs = a.bs; if (['oto', 'sec'].includes(a.dg)) A.dg = a.dg; if (a.rl && typeof a.rl === 'object') { const y = {}; for (const x of X.R) { const n = a.rl[x.id]; if (Number.isInteger(n) && n > 0) y[x.id] = Math.min(x.id === 'koylu' ? EN : ['muhtar', 'aga', 'karakon', 'buyucu', 'falci', 'kahveci'].includes(x.id) ? 1 : 2, n); } A.rl = y; } }
    const IS = {
      async tik(k, bul) {
        const c = await islem(bul, async (r, T, simdi) => { if (k) r.gor[k.sira(r)] = simdi; if (r.durum !== 'oyun' || !T.uyan || simdi < T.uyan - 40) return false; zaman(r, T, simdi); });
        return c.ayni ? { v: c.r.v, ayni: 1, simdi: c.simdi, uyan: c.r.durum === 'oyun' && c.r.veri.uyan ? Math.max(c.r.veri.uyan, c.simdi + 600) : 0 } : c.G;
      },
      async koy(b) {
        const k = await kisiBul(b.jeton), h = b.h || {}, t = String(h.t); const x = await islem(k.bul, async (r, T, simdi) => {
          const i = k.sira(r), Q = r.kisi[i], S = T.S; r.gor[i] = simdi; if (t === 'elim') return false; const ara = () => sart(r.durum !== 'oyun', 'Oyun sürüyor');
          if (t === 'ad') { ara(); const ad = temiz(h.ad, 14); adKontrol(r, ad, i); Q.ad = ad; return; }
          if (t === 'cins') { sart(h.c === 'e' || h.c === 'k', 'Kadın ya da erkek seç'); Q.c = h.c; if (S) S.K.forEach(k => { if (k.no === Q.no) k.c = h.c; }); return; }
          if (t === 'git') { sart(!Q.ev, 'Masayı açan ayrılamaz, masayı silebilir'); await ayril(r, T, i, simdi); return; }
          if (t === 'cikar') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && !p.ev, 'Oyuncuyu seç'); await ayril(r, T, h.i, simdi); return; }
          if (t === 'ayar') { evSahibi(r, i); const e = hizi(T); ayarAl(T, h.ayar, r.durum !== 'oyun'); if (r.durum === 'oyun' && hizi(T) !== e) hizDegis(r, T, simdi); return; }
          if (t === 'basla') { evSahibi(r, i); ara(); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = 0; }); T.mac = 0; } basla(r, T, simdi); return; }
          if (t === 'lobi') { evSahibi(r, i); ara(); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = 0; }); T.mac = 0; } T.S = null; T.sonuc = null; T.uyan = 0; r.durum = 'lobi'; return; }
          if (t === 'bitir') { evSahibi(r, i); ara(); sart(T.mac > 0, 'Önce bir oyun oynansın'); r.durum = 'bitti'; T.uyan = 0; return; }
          /* oyun */
          sart(r.durum === 'oyun', 'Oyun sürmüyor'); if (t === 'oyunBit') { evSahibi(r, i); bitir(r, T, 'yarim'); return; }
          if (t === 'ilerle') { evSahibi(r, i); if (h.kn !== T.kn) return false; sart(!['iz', 'sabah', 'sonuc'].includes(S.faz), 'Köyün haberi sürüyor'); sart(simdi - S.bas > 5000, 'Biraz bekle, yeni başladı'); ilerle(r, T, simdi); return; }
          const n = S.K.findIndex(q => q.no === Q.no); sart(n >= 0, 'Bu oyunu izliyorsun, bir sonrakinde oynarsın'); const ben = S.K[n], f = S.faz;
          if (t === 'yaz') {
            const m = temiz(h.m, 200), o = h.k; sart(m, 'Mesaj boş'); const son = S.Y.filter(y => y.i === n).slice(-4); sart(son.length < 4 || simdi - son[0].an > 6000, 'Biraz yavaş, mesajların geçiyor');
            if (o === 'm') { sart(ben.sag, 'Ölüler meydanda konuşamaz'); sart(['konus', 'yuz', 'oyla', 'savun', 'karar'].includes(f), 'Meydan boş, sabahı bekle'); sart(f !== 'yuz' || [S.yz.a, S.yz.b].includes(n), 'Şimdi yalnız yüzleşenler konuşuyor'); sart(!S.bag.includes(n), 'Sesin çıkmıyor, bugün konuşamazsın'); sart(f !== 'savun' || S.san === n, 'Şimdi sanık konuşuyor'); } else { sart(odalar(S, n).includes(o), 'Şu an buraya yazamazsın'); S.gz++; }
            mesaj(S, n, o, m, simdi, null, o === 'f' ? { ku: S.ku.find(e => e.d === 'a' && (e.a === n || e.b === n)).id } : null); duy(T, n, o, m, simdi); return;
          }
          // Hazır söz: meydanda sesli okunur, bilgisayarlar ne dendiğini tam anlar. Doğru olması gerekmez
          if (t === 'soz') {
            sart(ben.sag, 'Ölüler meydanda konuşamaz'); sart(['konus', 'oyla'].includes(f) || f === 'savun' && S.san === n || f === 'yuz' && [S.yz.a, S.yz.b].includes(n), 'Meydan boş'); sart(!S.bag.includes(n), 'Sesin çıkmıyor, bugün konuşamazsın'); const id = String(h.id), rl = id.slice(0, 3) === 'rl_' ? X.B[id.slice(3)] : null, B_ = SZ.B[id]; sart(rl ? rl.t === 'k' : Object.keys(SZ.MENU).some(g_ => g_ !== 'gece' && SZ.MENU[g_].some(q => q[0] === id)), 'Bir söz seç'); const ad_ = B_.includes('{}'); if (ad_) sart(S.K[h.s] && S.K[h.s].sag && h.s !== n, 'Bir ev seç');
            const son = S.Y.filter(y => y.i === n && y.k === 'm').pop(); sart(!son || simdi - son.an > 1500, 'Biraz yavaş'); const z = ad_ ? Z.De(S)(id, h.s) : Z.De(S)(id); soyle(T, n, rl ? { ...z, cv: 'rol' } : z, simdi); durt(T, simdi, 2500 + z.m.length * 70); return;
          }
          sart(ben.sag, 'Artık köyde değilsin');
          // Akşam nereye: 'ev', 'ces', 'kah', 'mez' ya da misafir gidilecek ev
          if (t === 'cik') { if (f !== 'gece' || h.kn !== T.kn) return false; const q = isi(S, n); sart(q.c, 'Bu gece dışarı çıkamazsın'); sart(h.s === 'ev' || YOL.YER.includes(h.s) || sagL(S).includes(h.s) && h.s !== n, 'Bir yer seç'); S.cik[n] = h.s; if (q.c !== 'g') { S.sec[n] = -1; S.hz[n] = 1; } herkes(r, T, simdi); return; }
          if (t === 'tep') { if (f !== 'yol' || h.kn !== T.kn) return false; const q = S.gel[n]; sart(q && (YOL.TEP[q.t] || []).includes(h.s), 'Birini seç'); S.tp[n] = h.s; S.hz[n] = 1; herkes(r, T, simdi); return; }
          if (t === 'sahte') { if (f !== 'gece') return false; sart(taraf(ben) === 'v', 'Bunu yalnız cinler yapar'); sart(S.zn !== n, 'Mahzende kilitlisin'); if (h.s === -1 || h.s === S.si) S.si = -1; else { sart(S.sih > 0, 'Sahte iz hakkınız bitti'); sart(S.K[h.s] && S.K[h.s].sag, 'Bir ev seç'); S.si = h.s; } S.gz++; return; }
          // Gece defterinden ya da uydurarak meydana söz koymak
          if (t === 'kart') {
            sart(['konus', 'oyla'].includes(f) || f === 'yuz' && [S.yz.a, S.yz.b].includes(n), 'Meydan boş'); sart(!S.bag.includes(n), 'Sesin çıkmıyor, bugün konuşamazsın'); const q = SZ.KT[h.k]; sart(q, 'Bir söz seç'); if (q[1]) sart(S.K[h.h] && h.h !== n, 'Kim hakkında, seç'); if (h.k === 'kil') sart(Number.isInteger(h.v) && h.v >= 0 && h.v < 6, 'Nasıl biriydi, seç');
            sart(S.idd.filter(x => x.g === S.tur && x.n === n).length < 4, 'Bugün dört söz koydun, yeter'); const c = { k: h.k, ...(q[1] ? { h: h.h } : {}), ...(h.k === 'kil' ? { v: h.v } : {}) }; sart(!S.idd.some(x => x.g === S.tur && x.n === n && x.k === c.k && x.h === c.h && x.v === c.v), 'Bunu söyledin'); const z = Z.kartSoz(S, c); soyle(T, n, z, simdi); durt(T, simdi, 2800 + z.m.length * 70); return;
          }
          if (t === 'yuz') { sart(f === 'konus', 'Yüzleşme meydanda olur'); sart(!S.bag.includes(n), 'Sesin çıkmıyor, bugün konuşamazsın'); sart(S.K[h.h] && S.K[h.h].sag && h.h !== n, 'Kiminle yüzleşeceğini seç'); sart(!S.bag.includes(h.h), 'Onun sesi çıkmıyor'); sart(S.yzd < 2, 'Bugün iki yüzleşme oldu, yeter'); sart(yuzHak(S, n), 'Bugün bir kez çağırdın'); sart(sagL(S).length > 2, 'Dinleyecek kimse yok'); yuzBasla(r, T, n, h.h, simdi); return; }
          if (t === 'yuzOy') { if (f !== 'yuz' || h.kn !== T.kn) return false; sart(yuzOy(S).includes(n), 'Yüzleşen oy veremez'); sart(['a', 'b', 'i'].includes(h.s), 'Birini seç'); S.yz.v[n] = h.s; herkes(r, T, simdi); return; }
          if (t === 'yuzTamam') { if (f !== 'yuz') return false; sart([S.yz.a, S.yz.b].includes(n), 'Yüzleşen bitirir'); S.hz[n] = 1; herkes(r, T, simdi); return; }
          if (t === 'kuyu') { sart(f === 'konus', 'Kuyu başına gündüz gidilir'); sart(S.K[h.h] && S.K[h.h].sag && h.h !== n, 'Kimi çağıracağını seç'); sart(!S.kuh[n], 'Bugün bir kez çağırdın'); sart(!kuyuda(S, n), 'Zaten kuyu başındasın'); sart(!kuyuda(S, h.h), 'O şimdi başkasıyla konuşuyor'); kuyuCagir(T, n, h.h, simdi); return; }
          if (t === 'kuyuK') { const e = S.ku.find(k => k.id === h.id && k.b === n && k.d === 'c'); if (!e || f !== 'konus') return false; sart(!h.e || !kuyuda(S, n), 'Önce oradan ayrıl'); kuyuAc(T, e, simdi, !!h.e); return; }
          if (t === 'kuyuC') { S.ku.forEach(k => { if (k.d !== 'b' && (k.a === n || k.b === n && k.d === 'a')) k.d = 'b'; }); S.gz++; return; }
          if (t === 'vasiyet') { if (h.oto) { const q = X.B[h.oto]; sart(q && q.t === 'k', 'Rolü seç'); ben.vo = q.id; const v = Z.vasiyet(S, n, q.id); ben.vs = v.m; ben.vp = v.s; } else { ben.vs = metin(h.m, 300); delete ben.vo; delete ben.vp; } return; }
          // Tahmin defteri: kim kim? Yalnız yazan görür, oyun sonunda puanlanır
          if (t === 'defter') { const r_ = h.r; sart(S.K[h.s] && h.s !== n, 'Bir ev seç'); ben.df = ben.df || {}; if (!r_) delete ben.df[h.s]; else { sart(['k', 'v', 'y'].includes(r_) || X.B[r_] && S.rl.includes(r_), 'Tahminini seç'); ben.df[h.s] = r_; } return; }
          // Yönlendir: gizli pusula. İmza doğru olmak zorunda değil
          if (t === 'pus') {
            sart(['gece', 'konus', 'oyla', 'savun', 'karar'].includes(f), 'Şimdi pusula yollanmaz'); sart(f !== 'gece' || S.zn !== n, 'Mahzendesin, pusula yollayamazsın'); sart(S.K[h.h] && S.K[h.h].sag && h.h !== n, 'Kime yollayacağını seç'); sart(pusHak(S, n) > 0, 'Bugünlük pusulan bitti'); const q = SZ.PUS.find(x => x[0] === h.c); sart(q || h.c === 'soz', 'Ne yazacağını seç'); const hk = q && q[1].includes('#'); if (hk) sart(S.K[h.o] && S.K[h.o].sag, 'Kim hakkında, seç');
            const im = String(h.im || ''), y = im.slice(0, 2); sart(!im || y === 'a_' && S.K[+im.slice(2)] && +im.slice(2) !== h.h || y === 'r_' && X.B[im.slice(2)] && X.B[im.slice(2)].t === 'k', 'İmzayı seç'); const m = q ? Z.PM(S, q[0], hk ? h.o : -1) : temiz(h.m, 120); sart(m, 'Pusula boş'); pusYaz(T, n, { h: h.h, c: h.c, im, m, ...(hk ? { o: h.o } : {}) }, simdi); return;
          }
          if (t === 'pcev') { const p = S.ps.find(x => x.id === h.id && x.h === n), m = temiz(h.m, 120); sart(p, 'Pusula bulunamadı'); sart(!p.cv, 'Buna cevap yazdın'); sart(m, 'Cevap boş'); p.cv = m; p.ca = simdi; S.gz++; return; }
          // Gelen pusulayı meydanda okumak
          if (t === 'poku') { const p = S.ps.find(x => x.id === h.id && x.h === n); sart(p && !p.ok, 'Bunu okudun'); sart(['konus', 'oyla'].includes(f), 'Meydan boş'); sart(!S.bag.includes(n), 'Sesin çıkmıyor, bugün konuşamazsın'); p.ok = 1; const k_ = { sup: 's', oy: 's', tem: 't', oyma: 't' }[p.c], m = `Bana pusula geldi${p.im ? `, altında “${imza(S, p.im)}” yazıyor` : ', imzası yok'}: “${p.m}”`; mesaj(S, n, 'm', m, simdi); anla(S, n, { m, ...(k_ && p.o !== undefined ? { h: p.o, k: k_, z: 1, nd: 'ps' } : {}) }, simdi); durt(T, simdi, 4200); return; }
          // Gece pencereden seslenme
          if (t === 'ses') { sart(f === 'gece', 'Ancak gece seslenilir'); sart(S.zn !== n, 'Mahzenden sesin duyulmaz'); sart(!(S.dg[n] && S.dg[n].g === S.tur), 'Bu gece seslendin'); const q = SZ.MENU.gece.some(x => x[0] === h.id); const z = q ? Z.De(S)(h.id) : { m: temiz(h.m, 70) }; sart(z.m, 'Ne diyeceksin?'); bagir(S, n, z, simdi); return; }
          if (t === 'hazir') { if (!['rol', 'konus'].includes(f) || h.kn !== T.kn) return false; if (f === 'konus' && S.hz[n]) delete S.hz[n]; else S.hz[n] = 1; herkes(r, T, simdi); return; }
          if (t === 'sec') {
            if (f !== 'gece' || h.kn !== T.kn) return false; const q = isi(S, n), s = h.s; if (q.t === 'tutsak') sart(s === 'bekle', 'Mahzende kilitlisin'); else if (q.t === 'mahzen') { sart(s === 'oldur' || s === 'birak', 'Kararını ver'); sart(s !== 'oldur' || q.can, 'Artık kimseye el kaldıramazsın'); } else if (q.t === 'muska') sart(s === 'tak' || s === 'takma', 'Muskanı tak ya da sakla'); else if (q.t === 'gez') sart(0, 'Nereye gideceğini seç'); else sart(s === -1 && q.gec || q.h.includes(s), 'Bir ev seç'); S.sec[n] = s; if (q.c === 'z') delete S.cik[n]; S.hz[n] = 1; if (taraf(ben) === 'v') { S.gz++; esUy(T, n, s, simdi); } herkes(r, T, simdi); return;
          }
          if (t === 'kapat') { sart(ben.rol === 'aga', 'Mahzenin anahtarı Ağa’da'); sart(!['rol', 'gece', 'iz', 'sabah'].includes(f), 'Mahzene gündüz kapatılır'); if (h.s === -1 || h.s === S.zn) S.zn = -1; else { sart(S.K[h.s] && S.K[h.s].sag && h.s !== n, 'Bir ev seç'); sart(h.s !== S.zs, 'Aynı kişiyi üst üste iki gece kapatamazsın'); S.zn = h.s; } return; }
          if (t === 'muhur') { sart(ben.rol === 'muhtar' && !ben.mh, 'Mühür Muhtar’da'); sart(['konus', 'oyla'].includes(f), 'Mühür meydanda gösterilir'); ben.mh = 1; adimYaz(T, 'muhur', { n }); kayit(S, `Muhtar ${ben.ad} mührünü gösterdi`); if (f === 'oyla') oySay(r, T, simdi); return; }
          if (t === 'oy') { if (f !== 'oyla' || h.kn !== T.kn) return false; const s = h.s; sart(s === -1 || S.K[s] && S.K[s].sag && s !== n, 'Bir ev seç'); if (S.oy[n] === s) delete S.oy[n]; else { S.oy[n] = s; adimYaz(T, 'oy', { a: n, b: s }); } oySay(r, T, simdi); return; }
          if (t === 'sustum') { if (f !== 'savun') return false; sart(S.san === n, 'Savunmayı sanık bitirir'); faz(r, T, 'karar', simdi); return; }
          if (t === 'karar') { if (f !== 'karar' || h.kn !== T.kn) return false; sart(n !== S.san, 'Kendi kararına oy veremezsin'); sart(h.s === 's' || h.s === 'z', 'Kovulsun ya da kalsın de'); S.kar[n] = h.s; herkes(r, T, simdi); return; }
          sart(0, 'Bilinmeyen işlem');
        }); const r = x.r, n = r.kisi.findIndex(q => q.h === k.h); return { ...(x.ayni ? gorunum(r, x.simdi) : x.G), benim: benim(r, n) };
      }
    };
    const imza = (S, im) => im.slice(0, 2) === 'a_' ? S.K[+im.slice(2)].ad : X.B[im.slice(2)].ad;
    // Oyunun ortasında kalkan köyden kaçmış sayılır, rolü açıklanır
    async function ayril(r, T, i, simdi) {
      const S = T.S, no = r.kisi[i].no; r.kisi.splice(i, 1); await kaydir(r, i); if (r.durum !== 'oyun') return; const n = S.K.findIndex(k => k.no === no); if (n < 0 || !S.K[n].sag) return; kayit(S, `Köyden kaçtı: ${S.K[n].ad}, ${X.B[S.K[n].rol].ad}`); oldu(S, n, 'kacti'); terfi(S); adimYaz(T, 'kacti', { n }); S.gz++;
      if (['iz', 'sabah', 'sonuc'].includes(S.faz)) return; const b = bittiMi(S); if (b) return bitir(r, T, b); if (S.san === n && ['savun', 'karar'].includes(S.faz)) return geceBasla(r, T, simdi); if (S.faz === 'yuz' && S.yz && (S.yz.a === n || S.yz.b === n)) return yuzBit(r, T, simdi); if (S.faz === 'oyla') oySay(r, T, simdi); else herkes(r, T, simdi);
    }
    const { tik, ...is } = IS;
    return {
      EN, botsuz: 1, ayarAl, is, tik, gorunum: (r, simdi) => gorunum(r, simdi), veri: () => ({ ayar: { hiz: 'n', tv: 0, sr: 'n', dg: 'oto', rl: {}, bs: null }, bad: Z.kar(Z.ADLAR), mac: 0, kn: 0, no: 0 }),
      kisi: (r, k) => yeniKisi(r, k.ad, { ...(k.piyon === undefined ? {} : { piyon: k.piyon }), ...(k.pul === undefined ? {} : { pul: k.pul }), ...(['e', 'k'].includes(k.cins) ? { c: k.cins } : {}), ...(k.ev ? { ev: 1 } : {}) }),
      once: () => null, yayin: (r, simdi, adim) => gorunum(r, simdi, adim), ek: (r, i) => i < 0 ? {} : { benim: benim(r, i) },
      // Oyun sürerken gelen izler, bir sonraki oyunda rol alır. Telefonu kapanan aynı adla yerine döner
      katil(r, T, simdi, ad, b) { const ayni = (x, y) => x.toLocaleLowerCase('tr') === y.toLocaleLowerCase('tr'), i = ad ? r.kisi.findIndex(k => ayni(k.ad, ad)) : -1; if (i >= 0 && !r.kisi[i].ev && simdi - (r.gor[i] || 0) > KOPUK) return i; sart(r.kisi.length < EN, 'Masa dolu'); adKontrol(r, ad); return r.kisi.push(yeniKisi(r, ad, { ...(Number.isInteger(b.piyon) ? { piyon: b.piyon } : {}), ...(Number.isInteger(b.pul) ? { pul: b.pul } : {}), ...(['e', 'k'].includes(b.cins) ? { c: b.cins } : {}) })) - 1; },
      bosMu: r => r.durum !== 'oyun'
    };
  }
  g.OYUN_SUNUCU = Object.assign(g.OYUN_SUNUCU || {}, { koy: kur });
})(globalThis);
