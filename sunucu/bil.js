// Bil Bakalım Kim: 2 kişi düello, 3 kişi halka (herkes sağındakinin kişisini arar), 4 ve üstü iki takım, tek kişi bilgisayara karşı.
// Panoda her taraf bir satırdır (X). Gizli kişiler yayına girmez; herkes yalnız kendi tarafının gizli kişisini "benim" ile alır.
(function (g) {
  'use strict';
  const { sart, temiz, KOPUK } = g.CEKIRDEK.ARAC, { KISI, SORU, BUL } = g.BILKIM, EN = 12, MIN = 60;
  const rs = n => { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; };

  /* ---------- pano: özellikler bölünebilsin, yüzler elden ele değişsin ---------- */
  function panoSec(n, son) {
    const E = KISI.filter(k => k.c === 'e'), D = KISI.filter(k => k.c === 'k'), al = (L, m) => { const q = L.map(k => [rs(1000) + (son.includes(k.n) ? 650 : 0), k]).sort((a, b) => a[0] - b[0]); return q.slice(0, m).map(x => x[1]); }; let en = null, ep = 1e9;
    for (let t = 0; t < 70; t++) { const L = al(E, n / 2).concat(al(D, n / 2)); let p = 0; for (const s of SORU) { const a = L.filter(s.f).length; p += a < 1 ? 3 : a < 2 ? 1.2 : a > n * .7 ? 1 : 0; } p += L.filter(k => son.includes(k.n)).length * .35; if (p < ep) { ep = p; en = L; } }
    const O = en.map(k => k.n); for (let i = O.length - 1; i > 0; i--) { const j = rs(i + 1); [O[i], O[j]] = [O[j], O[i]]; } return O;
  }

  /* ---------- bilgisayar: yalnız kendi panosuna ve aldığı cevaplara bakar ---------- */
  function botSor(Y, x, sev) {
    const L = Y.filter((_, i) => !x.c[i]).map(n => KISI[n]); if (L.length === 1) return { k: Y.findIndex((_, i) => !x.c[i]) }; if (sev === 1 && L.length <= 3 && rs(3) === 0) { const a = Y.map((_, i) => i).filter(i => !x.c[i]); return { k: a[rs(a.length)] }; }
    const S = SORU.filter(s => x.sr[s.id] === undefined).map(s => { const a = L.filter(s.f).length; return [Math.min(a, L.length - a) / L.length, s.id]; }).filter(a => a[0] > 0).sort((a, b) => b[0] - a[0]); if (!S.length) { const a = Y.map((_, i) => i).filter(i => !x.c[i]); return { k: a[rs(a.length)] }; }
    if (sev === 3) { const u = S.filter(a => a[0] >= S[0][0] - .001); return { q: u[rs(u.length)][1] }; } if (sev === 2) { const u = S.filter(a => a[0] >= Math.min(S[0][0], .13)); return { q: u[rs(u.length)][1] }; } return { q: S[rs(S.length)][1] };
  }

  function kur({ islem: cIslem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }) {
    const islem = (bul, fn) => cIslem(bul, fn, 'bil'), sirasi = (r, no) => r.kisi.findIndex(k => k.no === no), yok = (r, no, simdi) => { const i = sirasi(r, no); return i < 0 || simdi - (r.gor[i] || 0) > KOPUK; };
    const yeniKisi = (r, ad, ek) => { const T = r.veri, k = { no: T.no = (T.no || 0) + 1, ad, g: 0, e: 0, ...ek }; const a = T.sr.filter(n => T.tk[n] === 0).length; T.sr.push(k.no); T.tk[k.no] = a * 2 > T.sr.length - 1 ? 1 : 0; return k; };
    const adim = (T, t, ek) => T.adim.push({ t, ...ek }), tarafi = (S, no) => S.X.findIndex(x => x.o.includes(no)), sorulan = (S, s) => { const X = S.X; for (let a = 1; a <= X.length; a++) { const h = (s + a) % X.length; if (h !== s && X[h].g !== undefined) return h; } return -1; };
    const konusan = (S, s) => S.X[s].o.length ? S.X[s].o[S.X[s].k % S.X[s].o.length] : 0, kalan = x => x.c.filter(c => !c).length;

    /* ---------- kurulum ---------- */
    const taraflar = (r, T) => { const L = T.sr.filter(n => sirasi(r, n) >= 0); if (L.length < 2) return [L, []]; if (L.length < 4) return L.map(n => [n]); return [0, 1].map(t => L.filter(n => (T.tk[n] || 0) === t)); };
    function macBasla(r, T, simdi) {
      const P = taraflar(r, T), bot = P.length === 2 && !P[1].length && P[0].length === 1; sart(P.every(L => L.length) || bot, 'Her takımda en az 1 kişi olmalı'); T.mac++; T.sonuc = null;
      const S = T.S = { X: P.map(o => ({ o, k: rs(Math.max(1, o.length)), p: 0, ...(bot && !o.length ? { bot: T.ayar.sev } : {}) })), el: 0, b: rs(P.length), yz: [], faz: '' }; r.durum = 'oyun'; adim(T, 'mac', { n: T.mac }); elBasla(r, T, simdi); void S;
    }
    function elBasla(r, T, simdi) {
      const S = T.S, A = T.ayar, n = A.yz; S.el++; if (S.el > 1) S.b = (S.b + 1) % S.X.length; S.yz = panoSec(n, T.son || []); T.son = (S.yz.concat(T.son || [])).slice(0, 36); S.X.forEach(x => { x.c = S.yz.map(() => 0); x.sr = {}; x.dis = 0; x.g = A.gz ? undefined : rs(n); if (x.bot) x.g = rs(n); }); S.gc = []; S.sor = null; S.bul = -1; S.kz = null; S.s = S.b; S.tn = 0;
      adim(T, 'el', { n: S.el }); T.kn++; if (A.gz) { S.faz = 'sec'; S.biter = 0; T.uyan = 0; } else sirayaGec(T, simdi, S.b, 2600);
    }
    const sure = (T, simdi, ek) => { const S = T.S, A = T.ayar; S.bas = simdi + (ek || 0); S.biter = A.sn && !S.X[S.s].bot ? S.bas + A.sn * 1000 : 0; T.uyan = S.X[S.s].bot ? S.bas + 2300 : S.biter; };
    function sirayaGec(T, simdi, s, ek) { const S = T.S; S.s = s; S.X[s].k++; S.faz = 'soru'; S.sor = null; S.tn++; T.kn++; sure(T, simdi, ek); }
    function gec(T, simdi, ek) { const S = T.S, n = S.X.length; let s = S.s; do s = (s + 1) % n; while (S.X[s].dis); sirayaGec(T, simdi, s, ek); }
    // q: listeden sorulan sorunun adı; yoksa sesli soru
    function cevapla(T, simdi, c, q) { const S = T.S, x = S.X[S.s]; S.sor = { t: S.s, q: q || '', c: c ? 1 : 0, h: sorulan(S, S.s) }; if (q) x.sr[q] = c ? 1 : 0; S.gc.push({ t: S.s, q: q || '', c: c ? 1 : 0 }); S.faz = 'cevir'; T.kn++; sure(T, simdi, 0); if (x.bot) T.uyan = simdi + 2600; adim(T, 'cevap', { s: S.s, q: q || '', c: c ? 1 : 0 }); }
    const uymayan = (S, s) => { const so = S.sor, f = BUL[so.q].f, x = S.X[s]; return S.yz.map((n, i) => i).filter(i => !x.c[i] && !!f(KISI[S.yz[i]]) !== !!so.c); };
    function listeden(T, simdi, q) { const S = T.S, h = sorulan(S, S.s); cevapla(T, simdi, BUL[q].f(KISI[S.yz[S.X[h].g]]), q); }

    function elBitti(r, T, kz) {
      const S = T.S; S.kz = kz; S.faz = 'elson'; S.biter = 0; T.uyan = 0; T.kn++; kz.forEach(s => { S.X[s].p++; S.X[s].o.forEach(no => { const k = r.kisi[sirasi(r, no)]; if (k) k.e++; }); }); adim(T, 'elson', { kz });
    }
    // Belirlenen el sayısı dolunca ya da kimse yetişemeyecekse oyun biter; eşitlikte bir el daha oynanır
    function bitmeli(S, A) { const p = S.X.map(x => x.p), en = Math.max(...p), L = p.filter(x => x === en), iki = p.slice().sort((a, b) => b - a)[1] || 0, kl = A.el - S.el; return L.length === 1 && (kl <= 0 || en - iki > kl); }
    function macBitti(r, T) { const S = T.S, en = Math.max(...S.X.map(x => x.p)), kz = S.X.map((x, s) => s).filter(s => S.X[s].p === en && en > 0); kz.forEach(s => S.X[s].o.forEach(no => { const k = r.kisi[sirasi(r, no)]; if (k) k.g++; })); T.sonuc = { X: S.X.map(x => ({ o: x.o.slice(), p: x.p, ...(x.bot ? { bot: x.bot } : {}) })), kz }; r.durum = 'son'; T.uyan = 0; S.faz = 'bitti'; T.kn++; adim(T, 'macson', {}); }
    function tahmin(r, T, simdi, i) {
      const S = T.S, s = S.s, x = S.X[s], h = sorulan(S, s), dogru = S.X[h].g === i, sonS = S.faz === 'son'; adim(T, 'tahmin', { s, k: S.yz[i], d: dogru ? 1 : 0 }); S.gc.push({ t: s, k: S.yz[i], c: dogru ? 1 : 0 });
      if (sonS) return elBitti(r, T, dogru ? [S.bul, s] : [S.bul]);
      // Düelloda ele başlayan bulursa öbürüne son bir tahmin hakkı kalır
      if (dogru) { if (S.X.length === 2 && s === S.b) { const d = 1 - s; S.bul = s; S.s = d; S.X[d].k++; S.faz = 'son'; S.sor = null; T.kn++; sure(T, simdi, 2200); return; } return elBitti(r, T, [s]); }
      x.c[i] = 1; if (T.ayar.ys) { x.dis = 1; const K = S.X.map((_, n) => n).filter(n => !S.X[n].dis); if (K.length === 1) return elBitti(r, T, K); } gec(T, simdi, 2200);
    }
    function botOyna(r, T, simdi) {
      const S = T.S, x = S.X[S.s]; if (S.faz === 'cevir') { if (S.sor && S.sor.q) uymayan(S, S.s).forEach(i => { if (x.bot > 1 || rs(10) < 7) x.c[i] = 1; }); return gec(T, simdi, 300); } if (S.faz === 'son') { const a = x.c.map((c, i) => i).filter(i => !x.c[i]); return tahmin(r, T, simdi, a[rs(a.length)]); }
      // Kolay bilgisayar kapatmayı ara sıra unutur. Usta bilgisayar, rakibi bulmak üzereyse iki kişi arasında şansını dener
      const a = x.c.map((c, i) => i).filter(i => !x.c[i]), kr = Math.min(...S.X.filter(y => y !== x && !y.dis).map(kalan)); if (x.bot === 3 && a.length === 2 && kr <= 1) return tahmin(r, T, simdi, a[rs(2)]); const k = botSor(S.yz, x, x.bot); return k.q ? listeden(T, simdi, k.q) : tahmin(r, T, simdi, k.k);
    }
    function zaman(r, T, simdi) { const S = T.S; if (S.X[S.s].bot) return botOyna(r, T, simdi); adim(T, 'sure', { s: S.s }); if (S.faz === 'son') return elBitti(r, T, [S.bul]); gec(T, simdi, 900); }

    /* ---------- görünüm ---------- */
    function gorunum(r, simdi, A) {
      const T = r.veri, S = T.S, ix = n => n ? sirasi(r, n) : -1, P = taraflar(r, T), oy = S && r.durum === 'oyun', acik = oy && S.faz === 'elson';
      return { oyun: 'bil', id: r.id, v: r.v, durum: r.durum, simdi, ayar: T.ayar, mac: T.mac, kn: T.kn, uyan: T.uyan || 0, sy: sahipsiz(r, simdi), A: A || [], sira: T.sr.map(ix).filter(i => i >= 0), takim: P.length === 2 && T.sr.length > 3 ? P.map(L => L.map(ix)) : null,
        kisi: r.kisi.map((k, i) => ({ no: k.no, ad: k.ad, ev: k.ev ? 1 : 0, g: k.g, e: k.e, yok: simdi - (r.gor[i] || 0) > KOPUK ? 1 : 0 })),
        sonuc: T.sonuc ? { X: T.sonuc.X.map(x => ({ ...x, o: x.o.map(ix).filter(i => i >= 0) })), kz: T.sonuc.kz } : null,
        S: oy ? { yz: S.yz, el: S.el, b: S.b, s: S.s, an: ix(konusan(S, S.s)), faz: S.faz, tn: S.tn, bas: S.bas || 0, biter: S.biter || 0, sure: T.ayar.sn * 1000, sor: S.sor, gc: S.gc.slice(-40), bul: S.bul, kz: S.kz, bit: acik && bitmeli(S, T.ayar) ? 1 : 0,
          X: S.X.map((x, s) => ({ o: x.o.map(ix), bot: x.bot || 0, c: x.c.join(''), p: x.p, dis: x.dis, hz: x.g === undefined ? 0 : 1, h: sorulan(S, s), sr: x.sr, ...(acik ? { g: x.g } : {}) })) } : null };
    }
    const benim = (r, i) => { const T = r.veri, S = T.S, k = r.kisi[i]; if (!k) return { kod: r.kod, no: 0, t: -1 }; const t = S && r.durum === 'oyun' ? tarafi(S, k.no) : -1; return { kod: r.kod, no: k.no, t, el: S ? S.el : 0, mac: T.mac, ...(t >= 0 && S.X[t].g !== undefined ? { g: S.X[t].g } : {}) }; };

    function ayarAl(T, a, lobi) { if (!a || typeof a !== 'object') return; const A = T.ayar, sec = (k, L) => { if (L.includes(a[k])) A[k] = a[k]; }, iki = k => { if (typeof a[k] === 'boolean') A[k] = a[k] ? 1 : 0; }; iki('tv'); if (!lobi) return; iki('ses'); iki('ys'); iki('gz'); sec('yz', [16, 24, 36]); sec('sn', [0, 30, 60]); sec('el', [1, 3, 5]); sec('sev', [1, 2, 3]); }
    const sifirla = (r, T) => { if (r.durum === 'bitti') { r.kisi.forEach(q => { q.g = q.e = 0; }); T.mac = 0; } };
    const IS = {
      async tik(k, bul) {
        const c = await islem(bul, async (r, T, simdi) => { if (k) r.gor[k.sira(r)] = simdi; if (r.durum !== 'oyun' || !T.uyan || simdi < T.uyan - MIN) return false; zaman(r, T, simdi); });
        return c.ayni ? { v: c.r.v, ayni: 1, simdi: c.simdi, uyan: c.r.durum === 'oyun' && c.r.veri.uyan ? Math.max(c.r.veri.uyan, c.simdi + 400) : 0 } : c.G;
      },
      async bil(b) {
        const k = await kisiBul(b.jeton), h = b.h || {}, t = String(h.t); const x = await islem(k.bul, async (r, T, simdi) => {
          const i = k.sira(r), Q = r.kisi[i], S = T.S; r.gor[i] = simdi; if (t === 'elim') return false;
          if (t === 'ad') { const ad = temiz(h.ad, 14); adKontrol(r, ad, i); Q.ad = ad; return; }
          const ara = () => sart(r.durum !== 'oyun', 'Oyun sürüyor');
          if (t === 'git') { sart(!Q.ev, 'Masayı açan ayrılamaz, masayı silebilir'); await ayril(r, T, simdi, i); return; }
          if (t === 'cikar') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && !p.ev, 'Oyuncuyu seç'); await ayril(r, T, simdi, h.i); return; }
          if (t === 'ayar') { evSahibi(r, i); ayarAl(T, h.ayar, r.durum !== 'oyun'); return; }
          if (t === 'taraf') { ara(); const p = r.kisi[h.i]; sart(p, 'Oyuncuyu seç'); sart(Q.ev || h.i === i, 'Başkasının takımını masayı açan değiştirir'); T.tk[p.no] = T.tk[p.no] ? 0 : 1; return; }
          if (t === 'karistir') { evSahibi(r, i); ara(); const L = T.sr.slice(); for (let n = L.length - 1; n > 0; n--) { const j = rs(n + 1); [L[n], L[j]] = [L[j], L[n]]; } L.forEach((n, j) => { T.tk[n] = j % 2; }); return; }
          if (t === 'basla') { evSahibi(r, i); ara(); sifirla(r, T); macBasla(r, T, simdi); return; }
          if (t === 'lobi') { evSahibi(r, i); ara(); sifirla(r, T); T.S = null; T.sonuc = null; T.uyan = 0; r.durum = 'lobi'; return; }
          if (t === 'bitir') { evSahibi(r, i); ara(); sart(T.mac > 0, 'Önce bir oyun oynansın'); r.durum = 'bitti'; T.uyan = 0; return; }
          /* oyun */
          sart(r.durum === 'oyun', 'Oyun sürmüyor'); const y = tarafi(S, Q.no), x = S.X[y];
          if (t === 'oyunBit') { evSahibi(r, i); macBitti(r, T); return; }
          if (t === 'devam') { if (S.faz !== 'elson') return false; sart(Q.ev || sahipsiz(r, simdi), 'Yeni eli masayı açan başlatır'); if (bitmeli(S, T.ayar)) macBitti(r, T); else elBasla(r, T, simdi); return; }
          if (t === 'sec') { if (S.faz !== 'sec') return false; sart(x, 'Bu eli izliyorsun'); sart(Number.isInteger(h.i) && h.i >= 0 && h.i < S.yz.length, 'Kişiyi seç'); x.g = h.i; if (S.X.every(q => q.g !== undefined)) sirayaGec(T, simdi, S.b, 1500); return; }
          if (t === 'secBos') { evSahibi(r, i); if (S.faz !== 'sec') return false; S.X.forEach(q => { if (q.g === undefined) q.g = rs(S.yz.length); }); sirayaGec(T, simdi, S.b, 1500); return; }
          // Kapak: herkes kendi tarafının panosunu istediği an açıp kapatır; son açık yüz kapanmaz
          if (t === 'cev') { sart(x, 'Bu eli izliyorsun'); if (S.faz === 'elson' || h.el !== S.el || h.mac !== T.mac) return false; sart(Array.isArray(h.L) && h.L.length <= 72, 'Yüzü seç'); let d = 0; for (const q of h.L) { if (!Array.isArray(q) || !Number.isInteger(q[0]) || q[0] < 0 || q[0] >= x.c.length) continue; const v = q[1] ? 1 : 0; if (x.c[q[0]] === v || v && kalan(x) < 2) continue; x.c[q[0]] = v; d = 1; } return d ? undefined : false; }
          if (h.tn !== S.tn) return false;
          if (t === 'gecE') { evSahibi(r, i); sart(['soru', 'cevir', 'son'].includes(S.faz) && !S.X[S.s].bot, 'Şimdi sıra geçilmez'); if (S.faz === 'son') elBitti(r, T, [S.bul]); else gec(T, simdi); return; }
          const sira = () => { sart(y === S.s, 'Sıra karşıda'); const kn = konusan(S, S.s); sart(kn === Q.no || yok(r, kn, simdi), 'Takımın adına sıradaki kişi oynar'); };
          const bekle = () => sart(simdi > S.bas - 500, 'Az bekle');
          if (t === 'sor') { if (S.faz !== 'soru') return false; sira(); bekle(); sart(Object.hasOwn(BUL, String(h.q)), 'Soruyu seç'); listeden(T, simdi, h.q); return; }
          if (t === 'cevap') { if (S.faz !== 'soru') return false; sart(T.ayar.ses, 'Bu oyunda sorular listeden seçilir'); sart(y >= 0 && y === sorulan(S, S.s), 'Cevabı soru sorulan verir'); bekle(); cevapla(T, simdi, h.c); return; }
          if (t === 'gecersiz') { if (S.faz !== 'soru') return false; sart(y >= 0 && y === sorulan(S, S.s), 'Bunu soru sorulan söyler'); adim(T, 'gecersiz', { s: S.s }); if (S.biter) sure(T, simdi, 0); return; }
          if (t === 'duzelt') { if (S.faz !== 'cevir' || !S.sor || S.sor.q) return false; sart(y === S.sor.h, 'Cevabı veren düzeltir'); S.sor.c = S.sor.c ? 0 : 1; S.gc[S.gc.length - 1].c = S.sor.c; adim(T, 'cevap', { s: S.s, q: '', c: S.sor.c, dz: 1 }); return; }
          if (t === 'uymayan') { if (S.faz !== 'cevir' || !S.sor || !S.sor.q) return false; sart(y === S.s, 'Sıra karşıda'); const L = uymayan(S, y); if (!L.length || L.length === kalan(x)) return false; L.forEach(n => { x.c[n] = 1; }); adim(T, 'kapat', { s: y, n: L.length }); return; }
          if (t === 'tamam') { if (S.faz !== 'cevir') return false; sira(); gec(T, simdi, 300); return; }
          if (t === 'tahmin') { if (S.faz !== 'soru' && S.faz !== 'son') return false; sira(); bekle(); sart(Number.isInteger(h.i) && h.i >= 0 && h.i < S.yz.length, 'Kişiyi seç'); tahmin(r, T, simdi, h.i); return; }
          sart(0, 'Bilinmeyen işlem');
        }); const r = x.r, n = r.kisi.findIndex(q => q.h === k.h); return { ...(x.ayni ? gorunum(r, x.simdi) : x.G), benim: benim(r, n) };
      }
    };
    // Kalkan kişinin tarafı boşalırsa oyun o anki puanla biter; üçlü halkada iki kişi kalınca el düello olarak yeniden başlar
    async function ayril(r, T, simdi, i) {
      const S = T.S, no = r.kisi[i].no, y = r.durum === 'oyun' ? tarafi(S, no) : -1; let bos = false; if (y >= 0) { S.X[y].o = S.X[y].o.filter(n => n !== no); bos = !S.X[y].o.length; }
      T.sr = T.sr.filter(n => n !== no); delete T.tk[no]; r.kisi.splice(i, 1); await kaydir(r, i); if (!bos) { if (y >= 0) T.kn++; return; } if (S.X.length > 2) { S.X.splice(y, 1); S.b = S.b % S.X.length; if (S.faz === 'elson') { S.kz = S.kz.filter(s => s !== y).map(s => s > y ? s - 1 : s); S.sor = null; S.s = 0; } else { S.el--; elBasla(r, T, simdi); } } else macBitti(r, T);
    }
    const { tik, ...is } = IS;
    return {
      EN, botsuz: 1, ayarAl, is, tik, gorunum: (r, simdi) => gorunum(r, simdi),
      veri: () => ({ ayar: { hiz: 'n', tv: 0, ses: 1, yz: 24, sn: 0, el: 3, ys: 0, gz: 0, sev: 2 }, mac: 0, kn: 0, no: 0, sr: [], tk: {}, son: [] }),
      kisi: (r, k) => yeniKisi(r, k.ad, { ...(k.piyon === undefined ? {} : { piyon: k.piyon }), ...(k.pul === undefined ? {} : { pul: k.pul }), ...(k.ev ? { ev: 1 } : {}) }),
      once: () => null, yayin: (r, simdi, a) => gorunum(r, simdi, a), ek: (r, i) => i < 0 ? {} : { benim: benim(r, i) },
      // Oyun sürerken gelen: takımlı oyunda az kişili tarafa girer, ötekilerde yeni oyuna kadar izler. Telefonu kapanan aynı adla yerine döner
      katil(r, T, simdi, ad, b) {
        const ayni = (x, y) => x.toLocaleLowerCase('tr') === y.toLocaleLowerCase('tr'), i = ad ? r.kisi.findIndex(k => ayni(k.ad, ad)) : -1; if (i >= 0 && !r.kisi[i].ev && simdi - (r.gor[i] || 0) > KOPUK) return i; sart(r.kisi.length < EN, 'Masa dolu'); adKontrol(r, ad);
        const k = yeniKisi(r, ad, { ...(Number.isInteger(b.piyon) ? { piyon: b.piyon } : {}), ...(Number.isInteger(b.pul) ? { pul: b.pul } : {}) }), S = T.S; if (r.durum === 'oyun' && S.X.length === 2 && S.X.some(x => x.o.length > 1)) { const t = S.X[0].o.length <= S.X[1].o.length ? 0 : 1; S.X[t].o.push(k.no); T.tk[k.no] = t; T.kn++; } return r.kisi.push(k) - 1;
      },
      bosMu: r => r.durum !== 'oyun'
    };
  }
  g.OYUN_SUNUCU = Object.assign(g.OYUN_SUNUCU || {}, { bil: kur });
  g.BIL_ARAC = { panoSec, botSor };
})(globalThis);
