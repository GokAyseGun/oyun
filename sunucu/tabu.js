// Tabu: takımlı (4 kişi ve üstü) ya da herkes tek (2-3 kişi). Kart çekme, doğru, pas, tabu, yasaklı açma, harf isteme, süre ve puan burada yürür.
// Ana kelime ve kapalı yasaklılar yayına girmez: kartı yalnız anlatanın ve karşı takımın telefonu alır. Deste tabu-kelime.js içindedir.
(function (g) {
  'use strict';
  const { sart, temiz, KOPUK } = g.CEKIRDEK.ARAC, K = g.TABU_DESTE, EN = 12, TURLER = [...new Set(K.map(k => k.t))], SAY = 3200, SONK = 12000, KART = 5;
  const rs = n => { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; }, harfMi = c => /[\p{L}\p{N}]/u.test(c), BAYT = Math.ceil(K.length / 8);
  // Çıkmış kartlar: kart başına bir bit, onaltılık yazı
  const coz = s => { const u = new Uint8Array(BAYT); if (typeof s === 'string' && /^[0-9a-f]*$/.test(s)) for (let i = 0; i < BAYT && i * 2 + 1 < s.length; i++) u[i] = parseInt(s.slice(i * 2, i * 2 + 2), 16); return u; }, yazB = u => [...u].map(b => b.toString(16).padStart(2, '0')).join('');

  function kur({ islem: cIslem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }) {
    const islem = (bul, fn) => cIslem(bul, fn, 'tabu'), sirasi = (r, no) => r.kisi.findIndex(k => k.no === no), yok = (r, i, simdi) => !r.kisi[i] || simdi - (r.gor[i] || 0) > KOPUK, kim = (r, no) => r.kisi[sirasi(r, no)];
    const yeniKisi = (r, ad, ek) => { const T = r.veri, k = { no: T.no = (T.no || 0) + 1, ad, g: 0, al: 0, bl: 0, tb: 0, ...ek }; const a = T.sr.filter(n => T.tk[n] === 0).length; T.sr.push(k.no); T.tk[k.no] = a * 2 > T.sr.length - 1 ? 1 : 0; return k; };
    const adimYaz = (T, t, ek) => T.adim.push({ t, ...ek });

    /* ---------- deste ---------- */
    function cekKart(T) {
      const A = T.ayar, u = coz(A.cik), uy = (k, z) => (!A.tur.length || A.tur.includes(k.t)) && (!z || k.z === z), bos = i => !(u[i >> 3] >> (i & 7) & 1); let z = A.zr;
      if (!z) { const q = rs(10); z = q < 4 ? 1 : q < 8 ? 2 : 3; } const ara = zz => { const B = {}; K.forEach((k, i) => { if (uy(k, zz) && bos(i)) (B[k.t] = B[k.t] || []).push(i); }); const t = Object.keys(B); if (!t.length) return -1; const L = B[t[rs(t.length)]]; return L[rs(L.length)]; };
      let i = ara(z); if (i < 0 && !A.zr) i = ara(0); if (i < 0) { K.forEach((k, n) => { if (uy(k, A.zr)) u[n >> 3] &= ~(1 << (n & 7)); }); const S = T.S; if (S && S.kart >= 0) u[S.kart >> 3] |= 1 << (S.kart & 7); i = ara(A.zr); } u[i >> 3] |= 1 << (i & 7); A.cik = yazB(u); return i;
    }
    const geriKoy = (T, i) => { const u = coz(T.ayar.cik); u[i >> 3] &= ~(1 << (i & 7)); T.ayar.cik = yazB(u); };
    const buyuk = i => [...K[i].k.toLocaleUpperCase('tr')], yasak = (T, i) => K[i].y.slice(0, T.ayar.yk), enHarf = i => Math.floor(buyuk(i).filter(harfMi).length / 2);

    /* ---------- sıra ve roller ---------- */
    const takimi = (S, no) => S.tk ? S.tk.findIndex(L => L.includes(no)) : -1, oynayan = S => S.tk ? S.tk.flat() : S.o, bilenler = S => (S.tk ? S.tk[takimi(S, S.an)] || [] : S.o).filter(n => n !== S.an);
    const rol = (S, no) => no === S.an ? 'a' : !oynayan(S).includes(no) ? 'i' : S.tk && takimi(S, no) !== takimi(S, S.an) ? 'k' : 't';
    const enAz = (S, L) => L.reduce((a, n) => a === undefined || (S.sy[n] || 0) < (S.sy[a] || 0) ? n : a, undefined);
    function siradaki(S) { if (!S.tk) { S.an = enAz(S, S.o); return; } const t = S.ts[0] === S.ts[1] ? S.sT : S.ts[0] < S.ts[1] ? 0 : 1; S.an = enAz(S, S.tk[t]); }
    // Turun kartları puana ancak sonraki tur başlarken geçer; arada yanlış basılanlar düzeltilebilir
    // İki kişide puanı yalnız anlatan alır, yoksa puanlar hep eşit kalır
    function puanlar(S, A) { const p = S.tk ? S.p.slice() : { ...S.p }, ek = (k, n) => { if (S.tk) p[k] += n; else if (k in p) p[k] += n; }; for (const x of S.L) { if (x.s === 'd') { ek(S.tk ? S.lt : S.lan, 1); if (!S.tk && S.o.length > 2) ek(x.b, 1); } else if (x.s === 't' && A.tc) ek(S.tk ? S.lt : S.lan, -1); } return p; }
    function bitmeli(S, A) { if (S.faz !== 'hazir' || !S.tn) return false; const p = Object.values(puanlar(S, A)), en = Math.max(...p); if (en < A.hd) return false; if (S.tk) return S.ts[0] === S.ts[1] && p[0] !== p[1]; const y = S.o.map(n => S.sy[n] || 0); return Math.min(...y) === Math.max(...y); }
    function isleL(r, T) { const S = T.S; S.p = puanlar(S, T.ayar); for (const x of S.L) { const a = kim(r, S.lan), b = x.b && kim(r, x.b); if (a) { if (x.s === 'd') a.al++; if (x.s === 't') a.tb++; } if (b && x.s === 'd') b.bl++; } S.L = []; S.sn = null; }

    /* ---------- akış ---------- */
    function takimKur(r, T) { const L = T.sr.filter(n => sirasi(r, n) >= 0); if (L.length < 4) return null; return [0, 1].map(t => L.filter(n => (T.tk[n] || 0) === t)); }
    function macBasla(r, T, simdi) {
      const L = T.sr.filter(n => sirasi(r, n) >= 0), tk = takimKur(r, T); sart(L.length >= 2, 'En az 2 kişi gerekir'); if (tk) sart(tk[0].length > 1 && tk[1].length > 1, 'Her takımda en az 2 kişi olmalı');
      T.mac++; T.sonuc = null; const S = T.S = { tk, o: tk ? null : L.slice(), p: tk ? [0, 0] : Object.fromEntries(L.map(n => [n, 0])), ts: [0, 0], sT: rs(2), sy: {}, tn: 0, faz: 'hazir', kid: T.S && T.S.kid || 0, L: [], lan: 0, lt: 0, pas: 0, sn: null, bas: 0, biter: 0, sure: 0 }; if (!tk) { const b = rs(L.length); S.o = L.slice(b).concat(L.slice(0, b)); } siradaki(S); r.durum = 'oyun'; T.uyan = 0; adimYaz(T, 'mac', { n: T.mac }); void simdi;
    }
    function yeniKart(T) { const S = T.S; S.kid++; S.kart = S.sonraki === undefined || S.sonraki < 0 ? cekKart(T) : S.sonraki; S.sonraki = cekKart(T); S.ac = yasak(T, S.kart).map(() => 0); S.hf = []; S.hk = {}; }
    function turBasla(r, T, simdi) { const S = T.S; isleL(r, T); S.lan = S.an; S.lt = takimi(S, S.an); S.pas = 0; S.faz = 'oyna'; S.sonraki = -1; yeniKart(T); S.bas = simdi + SAY; S.sure = T.ayar.sn * 1000; S.biter = S.sure ? S.bas + S.sure : 0; T.uyan = S.biter; T.kn++; adimYaz(T, 'tur', {}); }
    function turBitti(T) {
      const S = T.S; if (S.kart >= 0) S.sn = { kid: S.kid, i: S.kart, s: '', ac: S.ac, an: 0 }; if (S.sonraki >= 0) geriKoy(T, S.sonraki); S.kart = S.sonraki = -1; S.faz = 'hazir'; S.biter = S.bas = 0; T.uyan = 0; S.tn++; S.sy[S.an] = (S.sy[S.an] || 0) + 1; if (S.tk) S.ts[S.lt]++; siradaki(S); T.kn++; adimYaz(T, 'bitti', { d: S.L.filter(x => x.s === 'd').length });
    }
    function kapat(T, simdi, s, b) { const S = T.S; S.L.push({ i: S.kart, s, ...(b ? { b } : {}) }); S.sn = { kid: S.kid, i: S.kart, s, ac: S.ac, an: simdi, n: S.L.length - 1 }; adimYaz(T, 'son', { s, k: K[S.kart].k, ...(b ? { b } : {}) }); S.kart = -1; if (!S.sure && S.L.length >= KART) turBitti(T); else { yeniKart(T); T.kn++; } }
    function macBitti(r, T) { const S = T.S; isleL(r, T); const p = S.p, en = Math.max(...Object.values(p)), kz = S.tk ? S.tk[p[0] > p[1] ? 0 : 1].slice() : S.o.filter(n => p[n] === en); if (S.tk && p[0] === p[1]) kz.push(...S.tk[0]); kz.forEach(n => { const k = kim(r, n); if (k) k.g++; }); T.sonuc = { tk: S.tk ? S.tk.map(L => L.slice()) : null, o: S.o ? S.o.slice() : null, p, kz }; S.faz = 'bitti'; S.kart = -1; r.durum = 'son'; T.uyan = 0; T.kn++; adimYaz(T, 'macson', {}); }

    /* ---------- görünüm ---------- */
    function gorunum(r, simdi, A) {
      const T = r.veri, S = T.S, ix = n => n ? sirasi(r, n) : -1, { cik, ...ayar } = T.ayar, tkk = takimKur(r, T), pu = S && (S.tk ? puanlar(S, ayar) : (p => S.o.map(n => p[n]))(puanlar(S, ayar))), kl = i => ({ k: K[i].k, t: K[i].t }); void cik;
      const oy = S && r.durum === 'oyun' && S.faz === 'oyna', yk = oy ? yasak(T, S.kart) : [];
      return { oyun: 'tabu', id: r.id, v: r.v, durum: r.durum, simdi, ayar, mac: T.mac, kn: T.kn, uyan: T.uyan || 0, sy: sahipsiz(r, simdi), A: (A || []).map(a => a.b ? { ...a, b: ix(a.b) } : a), sira: T.sr.map(ix).filter(i => i >= 0), takim: tkk ? tkk.map(L => L.map(ix)) : null, deste: K.length,
        kisi: r.kisi.map((k, i) => ({ no: k.no, ad: k.ad, ev: k.ev ? 1 : 0, g: k.g, al: k.al, bl: k.bl, tb: k.tb, yok: simdi - (r.gor[i] || 0) > KOPUK ? 1 : 0 })),
        sonuc: T.sonuc ? { tk: T.sonuc.tk && T.sonuc.tk.map(L => L.map(ix)), o: T.sonuc.o && T.sonuc.o.map(ix), p: T.sonuc.tk ? T.sonuc.p : T.sonuc.o.map(n => T.sonuc.p[n]), kz: T.sonuc.kz.map(ix) } : null,
        S: S && r.durum === 'oyun' ? { tk: S.tk && S.tk.map(L => L.map(ix)), o: S.o && S.o.map(ix), p: pu, an: ix(S.an), at: takimi(S, S.an), faz: S.faz, tn: S.tn, kid: S.kid, pas: S.pas, bas: S.bas, biter: S.biter, sure: S.sure, lan: ix(S.lan), lt: S.lt, bit: bitmeli(S, ayar) ? 1 : 0, L: S.L.map(x => ({ ...kl(x.i), s: x.s, ...(x.b ? { b: ix(x.b) } : {}) })),
          ...(oy ? { ms: buyuk(S.kart).map((c, i) => !harfMi(c) || S.hf.includes(i) ? c : '_').join(''), ys: yk.map((y, i) => S.ac[i] ? y : 0), tur: K[S.kart].t, zor: K[S.kart].z, hk: r.kisi.map(k => S.hk[k.no] || 0), hd: S.hf.length >= enHarf(S.kart) ? 1 : 0 } : {}),
          sn: S.sn ? { kid: S.sn.kid, ...kl(S.sn.i), y: yasak(T, S.sn.i), ac: S.sn.ac, s: S.sn.n === undefined || !S.L[S.sn.n] ? S.sn.s : S.L[S.sn.n].s, an: S.sn.an } : null } : null };
    }
    // Kişiye özel: kart yalnız anlatana ve karşı takıma gider. Sıradaki kart da gönderilir ki Doğru'ya basınca beklenmesin
    const benim = (r, i) => { const T = r.veri, S = T.S, k = r.kisi[i]; if (!k) return { kod: r.kod, no: 0 }; const ro = S && r.durum === 'oyun' ? rol(S, k.no) : '', kr = n => ({ k: K[n].k, y: yasak(T, n), t: K[n].t, z: K[n].z }); return { kod: r.kod, no: k.no, rol: ro, ...(k.ev ? { cik: T.ayar.cik } : {}), ...(S && S.faz === 'oyna' && (ro === 'a' || ro === 'k') && S.kart >= 0 ? { kid: S.kid, kart: kr(S.kart), son: kr(S.sonraki) } : {}) }; };

    function ayarAl(T, a, lobi) {
      if (!a || typeof a !== 'object') return; const A = T.ayar, sec = (k, L) => { if (L.includes(a[k])) A[k] = a[k]; }, iki = k => { if (typeof a[k] === 'boolean') A[k] = a[k] ? 1 : 0; }; iki('tv'); if (!lobi) return;
      sec('sn', [0, 45, 60, 90, 120]); sec('yk', [3, 4, 5]); sec('ps', [0, 1, 3, 5, 99]); sec('zr', [0, 1, 2, 3]); sec('hh', [0, 1, 2, 3]); sec('hd', [20, 30, 50]); iki('tc'); iki('sb');
      if (Array.isArray(a.tur)) { const L = TURLER.filter(t => a.tur.includes(t)); A.tur = L.length === TURLER.length ? [] : L; } if (typeof a.cik === 'string' && a.cik.length <= BAYT * 2) { const u = coz(A.cik), v = coz(a.cik); A.cik = yazB(u.map((b, i) => b | v[i])); }
    }
    const IS = {
      async tik(k, bul) {
        const c = await islem(bul, async (r, T, simdi) => { if (k) r.gor[k.sira(r)] = simdi; const S = T.S; if (r.durum !== 'oyun' || S.faz !== 'oyna' || !S.biter || simdi < S.biter - 40) return false; turBitti(T); });
        return c.ayni ? { v: c.r.v, ayni: 1, simdi: c.simdi, uyan: c.r.durum === 'oyun' && c.r.veri.uyan ? Math.max(c.r.veri.uyan, c.simdi + 600) : 0 } : c.G;
      },
      async tabu(b) {
        const k = await kisiBul(b.jeton), h = b.h || {}, t = String(h.t); const x = await islem(k.bul, async (r, T, simdi) => {
          const i = k.sira(r), Q = r.kisi[i], S = T.S; r.gor[i] = simdi; if (t === 'elim') return false;
          if (t === 'ad') { const ad = temiz(h.ad, 14); adKontrol(r, ad, i); Q.ad = ad; return; }
          const ara = () => sart(r.durum !== 'oyun', 'Oyun sürüyor');
          if (t === 'git') { sart(!Q.ev, 'Masayı açan ayrılamaz, masayı silebilir'); await ayril(r, T, i); return; }
          if (t === 'cikar') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && !p.ev, 'Oyuncuyu seç'); await ayril(r, T, h.i); return; }
          if (t === 'ayar') { evSahibi(r, i); ayarAl(T, h.ayar, r.durum !== 'oyun'); return; }
          if (t === 'taraf') { ara(); const p = r.kisi[h.i]; sart(p, 'Oyuncuyu seç'); sart(Q.ev || h.i === i, 'Başkasının takımını masayı açan değiştirir'); T.tk[p.no] = T.tk[p.no] ? 0 : 1; return; }
          if (t === 'karistir') { evSahibi(r, i); ara(); const L = T.sr.slice(); for (let n = L.length - 1; n > 0; n--) { const j = rs(n + 1); [L[n], L[j]] = [L[j], L[n]]; } L.forEach((n, j) => { T.tk[n] = j % 2; }); return; }
          if (t === 'basla') { evSahibi(r, i); ara(); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = q.al = q.bl = q.tb = 0; }); T.mac = 0; } macBasla(r, T, simdi); return; }
          if (t === 'lobi') { evSahibi(r, i); ara(); if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = q.al = q.bl = q.tb = 0; }); T.mac = 0; } T.S = null; T.sonuc = null; T.uyan = 0; r.durum = 'lobi'; return; }
          if (t === 'bitir') { evSahibi(r, i); ara(); sart(T.mac > 0, 'Önce bir oyun oynansın'); r.durum = 'bitti'; T.uyan = 0; return; }
          /* oyun */
          sart(r.durum === 'oyun', 'Oyun sürmüyor'); const ro = rol(S, Q.no), anYok = yok(r, sirasi(r, S.an), simdi);
          if (t === 'oyunBit') { evSahibi(r, i); if (S.faz === 'oyna') turBitti(T); macBitti(r, T); return; }
          if (t === 'sonuc') { sart(ro === 'a' || Q.ev, 'Sonucu masayı açan gösterir'); sart(bitmeli(S, T.ayar), 'Oyun daha bitmedi'); macBitti(r, T); return; }
          if (t === 'tur') { if (S.faz !== 'hazir') return false; sart(ro === 'a' || Q.ev && anYok, 'Turu anlatan başlatır'); sart(!bitmeli(S, T.ayar), 'Oyun bitti, sonucu göster'); turBasla(r, T, simdi); return; }
          if (t === 'gec') { if (S.faz !== 'hazir') return false; sart(Q.ev || anYok, 'Sırayı masayı açan geçer'); S.sy[S.an] = (S.sy[S.an] || 0) + 1; const L = S.tk ? S.tk[takimi(S, S.an)] : S.o; S.an = enAz(S, L); return; }
          // Yanlış basılanı düzeltme: dokundukça doğru, tabu, pas diye döner. Herkes tek oynarken bileni de değiştirir
          if (t === 'duzelt') { sart(S.faz === 'hazir' && S.L[h.n], 'Tur bitince düzeltilir'); sart(Q.ev || Q.no === S.lan, 'Masayı açan ya da anlatan düzeltir'); const B = S.tk ? [0] : S.o.filter(n => n !== S.lan), D = [...B.map(n => ['d', n]), ['t', 0], ['p', 0]], X = S.L[h.n], j = D.findIndex(d => d[0] === X.s && (d[1] || 0) === (X.b || 0)), y = D[(j + 1) % D.length]; S.L[h.n] = { i: X.i, s: y[0], ...(y[1] ? { b: y[1] } : {}) }; return; }
          if (t === 'tabu' && S.sn && h.kid === S.sn.kid && S.sn.n !== undefined && S.L[S.sn.n]) { sart(ro === 'a' || ro === 'k' || !S.tk, 'Tabuyu karşı takım söyler'); if (simdi - S.sn.an > SONK || S.L[S.sn.n].s === 't') return false; S.L[S.sn.n] = { i: S.L[S.sn.n].i, s: 't' }; adimYaz(T, 'gec', { s: 't', k: K[S.sn.i].k }); return; }
          if (S.faz !== 'oyna' || h.kid !== S.kid) return false; sart(simdi > S.bas - 400, 'Tur başlıyor'); if (S.biter && simdi > S.biter + 1500) return false;
          if (t === 'dogru') { sart(ro === 'a', 'Doğruyu anlatan basar'); const B = bilenler(S); let bl = 0; if (!S.tk) { bl = B.length === 1 ? B[0] : r.kisi[h.b] ? r.kisi[h.b].no : 0; sart(B.includes(bl), 'Kimin bildiğini seç'); } kapat(T, simdi, 'd', bl); return; }
          if (t === 'pas') { sart(ro === 'a', 'Pası anlatan geçer'); sart(S.pas < T.ayar.ps, 'Pas hakkın bitti'); S.pas++; kapat(T, simdi, 'p'); return; }
          if (t === 'tabu') { sart(ro === 'a' || ro === 'k', 'Tabuyu karşı takım söyler'); kapat(T, simdi, 't'); return; }
          if (t === 'ac') { sart(ro === 'a', 'Yasaklıyı anlatan açar'); sart(Number.isInteger(h.i) && h.i >= 0 && h.i < S.ac.length, 'Kelimeyi seç'); const y = h.a === undefined ? S.ac[h.i] ? 0 : 1 : h.a ? 1 : 0; if (S.ac[h.i] === y) return false; S.ac[h.i] = y; adimYaz(T, 'ac', { i: h.i, a: y }); return; }
          if (t === 'harf') { sart(ro === 't', 'Harfi tahmin eden ister'); sart((S.hk[Q.no] || 0) < T.ayar.hh, 'Bu kartta harf hakkın bitti'); sart(S.hf.length < enHarf(S.kart), 'Kelimenin yarısı açıldı, daha fazla açılmaz'); const H = buyuk(S.kart), L = H.map((c, n) => n).filter(n => harfMi(H[n]) && !S.hf.includes(n)), n = L[rs(L.length)]; S.hf.push(n); S.hk[Q.no] = (S.hk[Q.no] || 0) + 1; adimYaz(T, 'harf', { b: Q.no, i: n }); return; }
          sart(0, 'Bilinmeyen işlem');
        }); const r = x.r, n = r.kisi.findIndex(q => q.h === k.h); return { ...(x.ayni ? gorunum(r, x.simdi) : x.G), benim: benim(r, n) };
      }
    };
    // Oyunun ortasında kalkan olursa sıra düzelir; kişi yetmezse oyun o anki puanla biter
    async function ayril(r, T, i) {
      const S = T.S, no = r.kisi[i].no; if (r.durum === 'oyun') {
        if (S.faz === 'oyna' && S.an === no) turBitti(T); if (S.tk) { S.tk = S.tk.map(L => L.filter(n => n !== no)); for (const t of [0, 1]) if (S.tk[t].length < 2 && S.tk[1 - t].length > 2) { const n = S.tk[1 - t].filter(q => S.faz !== 'oyna' || q !== S.an).pop(); S.tk[1 - t] = S.tk[1 - t].filter(q => q !== n); S.tk[t].push(n); T.tk[n] = t; } } else { S.o = S.o.filter(n => n !== no); delete S.p[no]; }
        const az = S.tk ? S.tk.some(L => L.length < 2) : S.o.length < 2; if (S.an === no && !az) siradaki(S); if (az) { if (S.faz === 'oyna') turBitti(T); if (S.tk || S.o.length) macBitti(r, T); } T.kn++;
      }
      T.sr = T.sr.filter(n => n !== no); delete T.tk[no]; r.kisi.splice(i, 1); await kaydir(r, i);
    }
    const { tik, ...is } = IS;
    return {
      EN, botsuz: 1, ayarAl, is, tik, gorunum: (r, simdi) => gorunum(r, simdi),
      veri: () => ({ ayar: { hiz: 'n', tv: 0, sn: 60, yk: 5, tc: 1, ps: 3, zr: 0, tur: [], hh: 1, hd: 30, sb: 1, cik: '' }, mac: 0, kn: 0, no: 0, sr: [], tk: {} }),
      kisi: (r, k) => yeniKisi(r, k.ad, { ...(k.piyon === undefined ? {} : { piyon: k.piyon }), ...(k.pul === undefined ? {} : { pul: k.pul }), ...(k.ev ? { ev: 1 } : {}) }),
      once: () => null, yayin: (r, simdi, adim) => gorunum(r, simdi, adim), ek: (r, i) => i < 0 ? {} : { benim: benim(r, i) },
      // Oyun sürerken gelen az kişili takıma ya da sıraya girer; telefonu kapanan aynı adla yerine döner
      katil(r, T, simdi, ad, b) {
        const ayni = (x, y) => x.toLocaleLowerCase('tr') === y.toLocaleLowerCase('tr'), i = ad ? r.kisi.findIndex(k => ayni(k.ad, ad)) : -1; if (i >= 0 && !r.kisi[i].ev && simdi - (r.gor[i] || 0) > KOPUK) return i; sart(r.kisi.length < EN, 'Masa dolu'); adKontrol(r, ad);
        const k = yeniKisi(r, ad, { ...(Number.isInteger(b.piyon) ? { piyon: b.piyon } : {}), ...(Number.isInteger(b.pul) ? { pul: b.pul } : {}) }), S = T.S; if (r.durum === 'oyun') { const L = oynayan(S), en = Math.max(0, ...L.map(n => S.sy[n] || 0)); S.sy[k.no] = en; if (S.tk) { const t = S.tk[0].length <= S.tk[1].length ? 0 : 1; S.tk[t].push(k.no); T.tk[k.no] = t; } else { S.p[k.no] = Math.min(...S.o.map(n => S.p[n])); S.o.push(k.no); } T.kn++; } return r.kisi.push(k) - 1;
      },
      bosMu: r => r.durum !== 'oyun'
    };
  }
  g.OYUN_SUNUCU = Object.assign(g.OYUN_SUNUCU || {}, { tabu: kur });
})(globalThis);
