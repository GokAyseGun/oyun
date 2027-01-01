// Scrabble: 1-4 taraf (kişi, takım ya da bilgisayar). Kelime koyma, taş değiştirme, pas, oylama, öğrenilen kelimeler, süre ve bitiş burada yürür.
// Istakalar ve torbanın içi yayına girmez; herkes yalnız kendi tarafının taşlarını "benim" ile alır.
(function (g) {
  'use strict';
  const { sart, temiz, KOPUK } = g.CEKIRDEK.ARAC, M = g.SCRABBLE, Z = g.SCRABBLE_ZEKA, EN = 12, OGR = 800, rs = n => { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; }, kar = L => { for (let i = L.length - 1; i > 0; i--) { const j = rs(i + 1); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  function kur({ depo, islem: cIslem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }) {
    const islem = (bul, fn) => cIslem(bul, fn, 'scrabble'), sirasi = (r, no) => r.kisi.findIndex(k => k.no === no), yok = (r, no, simdi) => { const i = sirasi(r, no); return i < 0 || simdi - (r.gor[i] || 0) > KOPUK; };
    const yeniKisi = (r, ad, ek) => { const T = r.veri, k = { no: T.no = (T.no || 0) + 1, ad, g: 0, en: 0, ew: '', ...ek }; T.sr.push(k.no); return k; }, adim = (T, t, ek) => T.adim.push({ t, ...ek }), tarafi = (S, no) => S.X.findIndex(x => x.o.includes(no)), gecer = (T, w) => g.SOZLUK.gecerli(w, T.ayar.ek, T.ogr || []);

    /* ---------- kurulum ---------- */
    const takimSay = (n, A) => n > 4 ? Math.min(4, Math.floor(n / 2)) : n === 4 && A.tk ? 2 : 0;
    // Takımlı oyunda sıradaki kişiler taraflara dağılır; elle geçirilenler T.tk içinde durur
    function taraflar(r, T) { const L = T.sr.filter(n => sirasi(r, n) >= 0), t = takimSay(L.length, T.ayar); if (!t) return L.map(n => [n]); const P = Array.from({ length: t }, () => []), kl = []; L.forEach(n => { const k = T.tk[n]; if (Number.isInteger(k) && k < t) P[k].push(n); else kl.push(n); }); kl.forEach(n => P.reduce((a, b) => b.length < a.length ? b : a).push(n)); return P; }
    const botSay = (r, T, P) => Math.min(4 - P.length, Math.max(P.length < 2 ? 1 : 0, T.ayar.bs));
    function macBasla(r, T, simdi, ogr) {
      const P = taraflar(r, T), bn = botSay(r, T, P); sart(P.every(L => L.length), 'Her takımda en az 1 kişi olmalı'); T.ogr = ogr; T.mac++; T.sonuc = null; const tb = kar(M.TORBA.slice()), X = P.map(o => ({ o: o.slice(), p: 0 })); for (let i = 0; i < bn; i++) X.push({ o: [], bot: T.ayar.sev, p: 0 }); X.forEach(x => { x.i = tb.splice(0, 7); });
      T.S = { X, B: M.BOS, tb, s: rs(X.length), tn: 0, ps: 0, son: null, gc: [], oy: null, faz: 'oyna' }; r.durum = 'oyun'; adim(T, 'mac', { n: T.mac }); sira(T, simdi, 2600);
    }
    function sira(T, simdi, ek) { const S = T.S, A = T.ayar, x = S.X[S.s]; S.faz = 'oyna'; S.oy = null; S.tn++; S.bas = simdi + (ek || 0); S.biter = A.sn && !x.bot ? S.bas + A.sn * 1000 : 0; T.uyan = x.bot ? S.bas + 2400 : S.biter; T.kn++; }
    const gec = (T, simdi, ek) => { const S = T.S; S.s = (S.s + 1) % S.X.length; sira(T, simdi, ek); }, yaz = (S, x) => { S.gc.push(x); if (S.gc.length > 80) S.gc.shift(); };
    const harfi = h => M.KC.includes(h) ? '*' : h;
    // Gönderilen taşlar ıstakada var mı; varsa kalan ıstaka
    function eldeVar(x, L) { sart(Array.isArray(L) && L.length && L.length <= 7 && L.every(q => Array.isArray(q) && Number.isInteger(q[0]) && typeof q[1] === 'string' && q[1].length === 1 && (M.BY.includes(q[1]) || M.KC.includes(q[1]))), 'Kelimeni kur'); const E = x.i.slice(); for (const q of L) { const i = E.indexOf(harfi(q[1])); sart(i >= 0, 'Bu taş ıstakanda yok'); E.splice(i, 1); } return E; }

    /* ---------- hamleler ---------- */
    function koy(r, T, simdi, L, q) {
      const S = T.S, x = S.X[S.s]; x.i = eldeVar(x, L); S.B = M.koy(S.B, L); x.i.push(...S.tb.splice(0, 7 - x.i.length)); x.p += q.puan; S.ps = 0; S.son = { s: S.s, c: L.map(a => a[0]), ana: q.kel[0].c, w: q.kel.map(k => [k.w, k.p]), p: q.puan, yd: q.yd, n: S.tn }; yaz(S, { s: S.s, t: 'k', w: q.kel.map(k => k.w), p: q.puan });
      x.o.forEach(no => { const k = r.kisi[sirasi(r, no)]; if (k && q.puan > k.en) { k.en = q.puan; k.ew = q.kel[0].w; } }); adim(T, 'koy', { s: S.s, w: q.kel[0].w, p: q.puan, yd: q.yd }); if (!x.i.length) return bitir(r, T, S.s); gec(T, simdi, 1300 + L.length * 160 + (q.yd ? 1500 : 0));
    }
    function pas(r, T, simdi, ne) { const S = T.S; S.ps++; yaz(S, { s: S.s, t: ne || 'p' }); if (!ne) adim(T, 'pas', { s: S.s }); if (S.ps >= S.X.length * 2) return bitir(r, T, -1); gec(T, simdi, 700); }
    function degistir(T, simdi, ix) { const S = T.S, x = S.X[S.s], A = [...new Set(ix)].sort((a, b) => b - a), v = A.map(i => x.i.splice(i, 1)[0]); x.i.push(...S.tb.splice(0, v.length)); S.tb.push(...v); kar(S.tb); S.ps = 0; yaz(S, { s: S.s, t: 'd', n: v.length }); adim(T, 'degis', { s: S.s, n: v.length }); gec(T, simdi, 900); }
    // Elde kalanlar düşülür; elini bitiren ötekilerin kalanını alır
    function bitir(r, T, bt) { const S = T.S, kl = S.X.map(x => x.i.reduce((t, h) => t + M.puan(h), 0)), tp = kl.reduce((a, b) => a + b, 0); S.X.forEach((x, s) => { x.ham = x.p; x.p += s === bt ? tp : -kl[s]; }); macBitti(r, T, bt); }
    function macBitti(r, T, bt) { const S = T.S, en = Math.max(...S.X.map(x => x.p)), kz = S.X.map((x, s) => s).filter(s => S.X[s].p === en); kz.forEach(s => S.X[s].o.forEach(no => { const k = r.kisi[sirasi(r, no)]; if (k) k.g++; })); T.sonuc = { bt, kz, X: S.X.map(x => ({ o: x.o.slice(), bot: x.bot || 0, p: x.p, ham: x.ham === undefined ? x.p : x.ham, el: x.i.join('') })) }; r.durum = 'son'; S.faz = 'bitti'; S.oy = null; T.uyan = 0; T.kn++; adim(T, 'macson', { kz }); }
    function botOyna(r, T, simdi) { const S = T.S, x = S.X[S.s], h = Z.sec(S.B, x.i, x.bot, S.tb.length); if (h && (h.puan > 4 || S.tb.length < 7)) return koy(r, T, simdi, h.L, M.coz(S.B, h.L)); const d = S.tb.length >= 7 ? Z.degis(x.i) : []; if (d.length) return degistir(T, simdi, d); if (h) return koy(r, T, simdi, h.L, M.coz(S.B, h.L)); pas(r, T, simdi); }

    /* ---------- oylama: sözlükte olmayan kelimeyi karşı taraftakiler kabul eder ya da etmez ---------- */
    const hakem = (r, S, simdi) => S.X.flatMap((x, s) => s === S.s ? [] : x.o).filter(n => !yok(r, n, simdi));
    function oyBak(r, T, simdi) { const S = T.S, O = S.oy, H = O.h.filter(n => sirasi(r, n) >= 0), ev = H.filter(n => O.e[n] === 1).length, hy = H.filter(n => O.e[n] === 0).length; if (ev * 2 > H.length || !H.length) return oyKabul(r, T, simdi); if (hy * 2 >= H.length) { adim(T, 'oyson', { w: O.w, e: 0 }); oyBitti(T, simdi); } return undefined; }
    function oyBitti(T, simdi) { const S = T.S, O = S.oy; S.oy = null; S.faz = 'oyna'; S.biter = O.kl ? simdi + O.kl : 0; T.uyan = S.biter; T.kn++; }
    function oyKabul(r, T, simdi) { const S = T.S, O = S.oy, q = M.coz(S.B, O.L); T.ogr = (T.ogr || []).concat(O.w.filter(w => !(T.ogr || []).includes(w))).slice(-OGR); adim(T, 'oyson', { w: O.w, e: 1 }); S.oy = null; koy(r, T, simdi, O.L, q); return { kel: O.w }; }

    /* ---------- görünüm ---------- */
    function gorunum(r, simdi, A) {
      const T = r.veri, S = T.S, ix = n => sirasi(r, n), P = taraflar(r, T), oy = S && (r.durum === 'oyun' || r.durum === 'son'), ts = takimSay(T.sr.length, T.ayar);
      return { oyun: 'scrabble', id: r.id, v: r.v, durum: r.durum, simdi, ayar: T.ayar, mac: T.mac, kn: T.kn, uyan: T.uyan || 0, sy: sahipsiz(r, simdi), A: A || [], sira: T.sr.map(ix).filter(i => i >= 0), takim: ts ? P.map(L => L.map(ix)) : null, bots: botSay(r, T, P), ogr: T.ogr || [],
        kisi: r.kisi.map((k, i) => ({ no: k.no, ad: k.ad, ev: k.ev ? 1 : 0, g: k.g, en: k.en, ew: k.ew, yok: simdi - (r.gor[i] || 0) > KOPUK ? 1 : 0 })),
        sonuc: T.sonuc ? { ...T.sonuc, X: T.sonuc.X.map(x => ({ ...x, o: x.o.map(ix).filter(i => i >= 0) })) } : null,
        S: oy ? { B: S.B, s: S.s, faz: S.faz, tn: S.tn, bas: S.bas || 0, biter: S.biter || 0, sure: T.ayar.sn * 1000, tb: S.tb.length, ps: S.ps, son: S.son, gc: S.gc.slice(-50), X: S.X.map(x => ({ o: x.o.map(ix).filter(i => i >= 0), bot: x.bot || 0, p: x.p, n: x.i.length })), oy: S.oy ? { w: S.oy.w, L: S.oy.L, h: S.oy.h.map(ix).filter(i => i >= 0), e: S.oy.h.filter(n => S.oy.e[n] !== undefined).map(n => [ix(n), S.oy.e[n]]) } : null } : null };
    }
    const benim = (r, i) => { const T = r.veri, S = T.S, k = r.kisi[i]; if (!k) return { kod: r.kod, no: 0, t: -1 }; const t = S && r.durum === 'oyun' ? tarafi(S, k.no) : -1; return { kod: r.kod, no: k.no, t, mac: T.mac, ...(t >= 0 ? { el: S.X[t].i.join('') } : {}) }; };

    function ayarAl(T, a, lobi) { if (!a || typeof a !== 'object') return; const A = T.ayar, sec = (k, L) => { if (L.includes(a[k])) A[k] = a[k]; }, iki = k => { if (typeof a[k] === 'boolean') A[k] = a[k] ? 1 : 0; }; iki('tv'); if (!lobi) return; iki('ek'); iki('od'); iki('gs'); iki('tk'); sec('sn', [0, 60, 120, 180]); sec('sev', [1, 2, 3]); sec('bs', [0, 1, 2, 3]); }
    const sifirla = (r, T) => { if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = q.en = 0; q.ew = ''; }); T.mac = 0; } }, ogrOku = async () => { try { return (await depo.kelimeOku()).slice(-OGR); } catch (e) { console.error(e); return []; } };
    const IS = {
      async tik(k, bul) {
        const c = await islem(bul, async (r, T, simdi) => { if (k) r.gor[k.sira(r)] = simdi; const S = T.S; if (r.durum !== 'oyun' || !T.uyan || simdi < T.uyan - 60) return false; if (S.X[S.s].bot) botOyna(r, T, simdi); else { adim(T, 'sure', { s: S.s }); pas(r, T, simdi, 's'); } });
        return c.ayni ? { v: c.r.v, ayni: 1, simdi: c.simdi, uyan: c.r.durum === 'oyun' && c.r.veri.uyan ? Math.max(c.r.veri.uyan, c.simdi + 400) : 0 } : c.G;
      },
      async scr(b) {
        const k = await kisiBul(b.jeton), h = b.h || {}, t = String(h.t); const c = await islem(k.bul, async (r, T, simdi) => {
          const i = k.sira(r), Q = r.kisi[i], S = T.S; r.gor[i] = simdi; if (t === 'elim') return false;
          if (t === 'ad') { const ad = temiz(h.ad, 14); adKontrol(r, ad, i); Q.ad = ad; return; }
          const ara = () => sart(r.durum !== 'oyun', 'Oyun sürüyor');
          if (t === 'git') { sart(!Q.ev, 'Masayı açan ayrılamaz, masayı silebilir'); await ayril(r, T, simdi, i); return; }
          if (t === 'cikar') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && !p.ev, 'Oyuncuyu seç'); await ayril(r, T, simdi, h.i); return; }
          if (t === 'ayar') { evSahibi(r, i); ayarAl(T, h.ayar, r.durum !== 'oyun'); return; }
          if (t === 'taraf') { ara(); const p = r.kisi[h.i], n = takimSay(T.sr.length, T.ayar); sart(p && n, 'Oyuncuyu seç'); sart(Q.ev || h.i === i, 'Başkasının takımını masayı açan değiştirir'); const P = taraflar(r, T); P.forEach((L, j) => L.forEach(x => { T.tk[x] = j; })); T.tk[p.no] = (T.tk[p.no] + 1) % n; return; }
          if (t === 'karistir') { evSahibi(r, i); ara(); const n = takimSay(T.sr.length, T.ayar); sart(n, 'Takım yok'); kar(T.sr.slice()).forEach((x, j) => { T.tk[x] = j % n; }); return; }
          if (t === 'basla') { evSahibi(r, i); ara(); sifirla(r, T); macBasla(r, T, simdi, await ogrOku()); return; }
          if (t === 'lobi') { evSahibi(r, i); ara(); sifirla(r, T); T.S = null; T.sonuc = null; T.uyan = 0; r.durum = 'lobi'; return; }
          if (t === 'bitir') { evSahibi(r, i); ara(); sart(T.mac > 0, 'Önce bir oyun oynansın'); r.durum = 'bitti'; T.uyan = 0; return; }
          if (t === 'ogrAl') { evSahibi(r, i); T.ogr = await ogrOku(); return; }
          if (t === 'ogrSil') { evSahibi(r, i); const w = String(h.w || ''); sart((T.ogr || []).includes(w), 'Kelime listede yok'); T.ogr = T.ogr.filter(x => x !== w); return { sil: w }; }
          /* oyun */
          sart(r.durum === 'oyun', 'Oyun sürmüyor'); const y = tarafi(S, Q.no);
          if (t === 'oyunBit') { evSahibi(r, i); macBitti(r, T, -1); return; }
          if (t === 'oyver') { if (S.faz !== 'oy') return false; sart(S.oy.h.includes(Q.no), 'Bu oylamada oyun yok'); S.oy.e[Q.no] = h.e ? 1 : 0; return oyBak(r, T, simdi); }
          if (t === 'oyGeri') { if (S.faz !== 'oy') return false; sart(y === S.s || Q.ev, 'Oylamayı kelimeyi kuran geri çeker'); oyBitti(T, simdi); return; }
          if (h.tn !== S.tn) return false;
          if (t === 'gecE') { evSahibi(r, i); sart(S.faz === 'oyna' && !S.X[S.s].bot, 'Şimdi sıra geçilmez'); pas(r, T, simdi); return; }
          if (S.faz !== 'oyna') return false; sart(y === S.s, 'Sıra karşıda'); const x = S.X[y];
          if (t === 'oyna') { eldeVar(x, h.L); const q = M.coz(S.B, h.L); sart(!q.hata, q.hata); const G = q.kel.map(w => w.w).filter(w => !gecer(T, w)); if (!G.length) { koy(r, T, simdi, h.L, q); return; } sart(T.ayar.gs, `Sözlükte yok: ${G.join(', ')}`); adim(T, 'gecersiz', { s: y, w: G }); pas(r, T, simdi, 'g'); S.gc[S.gc.length - 1].w = G; return; }
          if (t === 'oyla') { eldeVar(x, h.L); const q = M.coz(S.B, h.L); sart(!q.hata, q.hata); const G = [...new Set(q.kel.map(w => w.w).filter(w => !gecer(T, w)))]; sart(G.length, 'Bu kelime zaten sözlükte var'); const H = hakem(r, S, simdi); S.oy = { w: G, L: h.L, h: H, e: {}, kl: S.biter ? Math.max(5000, S.biter - Math.max(simdi, S.bas)) : 0 }; S.faz = 'oy'; S.biter = 0; T.uyan = 0; adim(T, 'oyla', { s: y, w: G }); T.kn++; return H.length ? undefined : oyKabul(r, T, simdi); }
          if (t === 'degis') { sart(S.tb.length >= 7, 'Torbada 7’den az taş kaldı, değiştirilemez'); sart(Array.isArray(h.ix) && h.ix.length && new Set(h.ix).size === h.ix.length && h.ix.every(n => Number.isInteger(n) && n >= 0 && n < x.i.length), 'Değişecek taşları seç'); degistir(T, simdi, h.ix); return; }
          if (t === 'pas') { pas(r, T, simdi); return; }
          sart(0, 'Bilinmeyen işlem');
        }); if (c.ek && c.ek.kel && depo.kelimeEkle) await depo.kelimeEkle(c.ek.kel); if (c.ek && c.ek.sil && depo.kelimeSil) await depo.kelimeSil(c.ek.sil);
        const r = c.r, n = r.kisi.findIndex(q => q.h === k.h); return { ...(c.ayni ? gorunum(r, c.simdi) : c.G), benim: benim(r, n) };
      }
    };
    // Kalkan kişinin tarafı boşalırsa taşları torbaya döner; tek taraf kalınca oyun biter
    async function ayril(r, T, simdi, i) {
      const S = T.S, no = r.kisi[i].no, y = r.durum === 'oyun' ? tarafi(S, no) : -1; T.sr = T.sr.filter(n => n !== no); delete T.tk[no]; r.kisi.splice(i, 1); await kaydir(r, i); if (y < 0) return; S.X[y].o = S.X[y].o.filter(n => n !== no); T.kn++; if (S.X[y].o.length) { if (S.oy && S.oy.h.includes(no)) { S.oy.h = S.oy.h.filter(n => n !== no); oyBak(r, T, simdi); } return; }
      if (S.X.length < 3) { S.X[y].p = Math.min(S.X[y].p, S.X[1 - y].p - 1); S.X[y].o = []; macBitti(r, T, -1); return; } if (S.oy) { const ben = S.s === y; S.oy.h = S.oy.h.filter(n => n !== no); if (ben) { S.oy = null; S.faz = 'oyna'; } else oyBak(r, T, simdi); if (r.durum !== 'oyun') return; }
      S.tb.push(...S.X[y].i); kar(S.tb); S.X.splice(y, 1); if (S.son) { if (S.son.s === y) S.son = { ...S.son, s: -1 }; else if (S.son.s > y) S.son.s--; } S.gc = S.gc.filter(q => q.s !== y).map(q => q.s > y ? { ...q, s: q.s - 1 } : q); if (S.s === y) { S.s %= S.X.length; sira(T, simdi, 500); } else if (S.s > y) S.s--;
    }
    const { tik, ...is } = IS;
    return {
      EN, botsuz: 1, ayarAl, is, tik, gorunum: (r, simdi) => gorunum(r, simdi),
      veri: () => ({ ayar: { hiz: 'n', tv: 0, ek: 0, od: 1, gs: 0, tk: 0, sn: 0, sev: 2, bs: 0 }, mac: 0, kn: 0, no: 0, sr: [], tk: {}, ogr: [] }),
      kisi: (r, k) => yeniKisi(r, k.ad, { ...(k.piyon === undefined ? {} : { piyon: k.piyon }), ...(k.pul === undefined ? {} : { pul: k.pul }), ...(k.ev ? { ev: 1 } : {}) }),
      once: () => null, yayin: (r, simdi, a) => gorunum(r, simdi, a), ek: (r, i) => i < 0 ? {} : { benim: benim(r, i) },
      // Oyun sürerken gelen: takımlı oyunda en az kişili takıma girer, ötekilerde yeni oyuna kadar izler. Telefonu kapanan aynı adla yerine döner
      katil(r, T, simdi, ad, b) {
        const ayni = (x, y) => x.toLocaleLowerCase('tr') === y.toLocaleLowerCase('tr'), i = ad ? r.kisi.findIndex(k => ayni(k.ad, ad)) : -1; if (i >= 0 && !r.kisi[i].ev && simdi - (r.gor[i] || 0) > KOPUK) return i; sart(r.kisi.length < EN, 'Masa dolu'); adKontrol(r, ad);
        const k = yeniKisi(r, ad, { ...(Number.isInteger(b.piyon) ? { piyon: b.piyon } : {}), ...(Number.isInteger(b.pul) ? { pul: b.pul } : {}) }), S = T.S; if (r.durum === 'oyun' && S.X.some(x => x.o.length > 1)) { const L = S.X.map((x, s) => s).filter(s => S.X[s].o.length), s = L.reduce((a, b) => S.X[b].o.length < S.X[a].o.length ? b : a); S.X[s].o.push(k.no); T.tk[k.no] = s; T.kn++; } return r.kisi.push(k) - 1;
      },
      bosMu: r => r.durum !== 'oyun'
    };
  }
  g.OYUN_SUNUCU = Object.assign(g.OYUN_SUNUCU || {}, { scrabble: kur });
})(globalThis);
