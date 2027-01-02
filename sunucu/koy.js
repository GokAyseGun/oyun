// Karanlık Köy: gece herkes gizlice seçer, sabah ölenler açıklanır, gündüz konuşulur, oylanır, yargılanır. Hepsi burada yürür.
// Roller, gece seçimleri, gizli yazışmalar ve yaşayanların vasiyeti yayına girmez; herkes yalnız kendininkini 'benim' alanında alır.
(function (g) {
  'use strict';
  const { sart, temiz, KOPUK } = g.CEKIRDEK.ARAC, X = g.KOY, Z = g.KOY_ZEKA, EN = 15, AZ = 4, MAH = 2;
  const SR = { n: { rol: 60, gece: 60, konus: 150, oyla: 60, savun: 40, karar: 30 }, h: { rol: 35, gece: 35, konus: 75, oyla: 35, savun: 25, karar: 20 }, y: {} };
  const rs = n => { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; };
  const metin = (s, n) => String(s == null ? '' : s).normalize('NFC').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ').replace(/ +/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);

  function kur({ islem: cIslem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }) {
    const islem = (bul, fn) => cIslem(bul, fn, 'koy'), sirasi = (r, no) => r.kisi.findIndex(k => k.no === no);
    const yeniKisi = (r, ad, ek) => ({ no: r.veri.no = (r.veri.no || 0) + 1, ad, g: 0, ...ek });
    const adimYaz = (T, t, ek) => T.adim.push({ t, ...ek }), taraf = k => X.B[k.rol].t, sagL = S => S.K.map((k, n) => n).filter(n => S.K[n].sag), rolu = (S, rol) => S.K.findIndex(k => k.sag && k.rol === rol);
    const kopuk = (r, S, n, simdi) => { if (S.K[n].bot) return false; const i = sirasi(r, S.K[n].no); return i < 0 || simdi - (r.gor[i] || 0) > KOPUK; }, haber = (S, n, m, c, v) => (S.hb[n] = S.hb[n] || []).push({ g: S.tur, m, ...(c ? { c } : {}), ...(v ? { v } : {}) });
    const hizi = T => T.ayar.sr === 'yok' ? 'y' : T.ayar.sr, carp = T => X.HIZ[hizi(T)] || 1, insanlar = S => sagL(S).filter(n => !S.K[n].bot);
    // Bilgisayar sayısı: seçilmediyse az kişide köy 8 kişiye tamamlanır
    const botSay = (r, T) => { const n = r.kisi.length, b = T.ayar.bs; return Number.isInteger(b) ? Math.max(0, AZ - n, Math.min(EN - n, b)) : n < AZ ? 8 - n : 0; }, botAd = (r, T) => { const K = r.kisi.map(k => k.ad.toLocaleLowerCase('tr')); return (T.bad || Z.ADLAR).filter(a => !K.includes(a.toLocaleLowerCase('tr'))).slice(0, botSay(r, T)); };
    const vampirler = S => sagL(S).filter(n => taraf(S.K[n]) === 'v'), kayit = (S, m) => { const L = S.kay; if (!L.length || L[L.length - 1].g !== S.tur) L.push({ g: S.tur, L: [] }); L[L.length - 1].L.push(m); };

    /* ---------- faz geçişleri ---------- */
    function faz(r, T, f, simdi, ms) { const S = T.S; S.faz = f; S.bas = simdi; S.hz = {}; S.hk = carp(T); T.kn++; const s = ms || (SR[hizi(T)][f] || 0) * 1000; S.biter = s ? simdi + s : 0; S.sure = s; S.bz = []; planla(T, simdi); uyar(T); adimYaz(T, 'faz', { f }); }
    // Sunucu sıradaki işe uyanır: bölümün sonu ya da bir bilgisayarın hamlesi
    const uyar = T => { const S = T.S, b = S.bz && S.bz.length ? Math.min(...S.bz.map(q => q.t)) : 0; T.uyan = S.biter && b ? Math.min(S.biter, b) : S.biter || b; };
    function basla(r, T, simdi) {
      const L = r.kisi.map(k => ({ no: k.no, ad: k.ad })).concat(botAd(r, T).map((ad, i) => ({ no: -1 - i, ad, bot: 1 }))), n = L.length, A = T.ayar; sart(n >= AZ, `En az ${AZ} kişi gerekir`); let D;
      if (A.dg === 'sec') { D = []; for (const x of X.R) for (let i = 0; i < (A.rl[x.id] || 0); i++) D.push(x.id); sart(D.length <= n, `${D.length} rol seçili ama ${n} kişi var`); while (D.length < n) D.push('koylu'); const v = D.filter(d => X.B[d].t === 'v').length; sart(v > 0 || D.includes('kurt'), 'En az bir vampir seç'); sart(v * 2 < n, 'Vampir sayısı çok, köyün şansı kalmaz'); sart(D.some(d => X.B[d].t === 'k'), 'En az bir köylü rolü olmalı'); if (v && !D.includes('vampir') && !D.includes('bas')) D[D.findIndex(d => X.B[d].t === 'v')] = 'vampir'; } else D = X.dagit(n, rs);
      const Q = D.slice(); for (let i = n - 1; i > 0; i--) { const j = rs(i + 1); [Q[i], Q[j]] = [Q[j], Q[i]]; } const cok = n >= 9 ? 2 : 1;
      T.mac++; T.sonuc = null; const S = T.S = { K: L.map((k, i) => ({ no: k.no, ad: k.ad, ...(k.bot ? { bot: 1 } : {}), bl: {}, zi: L.map(() => Math.round((Z.rnd() - .5) * 130) / 100), rol: Q[i], ilk: Q[i], sag: 1, ...(Q[i] === 'avci' ? { fs: cok } : Q[i] === 'aga' ? { id: cok } : Q[i] === 'kacak' ? { ms: cok + 1 } : {}) })), rl: D, tur: 0, gz: 0, mah: 0, zn: -1, san: -1, oy: {}, kar: {}, sec: {}, bag: [], Y: [], hb: {}, ol: [], kay: [], sp: {}, kz: [], sn: null, id: [], ri: {}, og: [], vb: {}, bz: [], agir: n >= 9 ? 3 : 2 };
      S.K.forEach(k => { if (k.rol === 'kanli') { const H = S.K.map((q, i) => i).filter(i => taraf(S.K[i]) === 'k' && S.K[i].rol !== 'muhtar'), HH = H.length ? H : S.K.map((q, i) => i).filter(i => taraf(S.K[i]) === 'k'); k.hs = HH[rs(HH.length)]; } });
      r.durum = 'oyun'; faz(r, T, 'rol', simdi); adimYaz(T, 'mac', { n: T.mac });
    }
    function geceBasla(r, T, simdi) { const S = T.S; S.tur++; S.sec = {}; S.oy = {}; S.kar = {}; S.san = -1; S.ol = []; S.mah = 0; S.bag = []; if (S.zn >= 0 && (rolu(S, 'aga') < 0 || !S.K[S.zn].sag)) S.zn = -1; faz(r, T, 'gece', simdi); if (S.zn >= 0) { haber(S, S.zn, 'Ağa seni mahzenine kapattı.', 'kotu'); } S.gz++; }
    const agirlik = (S, n) => S.K[n].mh ? S.agir : 1;
    // Gereken oy: bağlantısı kopan ve oy vermeyen kişi çoğunluğu engellemez
    const gereken = (r, S, simdi) => { const t = sagL(S).filter(n => S.oy[n] !== undefined || !kopuk(r, S, n, simdi)).reduce((a, n) => a + agirlik(S, n), 0); return Math.floor(t / 2) + 1; };
    function oylaBasla(r, T, simdi) { const S = T.S; S.oy = {}; S.kar = {}; S.san = -1; S.sn = null; S.yo = 0; faz(r, T, 'oyla', simdi); }
    function bittiMi(S) { const A = sagL(S), v = vampirler(S).length, kr = rolu(S, 'kurt') >= 0; if (!A.length) return 'yok'; if (kr) return A.length <= 2 ? 'kurt' : ''; if (!v) return A.some(n => taraf(S.K[n]) === 'k') ? 'koy' : 'yok'; return v * 2 >= A.length ? 'vampir' : ''; }
    function bitir(r, T, trf) {
      const S = T.S, kz = S.K.map((k, n) => n).filter(n => { const k = S.K[n]; return S.kz.includes(n) || trf === 'koy' && taraf(k) === 'k' || trf === 'vampir' && taraf(k) === 'v' || trf === 'kurt' && k.rol === 'kurt' || trf !== 'yarim' && k.rol === 'kacak' && k.sag; }); kz.forEach(n => { const i = sirasi(r, S.K[n].no); if (i >= 0) r.kisi[i].g++; });
      let bur = -1, en = 0; S.K.forEach((k, n) => { if (taraf(k) !== 'k') return; const a = (S.sp[n] || []).filter(h => taraf(S.K[h]) === 'v' || S.K[h].rol === 'kurt').length; if (a > en) { en = a; bur = n; } });
      T.sonuc = { trf, kz, tur: S.tur, K: S.K.map(k => ({ no: k.no, ad: k.ad, rol: k.rol, ...(k.bot ? { bot: 1 } : {}), ...(k.ilk !== k.rol ? { ilk: k.ilk } : {}), sag: k.sag, cik: k.cik || null, hs: k.hs })), kay: S.kay, bur, burN: en }; r.durum = 'son'; T.uyan = 0; T.kn++; adimYaz(T, 'macson', { trf });
    }
    // Vampirlerin kan içeni kalmadıysa kalanlardan biri vampir olur
    function terfi(S) { const V = vampirler(S); if (V.length && !V.some(n => ['bas', 'vampir'].includes(S.K[n].rol))) { const n = V[0]; kayit(S, `${S.K[n].ad} artık Vampir`); S.K[n].rol = 'vampir'; haber(S, n, 'Kan içen kalmadı. Artık Vampir sensin.', 'kotu'); } }
    function oldu(S, n, ned) { const k = S.K[n]; if (!k.sag) return; k.sag = 0; olenSoz(S, n); k.cik = { g: S.tur, n: ned, c: rs(X.NED[ned].length) }; delete S.oy[n]; delete S.sec[n]; for (const m in S.oy) if (S.oy[m] === n) delete S.oy[m]; if (S.zn === n) S.zn = -1; if (ned !== 'surgun') { const d = S.K.findIndex(q => q.sag && q.rol === 'kanli' && q.hs === n); if (d >= 0 && !S.kz.includes(d)) { S.K[d].rol = 'deli'; haber(S, d, `Hasmın ${k.ad} senden önce gitti. Aklını kaçırdın: artık Köyün Delisi’sin, sürülürsen kazanırsın.`, 'kotu'); kayit(S, `${S.K[d].ad} aklını kaçırdı, Köyün Delisi oldu`); } } }

    /* ---------- gece ---------- */
    // Bu gece kişiden ne beklendiği; h: seçebilecekleri, gec: boş geçebilir mi
    function isi(S, n) {
      const k = S.K[n]; if (!k.sag) return null; if (S.zn === n) return { t: 'tutsak' }; const H = sagL(S).filter(m => m !== n), sp = { t: 'suphe', h: H }, ilk = S.tur < 2;
      if (k.rol === 'aga' && S.zn >= 0) return { t: 'mahzen', can: k.id > 0 ? 1 : 0 };
      if (k.rol === 'sifaci') return { t: 'guc', h: sagL(S).filter(m => m !== k.sk && (m !== n || !k.kk)), gec: 1 };
      if (['bekci', 'jandarma'].includes(k.rol)) return { t: 'guc', h: H, gec: 1 };
      if (['buyucu', 'dilbag'].includes(k.rol)) return { t: 'guc', h: H.filter(m => taraf(S.K[m]) !== 'v'), gec: 1 };
      if (['bas', 'vampir'].includes(k.rol)) return ilk ? { ...sp, ilk: 1 } : { t: 'guc', h: H.filter(m => taraf(S.K[m]) !== 'v'), gec: 1 };
      if (k.rol === 'avci' && k.fs > 0 && !ilk) return { t: 'guc', h: H, gec: 1 };
      if (k.rol === 'kurt' && S.tur % 2 === 0) return { t: 'guc', h: H, gec: 1 };
      if (k.rol === 'kacak' && k.ms > 0 && !ilk) return { t: 'muska' };
      return sp;
    }
    function geceCoz(r, T, simdi) {
      const S = T.S, sec = n => { if (n < 0) return -1; const q = isi(S, n), s = S.sec[n]; return q && q.t === 'guc' && Number.isInteger(s) && q.h.includes(s) ? s : -1; }, ad = n => S.K[n].ad, V = [], Sal = [], A = sagL(S), one = rol => { const n = rolu(S, rol); return [n, sec(n)]; }, git = (k, h) => V.push([k, h]), zn = S.zn;
      A.forEach(n => { const q = isi(S, n); if (q && q.t === 'suphe' && Number.isInteger(S.sec[n]) && q.h.includes(S.sec[n])) (S.sp[n] = S.sp[n] || []).push(S.sec[n]); });
      const aga = rolu(S, 'aga'); let idam = -1; if (aga >= 0 && zn >= 0) { kayit(S, `Ağa ${ad(aga)} mahzene kapattı: ${ad(zn)}`); if (S.sec[aga] === 'oldur' && S.K[aga].id > 0) idam = zn; }
      // birden fazla aynı rol seçilmiş olabilir, hepsi tek tek işlenir
      const hep = rol => A.filter(n => S.K[n].rol === rol).map(n => [n, sec(n)]).filter(q => q[1] >= 0), koru = {}, muska = {}, bek = [];
      for (const [n, h] of hep('sifaci')) { koru[h] = n; git(n, h); if (h === n) S.K[n].kk = 1; kayit(S, `Şifacı ${ad(n)} korudu: ${ad(h)}`); } A.forEach(n => { if (S.K[n].rol === 'sifaci') S.K[n].sk = sec(n); });
      A.forEach(n => { const k = S.K[n]; if (k.rol === 'kacak' && S.sec[n] === 'tak' && isi(S, n).t === 'muska') { k.ms--; muska[n] = 1; kayit(S, `Kaçak ${ad(n)} muskasını taktı`); } });
      const B = hep('bas')[0], W = hep('vampir')[0], hd = B ? B[1] : W ? W[1] : -1; if (hd >= 0) { const y = A.find(n => S.K[n].rol === 'vampir' && n !== zn), k = y === undefined ? B[0] : y; git(k, hd); Sal.push({ h: hd, ned: 'vampir', k }); kayit(S, `Vampir ${ad(k)} eve girdi: ${ad(hd)}`); }
      for (const [n, h] of hep('avci')) { S.K[n].fs--; git(n, h); Sal.push({ h, ned: 'avci', k: n }); kayit(S, `Avcı ${ad(n)} ateş etti: ${ad(h)}`); }
      for (const [n, h] of hep('jandarma')) { git(n, h); const s = ['vampir', 'buyucu', 'dilbag', 'kurt'].includes(S.K[h].rol); haber(S, n, s ? `${ad(h)} şüpheli. Evinde kan izi buldun.` : `${ad(h)} temiz çıktı. Evinde bir şey bulamadın.`, s ? 'kotu' : 'iyi', { h, k: s ? 's' : 't' }); S.K[n].bl[h] = s ? 11 : -5; kayit(S, `Jandarma ${ad(n)} evini aradı: ${ad(h)}, ${s ? 'şüpheli' : 'temiz'}`); }
      for (const [n, h] of hep('buyucu')) { git(n, h); S.vb[h] = S.K[h].rol; S.K[n].bl[h] = 0; vampirler(S).forEach(v => haber(S, v, `Kazan gösterdi: ${ad(h)}, ${X.B[S.K[h].rol].ad}.`)); kayit(S, `Büyücü ${ad(n)} kimliğini gördü: ${ad(h)}`); }
      for (const [n, h] of hep('dilbag')) { git(n, h); if (h !== zn) S.bag.push(h); kayit(S, `Dil Bağlayan ${ad(n)} dilini bağladı: ${ad(h)}`); }
      for (const [n, h] of hep('bekci')) git(n, h);
      for (const [n, h] of hep('kurt')) { git(n, h); kayit(S, `Kurt Adam ${ad(n)} eve girdi: ${ad(h)}`); if (h !== zn) { Sal.push({ h, ned: 'kurt', k: n }); V.forEach(([k, y]) => { if (y === h && k !== n) Sal.push({ h: k, ned: 'kurt', k: n }); }); } }
      for (const [n, h] of hep('bekci')) { const L = [...new Set(V.filter(q => q[1] === h && q[0] !== n).map(q => ad(q[0])))]; bek.push([n, h, [...new Set(V.filter(q => q[1] === h && q[0] !== n).map(q => q[0]))]]); haber(S, n, L.length ? `Gece bu eve gelenler (${ad(h)}): ${L.join(', ')}.` : `${ad(h)}: gece boyu kapısına kimse gelmedi.`, L.length ? 'kotu' : 'iyi'); kayit(S, `Bekçi ${ad(n)} gözetledi: ${ad(h)}`); }
      const olen = {}; if (idam >= 0) { olen[idam] = 'aga'; const k = S.K[aga]; if (taraf(S.K[idam]) === 'k') { k.id = 0; haber(S, aga, `${ad(idam)} masummuş. Bir daha kimseye el kaldıramazsın.`, 'kotu'); } else k.id--; }
      const kurtaran = new Set(); for (const s of Sal) {
        if (olen[s.h]) continue; if (s.h === zn) { haber(S, s.k, 'Gittiğin evde kimse yoktu.'); continue; } if (s.ned === 'vampir' && S.K[s.h].rol === 'kurt') { haber(S, s.k, `${ad(s.h)}: dişin ona geçmedi. Bu insan değil.`, 'kotu'); haber(S, s.h, 'Gece boynuna uzanan bir vampiri geri püskürttün.', 'iyi'); continue; }
        if (koru[s.h] !== undefined) { if (!kurtaran.has(s.h)) { kurtaran.add(s.h); haber(S, s.h, 'Gece saldırıya uğradın, Şifacı yetişti.', 'iyi'); if (koru[s.h] !== s.h) { haber(S, koru[s.h], `Gece ${ad(s.h)} saldırıya uğradı, sen kurtardın.`, 'iyi', { h: s.h, k: 'kurtardi' }); S.K[koru[s.h]].bl[s.h] = -4; } kayit(S, `Kurtuldu: ${ad(s.h)}`); } continue; }
        if (muska[s.h]) { haber(S, s.h, 'Gece saldırıya uğradın, muskan seni korudu.', 'iyi'); kayit(S, `Muska korudu: ${ad(s.h)}`); continue; } olen[s.h] = s.ned; if (s.ned === 'avci' && taraf(S.K[s.h]) === 'k') { S.K[s.k].fs = 0; haber(S, s.k, `${ad(s.h)} köydendi. Tüfeğini gömdün.`, 'kotu'); }
      }
      bek.forEach(([n, h, L]) => { if (olen[h] && olen[h] !== 'aga') L.forEach(m => { S.K[n].bl[m] = (S.K[n].bl[m] || 0) + 6 / L.length; (S.hb[n] = S.hb[n] || []).forEach(q => { if (q.g === S.tur && !q.v) q.v = { h: m, k: 's' }; }); }); });
      S.ol = Object.keys(olen).map(Number); S.sz = S.ol.length ? 0 : (S.sz || 0) + 1; S.ol.forEach(n => { kayit(S, `Öldü: ${ad(n)}, ${X.B[S.K[n].rol].ad}`); oldu(S, n, olen[n]); }); terfi(S); S.bag = S.bag.filter(n => S.K[n].sag); S.bag.forEach(n => haber(S, n, 'Dilin bağlandı. Bugün meydanda tek söz etme.', 'kotu')); S.zs = S.zn; S.zn = -1; S.gz++; sagL(S).forEach(n => { if (S.K[n].bot) S.K[n].vs = Z.vasiyet(S, n); });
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
      S.sn = { n, su, sz, a, b, sur: sur ? 1 : 0, ...(sur && k.rol === 'deli' ? { deli: 1 } : {}) }; if (sur) { S.og.push({ t: taraf(k), su, sz }); kayit(S, `Köyden sürüldü: ${k.ad}, ${X.B[k.rol].ad}`); if (k.rol === 'deli') S.kz.push(n); const d = S.K.findIndex(q => q.sag && q.rol === 'kanli' && q.hs === n); if (d >= 0) { S.kz.push(d); haber(S, d, `Hasmın ${k.ad} sürüldü. Davan bitti, kazandın!`, 'iyi'); S.gz++; } oldu(S, n, 'surgun'); terfi(S); S.gz++; }
      faz(r, T, 'sonuc', simdi, X.sonucS({ sur, vs: (k.vs || '').length }, carp(T)));
    }
    // Süre dolunca ya da masayı açan ilerletince
    function ilerle(r, T, simdi) {
      const S = T.S, f = S.faz; if (f === 'rol') return geceBasla(r, T, simdi); if (f === 'gece') return geceCoz(r, T, simdi);
      if (f === 'sabah') { const b = bittiMi(S); if (b) return bitir(r, T, b); S.hz = {}; return faz(r, T, 'konus', simdi); }
      if (f === 'konus') return oylaBasla(r, T, simdi); if (f === 'oyla') return geceBasla(r, T, simdi); if (f === 'savun') return faz(r, T, 'karar', simdi); if (f === 'karar') return kararVer(r, T, simdi);
      if (f === 'sonuc') { const b = bittiMi(S); if (b) return bitir(r, T, b); if (S.sn.sur || S.mah >= MAH) return geceBasla(r, T, simdi); return oylaBasla(r, T, simdi); }
    }
    // Oylamayı yalnız insanlar ister; bilgisayarlar acele ettirmez
    const istek = (r, S, simdi) => { const t = insanlar(S).filter(n => S.hz[n] || !kopuk(r, S, n, simdi)).length; return t ? Math.floor(t / 2) + 1 : 99; };
    function herkes(r, T, simdi) {
      const S = T.S, A = sagL(S), hz = n => S.hz[n] || kopuk(r, S, n, simdi); if (S.faz === 'rol' && A.every(hz)) return geceBasla(r, T, simdi); if (S.faz === 'gece' && A.every(hz)) { const t = Math.max(simdi + 1500, S.bas + 11000 * carp(T)); if (!S.biter || S.biter > t) S.biter = t; uyar(T); return; }
      if (S.faz === 'konus' && A.filter(n => S.hz[n]).length >= istek(r, S, simdi)) return oylaBasla(r, T, simdi); if (S.faz === 'karar' && A.every(n => n === S.san || S.kar[n] || kopuk(r, S, n, simdi))) return kararVer(r, T, simdi);
    }

    /* ---------- bilgisayar köylüler ---------- */
    function mesaj(S, n, o, m, simdi) { S.Y.push({ k: o, i: n, m, an: simdi, g: S.tur }); const L = S.Y.filter(y => y.k === o); if (L.length > 60) S.Y.splice(S.Y.indexOf(L[0]), 1); }
    // İddia defteri: aynı kişinin aynı ev için son sözü geçerlidir
    function iddia(S, n, q) { if (q.rol) S.ri[n] = q.rol; if (Number.isInteger(q.h) && q.h >= 0 && (q.k === 's' || q.k === 't')) { const e = S.id.findIndex(x => x.n === n && x.h === q.h); if (e >= 0) { if (S.id[e].k === q.k && !S.id[e].z) return; S.id.splice(e, 1); } S.id.push({ n, h: q.h, k: q.k, ...(q.z ? { z: 1 } : {}), ...(q.r ? { r: 1 } : {}) }); } }
    // Ölenin bildikleri vasiyetiyle köye kalır
    function olenSoz(S, n) { const k = S.K[n]; if (k.bot) { if (taraf(k) === 'k') (S.hb[n] || []).forEach(h => { if (h.v && ['jandarma', 'bekci'].includes(k.rol)) iddia(S, n, h.v); }); } else if (k.vs) Z.oku(S, n, k.vs).id.forEach(q => iddia(S, n, q)); }
    const ara = (a, b) => a + Z.rnd() * (b - a);
    function planla(T, simdi) {
      const S = T.S, f = S.faz, c = carp(T), B = sagL(S).filter(n => S.K[n].bot), ek = (t, n, k, v) => S.bz.push({ t: Math.round(simdi + t * c), n, k, ...(v || {}) }); if (!B.length && !S.K.some(k => k.bot)) return;
      if (f === 'rol') { if (B.length) ek(1500, -1, 'hazir'); return; }
      if (f === 'gece') { B.forEach(n => ek([2600, 5200, 8200][['bas', 'vampir'].includes(S.K[n].rol) ? 2 : Math.floor(Z.rnd() * 3)], n, 'sec')); const v = vampirler(S); if (v.some(n => !S.K[n].bot)) { const e = Z.kar(v.filter(n => S.K[n].bot && n !== S.zn))[0]; if (e !== undefined) ek(4200, e, 'gizli', { o: 'v' }); } if (S.zn >= 0) { const a = rolu(S, 'aga'); if (S.K[S.zn].bot !== S.K[a].bot) ek(3200, S.K[S.zn].bot ? S.zn : a, 'gizli', { o: 'z' }); } return; }
      if (f === 'konus') {
        const K = Z.kar(B.filter(n => !S.bag.includes(n))).filter((n, i) => i < 7 || S.ri[n]), bl = n => (S.hb[n] || []).some(h => h.g === S.tur && h.v && h.v.k === 's') ? 1 : 0; K.sort((a, b) => bl(b) - bl(a)); let t = 3500; K.forEach(n => { ek(t, n, 'soz'); t += ara(3600, 5200); }); K.slice(0, Math.ceil(K.length / 3)).forEach(n => { ek(t + 2500, n, 'soz'); t += ara(4200, 6000); });
        const a = rolu(S, 'aga'), m = rolu(S, 'muhtar'); if (a >= 0 && S.K[a].bot) ek(Math.max(6000, t * .7), a, 'kapat'); if (m >= 0 && S.K[m].bot && !S.K[m].mh && (S.tur > 2 || S.tur === 2 && Z.rnd() < .5)) ek(t * .5, m, 'muhur'); if (!insanlar(S).length) ek(t + 2500, -1, 'gec'); return;
      }
      if (f === 'oyla') { let t = 2600; Z.kar(B).forEach(n => { ek(t, n, 'oy'); t += ara(900, 2000); }); return; }
      if (f === 'savun') { if (S.K[S.san].bot) { if (!S.bag.includes(S.san)) ek(2600, S.san, 'savun'); ek(9500, S.san, 'sustum'); } return; }
      if (f === 'karar') B.filter(n => n !== S.san).forEach(n => ek([2200, 4000, 6000][Math.floor(Z.rnd() * 3)], n, 'karar'));
    }
    // Sırası gelen hamleler tek tek oynanır; bölüm değişirse kalanlar silinmiş olur
    function zaman(r, T, simdi) {
      const S = T.S, kn = T.kn; let oldu_ = 0; for (let i = 0; i < 40 && T.kn === kn && r.durum === 'oyun'; i++) { const L = S.bz.filter(q => q.t <= simdi + 60).sort((a, b) => a.t - b.t)[0]; if (!L) break; S.bz.splice(S.bz.indexOf(L), 1); oldu_ = 1; oynat(r, T, L, simdi); if (['oy', 'oy2', 'soz', 'cevap'].includes(L.k)) break; }
      if (T.kn !== kn || r.durum !== 'oyun') return; if (S.biter && simdi >= S.biter - 40 && !(oldu_ && S.bz.some(q => q.t <= simdi + 60))) return ilerle(r, T, simdi); uyar(T); if (T.uyan && T.uyan < simdi + 350) T.uyan = simdi + 350;
    }
    function oynat(r, T, q, simdi) {
      const S = T.S, n = q.n, k = n >= 0 ? S.K[n] : null, f = S.faz; if (k && (!k.sag && q.o !== 'r' || !k.bot)) return; const de = z => { if (!z || !z.m || S.bag.includes(n)) return; mesaj(S, n, 'm', z.m, simdi); iddia(S, n, z); };
      if (q.k === 'hazir') { sagL(S).forEach(m => { if (S.K[m].bot) S.hz[m] = 1; }); return herkes(r, T, simdi); }
      if (q.k === 'gec') return ilerle(r, T, simdi);
      if (q.k === 'sec') { const w = isi(S, n); if (!w) return; let s = Z.geceSec(S, n, w); if (w.h && s !== -1 && !w.h.includes(s)) s = w.gec ? -1 : w.h[0]; if (s === -1 && !w.gec && w.h) s = w.h[0]; S.sec[n] = s === undefined || s === null ? -1 : s; S.hz[n] = 1; if (taraf(k) === 'v') S.gz++; return herkes(r, T, simdi); }
      if (q.k === 'gizli') { if (!odalar(S, n).includes(q.o)) return; mesaj(S, n, q.o, q.m || Z.gizli(S, n, q.o), simdi); S.gz++; return; }
      if (q.k === 'soz' || q.k === 'cevap') { if (!['konus', 'oyla'].includes(f)) return; return de(q.k === 'soz' ? Z.soz(S, n) : Z.cevap(S, n, q.kim, q.soru)); }
      if (q.k === 'kapat') { if (S.zn < 0) S.zn = Z.kapat(S, n); return; }
      if (q.k === 'muhur') { if (k.rol !== 'muhtar' || k.mh) return; k.mh = 1; adimYaz(T, 'muhur', { n }); kayit(S, `Muhtar ${k.ad} mührünü gösterdi`); return; }
      if (q.k === 'oy' || q.k === 'oy2') { if (f !== 'oyla') return; const e = S.oy[n], s = Z.oy(S, n, q.k === 'oy2'); if (s === -1 || S.K[s] && S.K[s].sag && s !== n) { S.oy[n] = s; if (e !== s) adimYaz(T, 'oy', { a: n, b: s }); } return oySay(r, T, simdi); }
      if (q.k === 'savun') { const z = Z.savun(S, n); return de(z); } if (q.k === 'sustum') return faz(r, T, 'karar', simdi);
      if (q.k === 'karar') { if (n === S.san) return; S.kar[n] = Z.karar(S, n); return herkes(r, T, simdi); }
    }
    // İnsanın yazdığını bilgisayarlar duyar; adı geçen ya da suçlanan cevap verir
    function duy(T, n, o, m, simdi) {
      const S = T.S, c = carp(T), q = Z.oku(S, n, m), ek = (t, k, v) => { S.bz.push({ t: Math.round(simdi + t * c), ...k, ...v }); uyar(T); }; if (!S.K.some(k => k.bot)) return;
      if (o === 'm') { if (q.rol) iddia(S, n, { rol: q.rol }); q.id.forEach(x => iddia(S, n, x)); if (!['konus', 'oyla'].includes(S.faz)) return; const H = [...new Set(q.soru.concat(q.id.filter(x => x.k === 's').map(x => x.h)))].filter(h => S.K[h].bot && S.K[h].sag && !S.bag.includes(h) && !S.bz.some(x => x.k === 'cevap' && x.n === h)).slice(0, 2); H.forEach((h, i) => ek(2400 + i * 2600, { n: h, k: 'cevap' }, { kim: n, soru: q.soru.includes(h) ? 1 : 0 })); }
      else if (o === 'r') { if (!S.K[n].sag) q.id.forEach(x => iddia(S, n, { ...x, r: 1 })); else if (S.K[n].rol === 'falci') { const B = S.K.map((k, i) => i).filter(i => S.K[i].bot && !S.K[i].sag); if (B.length && !S.bz.some(x => x.o === 'r')) ek(2600, { n: Z.sec(B), k: 'gizli' }, { o: 'r' }); } }
      else if (o === 'z') { const a = rolu(S, 'aga'), h = n === a ? S.zn : a; if (S.K[h] && S.K[h].bot && !S.bz.some(x => x.o === 'z')) ek(2400, { n: h, k: 'gizli' }, { o: 'z' }); }
      else if (o === 'v' && q.and.length) esUy(T, n, q.and.find(h => taraf(S.K[h]) !== 'v'), simdi);
    }
    // İnsan vampir bir ev seçince ya da yazınca bilgisayar eşi ona uyar
    function esUy(T, n, s, simdi) { const S = T.S; if (S.tur < 2 || !Number.isInteger(s) || s < 0 || !S.K[s] || !S.K[s].sag || taraf(S.K[s]) === 'v') return; vampirler(S).filter(m => m !== n && S.K[m].bot && m !== S.zn && ['bas', 'vampir'].includes(S.K[m].rol)).forEach(m => { S.bz = S.bz.filter(q => !(q.n === m && q.k === 'sec')); if (S.sec[m] !== s) { S.sec[m] = s; mesaj(S, m, 'v', `Tamam, ${S.K[s].ad}.`, simdi); } S.hz[m] = 1; S.gz++; }); uyar(T); }
    // Hız oyun sürerken değişince içinde bulunulan bölümün süresi yeniden kurulur
    function hizDegis(r, T, simdi) { const S = T.S; if (['sabah', 'sonuc'].includes(S.faz)) return; const s = (SR[hizi(T)][S.faz] || 0) * 1000, e = S.hk || 1, c = carp(T); S.hk = c; S.sure = s; S.biter = s ? Math.max(simdi + 8000, S.bas + s) : 0; S.bz.forEach(q => { q.t = Math.round(simdi + Math.max(0, q.t - simdi) * c / e); }); uyar(T); adimYaz(T, 'hiz', { h: hizi(T) }); if (S.faz === 'oyla') oySay(r, T, simdi); else herkes(r, T, simdi); }

    /* ---------- görünüm ---------- */
    function gorunum(r, simdi, A) {
      const T = r.veri, S = T.S; if (T.ayar.sr === 'yok') T.ayar.sr = 'y'; const oy = S && r.durum === 'oyun', Q = T.sonuc;
      return { oyun: 'koy', id: r.id, v: r.v, durum: r.durum, simdi, ayar: T.ayar, mac: T.mac, kn: T.kn, uyan: T.uyan || 0, sy: sahipsiz(r, simdi), A: A || [], kisi: r.kisi.map((k, i) => ({ no: k.no, ad: k.ad, ev: k.ev ? 1 : 0, g: k.g, yok: simdi - (r.gor[i] || 0) > KOPUK ? 1 : 0 })),
        sonuc: Q || null, ...(oy ? {} : { bot: botAd(r, T) }),
        S: oy ? { K: S.K.map(k => ({ no: k.no, ad: k.ad, sag: k.sag, ...(k.bot ? { bot: 1 } : {}), ...(k.mh ? { mh: 1 } : {}), ...(k.sag ? {} : { rol: k.rol, cik: k.cik, vs: k.vs || '' }) })), rl: S.rl, tur: S.tur, faz: S.faz, bas: S.bas, biter: S.biter, sure: S.sure, gz: S.gz, hk: S.hk || 1, ...(S.faz === 'konus' ? { ist: istek(r, S, simdi) } : {}), mah: S.mah, san: S.san, agir: S.agir, hz: S.faz === 'gece' ? sagL(S).filter(n => S.hz[n]).length : sagL(S).filter(n => S.hz[n]), sagN: sagL(S).length, ol: S.ol,
          ...(S.faz === 'oyla' ? { oy: S.oy, gr: gereken(r, S, simdi) } : {}), ...(S.faz === 'karar' ? { kv: Object.keys(S.kar).map(Number) } : {}), ...(S.san >= 0 && S.bag.includes(S.san) ? { dil: 1 } : {}), sn: S.faz === 'sonuc' ? S.sn : null, Y: S.Y.filter(y => y.k === 'm').slice(-40) } : null };
    }
    const nerede = (r, no) => { const S = r.veri.S; return S ? S.K.findIndex(k => k.no === no) : -1; };
    // Hangi gizli yazışmalara girebilir: v vampirler, r ruhlar, z mahzen
    function odalar(S, n) { const k = S.K[n], gc = S.faz === 'gece', L = []; if (!k.sag) { L.push('r'); return L; } if (!gc) return L; if (S.zn === n) return ['z']; if (taraf(k) === 'v') L.push('v'); if (k.rol === 'falci') L.push('r'); if (k.rol === 'aga' && S.zn >= 0) L.push('z'); return L; }
    function benim(r, i) {
      const T = r.veri, S = T.S, k = r.kisi[i]; if (!k) return { kod: r.kod, no: 0 }; const n = r.durum === 'oyun' ? nerede(r, k.no) : -1, b = { kod: r.kod, no: k.no, n }; if (n < 0) return b; const q = S.K[n], O = odalar(S, n);
      return { ...b, rol: q.rol, sag: q.sag, ...(q.hs !== undefined ? { hs: q.hs } : {}), ...(q.fs !== undefined ? { fs: q.fs } : {}), ...(q.ms !== undefined ? { ms: q.ms } : {}), ...(q.id !== undefined ? { id: q.id } : {}), vs: q.vs || '', hb: (S.hb[n] || []).slice(-30), ...(S.kz.includes(n) ? { kz: 1 } : {}), ...(S.bag.includes(n) ? { bag: 1 } : {}), od: O, gz: S.gz,
        yz: S.Y.filter(y => O.includes(y.k) && (y.k !== 'r' || !q.sag || y.g === S.tur || S.tur - y.g < 2) && (y.k !== 'z' || y.g === S.tur)).slice(-50).map(y => y.k === 'z' && S.K[y.i].rol === 'aga' ? { ...y, i: -1 } : y),
        ...(S.faz === 'gece' && q.sag ? { is: isi(S, n), sec: S.sec[n] === undefined ? null : S.sec[n] } : {}), ...(taraf(q) === 'v' ? { es: S.K.map((e, m) => ({ m, e })).filter(x => taraf(x.e) === 'v' && x.m !== n).map(x => ({ n: x.m, rol: x.e.rol, ...(S.faz === 'gece' && S.zn === x.m ? { zin: 1 } : S.faz === 'gece' && Number.isInteger(S.sec[x.m]) && S.sec[x.m] >= 0 && S.tur > 1 ? { sec: S.sec[x.m] } : {}) })) } : {}),
        ...(q.rol === 'aga' ? { zn: S.zn, zs: S.zs === undefined ? -1 : S.zs } : {}), ...(S.faz === 'karar' && S.kar[n] ? { kr: S.kar[n] } : {}) };
    }

    function ayarAl(T, a, lobi) { if (!a || typeof a !== 'object') return; const A = T.ayar; if (typeof a.tv === 'boolean') A.tv = a.tv ? 1 : 0; if (['y', 'n', 'h', 'yok'].includes(a.sr)) A.sr = a.sr === 'yok' ? 'y' : a.sr; if (!lobi) return; if (a.bs === null) A.bs = null; else if (Number.isInteger(a.bs) && a.bs >= 0 && a.bs < EN) A.bs = a.bs; if (['oto', 'sec'].includes(a.dg)) A.dg = a.dg; if (a.rl && typeof a.rl === 'object') { const y = {}; for (const x of X.R) { const n = a.rl[x.id]; if (Number.isInteger(n) && n > 0) y[x.id] = Math.min(x.id === 'koylu' ? EN : ['muhtar', 'aga', 'bas', 'kurt', 'falci'].includes(x.id) ? 1 : 2, n); } A.rl = y; } }
    const IS = {
      async tik(k, bul) {
        const c = await islem(bul, async (r, T, simdi) => { if (k) r.gor[k.sira(r)] = simdi; if (r.durum !== 'oyun' || !T.uyan || simdi < T.uyan - 40) return false; zaman(r, T, simdi); });
        return c.ayni ? { v: c.r.v, ayni: 1, simdi: c.simdi, uyan: c.r.durum === 'oyun' && c.r.veri.uyan ? Math.max(c.r.veri.uyan, c.simdi + 600) : 0 } : c.G;
      },
      async koy(b) {
        const k = await kisiBul(b.jeton), h = b.h || {}, t = String(h.t); const x = await islem(k.bul, async (r, T, simdi) => {
          const i = k.sira(r), Q = r.kisi[i], S = T.S; r.gor[i] = simdi; if (t === 'elim') return false; const ara = () => sart(r.durum !== 'oyun', 'Oyun sürüyor');
          if (t === 'ad') { ara(); const ad = temiz(h.ad, 14); adKontrol(r, ad, i); Q.ad = ad; return; }
          if (t === 'git') { sart(!Q.ev, 'Masayı açan ayrılamaz, masayı silebilir'); await ayril(r, T, i, simdi); return; }
          if (t === 'cikar') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && !p.ev, 'Oyuncuyu seç'); await ayril(r, T, h.i, simdi); return; }
          if (t === 'ayar') { evSahibi(r, i); const e = hizi(T); ayarAl(T, h.ayar, r.durum !== 'oyun'); if (r.durum === 'oyun' && hizi(T) !== e) hizDegis(r, T, simdi); return; }
          if (t === 'basla') { evSahibi(r, i); ara(); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = 0; }); T.mac = 0; } basla(r, T, simdi); return; }
          if (t === 'lobi') { evSahibi(r, i); ara(); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = 0; }); T.mac = 0; } T.S = null; T.sonuc = null; T.uyan = 0; r.durum = 'lobi'; return; }
          if (t === 'bitir') { evSahibi(r, i); ara(); sart(T.mac > 0, 'Önce bir oyun oynansın'); r.durum = 'bitti'; T.uyan = 0; return; }
          /* oyun */
          sart(r.durum === 'oyun', 'Oyun sürmüyor'); if (t === 'oyunBit') { evSahibi(r, i); bitir(r, T, 'yarim'); return; }
          if (t === 'ilerle') { evSahibi(r, i); if (h.kn !== T.kn) return false; sart(!['sabah', 'sonuc'].includes(S.faz), 'Köyün haberi sürüyor'); sart(simdi - S.bas > 5000, 'Biraz bekle, yeni başladı'); ilerle(r, T, simdi); return; }
          const n = S.K.findIndex(q => q.no === Q.no); sart(n >= 0, 'Bu oyunu izliyorsun, bir sonrakinde oynarsın'); const ben = S.K[n], f = S.faz;
          if (t === 'yaz') {
            const m = temiz(h.m, 200), o = h.k; sart(m, 'Mesaj boş'); const son = S.Y.filter(y => y.i === n).slice(-4); sart(son.length < 4 || simdi - son[0].an > 6000, 'Biraz yavaş, mesajların geçiyor');
            if (o === 'm') { sart(ben.sag, 'Ölüler meydanda konuşamaz'); sart(['konus', 'oyla', 'savun', 'karar'].includes(f), 'Meydan boş, sabahı bekle'); sart(!S.bag.includes(n), 'Dilin bağlı, bugün konuşamazsın'); sart(f !== 'savun' || S.san === n, 'Şimdi sanık konuşuyor'); } else { sart(odalar(S, n).includes(o), 'Şu an buraya yazamazsın'); S.gz++; }
            mesaj(S, n, o, m, simdi); duy(T, n, o, m, simdi); return;
          }
          // Hazır söz: bilgisayarlar da duysun diye meydanda açıkça söylenir
          if (t === 'soz') { sart(ben.sag, 'Ölüler meydanda konuşamaz'); sart(['konus', 'oyla'].includes(f), 'Meydan boş'); sart(!S.bag.includes(n), 'Dilin bağlı, bugün konuşamazsın'); let m; if (h.k === 'rol') { const q = X.B[h.r]; sart(q && q.t === 'k' && Z.rolAd[q.id], 'Rolü seç'); m = `Ben ${Z.rolAd[q.id]}.`; } else { sart(S.K[h.s] && S.K[h.s].sag && h.s !== n, 'Bir ev seç'); m = h.k === 't' ? `${S.K[h.s].ad} temiz, ben kefilim.` : `${S.K[h.s].ad} şüpheli.`; } mesaj(S, n, 'm', m, simdi); duy(T, n, 'm', m, simdi); return; }
          sart(ben.sag, 'Artık köyde değilsin');
          if (t === 'vasiyet') { ben.vs = metin(h.m, 300); return; }
          if (t === 'hazir') { if (!['rol', 'konus'].includes(f) || h.kn !== T.kn) return false; if (f === 'konus' && S.hz[n]) delete S.hz[n]; else S.hz[n] = 1; herkes(r, T, simdi); return; }
          if (t === 'sec') {
            if (f !== 'gece' || h.kn !== T.kn) return false; const q = isi(S, n), s = h.s; if (q.t === 'tutsak') sart(s === 'bekle', 'Mahzende kilitlisin'); else if (q.t === 'mahzen') { sart(s === 'oldur' || s === 'birak', 'Kararını ver'); sart(s !== 'oldur' || q.can, 'Artık kimseye el kaldıramazsın'); } else if (q.t === 'muska') sart(s === 'tak' || s === 'takma', 'Muskanı tak ya da sakla'); else sart(s === -1 && q.gec || q.h.includes(s), 'Bir ev seç'); S.sec[n] = s; S.hz[n] = 1; if (taraf(ben) === 'v') { S.gz++; esUy(T, n, s, simdi); } herkes(r, T, simdi); return;
          }
          if (t === 'kapat') { sart(ben.rol === 'aga', 'Mahzenin anahtarı Ağa’da'); sart(!['rol', 'gece', 'sabah'].includes(f), 'Mahzene gündüz kapatılır'); if (h.s === -1 || h.s === S.zn) S.zn = -1; else { sart(S.K[h.s] && S.K[h.s].sag && h.s !== n, 'Bir ev seç'); sart(h.s !== S.zs, 'Aynı kişiyi üst üste iki gece kapatamazsın'); S.zn = h.s; } return; }
          if (t === 'muhur') { sart(ben.rol === 'muhtar' && !ben.mh, 'Mühür Muhtar’da'); sart(['konus', 'oyla'].includes(f), 'Mühür meydanda gösterilir'); ben.mh = 1; adimYaz(T, 'muhur', { n }); kayit(S, `Muhtar ${ben.ad} mührünü gösterdi`); if (f === 'oyla') oySay(r, T, simdi); return; }
          if (t === 'oy') { if (f !== 'oyla' || h.kn !== T.kn) return false; const s = h.s; sart(s === -1 || S.K[s] && S.K[s].sag && s !== n, 'Bir ev seç'); if (S.oy[n] === s) delete S.oy[n]; else { S.oy[n] = s; adimYaz(T, 'oy', { a: n, b: s }); } oySay(r, T, simdi); return; }
          if (t === 'sustum') { if (f !== 'savun') return false; sart(S.san === n, 'Savunmayı sanık bitirir'); faz(r, T, 'karar', simdi); return; }
          if (t === 'karar') { if (f !== 'karar' || h.kn !== T.kn) return false; sart(n !== S.san, 'Kendi kararına oy veremezsin'); sart(h.s === 's' || h.s === 'z', 'Suçlu ya da suçsuz de'); S.kar[n] = h.s; herkes(r, T, simdi); return; }
          sart(0, 'Bilinmeyen işlem');
        }); const r = x.r, n = r.kisi.findIndex(q => q.h === k.h); return { ...(x.ayni ? gorunum(r, x.simdi) : x.G), benim: benim(r, n) };
      }
    };
    // Oyunun ortasında kalkan köyden kaçmış sayılır, rolü açıklanır
    async function ayril(r, T, i, simdi) {
      const S = T.S, no = r.kisi[i].no; r.kisi.splice(i, 1); await kaydir(r, i); if (r.durum !== 'oyun') return; const n = S.K.findIndex(k => k.no === no); if (n < 0 || !S.K[n].sag) return; kayit(S, `Köyden kaçtı: ${S.K[n].ad}, ${X.B[S.K[n].rol].ad}`); oldu(S, n, 'kacti'); terfi(S); adimYaz(T, 'kacti', { n }); S.gz++;
      if (['sabah', 'sonuc'].includes(S.faz)) return; const b = bittiMi(S); if (b) return bitir(r, T, b); if (S.san === n && ['savun', 'karar'].includes(S.faz)) return geceBasla(r, T, simdi); if (S.faz === 'oyla') oySay(r, T, simdi); else herkes(r, T, simdi);
    }
    const { tik, ...is } = IS;
    return {
      EN, botsuz: 1, ayarAl, is, tik, gorunum: (r, simdi) => gorunum(r, simdi), veri: () => ({ ayar: { hiz: 'n', tv: 0, sr: 'n', dg: 'oto', rl: {}, bs: null }, bad: Z.kar(Z.ADLAR), mac: 0, kn: 0, no: 0 }),
      kisi: (r, k) => yeniKisi(r, k.ad, { ...(k.piyon === undefined ? {} : { piyon: k.piyon }), ...(k.pul === undefined ? {} : { pul: k.pul }), ...(k.ev ? { ev: 1 } : {}) }),
      once: () => null, yayin: (r, simdi, adim) => gorunum(r, simdi, adim), ek: (r, i) => i < 0 ? {} : { benim: benim(r, i) },
      // Oyun sürerken gelen izler, bir sonraki oyunda rol alır. Telefonu kapanan aynı adla yerine döner
      katil(r, T, simdi, ad, b) { const ayni = (x, y) => x.toLocaleLowerCase('tr') === y.toLocaleLowerCase('tr'), i = ad ? r.kisi.findIndex(k => ayni(k.ad, ad)) : -1; if (i >= 0 && !r.kisi[i].ev && simdi - (r.gor[i] || 0) > KOPUK) return i; sart(r.kisi.length < EN, 'Masa dolu'); adKontrol(r, ad); return r.kisi.push(yeniKisi(r, ad, { ...(Number.isInteger(b.piyon) ? { piyon: b.piyon } : {}), ...(Number.isInteger(b.pul) ? { pul: b.pul } : {}) })) - 1; },
      bosMu: r => r.durum !== 'oyun'
    };
  }
  g.OYUN_SUNUCU = Object.assign(g.OYUN_SUNUCU || {}, { koy: kur });
})(globalThis);
