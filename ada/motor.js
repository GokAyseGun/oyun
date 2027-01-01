// Uzak Ada'nın ortak motoru: altıgen geometri, haritalar, yapı kuralları, en uzun yol. Telefon, TV ve sunucu aynı dosyayı kullanır.
// Harita H: [q, r, arazi, sayı]. Arazi: o orman, t tepe, y otlak, b tarla, d dağ, c çorak, a altın, s deniz, x sis. Kaynak sırası: odun, tuğla, yün, buğday, demir.
// Köşe ve kenar numaraları haritadan hep aynı sırayla çıkar, yayında yalnız H dolaşır. Ek paketler MOD içinde durur; yeni paket buraya bir satır ve sunucuda kendi kurallarıdır.
(function (g) {
  'use strict';
  const KAY = ['Odun', 'Tuğla', 'Yün', 'Buğday', 'Demir'], AR = 'otybd', ARAD = { o: 'Orman', t: 'Tepe', y: 'Otlak', b: 'Tarla', d: 'Dağ', c: 'Çorak', a: 'Altın arazisi', s: 'Deniz', x: 'Sis' }, W3 = Math.sqrt(3), K = Math.cos(38 * Math.PI / 180);
  const BEDEL = { yol: [1, 1, 0, 0, 0], yer: [1, 1, 1, 1, 0], seh: [0, 0, 0, 2, 3], kart: [0, 0, 1, 1, 1], gemi: [1, 0, 1, 0, 0], onar: [1, 1, 0, 0, 0] }, PARCA = { yol: 15, yer: 5, seh: 4, gemi: 15 };
  const KART = { s: { ad: 'Muhafız', ne: 'Haydudu taşı ve bir rakipten rastgele kaynak al' }, y: { ad: 'Yol ekibi', ne: '2 yolu bedava kur' }, b: { ad: 'Dolu ambar', ne: 'Bankadan istediğin 2 kaynağı al' }, t: { ad: 'Toptancı', ne: 'Bir kaynak seç, herkes elindekilerin tamamını sana versin' }, p: { ad: 'Anıt', ne: '1 puan. Kazandığında açılır' } }, PUANAD = ['Çeşme', 'Saat kulesi', 'Han', 'Rasathane', 'Taş köprü'];
  const OLAYLAR = { '': ['Sakin gün', 'Olay yok, üretim sürer'], r: ['Haydut baskını', '7’den fazla kartı olan yarısını bırakır, haydut taşınır'], e: ['Kuraklık', 'Bu tur şehirler de yalnız 1 kaynak verir'], d: ['Heyelan', 'Herkesin 1 yolu hasar görür, onarana kadar oradan ilerlenmez'], k: ['İmece', 'Herkes solundakine 1 kaynak verir'], u: ['Ok yarışı', 'En çok muhafızı olan bankadan 1 kaynak seçer'], i: ['Yol vergisi', 'En uzun yolun sahibi bir rakipten 1 kaynak alır'], s: ['Dolu limanlar', 'En çok limanı olan bankadan 1 kaynak seçer'], h: ['Haydut saklandı', 'Haydut çorak araziye döner'], y: ['Ada sofrası', 'Önde giden, geridekilerden birine 1 kaynak verir'], c: ['Gece nöbeti', 'En çok muhafızı olan bir rakipten 1 kaynak alır'], b: ['Hasat şenliği', 'Herkes bankadan 1 kaynak seçer'] };
  const RENK = [['Bordo', '#87393D', '#F7E9C9'], ['Çivit', '#466284', '#F7EFDC'], ['Kemik', '#CDBF9B', '#22170E'], ['Kehribar', '#B78342', '#1E1308'], ['Zeytin', '#62733E', '#F7F0D8'], ['Mürdüm', '#775A80', '#F8ECEF']];
  const YN = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]], pip = n => n ? 6 - Math.abs(7 - n) : 0;

  /* ---------- geometri ---------- */
  const ON = new Map();
  function geo(H) {
    const an = H.map(h => h[0] + ',' + h[1]).join(' '); if (ON.has(an)) return ON.get(an);
    const V = [], E = [], vk = new Map(), ek = new Map(), HV = [], HE = [], ix = new Map(); H.forEach((h, i) => ix.set(h[0] + ',' + h[1], i));
    H.forEach((h, i) => {
      const cx = W3 * (h[0] + h[1] / 2), cy = 1.5 * h[1], L = [], M = []; for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3, x = cx + Math.cos(a), y = cy + Math.sin(a), s = Math.round(x * 50) + ',' + Math.round(y * 50); let v = vk.get(s); if (v === undefined) { v = V.length; vk.set(s, v); V.push({ x, y, h: [], k: [], e: [] }); } V[v].h.push(i); L.push(v); }
      for (let k = 0; k < 6; k++) { const a = L[k], b = L[(k + 1) % 6], s = Math.min(a, b) + ',' + Math.max(a, b); let e = ek.get(s); if (e === undefined) { e = E.length; ek.set(s, e); E.push({ a: Math.min(a, b), b: Math.max(a, b), h: [] }); V[a].e.push(e); V[b].e.push(e); V[a].k.push(b); V[b].k.push(a); } E[e].h.push(i); M.push(e); } HV.push(L); HE.push(M);
    });
    const C = H.map(h => [W3 * (h[0] + h[1] / 2), 1.5 * h[1]]), KM = H.map(h => YN.map(d => ix.get((h[0] + d[0]) + ',' + (h[1] + d[1]))).filter(x => x !== undefined)), S = { x0: Math.min(...C.map(c => c[0])) - W3 / 2, x1: Math.max(...C.map(c => c[0])) + W3 / 2, y0: Math.min(...C.map(c => c[1])) - 1, y1: Math.max(...C.map(c => c[1])) + 1 };
    const G = { V, E, HV, HE, C, KM, S }; if (ON.size > 12) ON.clear(); ON.set(an, G); return G;
  }
  const kara = t => t !== 's' && t !== 'x', uret = t => AR.includes(t) || t === 'a';
  const karaK = (B, e) => geo(B.H).E[e].h.some(i => kara(B.H[i][2])), denizK = (B, e) => geo(B.H).E[e].h.some(i => B.H[i][2] === 's'), karaV = (B, v) => geo(B.H).V[v].h.some(i => kara(B.H[i][2]));

  /* ---------- haritalar ---------- */
// Sayılar zar sıklığına göre dengeli, her oyunda karışık dağıtılır
  const SAYI = n => { const L = [], T = [6, 8, 5, 9, 4, 10, 3, 11]; while (L.length < n - 2) L.push(T[L.length % 8]); return L.concat([2, 12]); };
  const tek = (s, n) => s.repeat(n), cok = o => Object.keys(o).map(k => tek(k, o[k])).join('').split('');
  // Satır satır çizilen haritalar (tek satırlar yarım kayık). m ana ada, 1-6 öteki adalar, s deniz, f sis, c çorak kuşağı, boşluk yok
  const CIZ = {
    yeni4: ['ssssssss..', 'ssmmmss11s', 'ssmmmmssss', 'smmmmmss2s', 'ssmmmmss2s', 'ssmmmsssss', 'sssssss33s', 'ss44ssssss', 'ssssss....'],
    yeni6: ['.sssssssssss', 'ssmmmsss11ss', 'ssmmmmsss1ss', 'smmmmmssssss', 'smmmmmmss22s', 'smmmmmssssss', 'ssmmmmsss33s', 'ssmmmssss3ss', 'ssssssssssss', 'sss444ssssss', '.ssssss.....'],
    dort4: ['.ssssssss', 's11ss22ss', 's111s222s', 's1ssss2ss', 'sssssssss', 's33ss44ss', 's333ss44s', 's3ssss4ss', '.sssssss.'],
    dort6: ['.ssssssssssss', 's11ss22ss33ss', 's111s222s333s', 's1ssss2sss3ss', 'sssssssssssss', 's44ss55ss66ss', 's444s55ss66ss', 's4ssss5sss6ss', '.sssssssssss.'],
    sis4: ['.sssssssss', 'smmsfffsss', 'smmsfffs1s', 'smmsffssss', 'smmmsffsss', 'smmsffs2ss', 'smmsfffsss', 'smmsfffss.', '.ssssssss.'],
    sis6: ['.sssssssssss', 'smmmsfffs1ss', 'smmmsffffsss', 'smmmsfffs1ss', 'smmmmsffffss', 'smmmsfffs2ss', 'smmmsffffsss', 'smmmsfffs2ss', '.ssssssssss.'],
    col4: ['.ssssssss.', 'smmmmc55ss', 'smmmmc5sss', 'smmmc5ss1s', 'smmmsssss.', 'smmsss22ss', 'ssssss2ss.', '.s33sssss.'],
    col6: ['.ssssssssss.', 'smmmmmc555ss', 'smmmmmc55s1s', 'smmmmc55ss1s', 'smmmmmc5ssss', 'smmmmsssss2s', 'smmmsss44s2s', 'sssssss4ssss', '.s333sssss..']
  };
  const SENARYO = {
    yeni: { ad: 'Karşı Kıyı', hd: 14, oz: 2, ne: 'Herkes ana adada başlar. Gemiyle küçük adalara ilk yerleşen kişi her yeni ada için 2 puan fazla alır.', a4: { o: 1, t: 1, y: 1, b: 1, d: 2, a: 2 }, n4: [2, 3, 4, 5, 8, 9, 10, 11], a6: { o: 2, t: 1, y: 2, b: 1, d: 2, a: 3 }, n6: [2, 3, 4, 4, 5, 6, 8, 9, 9, 10, 10, 11, 12] },
    dort: { ad: 'Takımadalar', hd: 13, oz: 2, ne: 'Nereden istersen başla. Başladığın adalar evindir, her yabancı adadaki ilk yerleşimin 2 puan fazla verir.', a4: { c: 2, o: 4, t: 4, y: 5, b: 4, d: 4 }, n4: [2, 3, 3, 4, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 9, 10, 10, 10, 11, 11, 12] },
    sis: { ad: 'Sisin Ardı', hd: 12, oz: 0, ne: 'Herkes batıdaki adada başlar. Yolun ya da gemin sise değince altındaki arazi açılır; kara çıkarsa o araziden 1 kaynak alırsın.' },
    col: { ad: 'Çorak Geçit', hd: 14, oz: 2, ne: 'Herkes büyük adanın geniş yanında başlar. Çorak toprağın ötesi ve küçük adalar yabancı topraktır, her birindeki ilk yerleşimin 2 puan fazla verir.' }
  };
  const MOD = {
    ana: { ad: 'Ana oyun', ne: 'Yol, yerleşim, şehir, takas ve haydut', hd: 10 },
    deniz: { ad: 'Açık Deniz', ne: 'Gemi, korsan, altın arazisi ve keşfedilecek adalar' },
    sehir: { ad: 'Kaleler', ne: 'Şehir geliştirme, atölyeler, kale muhafızları ve dışarıdan gelen akınlar', yakin: 1 },
    tuccar: { ad: 'Yollar ve Pazarlar', ne: 'Balıkçılık, köprüler, kervanlar ve taşımacılık', yakin: 1 },
    kasif: { ad: 'Kayıp Kıyılar', ne: 'Haritası olmayan denizlere açılma, mürettebat ve görevler', yakin: 1 }
  };
  function harita(A, n, rs) {
    const kar = L => { for (let i = L.length - 1; i > 0; i--) { const j = rs(i + 1); [L[i], L[j]] = [L[j], L[i]]; } return L; }, bk = n > 4;
    for (let dn = 0; ; dn++) { const B = A.mod === 'deniz' ? denizH(A, bk, kar, rs) : anaH(A, bk, kar, rs); if (B && (dn > 400 || kirmiziUzak(B))) return B; }
  }
  const kirmiziUzak = B => { const G = geo(B.H); return B.H.every((h, i) => h[3] !== 6 && h[3] !== 8 || G.KM[i].every(j => B.H[j][3] !== 6 && B.H[j][3] !== 8)); };
  // Yan yana düşen 6 ve 8'ler başka arazinin sayısıyla yer değiştirir
  function ayir(B, L, rs) { const G = geo(B.H), kz = n => n === 6 || n === 8, kt = i => kz(B.H[i][3]) && G.KM[i].some(j => kz(B.H[j][3])), N = L.filter(i => B.H[i][3]); for (let n = 0; n < 400; n++) { const i = N.find(kt); if (i === undefined) return; const j = N[rs(N.length)]; if (kz(B.H[j][3])) continue; const t = B.H[i][3]; B.H[i][3] = B.H[j][3]; B.H[j][3] = t; if (kt(j)) { B.H[j][3] = B.H[i][3]; B.H[i][3] = t; } } }
  function denizEkle(H) { const v = new Set(H.map(h => h[0] + ',' + h[1])), L = []; H.slice().forEach(h => YN.forEach(d => { const q = h[0] + d[0], r = h[1] + d[1], s = q + ',' + r; if (!v.has(s)) { v.add(s); L.push([q, r, 's', 0]); } })); return H.concat(L); }
  // Kıyı kenarları adanın çevresinde sırayla
  function kiyi(B, ic) { const G = geo(B.H), L = []; G.E.forEach((e, i) => { const k = e.h.filter(j => kara(B.H[j][2]) && (!ic || ic.has(j))), d = e.h.filter(j => B.H[j][2] === 's'); if (k.length === 1 && d.length === 1) L.push(i); }); return L; }
  function limanDiz(B, T, kar, rs, ic) {
    // Her yeni liman ötekilerden en uzak kıyıya; hiçbir köşe iki limana değmez
    const G = geo(B.H), P = kiyi(B, ic), L = [], o = e => { const d = G.E[e]; return [(G.V[d.a].x + G.V[d.b].x) / 2, (G.V[d.a].y + G.V[d.b].y) / 2]; }, dolu = new Set(); let e = P[rs(P.length)];
    while (e !== undefined && L.length < T.length) { L.push(e); dolu.add(G.E[e].a); dolu.add(G.E[e].b); let en = -1; e = undefined; P.forEach(f => { if (dolu.has(G.E[f].a) || dolu.has(G.E[f].b)) return; const c = o(f), m = Math.min(...L.map(q => { const k = o(q); return Math.hypot(c[0] - k[0], c[1] - k[1]); })); if (m > en) { en = m; e = f; } }); }
    const Q = kar(T.slice()); return L.map((x, i) => [x, Q[i]]);
  }
  function sayiKoy(B, L, kar, rs) { const U = L.filter(i => uret(B.H[i][2])), Q = kar(SAYI(U.length)); U.forEach((i, n) => { B.H[i][3] = Q[n]; }); ayir(B, L, rs); }
  function anaH(A, bk, kar, rs) {
    const RW = bk ? [3, 4, 5, 6, 5, 4, 3] : [3, 4, 5, 4, 3], or = (RW.length - 1) / 2; let H = []; RW.forEach((n, i) => { const r = i - or, q0 = -or - (r < 0 ? r : 0); for (let k = 0; k < n; k++) H.push([q0 + k, r, 'c', 0]); });
    if (bk) { H = []; RW.forEach((n, i) => { const r = i - 3, x0 = -(n - 1) / 2; for (let k = 0; k < n; k++) H.push([Math.round(x0 + k - r / 2 + .5), r, 'c', 0]); }); }
    const ka = H.length; H = denizEkle(H); const B = { H, L: [], hr: -1, ko: -1, hd: 10 };
    const T = kar(bk ? cok({ o: 6, y: 6, b: 6, t: 5, d: 5, c: 2 }) : cok({ o: 4, y: 4, b: 4, t: 3, d: 3, c: 1 })), I = []; for (let i = 0; i < ka; i++) { H[i][2] = T[i]; I.push(i); } sayiKoy(B, I, kar, rs);
    B.hr = H.findIndex(h => h[2] === 'c'); B.L = limanDiz(B, bk ? [0, 1, 2, 2, 3, 4, 5, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5], kar, rs);
    return B;
  }
  function denizH(A, bk, kar, rs) {
    const ad = SENARYO[A.sn2] ? A.sn2 : 'yeni', S = SENARYO[ad], CZ = CIZ[ad + (bk ? 6 : 4)], H = [], BL = []; CZ.forEach((s, r) => { for (let c = 0; c < s.length; c++) { const h = s[c]; if (h === '.') continue; H.push([c - ((r - (r & 1)) / 2), r, h === 's' ? 's' : h === 'f' ? 'x' : 'c', 0]); BL.push(h); } });
    const B = { H, L: [], hr: -1, ko: -1, hd: S.hd, sn: ad, bo: BL.map(h => h === 'm' ? 1 : h >= '1' && h <= '9' ? +h + 1 : 0) }, sec = f => H.map((h, i) => i).filter(i => f(BL[i])), koy = (L, T) => { kar(T); L.forEach((i, n) => { H[i][2] = T[n] || 'y'; }); }, sayi = (L, N) => { const Q = kar(N.slice()); let n = 0; L.forEach(i => { if (uret(H[i][2])) H[i][3] = Q[n++ % Q.length]; }); ayir(B, L, rs); }, ada = h => h >= '1' && h <= '9';
    // Araziler ve sayılar: gereken kadar kaynak dengeli dağıtılır
    const denge = (n, ek) => { const T = cok(ek || {}), R = ['y', 'o', 'b', 't', 'd']; for (let i = 0; T.length < n; i++) T.push(R[i % 5]); return T; }, NU = [5, 9, 4, 10, 6, 8, 3, 11, 5, 9, 4, 10, 8, 6, 3, 11, 2, 12], sy = n => { const L = []; while (L.length < n) L.push(NU[L.length % NU.length]); return L; };
    if (ad === 'yeni') {
      const M = sec(h => h === 'm'), I = sec(ada); koy(M, bk ? cok({ o: 6, y: 6, b: 6, t: 5, d: 5, c: 2 }) : cok({ o: 4, y: 4, b: 4, t: 3, d: 3, c: 1 })); sayiKoy(B, M, kar, rs); koy(I, bk ? cok(S.a6).slice(0, I.length) : cok(S.a4)); sayi(I, bk ? S.n6 : S.n4); I.forEach(i => { if (H[i][2] === 'a' && (H[i][3] === 6 || H[i][3] === 8)) H[i][3] = 9; }); B.L = limanDiz(B, bk ? [0, 1, 2, 2, 3, 4, 5, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5], kar, rs, new Set(M));
    } else if (ad === 'dort') {
      const I = sec(ada); koy(I, bk ? denge(I.length, { c: 2 }) : cok(S.a4)); sayi(I, bk ? sy(I.length) : S.n4); B.L = limanDiz(B, bk ? [0, 1, 2, 3, 4, 2, 5, 5, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5, 5], kar, rs); B.hd = bk ? 13 : S.hd;
    } else if (ad === 'sis') {
      const M = sec(h => h === 'm'), I = sec(ada), F = sec(h => h === 'f'); koy(M, denge(M.length)); I.forEach(i => { H[i][2] = 'a'; }); sayi(M, bk ? sy(M.length) : [2, 3, 3, 4, 4, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11]); I.forEach((i, n) => { H[i][3] = [11, 12, 10, 3][n % 4]; }); const ds = Math.round(F.length / 2); B.gz = kar(tek('s', ds).split('').concat(denge(F.length - ds, { c: 1 }))); B.gs = kar(bk ? [3, 4, 4, 5, 5, 6, 8, 9, 9, 10, 10, 11, 12, 2] : [3, 4, 5, 5, 6, 8, 9, 10]); B.L = limanDiz(B, bk ? [0, 1, 2, 3, 4, 2, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5], kar, rs, new Set(M));
    } else {
      const M = sec(h => h === 'm'), I = sec(ada); koy(M, denge(M.length)); koy(I, denge(I.length, { a: bk ? 3 : 2 })); sayi(M.concat(I), sy(M.length + I.length)); I.forEach(i => { if (H[i][2] === 'a' && (H[i][3] === 6 || H[i][3] === 8)) { const j = M.find(k => H[k][3] === 9 || H[k][3] === 4); if (j !== undefined) { const t = H[j][3]; H[j][3] = H[i][3]; H[i][3] = t; } } }); B.L = limanDiz(B, bk ? [0, 1, 2, 3, 4, 2, 5, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5], kar, rs, new Set(M));
    }
    const cl = sec(h => 1).filter(i => H[i][2] === 'c'); B.hr = cl.length ? cl[0] : H.findIndex(h => h[3] === 12); if (B.hr < 0) B.hr = H.findIndex(h => h[2] === 'a'); const G = geo(H), dz = H.map((h, i) => i).filter(i => H[i][2] === 's' && G.KM[i].length === 6 && G.KM[i].every(j => H[j][2] === 's')); B.ko = dz.length ? dz[rs(dz.length)] : H.findIndex((h, i) => h[2] === 's' && G.KM[i].length < 5); return B;
  }

  /* ---------- durum: Y yapılar { köşe: [taraf, 1|2] }, Yo yollar { kenar: [taraf, 0 yol | 1 gemi, tur] } ---------- */
  const tip = (S, e) => S.Yo[e] && S.Yo[e][1], liman = (S, s) => { const G = geo(S.B.H), L = new Set(); S.B.L.forEach(([e, t]) => { const d = G.E[e]; if ([d.a, d.b].some(v => S.Y[v] && S.Y[v][0] === s)) L.add(t); }); return L; };
  const oran = (S, s, k) => { const L = liman(S, s); return L.has(k) ? 2 : L.has(5) ? 3 : 4; }, limanP = (S, s) => { const G = geo(S.B.H); let t = 0; S.B.L.forEach(([e]) => [G.E[e].a, G.E[e].b].forEach(v => { if (S.Y[v] && S.Y[v][0] === s) t += S.Y[v][1]; })); return t; };
  const bosK = (S, v) => { const V = geo(S.B.H).V[v]; return !S.Y[v] && karaV(S.B, v) && V.k.every(k => !S.Y[k]); };
  // Kuruluşta yerleşilebilen köşeler: ana ada varsa yalnız orada
  const kurK = (S, v) => { if (!bosK(S, v)) return false; const V = geo(S.B.H).V[v]; if (!S.B.bo || S.B.sn === 'dort') return V.h.some(i => uret(S.B.H[i][2])); return V.h.some(i => S.B.bo[i] === 1) && V.h.every(i => S.B.bo[i] < 2); };
  const yerK = (S, s, v) => bosK(S, v) && geo(S.B.H).V[v].e.some(e => S.Yo[e] && S.Yo[e][0] === s) && !geo(S.B.H).V[v].e.some(e => S.hs && S.hs[e]);
  // Kenara yol (t 0) ya da gemi (t 1) konabilir mi. Yol yola, gemi gemiye bağlanır; ikisi yalnız kendi yerleşiminde buluşur
  function yolK(S, s, e, t, bos) {
    const B = S.B, G = geo(B.H), E = G.E[e]; if (!E || S.Yo[e]) return false; if (t ? !E.h.some(i => B.H[i][2] === 's' || B.H[i][2] === 'x') || !E.h.some(i => B.H[i][2] === 's') && E.h.some(i => kara(B.H[i][2])) : !E.h.some(i => kara(B.H[i][2]))) return false; if (t && B.ko >= 0 && E.h.includes(B.ko)) return false;
    return [E.a, E.b].some(v => { const y = S.Y[v]; if (y) return y[0] === s; return G.V[v].e.some(f => f !== e && f !== bos && S.Yo[f] && S.Yo[f][0] === s && S.Yo[f][1] === t && !(S.hs && S.hs[f])); });
  }
  // Taşınabilir gemi: bir ucu açık, bu tur kurulmamış, korsanın yanında değil
  const gemiAcik = (S, s, e, tn) => { const q = S.Yo[e], G = geo(S.B.H); if (!q || q[0] !== s || !q[1] || q[2] === tn || S.B.ko >= 0 && G.E[e].h.includes(S.B.ko)) return false; return [G.E[e].a, G.E[e].b].some(v => !(S.Y[v] && S.Y[v][0] === s) && !G.V[v].e.some(f => f !== e && S.Yo[f] && S.Yo[f][0] === s && S.Yo[f][1])); };
  function uzun(S, s) {
    const G = geo(S.B.H), L = Object.keys(S.Yo).map(Number).filter(e => S.Yo[e][0] === s), kl = new Set(); let en = 0; const git = (v, t, n) => { if (n > en) en = n; const y = S.Y[v]; if (n && y && y[0] !== s) return; G.V[v].e.forEach(e => { if (kl.has(e) || !S.Yo[e] || S.Yo[e][0] !== s) return; if (t >= 0 && S.Yo[e][1] !== t && !(y && y[0] === s)) return; kl.add(e); git(G.E[e].a === v ? G.E[e].b : G.E[e].a, S.Yo[e][1], n + 1); kl.delete(e); }); };
    const uc = new Set(); L.forEach(e => { uc.add(G.E[e].a); uc.add(G.E[e].b); }); uc.forEach(v => git(v, -1, 0)); return en;
  }
  const say = (S, s, n) => n === 'yol' || n === 'gemi' ? Object.keys(S.Yo).filter(e => S.Yo[e][0] === s && S.Yo[e][1] === (n === 'gemi' ? 1 : 0)).length : Object.keys(S.Y).filter(v => S.Y[v][0] === s && S.Y[v][1] === (n === 'seh' ? 2 : 1)).length;
  // Açık puan: yapılar, ödüller, ada puanı. Puan kartları ayrıca eklenir
  const puan = (S, s) => { let t = S.X[s].oz || 0; Object.keys(S.Y).forEach(v => { if (S.Y[v][0] === s) t += S.Y[v][1]; }); if (S.uz === s) t += 2; if (S.or === s) t += 2; if (S.lu === s) t += 2; return t; };
  const yeter = (el, b) => b.every((n, i) => el[i] >= n), top = L => L.reduce((a, b) => a + b, 0);
  g.ADA = { KAY, AR, ARAD, K, W3, BEDEL, PARCA, KART, PUANAD, MOD, SENARYO, CIZ, OLAYLAR, RENK, pip, geo, kara, uret, harita, liman, limanP, oran, bosK, kurK, yerK, yolK, gemiAcik, uzun, say, puan, yeter, top, karaK, denizK, karaV, kirmiziUzak };
})(typeof globalThis !== 'undefined' ? globalThis : window);
