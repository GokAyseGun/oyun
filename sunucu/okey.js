// Okey: dört kişilik masa, boş yerlere bilgisayar oturur, fazlası izler. Taş dağıtma, çekme, atma, bitirme denetimi ve puan burada yürür.
// Kimsenin eli yayına girmez: her telefon yalnız kendi elini alır. Masa, şifre ve bağlantı çekirdektedir.
(function (g) {
  'use strict';
  const { sart, temiz, KOPUK } = g.CEKIRDEK.ARAC, M = g.OKEY, Z = g.OKEY_ZEKA, EN = 8, KIMSE = 180000, HZ = { y: 1.35, n: 1, h: .6 }, BOT = ['Efe', 'Naz', 'Can', 'Ela', 'Ege', 'Nil'].map(a => 'Bilgisayar ' + a);
  // Adımların ekranda sürdüğü zaman; bilgisayar ve saat bunları bekler
  const SURE = { mac: 2300, el: 4300, gos: 1900, cek: 750, at: 750, bos: 2400, bit: 7200, macson: 5600 };
  const rs = n => { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; };

  function kur({ islem: cIslem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }) {
    const islem = (bul, fn) => cIslem(bul, fn, 'okey'), sirasi = (r, no) => r.kisi.findIndex(k => k.no === no), yok = (r, i, simdi) => !r.kisi[i] || !r.kisi[i].bot && simdi - (r.gor[i] || 0) > KOPUK, insanVar = (r, simdi) => r.kisi.some((k, i) => !k.bot && simdi - (r.gor[i] || 0) < KIMSE), insan = r => r.kisi.filter(k => !k.bot);
    const yeniKisi = (r, ad, ek) => { const T = r.veri, k = { no: T.no = (T.no || 0) + 1, ad, g: 0, ew: 0, okb: 0, cfb: 0, ...ek }; if (!k.bot) (T.sr = T.sr || []).push(k.no); return k; }, botEkle = r => { const k = yeniKisi(r, BOT.find(a => !r.kisi.some(x => x.ad === a)) || 'Bilgisayar', { bot: 1, oto: 1 }); r.kisi.push(k); return k; };
    // Masaya oturanlar: iki kişi karşı karşıya oturur, aralarına bilgisayar girer
    const oturan = r => { const L = r.veri.sr.filter(n => sirasi(r, n) >= 0).slice(0, 4); return L.length === 2 ? [L[0], 0, L[1], 0] : [0, 1, 2, 3].map(i => L[i] || 0); };

    function gorunum(r, simdi, A) {
      const T = r.veri, S = T.S, ix = n => n ? sirasi(r, n) : -1;
      return { oyun: 'okey', id: r.id, v: r.v, durum: r.durum, simdi, ayar: T.ayar, mac: T.mac || 0, kn: T.kn || 0, bas: T.bas || 0, uyan: T.uyan || 0, sy: sahipsiz(r, simdi), A: A || [], sira: T.sr.map(ix).filter(i => i >= 0), mas: oturan(r).map(ix), sonuc: T.sonuc ? { ...T.sonuc, o: T.sonuc.o.map(ix) } : null,
        kisi: r.kisi.map((k, i) => ({ no: k.no, ad: k.ad, ev: k.ev ? 1 : 0, bot: k.bot ? 1 : 0, g: k.g, ew: k.ew, okb: k.okb, cfb: k.cfb, yok: !k.bot && simdi - (r.gor[i] || 0) > KOPUK ? 1 : 0 })),
        S: S ? { o: S.o.map(ix), p: S.p, faz: S.faz, sira: S.sira, bas: S.bas, el: S.el, gos: S.gos, ok: S.ok, kal: S.D.length, at: S.at.map(L => L.slice(-4)), an: S.at.map(L => L.length), hs: S.H.map(L => L.length), hv: S.hv, gg: S.gg, kat: S.kat, biter: S.biter || 0, sure: S.sure || 0, son: S.son || null } : null };
    }
    // Kişiye özel: kendi eli. İzleyene ve televizyona el gitmez
    const gosVar = (T, y) => T.ayar.gos && y >= 0 && !T.S.gg[y] && !T.S.ng[y] && ['cek', 'at'].includes(T.S.faz) && T.S.H[y].some(t => t < 104 && M.cesit(t) === M.cesit(T.S.gos));
    const benim = (r, i) => { const S = r.veri.S, y = S && r.durum === 'oyun' && r.kisi[i] ? S.o.indexOf(r.kisi[i].no) : -1; return { kod: r.kod, no: r.kisi[i] ? r.kisi[i].no : 0, ...(y >= 0 ? { h: S.H[y], hv: S.hv[y], gos: gosVar(r.veri, y) ? 1 : 0 } : {}) }; };
    const adimYaz = (T, simdi, t, ek) => { T.adim.push({ t, ...ek }); T.bas = Math.max(T.bas || 0, simdi) + Math.round(SURE[t] * (HZ[T.ayar.hiz] || 1)); };

    /* ---------- oyunun akışı ---------- */
    const kim = (r, y) => r.kisi[sirasi(r, r.veri.S.o[y])], botMu = (r, y) => { const k = kim(r, y); return !k || !!k.bot; };
    // Süre sıra gelince başlar, çekince baştan işlemez. Yavaşta ve süresiz masada süre yoktur
    function saatKur(T, simdi) { const S = T.S, A = T.ayar, s = A.hiz !== 'y' && A.sureli && S.faz !== 'elson' ? A.sn * 1000 : 0; S.sure = s; S.biter = s ? Math.max(simdi, T.bas || 0) + s : 0; }
    function macBasla(r, T, simdi) {
      for (let i = r.kisi.length - 1; i >= 0; i--) if (r.kisi[i].bot) { r.kisi.splice(i, 1); T.kay.push(i); } const o = oturan(r).map(n => n || botEkle(r).no);
      T.mac++; T.sonuc = null; T.S = { o, p: [0, 0, 0, 0].map(() => T.ayar.pu), el: 0, bas: rs(4) }; r.durum = 'oyun'; T.bas = simdi; adimYaz(T, simdi, 'mac', { n: T.mac }); yeniEl(r, T, simdi);
    }
    function yeniEl(r, T, simdi) {
      const S = T.S, D = Array.from({ length: 106 }, (_, i) => i); for (let i = 105; i > 0; i--) { const j = rs(i + 1); [D[i], D[j]] = [D[j], D[i]]; } if (S.el) S.bas = (S.bas + 1) % 4; S.el++;
      let q = D.length - 1; while (D[q] > 103) q--; S.gos = D.splice(q, 1)[0]; S.ok = M.okeyi(S.gos); S.H = [0, 1, 2, 3].map(y => D.splice(0, y === S.bas ? 15 : 14)); S.D = D; S.at = [[], [], [], []]; S.alinan = [[], [], [], []]; S.ng = [0, 0, 0, 0]; S.gg = [0, 0, 0, 0]; S.hv = (S.hv || [0, 0, 0, 0]).map(x => x + 1); S.son = null; S.sira = S.bas; S.faz = 'at';
      S.kat = T.ayar.rk >= 0 && M.tas(S.gos).c === T.ayar.rk ? 2 : 1; T.kn++; adimYaz(T, simdi, 'el', { n: S.el, bas: S.bas, gos: S.gos, kat: S.kat }); saatKur(T, simdi);
    }
    const es = (T, y, x) => x === y || T.ayar.es && x % 2 === y % 2, dusur = (T, y, n) => { const S = T.S, d = [0, 1, 2, 3].map(x => es(T, y, x) ? 0 : n); S.p = S.p.map((p, x) => p - d[x]); return d; };
    function goster(r, T, simdi, y) { const S = T.S; S.gg[y] = 1; const d = dusur(T, y, S.kat); adimYaz(T, simdi, 'gos', { kim: y, dus: d, p: S.p.slice() }); }
    function cek(r, T, simdi, y, sol) {
      const S = T.S, x = (y + 3) % 4; let t; if (sol) { sart(S.at[x].length, 'Alınacak taş yok'); t = S.at[x].pop(); S.alinan[y].push(M.degeri(t, S.ok)); } else { sart(S.D.length, 'Ortada taş kalmadı'); t = S.D.pop(); } S.H[y].push(t); S.hv[y]++; S.faz = 'at'; T.kn++; adimYaz(T, simdi, 'cek', { kim: y, sol: sol ? 1 : 0, ...(sol ? { tas: t } : {}), kal: S.D.length });
    }
    function at(r, T, simdi, y, t) {
      const S = T.S, i = S.H[y].indexOf(t); sart(i >= 0, 'Bu taş sende yok'); S.H[y].splice(i, 1); S.at[y].push(t); S.hv[y]++; S.ng[y] = 1; T.kn++; adimYaz(T, simdi, 'at', { kim: y, tas: t });
      if (!S.D.length) { S.son = { bos: 1, kim: -1 }; adimYaz(T, simdi, 'bos', {}); return elBitti(r, T, simdi); } S.sira = (y + 1) % 4; S.faz = 'cek'; saatKur(T, simdi);
    }
    function bitir(r, T, simdi, y, t) {
      const S = T.S; sart(S.H[y].includes(t), 'Bu taş sende yok'); const b = M.bitis(S.H[y].filter(x => x !== t), S.ok); sart(b, 'Bu taşı ortaya bırakınca elin bitmiyor'); const okeyle = M.okeyMi(t, S.ok) ? 1 : 0, puan = 2 * (b.cift ? 2 : 1) * (okeyle ? 2 : 1) * S.kat, d = dusur(T, y, puan), k = kim(r, y);
      if (k) { k.ew++; if (okeyle) k.okb++; if (b.cift) k.cfb++; } S.H[y] = []; S.hv[y]++; S.son = { kim: y, tas: t, per: b.per, cift: b.cift, okeyle, puan, dus: d }; T.kn++; adimYaz(T, simdi, 'bit', { ...S.son, p: S.p.slice() }); elBitti(r, T, simdi);
    }
    function elBitti(r, T, simdi) { const S = T.S, A = T.ayar; S.faz = 'elson'; S.biter = S.sure = 0; T.kn++; if (A.bit === 'e' ? S.el >= A.el : Math.min(...S.p) <= 0) macBitti(r, T, simdi); }
    function macBitti(r, T, simdi) {
      const S = T.S, en = Math.max(...S.p), kz = [0, 1, 2, 3].filter(y => S.p[y] === en); kz.forEach(y => { const k = kim(r, y); if (k) k.g++; }); T.sonuc = { o: S.o.slice(), p: S.p.slice(), kz, el: S.el, es: T.ayar.es }; adimYaz(T, simdi, 'macson', { kz, p: S.p.slice() }); r.durum = 'son'; T.uyan = 0; T.kn++;
      // Dörtten çok kişi varsa sonuncu kalkar, sıradaki oturur
      if (insan(r).length > 4) { const q = [0, 1, 2, 3].filter(y => !botMu(r, y)).sort((a, b) => S.p[a] - S.p[b])[0]; if (q !== undefined) { const n = S.o[q]; T.sr = T.sr.filter(x => x !== n).concat(n); } }
    }

    /* ---------- bilgisayar ve saat ---------- */
    const sev = (r, T, y) => botMu(r, y) ? T.ayar.sev : 2;
    function turOyna(r, T, simdi, y) { const S = T.S, s = sev(r, T, y); if (botMu(r, y) && gosVar(T, y)) goster(r, T, simdi, y); if (S.faz === 'cek') cek(r, T, simdi, y, Z.cek(S, y, s)); const a = Z.at(S, y, s); if (a.bit) bitir(r, T, simdi, y, a.t); else at(r, T, simdi, y, a.t); }
    function siradakiIs(r, T) { const S = T.S, h = HZ[T.ayar.hiz] || 1, bas = T.bas || 0; if (S.faz === 'elson') return T.ayar.hiz === 'y' ? null : { an: bas }; if (botMu(r, S.sira)) return { an: bas + Math.round(650 * h), y: S.sira }; return S.biter ? { an: S.biter + 300, y: S.sira } : null; }
    function yurut(r, T, simdi) { const x = r.durum === 'oyun' ? siradakiIs(r, T) : null; if (!x || simdi < x.an - 40) return false; if (x.y === undefined) yeniEl(r, T, simdi); else turOyna(r, T, simdi, x.y); return true; }
    function saat(r, T, simdi) { const x = r.durum === 'oyun' ? siradakiIs(r, T) : null; T.uyan = x ? Math.max(simdi + 60, x.an) : 0; }

    function ayarAl(T, a, lobi) {
      if (!a || typeof a !== 'object') return; const A = T.ayar, iki = k => { if (typeof a[k] === 'boolean') A[k] = a[k] ? 1 : 0; }; if (['y', 'n', 'h'].includes(a.hiz)) A.hiz = a.hiz; iki('tv'); iki('sureli'); if (Number.isInteger(a.sn) && a.sn >= 15 && a.sn <= 300) A.sn = a.sn; if ([1, 2, 3].includes(a.sev)) A.sev = a.sev;
      if (lobi) { if (['p', 'e'].includes(a.bit)) A.bit = a.bit; if ([10, 20, 30].includes(a.pu)) A.pu = a.pu; if ([3, 5, 7, 11].includes(a.el)) A.el = a.el; iki('gos'); iki('es'); if ([-1, 0, 1, 2, 3].includes(a.rk)) A.rk = a.rk; }
    }
    const kaySon = async r => { const L = r.veri.kay || []; delete r.veri.kay; for (const i of L) await kaydir(r, i); };
    const IS = {
      async tik(k, bul) {
        const c = await islem(bul, async (r, T, simdi) => { if (k) r.gor[k.sira(r)] = simdi; if (r.durum !== 'oyun' || !T.uyan || simdi < T.uyan - 40 || !insanVar(r, simdi)) return false; if (!yurut(r, T, simdi)) return false; saat(r, T, simdi); });
        return c.ayni ? { v: c.r.v, ayni: 1, simdi: c.simdi, uyan: c.r.durum === 'oyun' && c.r.veri.uyan ? Math.max(c.r.veri.uyan, c.simdi + 1500) : 0 } : c.G;
      },
      async okey(b) {
        const k = await kisiBul(b.jeton), h = b.h || {}, t = String(h.t); const x = await islem(k.bul, async (r, T, simdi) => {
          const i = k.sira(r), K = r.kisi[i], S = T.S; r.gor[i] = simdi; if (t === 'elim') return false;
          if (t === 'ad') { const ad = temiz(h.ad, 14); adKontrol(r, ad, i); K.ad = ad; return; }
          const ara = () => sart(r.durum !== 'oyun', 'Oyun sürüyor');
          if (t === 'git') { sart(!K.ev, 'Masayı açan ayrılamaz, masayı silebilir'); await ayril(r, T, simdi, i); return; }
          if (t === 'cikar') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && !p.ev && !p.bot, 'Oyuncuyu seç'); await ayril(r, T, simdi, h.i); return; }
          if (t === 'ayar') { evSahibi(r, i); ayarAl(T, h.ayar, r.durum !== 'oyun'); if (r.durum === 'oyun') { if (h.ayar && (h.ayar.hiz || h.ayar.sureli !== undefined || h.ayar.sn)) saatKur(T, simdi); saat(r, T, simdi); } return; }
          // Sırada öne alma: ilk dört kişi masaya oturur
          if (t === 'one') { evSahibi(r, i); ara(); const p = r.kisi[h.i]; sart(p && !p.bot, 'Oyuncuyu seç'); const s = T.sr.indexOf(p.no); if (s > 0) { T.sr.splice(s, 1); T.sr.splice(s - 1, 0, p.no); } return; }
          if (t === 'basla') { evSahibi(r, i); ara(); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = q.ew = q.okb = q.cfb = 0; }); T.mac = 0; } T.kay = []; macBasla(r, T, simdi); await kaySon(r); saat(r, T, simdi); return; }
          if (t === 'lobi') { evSahibi(r, i); ara(); await botSil(r); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = q.ew = q.okb = q.cfb = 0; }); T.mac = 0; } T.S = null; T.sonuc = null; T.uyan = 0; r.durum = 'lobi'; return; }
          if (t === 'bitir') { evSahibi(r, i); ara(); sart(T.mac > 0, 'Önce bir oyun oynansın'); r.durum = 'bitti'; T.uyan = 0; return; }
          /* oyun */
          sart(r.durum === 'oyun', 'Oyun sürmüyor'); const y = S.o.indexOf(K.no), sonra = () => saat(r, T, simdi);
          // Gösterge sıra beklemeden, ilk taşını atana kadar gösterilir
          if (t === 'gos') { sart(gosVar(T, y), 'Göstergenin eşi sende yok'); goster(r, T, simdi, y); sonra(); return; }
          if (h.kn !== undefined && h.kn !== T.kn) return false;
          if (t === 'tamam') { if (S.faz !== 'elson') return false; sart(y >= 0 || K.ev, 'Oynayanlar geçer'); yeniEl(r, T, simdi); sonra(); return; }
          if (t === 'yerine') { sart(S.faz !== 'elson' && !botMu(r, S.sira) && yok(r, sirasi(r, S.o[S.sira]), simdi) && (K.ev || y >= 0), 'Oyuncu masada, biraz bekle'); turOyna(r, T, simdi, S.sira); sonra(); return; }
          sart(y >= 0, 'Bu oyunda izliyorsun'); sart(S.faz !== 'elson' && S.sira === y, 'Sıra sende değil');
          if (t === 'cek') { sart(S.faz === 'cek', 'Taşını çektin, şimdi bir taş at'); cek(r, T, simdi, y, !!h.sol); sonra(); return; }
          sart(S.faz === 'at', 'Önce taş çek'); if (t === 'at') { at(r, T, simdi, y, h.tas); sonra(); return; } if (t === 'bit') { bitir(r, T, simdi, y, h.tas); sonra(); return; }
          sart(0, 'Bilinmeyen işlem');
        }); const r = x.r, n = r.kisi.findIndex(q => q.h === k.h); return { ...(x.ayni ? gorunum(r, x.simdi) : x.G), benim: benim(r, n) };
      }
    };
    async function cikar(r, i) { const no = r.kisi[i].no; r.kisi.splice(i, 1); r.veri.sr = r.veri.sr.filter(n => n !== no); await kaydir(r, i); }
    async function botSil(r) { for (let i = r.kisi.length - 1; i >= 0; i--) if (r.kisi[i].bot) await cikar(r, i); }
    // Oyunun ortasında kalkanın yerine sıradaki oturur; bekleyen yoksa eline bilgisayar bakar
    async function ayril(r, T, simdi, i) {
      const S = T.S, p = r.kisi[i], y = r.durum === 'oyun' ? S.o.indexOf(p.no) : -1; if (y < 0) return cikar(r, i); const s = T.sr.find(n => !S.o.includes(n)); if (s) { S.o[y] = s; S.hv[y]++; await cikar(r, i); } else { T.sr = T.sr.filter(n => n !== p.no); Object.assign(p, { ad: BOT.find(a => !r.kisi.some(x => x.ad === a)) || 'Bilgisayar', bot: 1, oto: 1, g: 0, ew: 0, okb: 0, cfb: 0 }); delete p.h; delete p.ev; }
      T.kn++; saat(r, T, simdi);
    }
    const { tik, ...is } = IS;
    return {
      EN, botsuz: 1, ayarAl, is, tik, gorunum: (r, simdi) => gorunum(r, simdi),
      veri: () => ({ ayar: { hiz: 'n', tv: 0, sureli: 0, sn: 60, bit: 'p', pu: 20, el: 5, gos: 1, es: 0, rk: -1, sev: 2 }, mac: 0, kn: 0, no: 0, sr: [] }),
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
  g.OYUN_SUNUCU = Object.assign(g.OYUN_SUNUCU || {}, { okey: kur });
})(globalThis);
