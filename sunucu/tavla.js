// Tavla: iki kişi oynar, diğerleri izler. Zar, hamle denetimi, puan, sıra ve bilgisayar oyuncu burada yürür. Masa, şifre ve bağlantı çekirdektedir.
(function (g) {
  'use strict';
  const { sart, temiz, KOPUK } = g.CEKIRDEK.ARAC, M = g.TAVLA, Z = g.TAVLA_ZEKA, EN = 8, KIMSE = 180000, HZ = { y: 1.25, n: 1, h: .6 };
  // Adımların ekranda sürdüğü zaman; bilgisayar ve saat bunları bekler
  const SURE = { mac: 2600, el: 1500, ilkz: 1500, esit: 1300, ilk: 1700, zar: 2100, gele: 2200, oyna: a => 350 + a.L.length * 480, katla: 1900, kabul: 1700, ret: 1700, pes: 1500, elson: 4600, macson: 5600 }, SEV = ['', 'Kolay', 'Orta', 'Zor'];
  const rs = n => { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; }, zar = () => rs(6) + 1;

  function kur({ depo, simdiki, islem: cIslem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }) {
    void depo; void simdiki; const islem = (bul, fn) => cIslem(bul, fn, 'tavla');
    const sirasi = (r, no) => r.kisi.findIndex(k => k.no === no), yok = (r, i, simdi) => !r.kisi[i] || !r.kisi[i].bot && simdi - (r.gor[i] || 0) > KOPUK, insanVar = (r, simdi) => r.kisi.some((k, i) => !k.bot && !k.gitti && simdi - (r.gor[i] || 0) < KIMSE);
    // Her oyuncunun pulu ayrı renktir. İstenen renk bir bilgisayardaysa ona başka renk verilir. Piyon yalnız öbür oyunlara geçince kullanılsın diye saklanır
    const pulBos = r => [0, 1, 2, 3, 4, 5, 6, 7].find(x => !r.kisi.some(k => k.pul === x)) || 0, pulVer = (r, p, ben) => { if (!Number.isInteger(p) || p < 0 || p > 7) return pulBos(r); const s = r.kisi.find(k => k.pul === p && k !== ben); if (!s) return p; if (!s.bot) return pulBos(r); s.pul = undefined; s.pul = [0, 1, 2, 3, 4, 5, 6, 7].find(x => x !== p && !r.kisi.some(k => k.pul === x)) || 0; return p; };
    const pulDuz = r => { r.kisi.forEach(k => { if (k.pul === undefined) k.pul = pulBos(r); }); return r; };
    const yeniKisi = (r, ad, ek) => { const T = r.veri, k = { no: T.no = (T.no || 0) + 1, ad, g: 0, mr: 0, av: 0, ...ek }; (T.sr = T.sr || []).push(k.no); return k; };
    const oynar = (r, k) => r.durum === 'oyun' ? r.veri.S.o.indexOf(k.no) : -1;

    function gorunum(r, simdi, A) {
      pulDuz(r); const T = r.veri, S = T.S, ix = L => (L || []).map(n => sirasi(r, n)).filter(i => i >= 0);
      return { oyun: 'tavla', id: r.id, v: r.v, durum: r.durum, simdi, ayar: T.ayar, mac: T.mac || 0, kn: T.kn || 0, bas: T.bas || 0, uyan: T.uyan || 0, sy: sahipsiz(r, simdi), A: A || [], sira: ix(T.sr), sonuc: T.sonuc ? { ...T.sonuc, o: T.sonuc.o.map(n => sirasi(r, n)), sonra: T.sonuc.sonra ? T.sonuc.sonra.map(n => sirasi(r, n)) : null } : null,
        fik: T.fik ? T.fik.map(f => ({ o: f.o.map(n => sirasi(r, n)), sk: f.sk || null })) : null, fi: T.fi || 0,
        kisi: r.kisi.map((k, i) => ({ ad: k.ad, pul: k.pul, ev: k.ev ? 1 : 0, bot: k.bot ? k.sev || 2 : 0, g: k.g, mr: k.mr, av: k.av, gitti: k.gitti ? 1 : 0, yok: !k.bot && simdi - (r.gor[i] || 0) > KOPUK ? 1 : 0 })),
        S: S ? { o: S.o.map(n => sirasi(r, n)), sk: S.sk, P: S.P, faz: S.faz, sira: S.sira, z: S.z, zn: S.zn, ilk: S.ilk, in: S.in || [0, 0], kup: S.kup, el: S.el, hedef: S.hedef, biter: S.biter || 0, sure: S.sure || 0, zs: S.zs } : null };
    }
    const benim = r => ({ kod: r.kod });
    const adimYaz = (T, simdi, t, ek) => { const a = { t, ...ek }, s = SURE[t]; T.adim.push(a); T.bas = Math.max(T.bas || 0, simdi) + Math.round((typeof s === 'function' ? s(a) : s) * (HZ[T.ayar.hiz] || 1)); };

    /* ---------- maçın akışı ---------- */
    const kim = (r, y) => r.kisi[sirasi(r, r.veri.S.o[y])], botMu = (r, y) => { const k = kim(r, y); return !!(k && k.bot); };
    // Süre, ekrandaki hareket bitince işlemeye başlar. Yavaşta ve süresiz masada süre yoktur
    function faz(T, simdi, f) { const S = T.S, A = T.ayar; S.faz = f; T.kn++; const s = A.hiz !== 'y' && A.sureli && f !== 'elson' ? A.sn * 1000 : 0; S.sure = s; S.biter = s ? Math.max(simdi, T.bas || 0) + s : 0; }
    function macBasla(r, T, simdi, a, b) {
      T.mac++; T.sonuc = null; T.S = { o: [a, b], sk: [0, 0], P: M.kur(), sira: 0, z: null, zn: 0, ilk: [0, 0], kup: { v: 1, kim: -1 }, el: 1, hedef: T.ayar.hedef, zs: [[0, 0, 0], [0, 0, 0]] }; r.durum = 'oyun'; T.bas = simdi;
      adimYaz(T, simdi, 'mac', { o: [sirasi(r, a), sirasi(r, b)], n: T.mac }); faz(T, simdi, 'ilk');
    }
    function yeniEl(r, T, simdi, bas) { const S = T.S; S.el++; S.P = M.kur(); S.z = null; S.kup = { v: 1, kim: -1 }; S.sira = bas; S.ilk = [0, 0]; adimYaz(T, simdi, 'el', { n: S.el, kim: bas }); faz(T, simdi, 'zar'); }
    function ilkAt(r, T, simdi, y) {
      const S = T.S, z = S.ilk[y] = zar(); S.zn++; S.in = S.in || [0, 0]; S.in[y] = S.zn; adimYaz(T, simdi, 'ilkz', { kim: y, z, zn: S.zn }); const [a, b] = S.ilk; if (!a || !b) { T.kn++; return; }
      if (a === b) { adimYaz(T, simdi, 'esit', { z: a }); S.ilk = [0, 0]; faz(T, simdi, 'ilk'); return; } S.sira = a > b ? 0 : 1; adimYaz(T, simdi, 'ilk', { kim: S.sira }); S.ilk = [0, 0]; faz(T, simdi, 'zar');
    }
    function zarAt(r, T, simdi, el) {
      const S = T.S, y = S.sira, z = S.z = [zar(), zar()], q = S.zs[y]; S.zn++; q[0] += z[0] === z[1] ? 4 * z[0] : z[0] + z[1]; q[1]++; if (z[0] === z[1]) q[2]++; adimYaz(T, simdi, 'zar', { kim: y, z, zn: S.zn, el: el ? 1 : 0 });
      if (M.el(S.P, y, z, T.ayar.vk).top) faz(T, simdi, 'oyna'); else { adimYaz(T, simdi, 'gele', { kim: y }); faz(T, simdi, 'gele'); S.biter = S.sure = 0; }
    }
    function siraGec(T, simdi) { const S = T.S; S.sira = 1 - S.sira; S.z = null; faz(T, simdi, 'zar'); }
    function oynat(r, T, simdi, L) { const S = T.S, y = S.sira, e = M.el(S.P, y, S.z, T.ayar.vk); sart(Array.isArray(L) && L.length <= 4 && L.every(m => Array.isArray(m) && m.length >= 3 && m.every(Number.isInteger)) && e.kur(L), 'Bu hamle olmuyor'); sart(e.tamam(), 'Oynayacak zarın kaldı'); S.P = e.P(); adimYaz(T, simdi, 'oyna', { kim: y, L: e.L() }); if (M.bitti(S.P, y)) return elBitti(r, T, simdi, y, T.ayar.mars && M.mars(S.P, y) ? 2 : 1, ''); siraGec(T, simdi); }
    function elBitti(r, T, simdi, y, kat, nasil) {
      const S = T.S, puan = kat * S.kup.v, k = kim(r, y), d = kim(r, 1 - y); S.sk[y] += puan; if (k) { k.av += puan; if (kat > 1) k.mr++; } if (d) d.av -= puan; S.son = y; const bit = S.sk[y] >= S.hedef; adimYaz(T, simdi, 'elson', { kim: y, puan, mars: kat > 1 ? 1 : 0, kup: S.kup.v, sk: S.sk.slice(), nasil, bit: bit ? 1 : 0 }); if (bit) macBitti(r, T, simdi, y); else faz(T, simdi, 'elson');
    }
    // Sıradaki maç: kazanan kalır, yenilen sıranın sonuna geçer; turnuvada herkes herkesle oynar
    const masada = r => r.veri.sr.filter(n => { const k = r.kisi[sirasi(r, n)]; return k && !k.gitti; });
    function macBitti(r, T, simdi, y, hukmen) {
      const S = T.S, a = S.o[y], b = S.o[1 - y], k = kim(r, y); if (k) k.g++; adimYaz(T, simdi, 'macson', { kim: y, sk: S.sk.slice(), hukmen: hukmen ? 1 : 0 }); r.durum = 'son'; T.uyan = 0; T.kn++; let sonra = null, sampiyon = -1;
      if (T.fik) { const f = T.fik[T.fi]; f.sk = f.o[0] === S.o[0] ? S.sk.slice() : [S.sk[1], S.sk[0]]; f.kim = a; const n = siradakiFik(r, T); if (n) sonra = n.o; else sampiyon = tabloSira(r, T)[0]; }
      else { T.sr = [a, ...T.sr.filter(n => n !== a && n !== b), b].filter(n => sirasi(r, n) >= 0); const L = masada(r); if (L.length >= 2) sonra = [L[0], L[1]]; }
      T.sonuc = { o: S.o.slice(), kim: y, sk: S.sk.slice(), hukmen: hukmen ? 1 : 0, zs: S.zs, sonra, sampiyon };
    }
    function siradakiFik(r, T) { for (let i = T.fi + (T.fik[T.fi] && T.fik[T.fi].sk ? 1 : 0); i < T.fik.length; i++) if (T.fik[i].o.every(n => { const k = r.kisi[sirasi(r, n)]; return k && !k.gitti; })) { T.fi = i; return T.fik[i]; } T.fi = T.fik.length; return null; }
    function fikstur(L) { const D = L.slice(), R = []; if (D.length % 2) D.push(0); const n = D.length; for (let t = 0; t < n - 1; t++) { for (let i = 0; i < n / 2; i++) { const a = D[i], b = D[n - 1 - i]; if (a && b) R.push({ o: t % 2 ? [b, a] : [a, b] }); } D.splice(1, 0, D.pop()); } return R; }
    function tabloSira(r, T) { const P = {}; T.fik.forEach(f => { f.o.forEach(n => { P[n] = P[n] || [0, 0]; }); if (f.sk) { const k = f.kim === f.o[0] ? 0 : 1; P[f.kim][0]++; P[f.o[0]][1] += f.sk[0] - f.sk[1]; P[f.o[1]][1] += f.sk[1] - f.sk[0]; void k; } }); return Object.keys(P).map(Number).sort((a, b) => P[b][0] - P[a][0] || P[b][1] - P[a][1]).map(n => sirasi(r, n)).filter(i => i >= 0); }

    /* ---------- bilgisayar ve saat ---------- */
    const katlar = (T, y) => T.ayar.kup && T.S.kup.v < 64 && (T.S.kup.kim === -1 || T.S.kup.kim === y) && T.S.sk[y] + T.S.kup.v < T.S.hedef;
    function yerineOyna(r, T, simdi, y) {
      const S = T.S, k = kim(r, y), sev = k && k.bot ? k.sev || 2 : 2, mrs = T.ayar.mars;
      if (S.faz === 'ilk') return ilkAt(r, T, simdi, y); if (S.faz === 'zar') { if (k && k.bot && sev > 1 && katlar(T, y) && Z.katla(S.P, y, mrs)) return katla(T, simdi); return zarAt(r, T, simdi, 0); }
      if (S.faz === 'oyna') return oynat(r, T, simdi, Z.sec(S.P, y, S.z, T.ayar.vk, sev, mrs)); if (S.faz === 'katla') return cevap(r, T, simdi, Z.alir(S.P, y, mrs)); if (S.faz === 'gele') return siraGec(T, simdi); if (S.faz === 'elson') return yeniEl(r, T, simdi, S.son);
    }
    function katla(T, simdi) { adimYaz(T, simdi, 'katla', { kim: T.S.sira, v: T.S.kup.v * 2 }); faz(T, simdi, 'katla'); }
    function cevap(r, T, simdi, evet) { const S = T.S, y = 1 - S.sira; if (evet) { S.kup = { v: S.kup.v * 2, kim: y }; adimYaz(T, simdi, 'kabul', { kim: y, v: S.kup.v }); faz(T, simdi, 'zar'); } else { adimYaz(T, simdi, 'ret', { kim: y }); elBitti(r, T, simdi, S.sira, 1, 'ret'); } }
    // Kimin işi bekleniyor: [oyuncu, bilgisayar mı]. Açılış zarında ikisi de bekleniyor olabilir
    function bekleyen(r, T) { const S = T.S; if (S.faz === 'ilk') return [0, 1].filter(y => !S.ilk[y]); if (S.faz === 'katla') return [1 - S.sira]; if (S.faz === 'elson') return []; return [S.sira]; }
    // Bir sonraki kendiliğinden işin zamanı ve kimin adına yapılacağı; insan bekleniyorsa null
    function siradakiIs(r, T) {
      const S = T.S, hz = T.ayar.hiz, h = HZ[hz] || 1, bas = T.bas || 0; if (S.faz === 'elson') { const ins = [0, 1].some(y => !botMu(r, y)); return hz === 'y' && ins ? null : { an: bas, y: S.son }; }
      const L = bekleyen(r, T), b = L.find(y => botMu(r, y)); if (b !== undefined) return { an: bas + Math.round((S.faz === 'oyna' ? 900 : S.faz === 'katla' ? 1300 : S.faz === 'gele' ? 0 : 500) * h), y: b };
      if (S.faz === 'gele') return hz === 'y' ? null : { an: bas, y: L[0] }; return S.biter ? { an: S.biter + 300, y: L[0] } : null;
    }
    function yurut(r, T, simdi) { if (r.durum !== 'oyun') return false; const x = siradakiIs(r, T); if (!x || simdi < x.an - 40) return false; yerineOyna(r, T, simdi, x.y); return true; }
    function saat(r, T, simdi) { const x = r.durum === 'oyun' ? siradakiIs(r, T) : null; T.uyan = x ? Math.max(simdi + 60, x.an) : 0; }

    function ayarAl(T, a, lobi) {
      if (!a || typeof a !== 'object') return; const A = T.ayar, iki = (k) => { if (typeof a[k] === 'boolean') A[k] = a[k] ? 1 : 0; }; if (['y', 'n', 'h'].includes(a.hiz)) A.hiz = a.hiz; iki('tv'); iki('sureli'); if (Number.isInteger(a.sn) && a.sn >= 15 && a.sn <= 300) A.sn = a.sn;
      if (lobi) { if ([1, 3, 5, 7, 9].includes(a.hedef)) A.hedef = a.hedef; iki('mars'); iki('kup'); iki('vk'); if (['k', 't'].includes(a.tur)) A.tur = a.tur; }
    }
    const IS = {
      async tik(k, bul) {
        const c = await islem(bul, async (r, T, simdi) => { if (k) r.gor[k.sira(r)] = simdi; if (r.durum !== 'oyun' || !T.uyan || simdi < T.uyan - 40 || !insanVar(r, simdi)) return false; if (!yurut(r, T, simdi)) return false; saat(r, T, simdi); });
        return c.ayni ? { v: c.r.v, ayni: 1, simdi: c.simdi, uyan: c.r.durum === 'oyun' && c.r.veri.uyan ? Math.max(c.r.veri.uyan, c.simdi + 1500) : 0 } : c.G;
      },
      async tavla(b) {
        const k = await kisiBul(b.jeton), h = b.h || {}, t = String(h.t); const { G, r: R } = await islem(k.bul, async (r, T, simdi) => {
          const i = k.sira(r), K = r.kisi[i], S = T.S; r.gor[i] = simdi;
          if (t === 'ad') { const ad = temiz(h.ad, 14); adKontrol(r, ad, i); K.ad = ad; return; }
          if (t === 'pul') { sart(Number.isInteger(h.p) && h.p >= 0 && h.p < 8, 'Renk seç'); sart(!r.kisi.some(k => k !== K && !k.bot && k.pul === h.p), 'Bu renk alınmış'); K.pul = pulVer(r, h.p, K); return; }
          const ara = () => sart(r.durum !== 'oyun', 'Maç sürüyor');
          if (t === 'git') { sart(!K.ev, 'Masayı açan ayrılamaz, masayı silebilir'); await ayril(r, T, simdi, i); return; }
          if (t === 'cikar') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && !p.ev, 'Oyuncuyu seç'); await ayril(r, T, simdi, h.i); return; }
          if (t === 'ayar') { evSahibi(r, i); ayarAl(T, h.ayar, r.durum !== 'oyun'); if (r.durum === 'oyun') { const f = S.faz; if (h.ayar && (h.ayar.hiz || h.ayar.sureli !== undefined || h.ayar.sn) && f !== 'elson' && f !== 'gele') { const kn = T.kn; faz(T, simdi, f); T.kn = kn; } saat(r, T, simdi); } return; }
          if (t === 'bot') { evSahibi(r, i); ara(); sart(r.kisi.length < EN, 'Masa dolu'); const D = r.kisi.map(x => x.ad), ad = ['Bilgisayar Efe', 'Bilgisayar Naz', 'Bilgisayar Can', 'Bilgisayar Ela', 'Bilgisayar Ege'].find(x => !D.includes(x)); sart(ad, 'En çok beş bilgisayar eklenir'); r.kisi.push(yeniKisi(r, ad, { bot: 1, sev: [1, 2, 3].includes(h.sev) ? h.sev : 2, pul: pulBos(r) })); tazeSonra(r, T); return; }
          if (t === 'sev') { evSahibi(r, i); const p = r.kisi[h.i]; sart(p && p.bot && [1, 2, 3].includes(h.sev), 'Bilgisayarı seç'); p.sev = h.sev; return; }
          // Sırada öne alma: ilk iki kişi masaya oturur
          if (t === 'one') { evSahibi(r, i); ara(); const p = r.kisi[h.i]; sart(p, 'Oyuncuyu seç'); const s = T.sr.indexOf(p.no); if (s > 0) { T.sr.splice(s, 1); T.sr.splice(s - 1, 0, p.no); } tazeSonra(r, T); return; }
          if (t === 'basla') {
            evSahibi(r, i); ara(); if (r.durum === 'bitti') { r.kisi.forEach(x => { x.g = x.mr = x.av = 0; }); T.mac = 0; T.fik = null; } for (let x = r.kisi.length - 1; x >= 0; x--) if (r.kisi[x].gitti) await cikar(r, x); const L = masada(r); sart(L.length >= 2, 'En az iki oyuncu gerekir');
            if (T.ayar.tur === 't' && L.length > 2) { if (!T.fik || !siradakiFik(r, T)) { T.fik = fikstur(L); T.fi = 0; } const f = T.fik[T.fi]; macBasla(r, T, simdi, f.o[0], f.o[1]); } else { T.fik = null; macBasla(r, T, simdi, L[0], L[1]); } saat(r, T, simdi); return;
          }
          if (t === 'lobi') { evSahibi(r, i); ara(); for (let x = r.kisi.length - 1; x >= 0; x--) if (r.kisi[x].gitti) await cikar(r, x); if (r.durum === 'bitti') { r.kisi.forEach(x => { x.g = x.mr = x.av = 0; }); T.mac = 0; } T.fik = null; T.S = null; T.sonuc = null; T.uyan = 0; r.durum = 'lobi'; return; }
          if (t === 'bitir') { evSahibi(r, i); ara(); sart(T.mac > 0, 'Önce bir maç oynansın'); r.durum = 'bitti'; T.uyan = 0; return; }
          /* maç */
          sart(r.durum === 'oyun', 'Maç sürmüyor'); if (h.kn !== undefined && h.kn !== T.kn) return false; const y = S.o.indexOf(K.no), sonra = () => saat(r, T, simdi);
          if (t === 'yerine') { const L = bekleyen(r, T).filter(q => !botMu(r, q) && yok(r, sirasi(r, S.o[q]), simdi)); sart(L.length && (K.ev || y >= 0), 'Oyuncu masada, biraz bekle'); yerineOyna(r, T, simdi, L[0]); sonra(); return; }
          if (t === 'tamam' && S.faz === 'elson') { sart(y >= 0 || K.ev, 'Oynayanlar geçer'); yeniEl(r, T, simdi, S.son); sonra(); return; }
          sart(y >= 0, 'Bu maçta izliyorsun');
          if (t === 'zar') { if (S.faz === 'ilk') { if (S.ilk[y]) return false; ilkAt(r, T, simdi, y); } else { sart(S.faz === 'zar' && S.sira === y, 'Sıra sende değil'); zarAt(r, T, simdi, 1); } sonra(); return; }
          if (t === 'oyna') { sart(S.faz === 'oyna' && S.sira === y, 'Sıra sende değil'); oynat(r, T, simdi, h.L); sonra(); return; }
          if (t === 'tamam') { if (S.faz !== 'gele' || S.sira !== y) return false; siraGec(T, simdi); sonra(); return; }
          if (t === 'katla') { sart(S.faz === 'zar' && S.sira === y, 'Zardan önce katlanır'); sart(katlar(T, y), 'Şu an katlayamazsın'); katla(T, simdi); sonra(); return; }
          if (t === 'cevap') { sart(S.faz === 'katla' && S.sira !== y, 'Cevap bekleyen katlama yok'); cevap(r, T, simdi, !!h.e); sonra(); return; }
          // El bırakma: hiç taş toplamamış, rakip toplamaya başlamışsa mars sayılır
          if (t === 'pes') { sart(S.faz !== 'elson' && S.faz !== 'ilk', 'El daha başlamadı'); adimYaz(T, simdi, 'pes', { kim: y }); elBitti(r, T, simdi, 1 - y, T.ayar.mars && !S.P[y][0] && S.P[1 - y][0] > 0 ? 2 : 1, 'pes'); sonra(); return; }
          sart(0, 'Bilinmeyen işlem');
        }).then(x => x.ayni ? { G: gorunum(x.r, x.simdi), r: x.r } : { G: x.G, r: x.r });
        return { ...G, benim: benim(R) };
      }
    };
    function tazeSonra(r, T) { if (r.durum === 'son' && T.sonuc && !T.fik) { const L = masada(r); T.sonuc.sonra = L.length >= 2 ? [L[0], L[1]] : null; } }
    // Maçın ortasında kalkan maçı kaybeder
    async function ayril(r, T, simdi, i) {
      const p = r.kisi[i], y = oynar(r, p); if (r.durum === 'lobi') return cikar(r, i); p.gitti = 1; p.h = null; if (y >= 0) { macBitti(r, T, simdi, 1 - y, 1); } T.sr = T.sr.filter(n => n !== p.no); if (T.fik && r.durum === 'son' && T.sonuc) { const n = siradakiFik(r, T); T.sonuc.sonra = n ? n.o : null; if (!n && T.sonuc.sampiyon < 0) T.sonuc.sampiyon = tabloSira(r, T).find(q => !r.kisi[q].gitti) ?? -1; } tazeSonra(r, T);
    }
    async function cikar(r, i) { const T = r.veri, no = r.kisi[i].no; r.kisi.splice(i, 1); T.sr = T.sr.filter(n => n !== no); if (T.fik) T.fik = T.fik.filter(f => f.sk || !f.o.includes(no)); if (T.sonuc && T.sonuc.sampiyon > i) T.sonuc.sampiyon--; await kaydir(r, i); }
    const { tik, ...is } = IS;
    return {
      EN, ayarAl, is, tik, gorunum: (r, simdi) => gorunum(r, simdi),
      veri: () => ({ ayar: { hiz: 'n', tv: 0, sureli: 0, sn: 60, hedef: 5, mars: 1, kup: 0, vk: 1, tur: 'k' }, mac: 0, kn: 0, no: 0, sr: [] }),
      kisi: (r, k) => yeniKisi(r, k.ad, { ...(k.piyon === undefined ? {} : { piyon: k.piyon }), pul: pulVer(r, k.pul), ...(k.ev ? { ev: 1 } : {}), ...(k.bot ? { bot: 1, sev: 2 } : {}) }),
      once: () => null, bilgi: r => ({ dolu: pulDuz(r).kisi.filter(k => !k.bot && !k.gitti).map(k => k.pul) }), yayin: (r, simdi, adim) => gorunum(r, simdi, adim), ek: (r, i) => i < 0 ? {} : { benim: benim(r) },
      // Maç sürerken gelen sıraya girer. Telefonu kapanan aynı adla yerine döner
      katil(r, T, simdi, ad, b) { const ayni = (x, y) => x.toLocaleLowerCase('tr') === y.toLocaleLowerCase('tr'), i = ad ? r.kisi.findIndex(k => !k.bot && ayni(k.ad, ad)) : -1; if (i >= 0 && !r.kisi[i].ev && (r.kisi[i].gitti || simdi - (r.gor[i] || 0) > KOPUK)) { const k = r.kisi[i]; k.gitti = 0; if (!T.sr.includes(k.no)) T.sr.push(k.no); tazeSonra(r, T); return i; } sart(r.kisi.length < EN, 'Masa dolu'); adKontrol(r, ad); const n = r.kisi.push(yeniKisi(r, ad, { ...(Number.isInteger(b.piyon) ? { piyon: b.piyon } : {}), pul: pulVer(r, b.pul) })) - 1; tazeSonra(r, T); return n; },
      bosMu: r => r.durum !== 'oyun'
    };
  }
  g.OYUN_SUNUCU = Object.assign(g.OYUN_SUNUCU || {}, { tavla: kur }); void SEV;
})(globalThis);
