// Uzak Ada: 1-6 taraf (kişi, renk paylaşan takım ya da bilgisayar). Kuruluş, zar, üretim, takas, haydut, kartlar, olaylar, denizciler ve bitiş burada yürür.
// Eldeki kaynaklar ve fırsat kartları yayına girmez, yalnız sayıları görünür; herkes kendi elini "benim" ile alır. Ek paketler ayar.mod ile seçilir, kuralları [paket] işaretli yerlerdedir.
(function (g) {
  'use strict';
  const { sart, temiz, KOPUK } = g.CEKIRDEK.ARAC, M = g.ADA, Z = g.ADA_ZEKA, EN = 12, rs = n => { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; }, kar = L => { for (let i = L.length - 1; i > 0; i--) { const j = rs(i + 1); [L[i], L[j]] = [L[j], L[i]]; } return L; }, sf = () => [0, 0, 0, 0, 0], tam = L => Array.isArray(L) && L.length === 5 && L.every(n => Number.isInteger(n) && n >= 0 && n < 20);
  // Olay kartları: sayı ve olay. r haydut, e salgın, d deprem, k iyi komşular, u turnuva, i ticaret üstünlüğü, s sakin deniz, h haydut kaçar, y komşu yardımı, c çatışma, b bolluk
  const OLAY = ('7r 7r 7r 7r 7r 7r 6e 8e 6d 6k 5u 5i 9s 12s 4h 4h 10y 11y 3c 2b 3 4 5 5 6 6 8 8 8 8 9 9 9 10 10 11').split(' ').map(x => { const n = parseInt(x, 10); return [n, x.slice(String(n).length)]; });
  function kur({ islem: cIslem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }) {
    const islem = (bul, fn) => cIslem(bul, fn, 'ada'), sirasi = (r, no) => r.kisi.findIndex(k => k.no === no), yok = (r, no, simdi) => { const i = sirasi(r, no); return i < 0 || simdi - (r.gor[i] || 0) > KOPUK; };
    const yeniKisi = (r, ad, ek) => { const T = r.veri, k = { no: T.no = (T.no || 0) + 1, ad, g: 0, en: 0, ...ek }; T.sr.push(k.no); return k; }, adim = (T, t, ek) => T.adim.push({ t, ...ek }), tarafi = (S, no) => S.X.findIndex(x => x.o.includes(no)), yaz = (S, x) => { S.gc.push(x); if (S.gc.length > 90) S.gc.shift(); };
    const HIZ = T => [2600, 1500, 800][T.ayar.ak];

    /* ---------- kurulum ---------- */
    const takimSay = n => n > 6 ? Math.min(6, Math.ceil(n / 2)) : 0;
    function taraflar(r, T) { const L = T.sr.filter(n => sirasi(r, n) >= 0), t = takimSay(L.length); if (!t) return L.map(n => [n]); const P = Array.from({ length: t }, () => []), kl = []; L.forEach(n => { const k = T.tk[n]; if (Number.isInteger(k) && k < t) P[k].push(n); else kl.push(n); }); kl.forEach(n => P.reduce((a, b) => b.length < a.length ? b : a).push(n)); return P; }
    const botSay = (r, T, P) => Math.max(0, Math.min(6 - P.length, Math.max(P.length < 2 ? 1 : 0, T.ayar.bs < 0 ? 3 - P.length : T.ayar.bs)));
    function macBasla(r, T, simdi) {
      const P = taraflar(r, T), bn = botSay(r, T, P), A = T.ayar; sart(P.every(L => L.length), 'Her renkte en az 1 kişi olmalı'); T.mac++; T.sonuc = null; const X = P.map(o => ({ o: o.slice() })); for (let i = 0; i < bn; i++) X.push({ o: [], bot: A.sev }); X.forEach(x => { x.r = sf(); x.k = []; x.sv = 0; x.oz = 0; x.ad = []; }); const n = X.length, bk = n > 4, B = M.harita({ mod: A.mod, sn2: A.sn2 }, n, rs); if (A.lu) B.hd++; if (A.hdx) B.hd += A.hdx;
      const ds = kar(('s'.repeat(bk ? 20 : 14) + 'p'.repeat(5) + 'y'.repeat(bk ? 3 : 2) + 'b'.repeat(bk ? 3 : 2) + 't'.repeat(bk ? 3 : 2)).split('')), bas = rs(n), sr = []; for (let i = 0; i < n; i++) sr.push((bas + i) % n); sr.push(...sr.slice().reverse());
      T.S = { X, B, Y: {}, Yo: {}, hs: {}, bk: [0, 0, 0, 0, 0].map(() => bk ? 24 : 19), ds, pk: kar([0, 1, 2, 3, 4]), s: bas, tn: 0, faz: 'kur', kur: { sr, i: 0, v: -1 }, zr: null, oyn: 0, by: 0, bek: [], tk: null, tkn: 0, uz: -1, uzn: 0, or: -1, lu: -1, oz2: B.bo && M.SENARYO[B.sn].oz, gc: [], is: Array(13).fill(0), tz: rs(2147483647), ur: null, hz: null, ol: null, od: [] };
      r.durum = 'oyun'; adim(T, 'mac', { n: T.mac }); kurSira(T, simdi, 3200);
    }
    function kurSira(T, simdi, ek) { const S = T.S, K = S.kur; if (K.i >= K.sr.length) { S.kur = null; S.s = K.sr[0]; if (S.X.length > 4 && T.ayar.es) S.cf = { k: 1, b: S.s }; return sira(T, simdi, 900); } S.s = K.sr[K.i]; K.v = -1; S.faz = 'kur'; S.tn++; sureKur(T, simdi, ek); T.kn++; }
    function sureKur(T, simdi, ek) { const S = T.S, x = S.X[S.s]; S.bas = simdi + (ek || 0); S.biter = T.ayar.sn && !x.bot ? S.bas + T.ayar.sn * 1000 : 0; uyan(T, simdi); }
    // Bir sonraki kendiliğinden işin zamanı: bilgisayar oynayacaksa az sonra, yoksa süre bitince
    function uyan(T, simdi) { const S = T.S, bt = s => s >= 0 && !!S.X[s].bot, h = S.faz === 'bek' ? S.bek.some(b => bt(b.s)) : S.tk ? S.X.some((x, s) => x.bot && s !== S.tk.s && S.tk.c[s] === undefined) || bt(S.s) : bt(S.s); T.uyan = h ? Math.max(simdi, S.bas || 0) + (S.tk && !bt(S.s) ? 900 : S.tk ? 2600 : HIZ(T)) : S.biter; if (S.tk && bt(S.s) && S.X.some((x, s) => s !== S.s && !x.bot && S.tk.c[s] === undefined) && !S.X.some((x, s) => x.bot && s !== S.s && S.tk.c[s] === undefined)) T.uyan = S.tk.an + 16000; }

    /* ---------- sıra ---------- */
    function sira(T, simdi, ek) { const S = T.S; S.tn++; S.faz = S.cf && S.cf.k === 2 ? 'ana' : 'zar'; S.oyn = 0; S.by = 0; S.gm = 0; S.tk = null; S.tkb = 0; S.zr = S.cf && S.cf.k === 2 ? S.zr : null; S.at = S.faz === 'ana' ? 1 : 0; adim(T, 'sira', { s: S.s, k: S.cf ? S.cf.k : 0 }); sureKur(T, simdi, ek); T.kn++; }
    function siraBit(r, T, simdi) { const S = T.S, n = S.X.length; if (S.cf && n > 4) { if (S.cf.k === 1) { S.cf.k = 2; S.s = (S.cf.b + 3) % n; } else { S.cf.k = 1; S.cf.b = (S.cf.b + 1) % n; S.s = S.cf.b; } } else S.s = (S.s + 1) % n; sira(T, simdi, 400); bak(r, T, simdi); }
    const pkart = x => x.k.filter(k => k.k === 'p').length, toplam = (S, s) => M.puan(S, s) + pkart(S.X[s]);
    function bak(r, T, simdi) { const S = T.S; if (r.durum === 'oyun' && !S.kur && toplam(S, S.s) >= S.B.hd) { macBitti(r, T, S.s); return true; } uyan(T, simdi); return false; }
    function macBitti(r, T, kz) {
      const S = T.S; if (kz < 0) { const en = Math.max(...S.X.map((x, s) => toplam(S, s))); kz = S.X.map((x, s) => s).filter(s => toplam(S, s) === en); } else kz = [kz]; S.X.forEach((x, s) => x.o.forEach(no => { const k = r.kisi[sirasi(r, no)]; if (!k) return; if (kz.includes(s)) k.g++; k.en = Math.max(k.en, toplam(S, s)); }));
      T.sonuc = { kz, hd: S.B.hd, is: S.is, X: S.X.map((x, s) => ({ o: x.o.slice(), bot: x.bot || 0, p: toplam(S, s), yer: M.say(S, s, 'yer'), seh: M.say(S, s, 'seh'), pk: pkart(x), sv: x.sv, uz: S.uz === s ? 1 : 0, or: S.or === s ? 1 : 0, lu: S.lu === s ? 1 : 0, oz: x.oz, yl: M.uzun(S, s), ur: x.ur || 0 })) }; r.durum = 'son'; S.faz = 'bitti'; S.bek = []; S.tk = null; T.uyan = 0; T.kn++; adim(T, 'macson', { kz });
    }
    // Bekleyen işler bitince kalınan yerden sürer: üretim, haydut, sonra yapı
    function devam(r, T, simdi) { const S = T.S; if (S.bek.length) { S.faz = 'bek'; if (S.biter) S.biter = Math.max(S.biter, simdi + 25000); uyan(T, simdi); return; } if (S.ur !== null) { const n = S.ur; S.ur = null; uretim(T, n); return devam(r, T, simdi); } if (S.hz) { S.faz = 'hirsiz'; if (S.biter) S.biter = Math.max(S.biter, simdi + 25000); uyan(T, simdi); return; } S.faz = S.at ? 'ana' : 'zar'; bak(r, T, simdi); }

    /* ---------- üretim ---------- */
    const ver = (S, s, k, n) => { const m = Math.min(n, S.bk[k]); S.bk[k] -= m; S.X[s].r[k] += m; S.X[s].ur = (S.X[s].ur || 0) + m; return m; }, geri = (S, s, b) => b.forEach((n, k) => { S.X[s].r[k] -= n; S.bk[k] += n; });
    function uretim(T, n) {
      const S = T.S, B = S.B, G = M.geo(B.H), I = S.X.map(sf), L = [], al = S.X.map(() => 0), sl = S.ol && S.ol.k === 'e'; B.H.forEach((h, i) => { if (h[3] !== n || i === B.hr) return; G.HV[i].forEach(v => { const y = S.Y[v]; if (!y) return; const m = sl ? 1 : y[1], k = M.AR.indexOf(h[2]); if (k >= 0) { I[y[0]][k] += m; L.push([y[0], k, m, i]); } else if (h[2] === 'a') al[y[0]] += m; }); });
      // Banka yetmezse: tek kişi alacaksa kalanı alır, birden çok kişi alacaksa kimse almaz
      const yk = [0, 1, 2, 3, 4].map(k => { const t = I.reduce((a, x) => a + x[k], 0), c = I.filter(x => x[k]).length; return t > S.bk[k] ? c === 1 ? S.bk[k] : 0 : -1; }); const C = L.map(x => x.slice()).filter(x => { if (yk[x[1]] < 0) return true; const m = Math.min(x[2], yk[x[1]]); yk[x[1]] -= m; x[2] = m; return m > 0; }); C.forEach(([s, k, m]) => ver(S, s, k, m)); adim(T, 'ur', { n, L: C, bk: [0, 1, 2, 3, 4].filter(k => I.reduce((a, x) => a + x[k], 0) > 0 && !C.some(c => c[1] === k)) }); al.forEach((m, s) => { if (m) bekle(S, s, 'al', m, { a: 1 }); });
    }
    const bekle = (S, s, t, n, ek) => { if (t === 'al') n = Math.min(n, M.top(S.bk)); if (n > 0) S.bek.push({ s, t, n, ...ek }); };
    function yedi(T) { const S = T.S; S.X.forEach((x, s) => { const n = M.top(x.r); if (n > 7) S.bek.push({ s, t: 'at', n: Math.floor(n / 2) }); }); S.hz = { ne: '7' }; }
    function zarAt(r, T, simdi) {
      const S = T.S; S.at = 1; S.ol = null; let n; if (T.ayar.ol) { if (S.od.length <= 5) { S.od = kar(OLAY.map((x, i) => i)); if (S.is.some(x => x)) adim(T, 'yeniyil', {}); } const [m, k] = OLAY[S.od.pop()]; n = m; S.ol = { n, k }; S.zr = [0, n]; adim(T, 'olay', { n, k }); olay(T, k); } else { const a = 1 + rs(6), b = 1 + rs(6); S.zr = [a, b]; n = a + b; adim(T, 'zar', { s: S.s, z: [a, b] }); }
      S.is[n]++; if (n === 7) yedi(T); else S.ur = n; S.bas = simdi + (T.ayar.ol ? 1400 : 1500); devam(r, T, simdi);
    }
    // [olay kartları] Seçim isteyenler bekleyen işlere girer
    function olay(T, k) {
      const S = T.S, n = S.X.length, hp = S.X.map((x, s) => s), en = f => { const L = hp.map(f), m = Math.max(...L); return hp.filter(s => L[s] === m); }; if (k === 'd') hp.forEach(s => { if (M.say(S, s, 'yol')) S.bek.push({ s, t: 'dep', n: 1 }); });
      if (k === 'k') hp.forEach(s => { if (M.top(S.X[s].r)) S.bek.push({ s, t: 'ver', n: 1, h: [(s + 1) % n] }); }); if (k === 'u') { const L = en(s => S.X[s].sv); if (S.X[L[0]].sv) L.forEach(s => bekle(S, s, 'al', 1)); } if (k === 's') { const f = s => S.B.L.filter(([e]) => { const d = M.geo(S.B.H).E[e]; return [d.a, d.b].some(v => S.Y[v] && S.Y[v][0] === s); }).length, L = en(f); if (f(L[0])) L.forEach(s => bekle(S, s, 'al', 1)); }
      if (k === 'i') { const L = S.uz >= 0 ? [S.uz] : en(s => M.say(S, s, 'yol')); if (L.length === 1) calB(S, L[0]); } if (k === 'c') { const L = en(s => S.X[s].sv); if (L.length === 1 && S.X[L[0]].sv) calB(S, L[0]); } if (k === 'h') { const c = S.B.H.findIndex(h => h[2] === 'c'); if (c >= 0) S.B.hr = c; } if (k === 'b') hp.forEach(s => bekle(S, s, 'al', 1));
      if (k === 'y') { const P = hp.map(s => M.puan(S, s)), m = Math.max(...P); hp.filter(s => P[s] === m).forEach(s => { const H = hp.filter(t => P[t] < m); if (H.length && M.top(S.X[s].r)) S.bek.push({ s, t: 'ver', n: 1, h: H }); }); }
    }
    const calB = (S, s) => { const H = S.X.map((x, t) => t).filter(t => t !== s && M.top(S.X[t].r)); if (H.length) S.bek.push({ s, t: 'cal', n: 1, h: H }); };
    function cal(T, s, t) { const S = T.S, P = []; S.X[t].r.forEach((n, k) => { for (let i = 0; i < n; i++) P.push(k); }); if (!P.length) return -1; const k = P[rs(P.length)]; S.X[t].r[k]--; S.X[s].r[k]++; return k; }

    /* ---------- haydut ve korsan ---------- */
    function hirsizYer(S, T) { const G = M.geo(S.B.H), tm = i => !T.ayar.dh || G.HV[i].every(v => !S.Y[v] || M.puan(S, S.Y[v][0]) > 2 || S.Y[v][0] === S.s), L = S.B.H.map((h, i) => i).filter(i => i !== S.B.hr && M.kara(S.B.H[i][2])), D = L.filter(tm); return D.length ? D : S.B.H.map((h, i) => i).filter(i => S.B.H[i][2] === 'c' || i === S.B.hr).slice(0, 1); }
    const korsanYer = S => S.B.ko < 0 ? [] : S.B.H.map((h, i) => i).filter(i => i !== S.B.ko && S.B.H[i][2] === 's'), kurban = (S, T, h, ko) => { const G = M.geo(S.B.H), L = new Set(); if (ko) G.HE[h].forEach(e => { const q = S.Yo[e]; if (q && q[1]) L.add(q[0]); }); else G.HV[h].forEach(v => { if (S.Y[v]) L.add(S.Y[v][0]); }); return [...L].filter(t => t !== S.s && M.top(S.X[t].r) > 0 && (!T.ayar.dh || M.puan(S, t) > 2)); };
    function hirsizOyna(r, T, simdi, h) { const S = T.S, ko = h.ko ? 1 : 0; sart(Number.isInteger(h.h) && (ko ? korsanYer(S) : hirsizYer(S, T)).includes(h.h), ko ? 'Korsan başka bir deniz karesine gider' : T.ayar.dh ? 'İnsaflı haydut buraya gelmez' : 'Haydut başka bir araziye gider'); const V = kurban(S, T, h.h, ko); let t = -1, k = -1; if (V.length) { t = V.length === 1 ? V[0] : h.k; sart(V.includes(t), 'Kimden alacağını seç'); } if (ko) S.B.ko = h.h; else S.B.hr = h.h; if (t >= 0) k = cal(T, S.s, t); S.hz = null; adim(T, 'hrs', { s: S.s, h: h.h, ko, k: t }); yaz(S, { s: S.s, t: 'h', k: t, ko }); S.bas = simdi + 500; devam(r, T, simdi); return { cal: [S.s, t, k] }; }

    /* ---------- yapı ---------- */
    function uzBak(T) { const S = T.S, L = S.X.map((x, s) => M.uzun(S, s)), m = Math.max(...L), e = S.uz; S.uzL = L; if (e >= 0 && L[e] >= 5 && L[e] === m) { S.uzn = m; return; } const C = L.map((n, s) => s).filter(s => L[s] === m); S.uz = m >= 5 && C.length === 1 ? C[0] : -1; S.uzn = S.uz >= 0 ? m : 0; if (S.uz !== e) { adim(T, 'uz', { s: S.uz, e, n: m }); if (S.uz >= 0) yaz(S, { s: S.uz, t: 'uz', n: m }); } }
    function ordBak(T, s) { const S = T.S, n = S.X[s].sv; if (n >= 3 && S.or !== s && (S.or < 0 || n > S.X[S.or].sv)) { adim(T, 'ord', { s, e: S.or, n }); yaz(S, { s, t: 'or', n }); S.or = s; } }
    function limBak(T) { const S = T.S; if (!T.ayar.lu) return; const L = S.X.map((x, s) => M.limanP(S, s)), m = Math.max(...L), e = S.lu; if (e >= 0 && L[e] === m) return; const C = L.map((n, s) => s).filter(s => L[s] === m); if (m >= 3 && C.length === 1 && C[0] !== e) { S.lu = C[0]; adim(T, 'lim', { s: S.lu, e, n: m }); yaz(S, { s: S.lu, t: 'lu', n: m }); } }
    // [denizciler] Yabancı adaya ilk yerleşim
    function adaBak(T, s, v, bas) { const S = T.S, B = S.B, x = S.X[s]; if (!B.bo || B.sn === 'sis') return; const a = Z.adaNo(B, v); if (!a || x.ad.includes(a)) return; x.ad.push(a); if (bas || a === 1 || !S.oz2) return; x.oz += S.oz2; adim(T, 'oz', { s, n: S.oz2, v }); yaz(S, { s, t: 'oz', n: S.oz2 }); }
    // [denizciler] Sis açılması: karaysa keşfeden 1 kaynak alır
    function sisBak(T, s, e) { const S = T.S, B = S.B; if (!B.gz) return; const G = M.geo(B.H), L = new Set(); [G.E[e].a, G.E[e].b].forEach(v => G.V[v].h.forEach(i => { if (B.H[i][2] === 'x') L.add(i); })); L.forEach(i => { const t = B.gz.pop() || 's'; B.H[i][2] = t; if (M.uret(t)) B.H[i][3] = B.gs.pop() || 9; const k = M.AR.indexOf(t); if (k >= 0) ver(S, s, k, 1); else if (t === 'a') bekle(S, s, 'al', 1, { a: 1 }); adim(T, 'sis', { s, h: i, a: t, n: B.H[i][3], k }); yaz(S, { s, t: 'sis', a: t }); }); }
    const ode = (S, s, ad) => { sart(M.yeter(S.X[s].r, M.BEDEL[ad]), 'Kaynağın yetmiyor'); geri(S, s, M.BEDEL[ad]); };
    function yolKoy(T, s, e, t, bedava) { const S = T.S, ad = t ? 'gemi' : 'yol'; sart(Number.isInteger(e) && M.yolK(S, s, e, t), t ? 'Gemi buraya konamaz' : 'Yol buraya konamaz'); sart(M.say(S, s, ad) < M.PARCA[ad], t ? 'Bütün gemilerin tahtada' : 'Bütün yolların tahtada'); if (!bedava) ode(S, s, ad); S.Yo[e] = [s, t, S.tn]; adim(T, 'yol', { s, e, g: t }); yaz(S, { s, t: ad }); sisBak(T, s, e); uzBak(T); }

    /* ---------- hamleler: kişi de bilgisayar da buradan geçer ---------- */
    function hamle(r, T, simdi, y, h) {
      const S = T.S, t = String(h.t), x = S.X[y];
      if (t === 'bek') { // bekleyen iş: al, at, ver, cal, dep
        const i = S.bek.findIndex(b => b.s === y); if (S.faz !== 'bek' || i < 0) return false; const b = S.bek[i];
        if (b.t === 'al') { sart(tam(h.L) && M.top(h.L) === b.n && h.L.every((n, k) => n <= S.bk[k]), `${b.n} kaynak seç`); h.L.forEach((n, k) => ver(S, y, k, n)); adim(T, 'al', { s: y, L: h.L }); } else if (b.t === 'at') { sart(tam(h.L) && M.top(h.L) === b.n && M.yeter(x.r, h.L), `${b.n} kaynak seç`); geri(S, y, h.L); adim(T, 'at', { s: y, n: b.n }); yaz(S, { s: y, t: 'at', n: b.n }); } else if (b.t === 'ver') { const k = b.h.length === 1 ? b.h[0] : h.k; sart(b.h.includes(k) && tam(h.L) && M.top(h.L) === 1 && M.yeter(x.r, h.L), 'Kaynağı ve kişiyi seç'); h.L.forEach((n, j) => { x.r[j] -= n; S.X[k].r[j] += n; }); adim(T, 'ver', { s: y, k }); } else if (b.t === 'cal') { const k = b.h.length === 1 ? b.h[0] : h.k; sart(b.h.includes(k), 'Kimden alacağını seç'); cal(T, y, k); adim(T, 'cal', { s: y, k }); } else if (b.t === 'dep') { sart(S.Yo[h.e] && S.Yo[h.e][0] === y && !S.Yo[h.e][1], 'Kendi yollarından birini seç'); S.hs[h.e] = 1; adim(T, 'dep', { s: y, e: h.e }); } S.bek.splice(i, 1); T.kn++; devam(r, T, simdi); return;
      }
      if (t === 'cevap') { const K = S.tk; if (!K || K.n !== h.n || K.s === y) return false; if (h.c === 1) { sart(M.yeter(x.r, K.al), 'İstenen kaynak sende yok'); K.c[y] = 1; } else if (Array.isArray(h.c)) { const [v, a] = h.c; sart(tam(v) && tam(a) && M.top(v) && M.top(a) && v.every((n, k) => !n || !a[k]), 'Karşı teklifini kur'); sart(M.yeter(x.r, a), 'Vereceğin kaynak sende yok'); K.c[y] = [v, a]; } else K.c[y] = 0; adim(T, 'cevap', { s: y, c: K.c[y] === 1 ? 1 : K.c[y] === 0 ? 0 : 2 }); T.kn++; uyan(T, simdi); return; }
      sart(y === S.s, 'Sıra sende değil'); if (h.tn !== undefined && h.tn !== S.tn) return false;
      if (S.faz === 'kur') {
        const K = S.kur; if (t === 'yer') { sart(K.v < 0 && Number.isInteger(h.v) && M.kurK(S, h.v), 'Buraya yerleşilemez'); S.Y[h.v] = [y, 1]; K.v = h.v; adim(T, 'yer', { s: y, v: h.v }); adaBak(T, y, h.v, 1); if (K.i >= S.X.length) { const L = []; M.geo(S.B.H).V[h.v].h.forEach(i => { const k = M.AR.indexOf(S.B.H[i][2]); if (k >= 0 && ver(S, y, k, 1)) L.push([y, k, 1, i]); }); adim(T, 'ur', { n: 0, L }); } limBak(T); T.kn++; uyan(T, simdi); return; }
        if (t === 'yol' || t === 'gemi') { const g1 = t === 'gemi' ? 1 : 0, d = M.geo(S.B.H).E[h.e]; sart(K.v >= 0 && d && (d.a === K.v || d.b === K.v), 'Yolu yeni yerleşiminin yanına koy'); sart(!g1 || S.B.bo, 'Bu oyunda gemi yok'); yolKoy(T, y, h.e, g1, 1); K.i++; kurSira(T, simdi, 250); return; } sart(0, 'Önce yerleşimini kur');
      }
      if (S.faz === 'hirsiz') { sart(t === 'hirsiz', 'Önce haydudu yerleştir'); return hirsizOyna(r, T, simdi, h); } if (S.faz === 'bek') return false;
      if (t === 'zar') { if (S.faz !== 'zar') return false; zarAt(r, T, simdi); return; }
      if (t === 'oynaK') {
        sart(!S.oyn, 'Bir turda 1 fırsat kartı oynanır'); const i = x.k.findIndex(k => k.k === h.k && k.tn !== S.tn); sart(i >= 0 && h.k !== 'p', 'Bu kart şimdi oynanamaz'); sart(h.k === 's' || S.faz === 'ana', 'Önce zarı at'); S.tk = null;
        if (h.k === 'b') { sart(Array.isArray(h.al) && h.al.length === 2 && h.al.every(k => k >= 0 && k < 5 && Number.isInteger(k)) && h.al.every(k => S.bk[k] >= h.al.filter(q => q === k).length), 'Bankada olan 2 kaynak seç'); h.al.forEach(k => ver(S, y, k, 1)); adim(T, 'oyk', { s: y, k: 'b', al: h.al }); } else if (h.k === 't') { sart(Number.isInteger(h.kk) && h.kk >= 0 && h.kk < 5, 'Kaynağı seç'); const L = S.X.map((q, s) => { const n = s === y ? 0 : q.r[h.kk]; if (n) { q.r[h.kk] = 0; x.r[h.kk] += n; } return n; }); adim(T, 'oyk', { s: y, k: 't', kk: h.kk, L, n: M.top(L) }); } else if (h.k === 'y') { S.by = Math.min(2, 30 - M.say(S, y, 'yol') - (S.B.bo ? M.say(S, y, 'gemi') : 15)); adim(T, 'oyk', { s: y, k: 'y' }); } else { x.sv++; S.hz = { ne: 's' }; adim(T, 'oyk', { s: y, k: 's' }); ordBak(T, y); }
        yaz(S, { s: y, t: 'k', k: h.k }); x.k.splice(i, 1); S.oyn = 1; T.kn++; if (h.k === 's') { S.bas = simdi + 700; if (bak(r, T, simdi)) return; devam(r, T, simdi); } else bak(r, T, simdi); return;
      }
      sart(S.faz === 'ana', 'Önce zarı at'); T.kn++;
      if (t === 'bit') { S.by = 0; siraBit(r, T, simdi); return; } if (t === 'byBit') { S.by = 0; uyan(T, simdi); return; }
      if (t === 'yol' || t === 'gemi') { const g1 = t === 'gemi' ? 1 : 0; sart(!g1 || S.B.bo, 'Bu oyunda gemi yok'); yolKoy(T, y, h.e, g1, S.by > 0); if (S.by > 0) S.by--; devam(r, T, simdi); return; }
      if (t === 'yer') { sart(Number.isInteger(h.v) && M.yerK(S, y, h.v), 'Buraya yerleşilemez'); sart(M.say(S, y, 'yer') < M.PARCA.yer, 'Bütün yerleşimlerin tahtada, birini şehre çevir'); ode(S, y, 'yer'); S.Y[h.v] = [y, 1]; adim(T, 'yer', { s: y, v: h.v }); yaz(S, { s: y, t: 'yer' }); adaBak(T, y, h.v); uzBak(T); limBak(T); bak(r, T, simdi); return; }
      if (t === 'seh') { const q = S.Y[h.v]; sart(q && q[0] === y && q[1] === 1, 'Kendi yerleşimlerinden birini seç'); sart(M.say(S, y, 'seh') < M.PARCA.seh, 'Bütün şehirlerin tahtada'); ode(S, y, 'seh'); q[1] = 2; adim(T, 'seh', { s: y, v: h.v }); yaz(S, { s: y, t: 'seh' }); limBak(T); bak(r, T, simdi); return; }
      if (t === 'kart') { sart(S.ds.length, 'Fırsat kartı kalmadı'); ode(S, y, 'kart'); const k = S.ds.pop(); x.k.push({ k, tn: S.tn, ...(k === 'p' ? { p: S.pk.pop() } : {}) }); adim(T, 'kart', { s: y }); yaz(S, { s: y, t: 'kart' }); bak(r, T, simdi); return; }
      if (t === 'onar') { sart(S.hs[h.e] && S.Yo[h.e] && S.Yo[h.e][0] === y, 'Hasarlı yolunu seç'); ode(S, y, 'onar'); delete S.hs[h.e]; adim(T, 'onar', { s: y, e: h.e }); uyan(T, simdi); return; }
      if (t === 'gemiT') { sart(S.B.bo && !S.gm, 'Bir turda 1 gemi taşınır'); sart(M.gemiAcik(S, y, h.e, S.tn), 'Bu gemi taşınamaz'); const q = S.Yo[h.e]; delete S.Yo[h.e]; if (!Number.isInteger(h.e2) || h.e2 === h.e || !M.yolK(S, y, h.e2, 1)) { S.Yo[h.e] = q; sart(0, 'Gemi oraya gidemez'); } S.Yo[h.e2] = [y, 1, S.tn]; S.gm = 1; adim(T, 'gemit', { s: y, e: h.e, e2: h.e2 }); yaz(S, { s: y, t: 'gt' }); sisBak(T, y, h.e2); uzBak(T); devam(r, T, simdi); return; }
      if (t === 'banka') { const k = h.ver, a = h.al; sart(Number.isInteger(k) && Number.isInteger(a) && k >= 0 && k < 5 && a >= 0 && a < 5 && k !== a, 'Takası seç'); const o = M.oran(S, y, k), n = Math.max(1, Math.min(6, h.n | 0 || 1)); sart(x.r[k] >= o * n, `Bunun için ${o * n} ${M.KAY[k].toLocaleLowerCase('tr')} gerekir`); sart(S.bk[a] >= n, 'Bankada bu kaynaktan kalmadı'); x.r[k] -= o * n; S.bk[k] += o * n; S.bk[a] -= n; x.r[a] += n; const v = sf(), l = sf(); v[k] = o * n; l[a] = n; adim(T, 'takas', { s: y, k: -1, ver: v, al: l }); yaz(S, { s: y, t: 'b', v, l }); uyan(T, simdi); return; }
      if (t === 'teklif') { sart(!S.cf || S.cf.k === 1, 'İkinci oyuncu yalnız bankayla takas yapar'); sart(tam(h.ver) && tam(h.al) && M.top(h.ver) && M.top(h.al) && h.ver.every((n, k) => !n || !h.al[k]), 'Ne vereceğini ve ne istediğini seç'); sart(M.yeter(x.r, h.ver), 'Vereceğin kaynak sende yok'); S.tk = { n: ++S.tkn, s: y, ver: h.ver, al: h.al, c: {}, an: simdi }; S.tkb = (S.tkb || 0) + 1; adim(T, 'teklif', { s: y, ver: h.ver, al: h.al }); uyan(T, simdi); return; }
      if (t === 'tkGeri') { if (!S.tk) return false; S.tk = null; uyan(T, simdi); return; }
      if (t === 'tkYap') { const K = S.tk; if (!K || K.n !== h.n) return false; const c = K.c[h.k]; sart(c === 1 || Array.isArray(c), 'Bu kişi kabul etmedi'); const [v, a] = c === 1 ? [K.ver, K.al] : c, q = S.X[h.k]; sart(M.yeter(x.r, v), 'Vereceğin kaynak sende yok'); sart(M.yeter(q.r, a), 'Karşı tarafta bu kaynak kalmamış'); for (let k = 0; k < 5; k++) { x.r[k] += a[k] - v[k]; q.r[k] += v[k] - a[k]; } S.tk = null; adim(T, 'takas', { s: y, k: h.k, ver: v, al: a }); yaz(S, { s: y, t: 't', k: h.k, v, l: a }); uyan(T, simdi); return; }
      sart(0, 'Bilinmeyen işlem');
    }

    /* ---------- kendiliğinden oynananlar: bilgisayar ve süresi dolan ---------- */
    const beksin = (S, b) => b.t === 'al' ? { t: 'bek', L: Z.al(S, b.s, b.n) } : b.t === 'at' ? { t: 'bek', L: Z.at(S, b.s, b.n) } : b.t === 'ver' ? { t: 'bek', L: Z.at(S, b.s, 1), k: b.h[rs(b.h.length)] } : b.t === 'cal' ? { t: 'bek', k: b.h.reduce((a, c) => M.puan(S, c) > M.puan(S, a) ? c : a) } : { t: 'bek', e: Z.dep(S, b.s) };
    function oto(r, T, simdi) {
      const S = T.S, D = Z_gor(S); if (S.faz === 'bek') { const b = S.bek.find(b => S.X[b.s].bot) || S.bek[0]; return hamle(r, T, simdi, b.s, beksin(D, b)); } const y = S.s, x = S.X[y], sv = x.bot || 2;
      if (S.faz === 'kur') { if (S.kur.v < 0) return hamle(r, T, simdi, y, { t: 'yer', v: Z.kur(D, y, sv) }); const q = Z.kurYol(D, y, S.kur.v); return hamle(r, T, simdi, y, { t: q.g ? 'gemi' : 'yol', e: q.e }); }
      if (S.faz === 'hirsiz') { const q = Z.hirsiz(D, y, sv, hirsizYer(S, T), korsanYer(S)), V = kurban(S, T, q.h, q.ko); return hamle(r, T, simdi, y, { t: 'hirsiz', h: q.h, ko: q.ko, k: V.includes(q.t) ? q.t : V[0] }); }
      if (S.tk) { const K = S.tk, b = S.X.findIndex((q, s) => q.bot && s !== K.s && K.c[s] === undefined); if (b >= 0) return hamle(r, T, simdi, b, { t: 'cevap', n: K.n, c: Z.cevap(D, b, K.ver, K.al, S.X[b].bot) }); if (x.bot) { const k = Object.keys(K.c).map(Number).filter(s => K.c[s] === 1 && M.yeter(S.X[s].r, K.al)).sort((a, c) => M.puan(S, a) - M.puan(S, c))[0]; if (k !== undefined) return hamle(r, T, simdi, y, { t: 'tkYap', n: K.n, k }); S.tk = null; T.kn++; uyan(T, simdi); return; } }
      if (!x.bot) { adim(T, 'sure', { s: y }); yaz(S, { s: y, t: 's' }); S.by = 0; if (S.faz === 'zar') { S.biter = simdi + 30000; zarAt(r, T, simdi); return; } siraBit(r, T, simdi); return; }
      if (S.faz === 'zar') { if (x.k.some(k => k.k === 's' && k.tn !== S.tn) && sv > 1 && M.geo(S.B.H).HV[S.B.hr].some(v => S.Y[v] && S.Y[v][0] === y)) return hamle(r, T, simdi, y, { t: 'oynaK', k: 's' }); return hamle(r, T, simdi, y, { t: 'zar' }); }
      const h = Z.adim(D, y, sv); try { return hamle(r, T, simdi, y, h); } catch (e) { S.by = 0; S.tk = null; return hamle(r, T, simdi, y, { t: 'bit' }); }
    }
    // Zekâya giden durum: kopya, deste yerine yalnız kaç kart kaldığı
    const Z_gor = S => ({ ...S, Yo: { ...S.Yo }, ds: null, dsn: S.ds.length });

    /* ---------- görünüm ---------- */
    function gorunum(r, simdi, A) {
      const T = r.veri, S = T.S, ix = n => sirasi(r, n), P = taraflar(r, T), oy = S && (r.durum === 'oyun' || r.durum === 'son'), ts = takimSay(T.sr.length), B = oy ? S.B : null, bt = S && S.faz === 'bitti';
      return { oyun: 'ada', id: r.id, v: r.v, durum: r.durum, simdi, ayar: T.ayar, mac: T.mac, kn: T.kn, uyan: T.uyan || 0, sy: sahipsiz(r, simdi), A: A || [], sira: T.sr.map(ix).filter(i => i >= 0), takim: ts ? P.map(L => L.map(ix)) : null, bots: botSay(r, T, P), kisi: r.kisi.map((k, i) => ({ no: k.no, ad: k.ad, ev: k.ev ? 1 : 0, g: k.g, en: k.en, yok: simdi - (r.gor[i] || 0) > KOPUK ? 1 : 0 })),
        sonuc: T.sonuc ? { ...T.sonuc, X: T.sonuc.X.map(x => ({ ...x, o: x.o.map(ix).filter(i => i >= 0) })) } : null,
        S: oy ? { B: { H: B.H, L: B.L, hr: B.hr, ko: B.ko, hd: B.hd, sn: B.sn, bo: B.bo, ...(B.gz ? { gz: B.gz.length } : {}) }, Y: S.Y, Yo: S.Yo, hs: S.hs, bk: S.bk, ds: S.ds.length, s: S.s, tn: S.tn, faz: S.faz, kur: S.kur ? { i: S.kur.i, v: S.kur.v, n: S.kur.sr.length } : null, cf: S.cf || null, zr: S.zr, ol: S.ol, at: S.at || 0, oyn: S.oyn, by: S.by, gm: S.gm || 0, bek: S.bek, hz: S.hz, tk: S.tk, uz: S.uz, uzn: S.uzn, uzL: S.uzL || [], or: S.or, lu: S.lu, bas: S.bas || 0, biter: S.biter || 0, sure: T.ayar.sn * 1000, is: S.is, gc: S.gc.slice(-50), X: S.X.map((x, s) => ({ o: x.o.map(ix).filter(i => i >= 0), bot: x.bot || 0, n: M.top(x.r), k: x.k.length, sv: x.sv, oz: x.oz, p: M.puan(S, s) + (bt ? pkart(x) : 0), hv: hv(S, x) })) } : null };
    }
    // Elin özeti: telefon kendi elinin değiştiğini buradan anlar. Masaya özel gizli sayıyla karıldığından içerik okunamaz
    const hv = (S, x) => { let a = S.tz >>> 0; const t = JSON.stringify([x.r, x.k.map(k => k.k + k.tn)]) + S.tz; for (let i = 0; i < t.length; i++) { a = Math.imul(a ^ t.charCodeAt(i), 16777619) >>> 0; a ^= a >>> 13; } return a >>> 0; };
    const benim = (r, i) => { const T = r.veri, S = T.S, k = r.kisi[i]; if (!k) return { kod: r.kod, no: 0, t: -1 }; const t = S && r.durum === 'oyun' ? tarafi(S, k.no) : -1; return { kod: r.kod, no: k.no, t, mac: T.mac, kn: T.kn, ...(t >= 0 ? { hv: hv(S, S.X[t]), r: S.X[t].r, k: S.X[t].k, hy: S.faz === 'hirsiz' && S.s === t ? { h: hirsizYer(S, T), k: korsanYer(S) } : null } : {}) }; };

    function ayarAl(T, a, lobi) { if (!a || typeof a !== 'object') return; const A = T.ayar, sec = (k, L) => { if (L.includes(a[k])) A[k] = a[k]; }, iki = k => { if (typeof a[k] === 'boolean') A[k] = a[k] ? 1 : 0; }; iki('tv'); iki('yr'); sec('ak', [0, 1, 2]); if (!lobi) return; sec('mod', Object.keys(M.MOD).filter(k => !M.MOD[k].yakin)); sec('sn2', Object.keys(M.SENARYO)); iki('dh'); iki('lu'); iki('ol'); iki('es'); sec('sn', [0, 60, 120, 180]); sec('sev', [1, 2, 3]); sec('bs', [-1, 0, 1, 2, 3, 4, 5]); sec('hdx', [-2, 0, 2]); }
    const sifirla = (r, T) => { if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = q.en = 0; }); T.mac = 0; } };
    const IS = {
      async tik(k, bul) { const c = await islem(bul, async (r, T, simdi) => { if (k) r.gor[k.sira(r)] = simdi; if (r.durum !== 'oyun' || !T.uyan || simdi < T.uyan - 60) return false; oto(r, T, simdi); }); return c.ayni ? { v: c.r.v, ayni: 1, simdi: c.simdi, uyan: c.r.durum === 'oyun' && c.r.veri.uyan ? Math.max(c.r.veri.uyan, c.simdi + 400) : 0 } : c.G; },
      async ctn(b) {
        const k = await kisiBul(b.jeton), h = b.h || {}, t = String(h.t); const c = await islem(k.bul, async (r, T, simdi) => {
          const i = k.sira(r), Q = r.kisi[i], S = T.S; r.gor[i] = simdi; if (t === 'elim') return false;
          if (t === 'ad') { const ad = temiz(h.ad, 14); adKontrol(r, ad, i); Q.ad = ad; return; } const ara = () => sart(r.durum !== 'oyun', 'Oyun sürüyor');
          if (t === 'git') { sart(!Q.ev, 'Masayı açan ayrılamaz, masayı silebilir'); await ayril(r, T, simdi, i); return; }
          if (t === 'cikar') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && !p.ev, 'Oyuncuyu seç'); await ayril(r, T, simdi, h.i); return; }
          if (t === 'ayar') { evSahibi(r, i); ayarAl(T, h.ayar, r.durum !== 'oyun'); return; }
          if (t === 'taraf') { ara(); const p = r.kisi[h.i], n = takimSay(T.sr.length); sart(p && n, 'Oyuncuyu seç'); sart(Q.ev || h.i === i, 'Başkasının rengini masayı açan değiştirir'); const P = taraflar(r, T); P.forEach((L, j) => L.forEach(x => { T.tk[x] = j; })); T.tk[p.no] = (T.tk[p.no] + 1) % n; return; }
          if (t === 'karistir') { evSahibi(r, i); ara(); const n = takimSay(T.sr.length); if (!n) { T.sr = kar(T.sr.slice()); return; } kar(T.sr.slice()).forEach((x, j) => { T.tk[x] = j % n; }); return; }
          if (t === 'basla') { evSahibi(r, i); ara(); sifirla(r, T); macBasla(r, T, simdi); return; }
          if (t === 'lobi') { evSahibi(r, i); ara(); sifirla(r, T); T.S = null; T.sonuc = null; T.uyan = 0; r.durum = 'lobi'; return; }
          if (t === 'bitir') { evSahibi(r, i); ara(); sart(T.mac > 0, 'Önce bir oyun oynansın'); r.durum = 'bitti'; T.uyan = 0; return; }
          sart(r.durum === 'oyun', 'Oyun sürmüyor'); if (t === 'oyunBit') { evSahibi(r, i); macBitti(r, T, -1); return; }
          // Telefonu kapanan kişinin bekleyen işini ya da sırasını masayı açan ilerletir
          if (t === 'gecE') { evSahibi(r, i); const y = S.faz === 'bek' ? S.bek.map(b => b.s) : [S.s]; sart(y.every(s => S.X[s].bot || S.X[s].o.every(n => yok(r, n, simdi))), 'Oyuncunun telefonu açık'); if (S.faz === 'ana') { siraBit(r, T, simdi); return; } return oto(r, T, simdi); }
          const y = tarafi(S, Q.no); sart(y >= 0, 'Bu oyunu izliyorsun'); return hamle(r, T, simdi, y, h);
        }); const r = c.r, n = r.kisi.findIndex(q => q.h === k.h), e = c.ek && c.ek.cal; return { ...(c.ayni ? gorunum(r, c.simdi) : c.G), benim: benim(r, n), ...(e ? { cal: e[2] } : {}) };
      }
    };
    // Kalkan kişinin rengini, orada başka kimse yoksa bilgisayar sürdürür
    async function ayril(r, T, simdi, i) { const S = T.S, no = r.kisi[i].no, y = r.durum === 'oyun' ? tarafi(S, no) : -1; T.sr = T.sr.filter(n => n !== no); delete T.tk[no]; r.kisi.splice(i, 1); await kaydir(r, i); if (y < 0) return; S.X[y].o = S.X[y].o.filter(n => n !== no); T.kn++; if (S.X[y].o.length) return; S.X[y].bot = T.ayar.sev; if (S.X.every(x => x.bot)) { macBitti(r, T, -1); return; } if (S.s === y) S.biter = 0; uyan(T, simdi); }
    const { tik, ...is } = IS;
    return {
      EN, botsuz: 1, ayarAl, is, tik, gorunum: (r, simdi) => gorunum(r, simdi),
      veri: () => ({ ayar: { tv: 0, mod: 'ana', sn2: 'yeni', dh: 0, lu: 0, ol: 0, es: 1, sn: 0, sev: 2, bs: -1, ak: 1, yr: 1, hdx: 0 }, mac: 0, kn: 0, no: 0, sr: [], tk: {} }),
      kisi: (r, k) => yeniKisi(r, k.ad, { ...(k.piyon === undefined ? {} : { piyon: k.piyon }), ...(k.pul === undefined ? {} : { pul: k.pul }), ...(k.ev ? { ev: 1 } : {}) }),
      once: () => null, yayin: (r, simdi, a) => gorunum(r, simdi, a), ek: (r, i) => i < 0 ? {} : { benim: benim(r, i) },
      // Oyun sürerken gelen: renk paylaşılan oyunda en az kişili renge girer, ötekilerde yeni oyuna kadar izler. Telefonu kapanan aynı adla yerine döner
      katil(r, T, simdi, ad, b) {
        const ayni = (x, y) => x.toLocaleLowerCase('tr') === y.toLocaleLowerCase('tr'), i = ad ? r.kisi.findIndex(k => ayni(k.ad, ad)) : -1; if (i >= 0 && !r.kisi[i].ev && simdi - (r.gor[i] || 0) > KOPUK) return i; sart(r.kisi.length < EN, 'Masa dolu'); adKontrol(r, ad);
        const k = yeniKisi(r, ad, { ...(Number.isInteger(b.piyon) ? { piyon: b.piyon } : {}), ...(Number.isInteger(b.pul) ? { pul: b.pul } : {}) }), S = T.S; if (r.durum === 'oyun' && S.X.some(x => x.o.length > 1)) { const L = S.X.map((x, s) => s).filter(s => S.X[s].o.length), s = L.reduce((a, b) => S.X[b].o.length < S.X[a].o.length ? b : a); S.X[s].o.push(k.no); T.tk[k.no] = s; T.kn++; } return r.kisi.push(k) - 1;
      },
      bosMu: r => r.durum !== 'oyun'
    };
  }
  g.OYUN_SUNUCU = Object.assign(g.OYUN_SUNUCU || {}, { ada: kur });
})(globalThis);
