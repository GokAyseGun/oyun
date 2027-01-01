// 101: dört kişilik masa, boş yerlere bilgisayar oturur, fazlası izler. Dağıtma, çekme, açma, işleme, atma, ceza ve el sonu hesabı burada yürür.
// Kimsenin eli yayına girmez: her telefon yalnız kendi elini alır. Masa, şifre ve bağlantı çekirdektedir.
(function (g) {
  'use strict';
  const { sart, temiz, KOPUK } = g.CEKIRDEK.ARAC, M = g.OKEY, Y = g.YUZBIR, Z = g.YUZBIR_ZEKA, EN = 8, KIMSE = 180000, HZ = { y: 1.35, n: 1, h: .6 }, BOT = ['Efe', 'Naz', 'Can', 'Ela', 'Ege', 'Nil'].map(a => 'Bilgisayar ' + a);
  // Adımların ekranda sürdüğü zaman; bilgisayar ve saat bunları bekler
  const SURE = { mac: 2300, el: 4700, cek: 750, geri: 700, ac: a => 1500 + a.per.length * 190, isle: 620, at: 750, cez: 1700, bos: 7200, bit: 8200, macson: 5600 };
  const rs = n => { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; };

  function kur({ islem: cIslem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }) {
    const islem = (bul, fn) => cIslem(bul, fn, 'yuzbir'), sirasi = (r, no) => r.kisi.findIndex(k => k.no === no), yok = (r, i, simdi) => !r.kisi[i] || !r.kisi[i].bot && simdi - (r.gor[i] || 0) > KOPUK, insanVar = (r, simdi) => r.kisi.some((k, i) => !k.bot && simdi - (r.gor[i] || 0) < KIMSE), insan = r => r.kisi.filter(k => !k.bot);
    const yeniKisi = (r, ad, ek) => { const T = r.veri, k = { no: T.no = (T.no || 0) + 1, ad, g: 0, ew: 0, ack: 0, cfb: 0, ...ek }; if (!k.bot) (T.sr = T.sr || []).push(k.no); return k; }, botEkle = r => { const k = yeniKisi(r, BOT.find(a => !r.kisi.some(x => x.ad === a)) || 'Bilgisayar', { bot: 1, oto: 1 }); r.kisi.push(k); return k; };
    // Masaya oturanlar: iki kişi karşı karşıya oturur, aralarına bilgisayar girer
    const oturan = r => { const L = r.veri.sr.filter(n => sirasi(r, n) >= 0).slice(0, 4); return L.length === 2 ? [L[0], 0, L[1], 0] : [0, 1, 2, 3].map(i => L[i] || 0); };

    function gorunum(r, simdi, A) {
      const T = r.veri, S = T.S, ix = n => n ? sirasi(r, n) : -1;
      return { oyun: 'yuzbir', id: r.id, v: r.v, durum: r.durum, simdi, ayar: T.ayar, mac: T.mac || 0, kn: T.kn || 0, bas: T.bas || 0, uyan: T.uyan || 0, sy: sahipsiz(r, simdi), A: A || [], sira: T.sr.map(ix).filter(i => i >= 0), mas: oturan(r).map(ix), sonuc: T.sonuc ? { ...T.sonuc, o: T.sonuc.o.map(ix) } : null,
        kisi: r.kisi.map((k, i) => ({ no: k.no, ad: k.ad, ev: k.ev ? 1 : 0, bot: k.bot ? 1 : 0, g: k.g, ew: k.ew, ack: k.ack, cfb: k.cfb, yok: !k.bot && simdi - (r.gor[i] || 0) > KOPUK ? 1 : 0 })),
        S: S ? { o: S.o.map(ix), p: S.p, faz: S.faz, sira: S.sira, bas: S.bas, el: S.el, gos: S.gos, ok: S.ok, kal: S.D.length, at: S.at.map(L => L.slice(-4)), an: S.at.map(L => L.length), hs: S.H.map(L => L.length), hv: S.hv, mas: S.mas, ac: S.ac, acp: S.acp, en: S.en, cen: S.cen, sol: S.sol === undefined || S.sol === null ? -1 : S.sol, geri: S.geri || 0, ce: S.ce, biter: S.biter || 0, sure: S.sure || 0, son: S.son || null } : null };
    }
    // Kişiye özel: kendi eli. İzleyene ve televizyona el gitmez
    const benim = (r, i) => { const S = r.veri.S, y = S && r.durum === 'oyun' && r.kisi[i] ? S.o.indexOf(r.kisi[i].no) : -1; return { kod: r.kod, no: r.kisi[i] ? r.kisi[i].no : 0, ...(y >= 0 ? { h: S.H[y], hv: S.hv[y] } : {}) }; };
    const adimYaz = (T, simdi, t, ek) => { const a = { t, ...ek }, q = SURE[t]; T.adim.push(a); T.bas = Math.max(T.bas || 0, simdi) + Math.round((typeof q === 'function' ? q(a) : q) * (HZ[T.ayar.hiz] || 1)); };

    /* ---------- oyunun akışı ---------- */
    const kim = (r, y) => r.kisi[sirasi(r, r.veri.S.o[y])], botMu = (r, y) => { const k = kim(r, y); return !k || !!k.bot; };
    // Süre sıra gelince başlar, çekince baştan işlemez. Yavaşta ve süresiz masada süre yoktur
    function saatKur(T, simdi) { const S = T.S, A = T.ayar, s = A.hiz !== 'y' && A.sureli && S.faz !== 'elson' ? A.sn * 1000 : 0; S.sure = s; S.biter = s ? Math.max(simdi, T.bas || 0) + s : 0; }
    function macBasla(r, T, simdi) {
      for (let i = r.kisi.length - 1; i >= 0; i--) if (r.kisi[i].bot) { r.kisi.splice(i, 1); T.kay.push(i); } const o = oturan(r).map(n => n || botEkle(r).no);
      T.mac++; T.sonuc = null; T.S = { o, p: [0, 0, 0, 0], el: 0, bas: rs(4) }; r.durum = 'oyun'; T.bas = simdi; adimYaz(T, simdi, 'mac', { n: T.mac }); yeniEl(r, T, simdi);
    }
    function yeniEl(r, T, simdi) {
      const S = T.S, D = Array.from({ length: 106 }, (_, i) => i); for (let i = 105; i > 0; i--) { const j = rs(i + 1); [D[i], D[j]] = [D[j], D[i]]; } if (S.el) S.bas = (S.bas + 1) % 4; S.el++;
      let q = D.length - 1; while (D[q] > 103) q--; S.gos = D.splice(q, 1)[0]; S.ok = M.okeyi(S.gos); S.H = [0, 1, 2, 3].map(y => D.splice(0, y === S.bas ? 22 : 21)); S.D = D; S.at = [[], [], [], []]; S.hv = (S.hv || [0, 0, 0, 0]).map(x => x + 1); S.mas = []; S.ac = [0, 0, 0, 0]; S.acp = [0, 0, 0, 0]; S.act = [0, 0, 0, 0]; S.ce = [0, 0, 0, 0]; S.en = 101; S.cen = 5; S.sol = null; S.geri = 0; S.tur = 1; S.son = null; S.sira = S.bas; S.faz = 'at';
      T.kn++; adimYaz(T, simdi, 'el', { n: S.el, bas: S.bas, gos: S.gos }); saatKur(T, simdi);
    }
    const es = (T, y, x) => x === y || T.ayar.es && x % 2 === y % 2;
    function cek(r, T, simdi, y, sol) {
      const S = T.S, x = (y + 3) % 4; let t; if (sol) { sart(!S.geri, 'Bu turda ortadan çekeceksin'); sart(S.at[x].length, 'Alınacak taş yok'); t = S.sol = S.at[x].pop(); } else { sart(S.D.length, 'Ortada taş kalmadı'); t = S.D.pop(); } S.H[y].push(t); S.hv[y]++; S.faz = 'at'; T.kn++; adimYaz(T, simdi, 'cek', { kim: y, sol: sol ? 1 : 0, ...(sol ? { tas: t } : {}), kal: S.D.length });
    }
    // Soldan alınan taş kullanılamadıysa yerine döner, ortadan çekilir
    function geri(r, T, simdi, y) { const S = T.S, i = S.H[y].indexOf(S.sol); sart(S.sol !== null && i >= 0, 'Geri bırakılacak taş yok'); const t = S.H[y].splice(i, 1)[0]; S.at[(y + 3) % 4].push(t); S.sol = null; S.geri = 1; S.hv[y]++; S.faz = 'cek'; T.kn++; adimYaz(T, simdi, 'geri', { kim: y, tas: t }); }
    // Açma ve sonradan per indirme. c: 1 çift
    function ac(r, T, simdi, y, c, per) {
      const S = T.S, H = S.H[y], F = Array.isArray(per) && per.length && per.length < 12 && per.every(Array.isArray) ? per.flat() : []; sart(F.length && F.length <= 22 && new Set(F).size === F.length && F.every(t => H.includes(t)), 'Bu taşlar sende yok'); sart(F.length < H.length, 'Atmaya bir taş kalmalı');
      const a = S.ac[y]; sart(!a || a === (c ? 2 : 1), a === 2 ? 'Çift açtın, yalnız çift indirebilirsin' : 'Elini perle açtın, çift indiremezsin'); let p = 0; for (const L of per) { if (c) { sart(Y.ciftMi(L, S.ok), 'Bu iki taş çift değil'); p++; } else { const q = Y.oku(L, S.ok); sart(q, 'Perlerden biri geçerli değil'); p += q.p; } }
      if (!a) { if (c) sart(p >= S.cen, `Çift açmak için en az ${S.cen} çift gerekir`); else sart(p >= S.en, `Açmak için en az ${S.en} gerekir, perlerin ${p} ediyor`); if (T.ayar.kt) { if (c) S.cen = p + 1; else S.en = p + 1; } S.ac[y] = c ? 2 : 1; S.acp[y] = p; S.act[y] = S.tur; const k = kim(r, y); if (k) { k.ack++; if (c) k.cfb++; } }
      const Q = per.map(L => ({ y, c: c ? 1 : 0, L: L.slice() })); S.mas.push(...Q); S.H[y] = H.filter(t => !F.includes(t)); if (F.includes(S.sol)) S.sol = null; S.hv[y]++; T.kn++; adimYaz(T, simdi, 'ac', { kim: y, c: c ? 1 : 0, per: Q, puan: p, ilk: a ? 0 : 1 });
    }
    function isle(r, T, simdi, y, t, m) {
      const S = T.S, H = S.H[y]; sart(S.ac[y], 'Taş işlemek için önce elini aç'); sart(H.includes(t), 'Bu taş sende yok'); sart(H.length > 1, 'Son taşını atarak bitirirsin'); const p = S.mas[m], q = p && Y.yeri(p, t, S.ok); sart(q, 'Bu taş o pere işlenmiyor'); S.mas[m] = Y.ekle(p, t, q); H.splice(H.indexOf(t), 1); if (S.sol === t) S.sol = null; S.hv[y]++; T.kn++; adimYaz(T, simdi, 'isle', { kim: y, tas: t, m, yer: q });
    }
    function at(r, T, simdi, y, t) {
      const S = T.S, H = S.H[y], i = H.indexOf(t); sart(i >= 0, 'Bu taş sende yok'); sart(S.sol === null, 'Soldan aldığın taşı bu turda kullanmalısın ya da geri bırakmalısın'); const okeyle = M.okeyMi(t, S.ok), islek = Z.islek(S, t) && !(Y.uyarVar(T.ayar) && !okeyle && H.every(x => Z.islek(S, x))); H.splice(i, 1); S.at[y].push(t); S.hv[y]++; T.kn++; adimYaz(T, simdi, 'at', { kim: y, tas: t });
      if (!H.length) return bitti(r, T, simdi, y, okeyle ? 1 : 0);
      if (T.ayar.cz && (okeyle || islek)) { S.p[y] += 101; S.ce[y] += 101; adimYaz(T, simdi, 'cez', { kim: y, n: 101, ne: okeyle ? 'okey' : 'islek', p: S.p.slice() }); }
      if (!S.D.length) return bitti(r, T, simdi, -1, 0); S.sira = (y + 1) % 4; S.faz = 'cek'; S.geri = 0; S.tur++; saatKur(T, simdi);
    }
    // El sonu: biten eksi yazar. Açmamış olan 202, açmış olan elindekilerin toplamını yazar, çift açana iki katı. Okeyle ve elden bitiş her şeyi ikiye katlar
    function bitti(r, T, simdi, y, okeyle) {
      const S = T.S, elden = y >= 0 && S.act[y] === S.tur ? 1 : 0, kat = (okeyle ? 2 : 1) * (elden ? 2 : 1), yaz = [0, 1, 2, 3].map(x => x === y ? -101 * kat : (S.ac[x] ? Y.toplam(S.H[x], S.ok) * S.ac[x] : 202) * kat); S.p = S.p.map((p, x) => p + yaz[x]); if (y >= 0) { const k = kim(r, y); if (k) k.ew++; }
      S.son = { kim: y, okeyle, elden, kat, yaz, ac: S.ac.slice(), ce: S.ce.slice(), ...(y < 0 ? { bos: 1 } : {}) }; T.kn++; adimYaz(T, simdi, y < 0 ? 'bos' : 'bit', { ...S.son, p: S.p.slice() }); S.faz = 'elson'; S.biter = S.sure = 0; if (S.el >= T.ayar.el) macBitti(r, T, simdi);
    }
    function macBitti(r, T, simdi) {
      // Eşlide iki ortağın cezası toplanır; en az yazan kazanır
      const S = T.S, tp = [0, 1, 2, 3].map(y => T.ayar.es ? S.p[y] + S.p[(y + 2) % 4] : S.p[y]), en = Math.min(...tp), kz = [0, 1, 2, 3].filter(y => tp[y] === en); kz.forEach(y => { const k = kim(r, y); if (k) k.g++; }); T.sonuc = { o: S.o.slice(), p: S.p.slice(), tp, kz, el: S.el, es: T.ayar.es }; adimYaz(T, simdi, 'macson', { kz, p: tp }); r.durum = 'son'; T.uyan = 0; T.kn++;
      // Dörtten çok kişi varsa sonuncu kalkar, sıradaki oturur
      if (insan(r).length > 4) { const q = [0, 1, 2, 3].filter(y => !botMu(r, y)).sort((a, b) => S.p[b] - S.p[a])[0]; if (q !== undefined) { const n = S.o[q]; T.sr = T.sr.filter(x => x !== n).concat(n); } }
    }

    /* ---------- bilgisayar ve saat ---------- */
    const sev = (r, T, y) => botMu(r, y) ? T.ayar.sev : 2;
    // Bilgisayarın bütün turu: çek, açabiliyorsa aç, işle, at. Soldan alınan taş boşa çıkarsa geri bırakılır
    function turOyna(r, T, simdi, y) {
      const S = T.S, s = sev(r, T, y); if (S.faz === 'cek') cek(r, T, simdi, y, !S.geri && Z.cek(S, y, s)); const oyna = () => { const a = Z.ac(S, y); if (a && (S.ac[y] || s > 1 || Math.random() < .8 || S.sol !== null)) ac(r, T, simdi, y, a.c, a.per); if (S.sol !== null) { const q = Z.isle(S, y, S.sol); if (q) isle(r, T, simdi, y, q.t, q.m); } for (let n = 0; n < 24; n++) { const q = Z.isle(S, y); if (!q) break; isle(r, T, simdi, y, q.t, q.m); } };
      oyna(); if (S.sol !== null) { geri(r, T, simdi, y); cek(r, T, simdi, y, 0); oyna(); } at(r, T, simdi, y, Z.at(S, y, s, T.ayar.cz));
    }
    function siradakiIs(r, T) { const S = T.S, h = HZ[T.ayar.hiz] || 1, bas = T.bas || 0; if (S.faz === 'elson') return T.ayar.hiz === 'y' ? null : { an: bas }; if (botMu(r, S.sira)) return { an: bas + Math.round(650 * h), y: S.sira }; return S.biter ? { an: S.biter + 300, y: S.sira } : null; }
    function yurut(r, T, simdi) { const x = r.durum === 'oyun' ? siradakiIs(r, T) : null; if (!x || simdi < x.an - 40) return false; if (x.y === undefined) yeniEl(r, T, simdi); else turOyna(r, T, simdi, x.y); return true; }
    function saat(r, T, simdi) { const x = r.durum === 'oyun' ? siradakiIs(r, T) : null; T.uyan = x ? Math.max(simdi + 60, x.an) : 0; }

    function ayarAl(T, a, lobi) {
      if (!a || typeof a !== 'object') return; const A = T.ayar, iki = k => { if (typeof a[k] === 'boolean') A[k] = a[k] ? 1 : 0; }; if (['y', 'n', 'h'].includes(a.hiz)) A.hiz = a.hiz; iki('tv'); iki('sureli'); if (Number.isInteger(a.sn) && a.sn >= 15 && a.sn <= 300) A.sn = a.sn; if ([1, 2, 3].includes(a.sev)) A.sev = a.sev;
      if (lobi) { if ([3, 5, 7, 9, 11].includes(a.el)) A.el = a.el; iki('es'); iki('kt'); iki('cz'); iki('uy'); }
    }
    const kaySon = async r => { const L = r.veri.kay || []; delete r.veri.kay; for (const i of L) await kaydir(r, i); };
    const IS = {
      async tik(k, bul) {
        const c = await islem(bul, async (r, T, simdi) => { if (k) r.gor[k.sira(r)] = simdi; if (r.durum !== 'oyun' || !T.uyan || simdi < T.uyan - 40 || !insanVar(r, simdi)) return false; if (!yurut(r, T, simdi)) return false; saat(r, T, simdi); });
        return c.ayni ? { v: c.r.v, ayni: 1, simdi: c.simdi, uyan: c.r.durum === 'oyun' && c.r.veri.uyan ? Math.max(c.r.veri.uyan, c.simdi + 1500) : 0 } : c.G;
      },
      async yuzbir(b) {
        const k = await kisiBul(b.jeton), h = b.h || {}, t = String(h.t); const x = await islem(k.bul, async (r, T, simdi) => {
          const i = k.sira(r), K = r.kisi[i], S = T.S; r.gor[i] = simdi; if (t === 'elim') return false;
          if (t === 'ad') { const ad = temiz(h.ad, 14); adKontrol(r, ad, i); K.ad = ad; return; }
          const ara = () => sart(r.durum !== 'oyun', 'Oyun sürüyor');
          if (t === 'git') { sart(!K.ev, 'Masayı açan ayrılamaz, masayı silebilir'); await ayril(r, T, simdi, i); return; }
          if (t === 'cikar') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && !p.ev && !p.bot, 'Oyuncuyu seç'); await ayril(r, T, simdi, h.i); return; }
          if (t === 'ayar') { evSahibi(r, i); ayarAl(T, h.ayar, r.durum !== 'oyun'); if (r.durum === 'oyun') { if (h.ayar && (h.ayar.hiz || h.ayar.sureli !== undefined || h.ayar.sn)) saatKur(T, simdi); saat(r, T, simdi); } return; }
          // Sırada öne alma: ilk dört kişi masaya oturur
          if (t === 'one') { evSahibi(r, i); ara(); const p = r.kisi[h.i]; sart(p && !p.bot, 'Oyuncuyu seç'); const s = T.sr.indexOf(p.no); if (s > 0) { T.sr.splice(s, 1); T.sr.splice(s - 1, 0, p.no); } return; }
          if (t === 'basla') { evSahibi(r, i); ara(); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = q.ew = q.ack = q.cfb = 0; }); T.mac = 0; } T.kay = []; macBasla(r, T, simdi); await kaySon(r); saat(r, T, simdi); return; }
          if (t === 'lobi') { evSahibi(r, i); ara(); await botSil(r); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = q.ew = q.ack = q.cfb = 0; }); T.mac = 0; } T.S = null; T.sonuc = null; T.uyan = 0; r.durum = 'lobi'; return; }
          if (t === 'bitir') { evSahibi(r, i); ara(); sart(T.mac > 0, 'Önce bir oyun oynansın'); r.durum = 'bitti'; T.uyan = 0; return; }
          /* oyun */
          sart(r.durum === 'oyun', 'Oyun sürmüyor'); const y = S.o.indexOf(K.no), sonra = () => saat(r, T, simdi);
          if (h.kn !== undefined && h.kn !== T.kn) return false;
          if (t === 'tamam') { if (S.faz !== 'elson') return false; sart(y >= 0 || K.ev, 'Oynayanlar geçer'); yeniEl(r, T, simdi); sonra(); return; }
          if (t === 'yerine') { sart(S.faz !== 'elson' && !botMu(r, S.sira) && yok(r, sirasi(r, S.o[S.sira]), simdi) && (K.ev || y >= 0), 'Oyuncu masada, biraz bekle'); turOyna(r, T, simdi, S.sira); sonra(); return; }
          sart(y >= 0, 'Bu oyunda izliyorsun'); sart(S.faz !== 'elson' && S.sira === y, 'Sıra sende değil');
          if (t === 'cek') { sart(S.faz === 'cek', 'Taşını çektin, şimdi bir taş at'); cek(r, T, simdi, y, !!h.sol); sonra(); return; }
          sart(S.faz === 'at', 'Önce taş çek'); if (t === 'at') { sart(!Y.uyarVar(T.ayar) || !S.H[y].includes(h.tas) || !Y.atilmaz(S.H[y], S.mas, h.tas, S.ok, S.ac[y]), 'Bu taş işlek, atılmaz'); at(r, T, simdi, y, h.tas); } else if (t === 'ac') ac(r, T, simdi, y, !!h.c, h.per); else if (t === 'isle') { if (h.L === undefined) isle(r, T, simdi, y, h.tas, h.m); else { sart(Array.isArray(h.L) && h.L.length && h.L.length < 22 && h.L.every(Array.isArray), 'Bilinmeyen işlem'); for (const [a, m] of h.L) isle(r, T, simdi, y, a, m); } } else if (t === 'geri') geri(r, T, simdi, y); else sart(0, 'Bilinmeyen işlem'); sonra(); return;
        }); const r = x.r, n = r.kisi.findIndex(q => q.h === k.h); return { ...(x.ayni ? gorunum(r, x.simdi) : x.G), benim: benim(r, n) };
      }
    };
    async function cikar(r, i) { const no = r.kisi[i].no; r.kisi.splice(i, 1); r.veri.sr = r.veri.sr.filter(n => n !== no); await kaydir(r, i); }
    async function botSil(r) { for (let i = r.kisi.length - 1; i >= 0; i--) if (r.kisi[i].bot) await cikar(r, i); }
    // Oyunun ortasında kalkanın yerine sıradaki oturur; bekleyen yoksa eline bilgisayar bakar
    async function ayril(r, T, simdi, i) {
      const S = T.S, p = r.kisi[i], y = r.durum === 'oyun' ? S.o.indexOf(p.no) : -1; if (y < 0) return cikar(r, i); const s = T.sr.find(n => !S.o.includes(n)); if (s) { S.o[y] = s; S.hv[y]++; await cikar(r, i); } else { T.sr = T.sr.filter(n => n !== p.no); Object.assign(p, { ad: BOT.find(a => !r.kisi.some(x => x.ad === a)) || 'Bilgisayar', bot: 1, oto: 1, g: 0, ew: 0, ack: 0, cfb: 0 }); delete p.h; delete p.ev; }
      T.kn++; saat(r, T, simdi);
    }
    const { tik, ...is } = IS;
    return {
      EN, botsuz: 1, ayarAl, is, tik, gorunum: (r, simdi) => gorunum(r, simdi),
      veri: () => ({ ayar: { hiz: 'n', tv: 0, sureli: 0, sn: 90, el: 5, es: 0, kt: 0, cz: 1, uy: 1, sev: 2 }, mac: 0, kn: 0, no: 0, sr: [] }),
      kisi: (r, k) => yeniKisi(r, k.ad, { ...(k.piyon === undefined ? {} : { piyon: k.piyon }), ...(k.pul === undefined ? {} : { pul: k.pul }), ...(k.ev ? { ev: 1 } : {}) }),
      once: () => null, yayin: (r, simdi, adim) => gorunum(r, simdi, adim), ek: (r, i) => i < 0 ? {} : { benim: benim(r, i) },
      // Oyun sürerken gelen, bilgisayarın yerine oturur ve onun elini sürdürür; yer yoksa izler. Telefonu kapanan aynı adla yerine döner
      katil(r, T, simdi, ad, b) {
        const ayni = (x, y) => x.toLocaleLowerCase('tr') === y.toLocaleLowerCase('tr'), i = ad ? r.kisi.findIndex(k => !k.bot && ayni(k.ad, ad)) : -1; if (i >= 0 && !r.kisi[i].ev && simdi - (r.gor[i] || 0) > KOPUK) return i; sart(insan(r).length < EN, 'Masa dolu'); adKontrol(r, ad); const ek = { ...(Number.isInteger(b.piyon) ? { piyon: b.piyon } : {}), ...(Number.isInteger(b.pul) ? { pul: b.pul } : {}) };
        if (r.durum === 'oyun') { const n = r.kisi.findIndex(k => k.bot && T.S.o.includes(k.no)); if (n >= 0) { const k = r.kisi[n]; delete k.bot; delete k.oto; Object.assign(k, { ad, ...ek }); T.sr.push(k.no); T.kn++; T.S.hv[T.S.o.indexOf(k.no)]++; saatKur(T, simdi); saat(r, T, simdi); return n; } } return r.kisi.push(yeniKisi(r, ad, ek)) - 1;
      },
      bosMu: r => r.durum !== 'oyun'
    };
  }
  g.OYUN_SUNUCU = Object.assign(g.OYUN_SUNUCU || {}, { yuzbir: kur });
})(globalThis);
