// Üretilen dosya, kaynakları tv/yap.js içinde. Elle değiştirme: node tv/yap.js
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
(function (g) {
    'use strict';
    var KAY = ['Odun', 'Tuğla', 'Yün', 'Buğday', 'Demir'], AR = 'otybd', ARAD = { o: 'Orman', t: 'Tepe', y: 'Otlak', b: 'Tarla', d: 'Dağ', c: 'Çorak', a: 'Altın arazisi', s: 'Deniz', x: 'Sis' }, W3 = Math.sqrt(3), K = Math.cos(38 * Math.PI / 180);
    var BEDEL = { yol: [1, 1, 0, 0, 0], yer: [1, 1, 1, 1, 0], seh: [0, 0, 0, 2, 3], kart: [0, 0, 1, 1, 1], gemi: [1, 0, 1, 0, 0], onar: [1, 1, 0, 0, 0] }, PARCA = { yol: 15, yer: 5, seh: 4, gemi: 15 };
    var KART = { s: { ad: 'Muhafız', ne: 'Haydudu taşı ve bir rakipten rastgele kaynak al' }, y: { ad: 'Yol ekibi', ne: '2 yolu bedava kur' }, b: { ad: 'Dolu ambar', ne: 'Bankadan istediğin 2 kaynağı al' }, t: { ad: 'Toptancı', ne: 'Bir kaynak seç, herkes elindekilerin tamamını sana versin' }, p: { ad: 'Anıt', ne: '1 puan. Kazandığında açılır' } }, PUANAD = ['Çeşme', 'Saat kulesi', 'Han', 'Rasathane', 'Taş köprü'];
    var OLAYLAR = { '': ['Sakin gün', 'Olay yok, üretim sürer'], r: ['Haydut baskını', '7’den fazla kartı olan yarısını bırakır, haydut taşınır'], e: ['Kuraklık', 'Bu tur şehirler de yalnız 1 kaynak verir'], d: ['Heyelan', 'Herkesin 1 yolu hasar görür, onarana kadar oradan ilerlenmez'], k: ['İmece', 'Herkes solundakine 1 kaynak verir'], u: ['Ok yarışı', 'En çok muhafızı olan bankadan 1 kaynak seçer'], i: ['Yol vergisi', 'En uzun yolun sahibi bir rakipten 1 kaynak alır'], s: ['Dolu limanlar', 'En çok limanı olan bankadan 1 kaynak seçer'], h: ['Haydut saklandı', 'Haydut çorak araziye döner'], y: ['Ada sofrası', 'Önde giden, geridekilerden birine 1 kaynak verir'], c: ['Gece nöbeti', 'En çok muhafızı olan bir rakipten 1 kaynak alır'], b: ['Hasat şenliği', 'Herkes bankadan 1 kaynak seçer'] };
    var RENK = [['Bordo', '#87393D', '#F7E9C9'], ['Çivit', '#466284', '#F7EFDC'], ['Kemik', '#CDBF9B', '#22170E'], ['Kehribar', '#B78342', '#1E1308'], ['Zeytin', '#62733E', '#F7F0D8'], ['Mürdüm', '#775A80', '#F8ECEF']];
    var YN = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]], pip = function (n) { return n ? 6 - Math.abs(7 - n) : 0; };
    var ON = new Map();
    function geo(H) {
        var an = H.map(function (h) { return h[0] + ',' + h[1]; }).join(' ');
        if (ON.has(an))
            return ON.get(an);
        var V = [], E = [], vk = new Map(), ek = new Map(), HV = [], HE = [], ix = new Map();
        H.forEach(function (h, i) { return ix.set(h[0] + ',' + h[1], i); });
        H.forEach(function (h, i) {
            var cx = W3 * (h[0] + h[1] / 2), cy = 1.5 * h[1], L = [], M = [];
            for (var k = 0; k < 6; k++) {
                var a = Math.PI / 6 + k * Math.PI / 3, x = cx + Math.cos(a), y = cy + Math.sin(a), s = Math.round(x * 50) + ',' + Math.round(y * 50);
                var v = vk.get(s);
                if (v === undefined) {
                    v = V.length;
                    vk.set(s, v);
                    V.push({ x: x, y: y, h: [], k: [], e: [] });
                }
                V[v].h.push(i);
                L.push(v);
            }
            for (var k = 0; k < 6; k++) {
                var a = L[k], b = L[(k + 1) % 6], s = Math.min(a, b) + ',' + Math.max(a, b);
                var e = ek.get(s);
                if (e === undefined) {
                    e = E.length;
                    ek.set(s, e);
                    E.push({ a: Math.min(a, b), b: Math.max(a, b), h: [] });
                    V[a].e.push(e);
                    V[b].e.push(e);
                    V[a].k.push(b);
                    V[b].k.push(a);
                }
                E[e].h.push(i);
                M.push(e);
            }
            HV.push(L);
            HE.push(M);
        });
        var C = H.map(function (h) { return [W3 * (h[0] + h[1] / 2), 1.5 * h[1]]; }), KM = H.map(function (h) { return YN.map(function (d) { return ix.get((h[0] + d[0]) + ',' + (h[1] + d[1])); }).filter(function (x) { return x !== undefined; }); }), S = { x0: Math.min.apply(Math, __spreadArray([], __read(C.map(function (c) { return c[0]; })), false)) - W3 / 2, x1: Math.max.apply(Math, __spreadArray([], __read(C.map(function (c) { return c[0]; })), false)) + W3 / 2, y0: Math.min.apply(Math, __spreadArray([], __read(C.map(function (c) { return c[1]; })), false)) - 1, y1: Math.max.apply(Math, __spreadArray([], __read(C.map(function (c) { return c[1]; })), false)) + 1 };
        var G = { V: V, E: E, HV: HV, HE: HE, C: C, KM: KM, S: S };
        if (ON.size > 12)
            ON.clear();
        ON.set(an, G);
        return G;
    }
    var kara = function (t) { return t !== 's' && t !== 'x'; }, uret = function (t) { return AR.includes(t) || t === 'a'; };
    var karaK = function (B, e) { return geo(B.H).E[e].h.some(function (i) { return kara(B.H[i][2]); }); }, denizK = function (B, e) { return geo(B.H).E[e].h.some(function (i) { return B.H[i][2] === 's'; }); }, karaV = function (B, v) { return geo(B.H).V[v].h.some(function (i) { return kara(B.H[i][2]); }); };
    var SAYI = function (n) { var L = [], T = [6, 8, 5, 9, 4, 10, 3, 11]; while (L.length < n - 2)
        L.push(T[L.length % 8]); return L.concat([2, 12]); };
    var tek = function (s, n) { return s.repeat(n); }, cok = function (o) { return Object.keys(o).map(function (k) { return tek(k, o[k]); }).join('').split(''); };
    var CIZ = {
        yeni4: ['ssssssss..', 'ssmmmss11s', 'ssmmmmssss', 'smmmmmss2s', 'ssmmmmss2s', 'ssmmmsssss', 'sssssss33s', 'ss44ssssss', 'ssssss....'],
        yeni6: ['.sssssssssss', 'ssmmmsss11ss', 'ssmmmmsss1ss', 'smmmmmssssss', 'smmmmmmss22s', 'smmmmmssssss', 'ssmmmmsss33s', 'ssmmmssss3ss', 'ssssssssssss', 'sss444ssssss', '.ssssss.....'],
        dort4: ['.ssssssss', 's11ss22ss', 's111s222s', 's1ssss2ss', 'sssssssss', 's33ss44ss', 's333ss44s', 's3ssss4ss', '.sssssss.'],
        dort6: ['.ssssssssssss', 's11ss22ss33ss', 's111s222s333s', 's1ssss2sss3ss', 'sssssssssssss', 's44ss55ss66ss', 's444s55ss66ss', 's4ssss5sss6ss', '.sssssssssss.'],
        sis4: ['.sssssssss', 'smmsfffsss', 'smmsfffs1s', 'smmsffssss', 'smmmsffsss', 'smmsffs2ss', 'smmsfffsss', 'smmsfffss.', '.ssssssss.'],
        sis6: ['.sssssssssss', 'smmmsfffs1ss', 'smmmsffffsss', 'smmmsfffs1ss', 'smmmmsffffss', 'smmmsfffs2ss', 'smmmsffffsss', 'smmmsfffs2ss', '.ssssssssss.'],
        col4: ['.ssssssss.', 'smmmmc55ss', 'smmmmc5sss', 'smmmc5ss1s', 'smmmsssss.', 'smmsss22ss', 'ssssss2ss.', '.s33sssss.'],
        col6: ['.ssssssssss.', 'smmmmmc555ss', 'smmmmmc55s1s', 'smmmmc55ss1s', 'smmmmmc5ssss', 'smmmmsssss2s', 'smmmsss44s2s', 'sssssss4ssss', '.s333sssss..']
    };
    var SENARYO = {
        yeni: { ad: 'Karşı Kıyı', hd: 14, oz: 2, ne: 'Herkes ana adada başlar. Gemiyle küçük adalara ilk yerleşen kişi her yeni ada için 2 puan fazla alır.', a4: { o: 1, t: 1, y: 1, b: 1, d: 2, a: 2 }, n4: [2, 3, 4, 5, 8, 9, 10, 11], a6: { o: 2, t: 1, y: 2, b: 1, d: 2, a: 3 }, n6: [2, 3, 4, 4, 5, 6, 8, 9, 9, 10, 10, 11, 12] },
        dort: { ad: 'Takımadalar', hd: 13, oz: 2, ne: 'Nereden istersen başla. Başladığın adalar evindir, her yabancı adadaki ilk yerleşimin 2 puan fazla verir.', a4: { c: 2, o: 4, t: 4, y: 5, b: 4, d: 4 }, n4: [2, 3, 3, 4, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 9, 10, 10, 10, 11, 11, 12] },
        sis: { ad: 'Sisin Ardı', hd: 12, oz: 0, ne: 'Herkes batıdaki adada başlar. Yolun ya da gemin sise değince altındaki arazi açılır; kara çıkarsa o araziden 1 kaynak alırsın.' },
        col: { ad: 'Çorak Geçit', hd: 14, oz: 2, ne: 'Herkes büyük adanın geniş yanında başlar. Çorak toprağın ötesi ve küçük adalar yabancı topraktır, her birindeki ilk yerleşimin 2 puan fazla verir.' }
    };
    var MOD = {
        ana: { ad: 'Ana oyun', ne: 'Yol, yerleşim, şehir, takas ve haydut', hd: 10 },
        deniz: { ad: 'Açık Deniz', ne: 'Gemi, korsan, altın arazisi ve keşfedilecek adalar' },
        sehir: { ad: 'Kaleler', ne: 'Şehir geliştirme, atölyeler, kale muhafızları ve dışarıdan gelen akınlar', yakin: 1 },
        tuccar: { ad: 'Yollar ve Pazarlar', ne: 'Balıkçılık, köprüler, kervanlar ve taşımacılık', yakin: 1 },
        kasif: { ad: 'Kayıp Kıyılar', ne: 'Haritası olmayan denizlere açılma, mürettebat ve görevler', yakin: 1 }
    };
    function harita(A, n, rs) {
        var kar = function (L) {
            var _a;
            for (var i = L.length - 1; i > 0; i--) {
                var j = rs(i + 1);
                _a = __read([L[j], L[i]], 2), L[i] = _a[0], L[j] = _a[1];
            }
            return L;
        }, bk = n > 4;
        for (var dn = 0;; dn++) {
            var B = A.mod === 'deniz' ? denizH(A, bk, kar, rs) : anaH(A, bk, kar, rs);
            if (B && (dn > 400 || kirmiziUzak(B)))
                return B;
        }
    }
    var kirmiziUzak = function (B) { var G = geo(B.H); return B.H.every(function (h, i) { return h[3] !== 6 && h[3] !== 8 || G.KM[i].every(function (j) { return B.H[j][3] !== 6 && B.H[j][3] !== 8; }); }); };
    function ayir(B, L, rs) { var G = geo(B.H), kz = function (n) { return n === 6 || n === 8; }, kt = function (i) { return kz(B.H[i][3]) && G.KM[i].some(function (j) { return kz(B.H[j][3]); }); }, N = L.filter(function (i) { return B.H[i][3]; }); for (var n = 0; n < 400; n++) {
        var i = N.find(kt);
        if (i === undefined)
            return;
        var j = N[rs(N.length)];
        if (kz(B.H[j][3]))
            continue;
        var t = B.H[i][3];
        B.H[i][3] = B.H[j][3];
        B.H[j][3] = t;
        if (kt(j)) {
            B.H[j][3] = B.H[i][3];
            B.H[i][3] = t;
        }
    } }
    function denizEkle(H) { var v = new Set(H.map(function (h) { return h[0] + ',' + h[1]; })), L = []; H.slice().forEach(function (h) { return YN.forEach(function (d) { var q = h[0] + d[0], r = h[1] + d[1], s = q + ',' + r; if (!v.has(s)) {
        v.add(s);
        L.push([q, r, 's', 0]);
    } }); }); return H.concat(L); }
    function kiyi(B, ic) { var G = geo(B.H), L = []; G.E.forEach(function (e, i) { var k = e.h.filter(function (j) { return kara(B.H[j][2]) && (!ic || ic.has(j)); }), d = e.h.filter(function (j) { return B.H[j][2] === 's'; }); if (k.length === 1 && d.length === 1)
        L.push(i); }); return L; }
    function limanDiz(B, T, kar, rs, ic) {
        var G = geo(B.H), P = kiyi(B, ic), L = [], o = function (e) { var d = G.E[e]; return [(G.V[d.a].x + G.V[d.b].x) / 2, (G.V[d.a].y + G.V[d.b].y) / 2]; }, dolu = new Set();
        var e = P[rs(P.length)];
        var _loop_1 = function () {
            L.push(e);
            dolu.add(G.E[e].a);
            dolu.add(G.E[e].b);
            var en = -1;
            e = undefined;
            P.forEach(function (f) { if (dolu.has(G.E[f].a) || dolu.has(G.E[f].b))
                return; var c = o(f), m = Math.min.apply(Math, __spreadArray([], __read(L.map(function (q) { var k = o(q); return Math.hypot(c[0] - k[0], c[1] - k[1]); })), false)); if (m > en) {
                en = m;
                e = f;
            } });
        };
        while (e !== undefined && L.length < T.length) {
            _loop_1();
        }
        var Q = kar(T.slice());
        return L.map(function (x, i) { return [x, Q[i]]; });
    }
    function sayiKoy(B, L, kar, rs) { var U = L.filter(function (i) { return uret(B.H[i][2]); }), Q = kar(SAYI(U.length)); U.forEach(function (i, n) { B.H[i][3] = Q[n]; }); ayir(B, L, rs); }
    function anaH(A, bk, kar, rs) {
        var RW = bk ? [3, 4, 5, 6, 5, 4, 3] : [3, 4, 5, 4, 3], or = (RW.length - 1) / 2;
        var H = [];
        RW.forEach(function (n, i) { var r = i - or, q0 = -or - (r < 0 ? r : 0); for (var k = 0; k < n; k++)
            H.push([q0 + k, r, 'c', 0]); });
        if (bk) {
            H = [];
            RW.forEach(function (n, i) { var r = i - 3, x0 = -(n - 1) / 2; for (var k = 0; k < n; k++)
                H.push([Math.round(x0 + k - r / 2 + .5), r, 'c', 0]); });
        }
        var ka = H.length;
        H = denizEkle(H);
        var B = { H: H, L: [], hr: -1, ko: -1, hd: 10 };
        var T = kar(bk ? cok({ o: 6, y: 6, b: 6, t: 5, d: 5, c: 2 }) : cok({ o: 4, y: 4, b: 4, t: 3, d: 3, c: 1 })), I = [];
        for (var i = 0; i < ka; i++) {
            H[i][2] = T[i];
            I.push(i);
        }
        sayiKoy(B, I, kar, rs);
        B.hr = H.findIndex(function (h) { return h[2] === 'c'; });
        B.L = limanDiz(B, bk ? [0, 1, 2, 2, 3, 4, 5, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5], kar, rs);
        return B;
    }
    function denizH(A, bk, kar, rs) {
        var ad = SENARYO[A.sn2] ? A.sn2 : 'yeni', S = SENARYO[ad], CZ = CIZ[ad + (bk ? 6 : 4)], H = [], BL = [];
        CZ.forEach(function (s, r) { for (var c = 0; c < s.length; c++) {
            var h = s[c];
            if (h === '.')
                continue;
            H.push([c - ((r - (r & 1)) / 2), r, h === 's' ? 's' : h === 'f' ? 'x' : 'c', 0]);
            BL.push(h);
        } });
        var B = { H: H, L: [], hr: -1, ko: -1, hd: S.hd, sn: ad, bo: BL.map(function (h) { return h === 'm' ? 1 : h >= '1' && h <= '9' ? +h + 1 : 0; }) }, sec = function (f) { return H.map(function (h, i) { return i; }).filter(function (i) { return f(BL[i]); }); }, koy = function (L, T) { kar(T); L.forEach(function (i, n) { H[i][2] = T[n] || 'y'; }); }, sayi = function (L, N) { var Q = kar(N.slice()); var n = 0; L.forEach(function (i) { if (uret(H[i][2]))
            H[i][3] = Q[n++ % Q.length]; }); ayir(B, L, rs); }, ada = function (h) { return h >= '1' && h <= '9'; };
        var denge = function (n, ek) { var T = cok(ek || {}), R = ['y', 'o', 'b', 't', 'd']; for (var i = 0; T.length < n; i++)
            T.push(R[i % 5]); return T; }, NU = [5, 9, 4, 10, 6, 8, 3, 11, 5, 9, 4, 10, 8, 6, 3, 11, 2, 12], sy = function (n) { var L = []; while (L.length < n)
            L.push(NU[L.length % NU.length]); return L; };
        if (ad === 'yeni') {
            var M = sec(function (h) { return h === 'm'; }), I = sec(ada);
            koy(M, bk ? cok({ o: 6, y: 6, b: 6, t: 5, d: 5, c: 2 }) : cok({ o: 4, y: 4, b: 4, t: 3, d: 3, c: 1 }));
            sayiKoy(B, M, kar, rs);
            koy(I, bk ? cok(S.a6).slice(0, I.length) : cok(S.a4));
            sayi(I, bk ? S.n6 : S.n4);
            I.forEach(function (i) { if (H[i][2] === 'a' && (H[i][3] === 6 || H[i][3] === 8))
                H[i][3] = 9; });
            B.L = limanDiz(B, bk ? [0, 1, 2, 2, 3, 4, 5, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5], kar, rs, new Set(M));
        }
        else if (ad === 'dort') {
            var I = sec(ada);
            koy(I, bk ? denge(I.length, { c: 2 }) : cok(S.a4));
            sayi(I, bk ? sy(I.length) : S.n4);
            B.L = limanDiz(B, bk ? [0, 1, 2, 3, 4, 2, 5, 5, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5, 5], kar, rs);
            B.hd = bk ? 13 : S.hd;
        }
        else if (ad === 'sis') {
            var M = sec(function (h) { return h === 'm'; }), I = sec(ada), F = sec(function (h) { return h === 'f'; });
            koy(M, denge(M.length));
            I.forEach(function (i) { H[i][2] = 'a'; });
            sayi(M, bk ? sy(M.length) : [2, 3, 3, 4, 4, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11]);
            I.forEach(function (i, n) { H[i][3] = [11, 12, 10, 3][n % 4]; });
            var ds = Math.round(F.length / 2);
            B.gz = kar(tek('s', ds).split('').concat(denge(F.length - ds, { c: 1 })));
            B.gs = kar(bk ? [3, 4, 4, 5, 5, 6, 8, 9, 9, 10, 10, 11, 12, 2] : [3, 4, 5, 5, 6, 8, 9, 10]);
            B.L = limanDiz(B, bk ? [0, 1, 2, 3, 4, 2, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5], kar, rs, new Set(M));
        }
        else {
            var M_1 = sec(function (h) { return h === 'm'; }), I = sec(ada);
            koy(M_1, denge(M_1.length));
            koy(I, denge(I.length, { a: bk ? 3 : 2 }));
            sayi(M_1.concat(I), sy(M_1.length + I.length));
            I.forEach(function (i) { if (H[i][2] === 'a' && (H[i][3] === 6 || H[i][3] === 8)) {
                var j = M_1.find(function (k) { return H[k][3] === 9 || H[k][3] === 4; });
                if (j !== undefined) {
                    var t = H[j][3];
                    H[j][3] = H[i][3];
                    H[i][3] = t;
                }
            } });
            B.L = limanDiz(B, bk ? [0, 1, 2, 3, 4, 2, 5, 5, 5, 5, 5] : [0, 1, 2, 3, 4, 5, 5, 5, 5], kar, rs, new Set(M_1));
        }
        var cl = sec(function (h) { return 1; }).filter(function (i) { return H[i][2] === 'c'; });
        B.hr = cl.length ? cl[0] : H.findIndex(function (h) { return h[3] === 12; });
        if (B.hr < 0)
            B.hr = H.findIndex(function (h) { return h[2] === 'a'; });
        var G = geo(H), dz = H.map(function (h, i) { return i; }).filter(function (i) { return H[i][2] === 's' && G.KM[i].length === 6 && G.KM[i].every(function (j) { return H[j][2] === 's'; }); });
        B.ko = dz.length ? dz[rs(dz.length)] : H.findIndex(function (h, i) { return h[2] === 's' && G.KM[i].length < 5; });
        return B;
    }
    var tip = function (S, e) { return S.Yo[e] && S.Yo[e][1]; }, liman = function (S, s) { var G = geo(S.B.H), L = new Set(); S.B.L.forEach(function (_a) {
        var _b = __read(_a, 2), e = _b[0], t = _b[1];
        var d = G.E[e];
        if ([d.a, d.b].some(function (v) { return S.Y[v] && S.Y[v][0] === s; }))
            L.add(t);
    }); return L; };
    var oran = function (S, s, k) { var L = liman(S, s); return L.has(k) ? 2 : L.has(5) ? 3 : 4; }, limanP = function (S, s) { var G = geo(S.B.H); var t = 0; S.B.L.forEach(function (_a) {
        var _b = __read(_a, 1), e = _b[0];
        return [G.E[e].a, G.E[e].b].forEach(function (v) { if (S.Y[v] && S.Y[v][0] === s)
            t += S.Y[v][1]; });
    }); return t; };
    var bosK = function (S, v) { var V = geo(S.B.H).V[v]; return !S.Y[v] && karaV(S.B, v) && V.k.every(function (k) { return !S.Y[k]; }); };
    var kurK = function (S, v) { if (!bosK(S, v))
        return false; var V = geo(S.B.H).V[v]; if (!S.B.bo || S.B.sn === 'dort')
        return V.h.some(function (i) { return uret(S.B.H[i][2]); }); return V.h.some(function (i) { return S.B.bo[i] === 1; }) && V.h.every(function (i) { return S.B.bo[i] < 2; }); };
    var yerK = function (S, s, v) { return bosK(S, v) && geo(S.B.H).V[v].e.some(function (e) { return S.Yo[e] && S.Yo[e][0] === s; }) && !geo(S.B.H).V[v].e.some(function (e) { return S.hs && S.hs[e]; }); };
    function yolK(S, s, e, t, bos) {
        var B = S.B, G = geo(B.H), E = G.E[e];
        if (!E || S.Yo[e])
            return false;
        if (t ? !E.h.some(function (i) { return B.H[i][2] === 's' || B.H[i][2] === 'x'; }) || !E.h.some(function (i) { return B.H[i][2] === 's'; }) && E.h.some(function (i) { return kara(B.H[i][2]); }) : !E.h.some(function (i) { return kara(B.H[i][2]); }))
            return false;
        if (t && B.ko >= 0 && E.h.includes(B.ko))
            return false;
        return [E.a, E.b].some(function (v) { var y = S.Y[v]; if (y)
            return y[0] === s; return G.V[v].e.some(function (f) { return f !== e && f !== bos && S.Yo[f] && S.Yo[f][0] === s && S.Yo[f][1] === t && !(S.hs && S.hs[f]); }); });
    }
    var gemiAcik = function (S, s, e, tn) { var q = S.Yo[e], G = geo(S.B.H); if (!q || q[0] !== s || !q[1] || q[2] === tn || S.B.ko >= 0 && G.E[e].h.includes(S.B.ko))
        return false; return [G.E[e].a, G.E[e].b].some(function (v) { return !(S.Y[v] && S.Y[v][0] === s) && !G.V[v].e.some(function (f) { return f !== e && S.Yo[f] && S.Yo[f][0] === s && S.Yo[f][1]; }); }); };
    function uzun(S, s) {
        var G = geo(S.B.H), L = Object.keys(S.Yo).map(Number).filter(function (e) { return S.Yo[e][0] === s; }), kl = new Set();
        var en = 0;
        var git = function (v, t, n) { if (n > en)
            en = n; var y = S.Y[v]; if (n && y && y[0] !== s)
            return; G.V[v].e.forEach(function (e) { if (kl.has(e) || !S.Yo[e] || S.Yo[e][0] !== s)
            return; if (t >= 0 && S.Yo[e][1] !== t && !(y && y[0] === s))
            return; kl.add(e); git(G.E[e].a === v ? G.E[e].b : G.E[e].a, S.Yo[e][1], n + 1); kl.delete(e); }); };
        var uc = new Set();
        L.forEach(function (e) { uc.add(G.E[e].a); uc.add(G.E[e].b); });
        uc.forEach(function (v) { return git(v, -1, 0); });
        return en;
    }
    var say = function (S, s, n) { return n === 'yol' || n === 'gemi' ? Object.keys(S.Yo).filter(function (e) { return S.Yo[e][0] === s && S.Yo[e][1] === (n === 'gemi' ? 1 : 0); }).length : Object.keys(S.Y).filter(function (v) { return S.Y[v][0] === s && S.Y[v][1] === (n === 'seh' ? 2 : 1); }).length; };
    var puan = function (S, s) { var t = S.X[s].oz || 0; Object.keys(S.Y).forEach(function (v) { if (S.Y[v][0] === s)
        t += S.Y[v][1]; }); if (S.uz === s)
        t += 2; if (S.or === s)
        t += 2; if (S.lu === s)
        t += 2; return t; };
    var yeter = function (el, b) { return b.every(function (n, i) { return el[i] >= n; }); }, top = function (L) { return L.reduce(function (a, b) { return a + b; }, 0); };
    g.ADA = { KAY: KAY, AR: AR, ARAD: ARAD, K: K, W3: W3, BEDEL: BEDEL, PARCA: PARCA, KART: KART, PUANAD: PUANAD, MOD: MOD, SENARYO: SENARYO, CIZ: CIZ, OLAYLAR: OLAYLAR, RENK: RENK, pip: pip, geo: geo, kara: kara, uret: uret, harita: harita, liman: liman, limanP: limanP, oran: oran, bosK: bosK, kurK: kurK, yerK: yerK, yolK: yolK, gemiAcik: gemiAcik, uzun: uzun, say: say, puan: puan, yeter: yeter, top: top, karaK: karaK, denizK: denizK, karaV: karaV, kirmiziUzak: kirmiziUzak };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
(function (g) {
    'use strict';
    var M = g.ADA, KY = M.K, AT = { o: [0, 1], t: [2, 3], y: [4, 5], b: [6, 7], d: [8, 9], c: [10], a: [11], x: [12], s: [13] }, f = function (n) { return n.toFixed(3); }, ar = function (n) { return "background-position:".concat(n % 5 * 25, "% ").concat(Math.floor(n / 5) * 50, "%"); }, pr = function (c, r) { return "background-position:".concat((c * 14.2857).toFixed(3), "% ").concat((r * 16.6667).toFixed(3), "%"); };
    var kaynak = function (k, s) { return "<i class=\"ctK ".concat(s || '', "\" style=\"background-position:").concat(k % 5 * 25, "% ").concat(Math.floor(k / 5) * 50, "%\"></i>"); };
    function alan(B) { var G = M.geo(B.H), L = B.H.map(function (h, i) { return i; }).filter(function (i) { return B.H[i][2] !== 's'; }), X = L.map(function (i) { return G.C[i][0]; }), Y = L.map(function (i) { return G.C[i][1]; }); return { x0: Math.min.apply(Math, __spreadArray([], __read(X), false)) - M.W3 / 2 - .95, x1: Math.max.apply(Math, __spreadArray([], __read(X), false)) + M.W3 / 2 + .95, y0: (Math.min.apply(Math, __spreadArray([], __read(Y), false)) - 1) * KY - .8, y1: (Math.max.apply(Math, __spreadArray([], __read(Y), false)) + 1) * KY + .85 }; }
    var yon = function (G, e) { var E = G.E[e], a = G.V[E.a], b = G.V[E.b], dx = b.x - a.x, dy = b.y - a.y; return Math.abs(dx) < .01 ? 0 : dx * dy < 0 ? 1 : 2; }, orta = function (G, e) { var E = G.E[e]; return [(G.V[E.a].x + G.V[E.b].x) / 2, (G.V[E.a].y + G.V[E.b].y) / 2]; };
    function kur(kok) {
        kok.innerHTML = '<div class="ctA"></div><div class="ctL"></div><div class="ctN"></div><div class="ctY"></div><div class="ctH"></div><div class="ctI"></div>';
        var q = function (s) { return kok.querySelector(s); }, eski = {};
        var A = null, onY = null;
        var koy = function (s, h) { if (eski[s] !== h) {
            eski[s] = h;
            q(s).innerHTML = h;
            return true;
        } return false; }, X = function (x) { return f(x - A.x0); }, Y = function (y) { return f(y * KY - A.y0); };
        function ciz(S, o) {
            o = o || {};
            var B = S.B, G = M.geo(B.H);
            A = alan(B);
            kok.style.width = f(A.x1 - A.x0) + 'em';
            kok.style.height = f(A.y1 - A.y0) + 'em';
            var sr = B.H.map(function (h, i) { return i; }).sort(function (a, b) { return G.C[a][1] - G.C[b][1] || G.C[a][0] - G.C[b][0]; });
            koy('.ctA', sr.filter(function (i) { return B.H[i][2] === 's'; }).concat(sr.filter(function (i) { return B.H[i][2] !== 's'; })).map(function (i) { var L = AT[B.H[i][2]], n = L[(i * 7 + B.H[i][0] * 3 + 40) % L.length]; return "<div class=\"ctT a-".concat(B.H[i][2], "\" style=\"left:").concat(X(G.C[i][0]), "em;top:").concat(Y(G.C[i][1]), "em;").concat(ar(n), "\"></div>"); }).join(''));
            koy('.ctL', B.L.map(function (_a) {
                var _b = __read(_a, 2), e = _b[0], t = _b[1];
                var E = G.E[e], d = E.h.find(function (i) { return B.H[i][2] === 's'; }), c = d === undefined ? orta(G, e) : G.C[d], m = orta(G, e), sx = m[0] + (c[0] - m[0]) * .5, sy = m[1] + (c[1] - m[1]) * .5;
                return [E.a, E.b].map(function (v) { var V = G.V[v], dx = sx - V.x, dy = (sy - V.y) * KY; return "<u style=\"left:".concat(X(V.x), "em;top:").concat(Y(V.y), "em;width:").concat(f(Math.hypot(dx, dy)), "em;-webkit-transform:rotate(").concat(Math.atan2(dy, dx).toFixed(3), "rad);transform:rotate(").concat(Math.atan2(dy, dx).toFixed(3), "rad)\"></u>"); }).join('') + "<div class=\"ctLm\" style=\"left:".concat(X(sx), "em;top:").concat(Y(sy), "em\">").concat(t < 5 ? kaynak(t) : '<b>?</b>', "<em>").concat(t < 5 ? '2:1' : '3:1', "</em></div>");
            }).join(''));
            koy('.ctN', B.H.map(function (h, i) { return h[3] ? "<div class=\"ctD ".concat(h[3] === 6 || h[3] === 8 ? 'kz' : '', " ").concat(i === B.hr ? 'hr' : '', " ").concat(o.n === h[3] && i !== B.hr ? 'ur' : '', "\" style=\"left:").concat(X(G.C[i][0]), "em;top:").concat(Y(G.C[i][1]), "em\"><b>").concat(h[3], "</b><i>").concat('•'.repeat(M.pip(h[3])), "</i></div>") : ''; }).join(''));
            var P = [], yn = {};
            Object.keys(S.Yo).forEach(function (e) { var r = S.Yo[e], m = orta(G, e), k = 'e' + e + r[1] + r[0]; yn[k] = 1; P.push([m[1] - (r[1] ? 0 : .3), "<div class=\"ctP ".concat(onY && !onY[k] ? 'yeni' : '', " ").concat(S.hs && S.hs[e] ? 'hsr' : '', "\" style=\"left:").concat(X(m[0]), "em;top:").concat(Y(m[1]), "em;").concat(pr((r[1] ? 5 : 2) + yon(G, e), r[0]), "\"></div>")]); });
            Object.keys(S.Y).forEach(function (v) { var r = S.Y[v], V = G.V[v], k = 'v' + v + r[1]; yn[k] = 1; P.push([V.y + .02, "<div class=\"ctP ".concat(onY && !onY[k] ? 'yeni' : '', " ").concat(o.son === +v ? 'son' : '', "\" style=\"left:").concat(X(V.x), "em;top:").concat(Y(V.y), "em;").concat(pr(r[1] - 1, r[0]), "\"></div>")]); });
            koy('.ctY', P.sort(function (a, b) { return a[0] - b[0]; }).map(function (p) { return p[1]; }).join(''));
            onY = yn;
            var H = q('.ctH');
            if (!H.firstChild)
                H.innerHTML = "<div class=\"ctP ctHr\" style=\"".concat(pr(0, 6), "\"></div><div class=\"ctP ctKo\" style=\"").concat(pr(1, 6), "\"></div>");
            var a = H.firstChild, b = H.lastChild;
            if (B.hr >= 0) {
                a.style.left = X(G.C[B.hr][0] + (B.H[B.hr][3] ? .4 : 0)) + 'em';
                a.style.top = Y(G.C[B.hr][1] + .04) + 'em';
            }
            a.style.display = B.hr >= 0 ? 'block' : 'none';
            if (B.ko >= 0) {
                b.style.left = X(G.C[B.ko][0]) + 'em';
                b.style.top = Y(G.C[B.ko][1]) + 'em';
            }
            b.style.display = B.ko >= 0 ? 'block' : 'none';
            var I = o.isaret || {}, sc = I.sec;
            koy('.ctI', (I.h || []).map(function (i) { return "<button class=\"ctS h ".concat(sc === i ? 'sc' : '', "\" data-ok=\"yerS\" data-i=\"").concat(i, "\" style=\"left:").concat(X(G.C[i][0]), "em;top:").concat(Y(G.C[i][1]), "em\" aria-label=\"Arazi\"></button>"); }).join('') + (I.e || []).map(function (e) { var m = orta(G, e), y = yon(G, e); return "<button class=\"ctS e y".concat(y, " ").concat(sc === e ? 'sc' : '', "\" data-ok=\"yerS\" data-i=\"").concat(e, "\" style=\"left:").concat(X(m[0]), "em;top:").concat(Y(m[1]), "em\" aria-label=\"Kenar\"></button>"); }).join('') + (I.v || []).map(function (v) { return "<button class=\"ctS v ".concat(sc === v ? 'sc' : '', " ").concat(I.iyi && I.iyi.indexOf(v) >= 0 ? 'iyi' : '', "\" data-ok=\"yerS\" data-i=\"").concat(v, "\" style=\"left:").concat(X(G.V[v].x), "em;top:").concat(Y(G.V[v].y), "em\" aria-label=\"K\u00F6\u015Fe\"></button>"); }).join('') + (sc !== undefined && sc !== null && I.tas ? (function () { var p = I.tas[0] === 'v' ? [G.V[sc].x, G.V[sc].y] : orta(G, sc); return "<div class=\"ctP gol\" style=\"left:".concat(X(p[0]), "em;top:").concat(Y(p[1]), "em;").concat(pr(I.tas[1] + (I.tas[0] === 'e' ? yon(G, sc) : 0), I.tas[2]), "\"></div>"); })() : ''));
        }
        return { ciz: ciz, alan: function () { return A; }, sifirla: function () { onY = null; for (var k in eski)
                delete eski[k]; }, hex: function (S, i) { var G = M.geo(S.B.H); return [(G.C[i][0] - A.x0) / (A.x1 - A.x0), (G.C[i][1] * KY - A.y0) / (A.y1 - A.y0)]; }, kose: function (S, v) { var G = M.geo(S.B.H); return [(G.V[v].x - A.x0) / (A.x1 - A.x0), (G.V[v].y * KY - A.y0) / (A.y1 - A.y0)]; } };
    }
    g.ADA_TAHTA = { kur: kur, alan: alan, kaynak: kaynak };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
(function (g) {
    'use strict';
    var M = g.ADA, TH = g.ADA_TAHTA, kay = TH.kaynak, RK = M.RENK, KNF = ['#D9A94F', '#8A262A', '#4A6686', '#6E7F48', '#DCCBA2'], SV = ['', 'kolay', 'orta', 'usta'], KR = { s: 5, y: 6, b: 7, t: 8, p: 9 }, kk = function (k) { return M.KAY[k].toLocaleLowerCase('tr'); };
    var kac = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); }, say = function (L) { return L.map(function (n, k) { return n ? "".concat(n, " ").concat(kk(k)) : ''; }).filter(function (x) { return x; }).join(', '); };
    var ZN = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }, zar = function (n, s) { return "<div class=\"adz ".concat(s, "\">").concat((ZN[n] || []).map(function (i) { return "<u style=\"left:".concat(16 + i % 3 * 26, "%;top:").concat(16 + Math.floor(i / 3) * 26, "%\"></u>"); }).join(''), "</div>"); };
    var EKD = function (s) { var v = (s.replace(/[^aıouAIOUeiöüEİÖÜ]/g, '').slice(-1) || 'e'); return "".concat(/^Bilgisayar|renk$/.test(s) ? '' : '’').concat(/[çfhkpsşt]$/i.test(s) ? 't' : 'd').concat('aıouAIOU'.indexOf(v) >= 0 ? 'a' : 'e'); };
    function kur(T) {
        var kok = T.sahne, $ = function (s) { return kok.querySelector(s); };
        var D = null, acik = true, tikT = 0, yer = 0, prT = 0, sonSn = -1, sn = 0, olT = [];
        var nota = T.nota, gur = T.gur, simdi = T.simdi;
        var SES = { zar: function () { for (var i = 0; i < 9; i++)
                gur(i * .07 + Math.random() * .03, 2, 900 + Math.random() * 900, .03, 1.6); }, koy: function () { gur(.05, 3, 600, .05, 1.2); gur(.065, 1.3, 1900, .015, 2); }, al: function () { nota(.35, 784, .2, .09); nota(.45, 1046, .3, .09); }, takas: function () { nota(0, 523, .2, .11); nota(.1, 659, .2, .11); nota(.2, 784, .4, .11); }, kart: function () { gur(0, 1.3, 2600, .05, .8); nota(.08, 880, .25, .08); }, hrs: function () { nota(0, 233, .3, .15, 'square'); nota(.2, 185, .5, .15, 'square'); }, odul: function () { return [523, 659, 784, 1046, 1318].forEach(function (f, i) { return nota(i * .12, f, .6, .14); }); }, yok: function () { return nota(0, 196, .4, .13, 'square'); }, tik: function () { return gur(0, 1.6, 2300, .022, 3); }, mac: function () { [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) { return nota(i * .15, f, .8, .15); }); [523, 659, 784].forEach(function (f) { return nota(1.15, f, 1.6, .08); }); }, mesaj: function () { return nota(0, 1046, .12, .05); }, sis: function () { nota(0, 392, .5, .08); nota(.15, 587, .6, .08); } }, cal = function (k, n) { try {
            SES[k](n);
        }
        catch (e) {
            void e;
        } };
        var ad = function (i) { return D.kisi[i] ? kac(D.kisi[i].ad) : 'Kalktı'; }, adX = function (X, s) { var x = X[s]; if (!x)
            return ''; if (x.bot) {
            var L = X.map(function (q, i) { return i; }).filter(function (i) { return X[i].bot; });
            return 'Bilgisayar' + (L.length > 1 ? ' ' + (L.indexOf(s) + 1) : '');
        } return x.o.length > 1 ? "".concat(RK[s][0], " renk") : x.o.length ? ad(x.o[0]) : 'Kalktı'; }, tAd = function (s) { return adX(D.S ? D.S.X : D.sonuc.X, s); }, yaz = function (s, h) { var e = $(s); if (e && e.getAttribute('data-h') !== h) {
            e.setAttribute('data-h', h);
            e.innerHTML = h;
            return true;
        } return false; };
        kok.innerHTML = '<div class="adtv"><div id="adB"><div class="ctB"></div></div><div id="adZ"></div><div id="adS"></div><div id="adU"></div><div id="adO"></div><div id="adP"></div></div>';
        var V = kok.firstChild, th = TH.kur($('.ctB'));
        var mac = -1;
        var sonV = function () { return D.v; }, sonra = function (f, ms) { olT.push(setTimeout(function () { if (acik)
            f(); }, ms)); };
        function al(v) { if (v.v <= D.v)
            return; var e = D; D = v; yer = v.v; T.bildir(); koy(); adimlar(v, e); tik(); }
        function yerlestir(c) { D = c; yer = c.v; T.bildir(); koy(1); tik(); }
        function tik() {
            var _this = this;
            clearTimeout(tikT);
            if (D.durum !== 'oyun' || !D.uyan)
                return;
            var v = D.v;
            tikT = setTimeout(function () { return __awaiter(_this, void 0, void 0, function () { var c; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, T.iste({ is: 'tik', oyun: 'ada', izle: T.izle() })];
                    case 1:
                        c = _a.sent();
                        if (!acik || D.v !== v)
                            return [2];
                        if (!c || c.hata) {
                            tikT = setTimeout(tik, 2000);
                            return [2];
                        }
                        if (c.ayni) {
                            if (c.v > D.v)
                                return [2, void T.tazele()];
                            if (c.uyan) {
                                D.uyan = Math.max(c.uyan, simdi() + 400);
                                tik();
                            }
                        }
                        else
                            al(c);
                        return [2];
                }
            }); }); }, Math.max(40, D.uyan - simdi() + 300));
        }
        function uc(L) { var S = D.S, B = $('.ctB').getBoundingClientRect(), K = V.getBoundingClientRect(), U = $('#adU'); L.slice(0, 26).forEach(function (_a, i) {
            var _b = __read(_a, 4), s = _b[0], k = _b[1], n = _b[2], h = _b[3];
            var q = $("#adX".concat(s));
            if (!q || h === undefined)
                return;
            var r = q.getBoundingClientRect(), c = th.hex(S, h), e = document.createElement('div');
            e.className = 'adu';
            e.innerHTML = kay(k) + (n > 1 ? "<b>".concat(n, "</b>") : '');
            e.style.left = B.left - K.left + c[0] * B.width + 'px';
            e.style.top = B.top - K.top + c[1] * B.height + 'px';
            U.appendChild(e);
            sonra(function () { e.style.left = r.left - K.left + r.width * .62 + 'px'; e.style.top = r.top - K.top + r.height * .5 + 'px'; }, 700 + i * 70);
            sonra(function () { e.style.opacity = 0; }, 1650 + i * 70);
            sonra(function () { if (e.parentNode)
                e.parentNode.removeChild(e); }, 2000 + i * 70);
        }); }
        var kes = function (L) { return "<div class=\"adr\">".concat(L.map(function (n, k) { return n ? "<span>".concat(kay(k), "<b>").concat(n, "</b></span>") : ''; }).join(''), "</div>"); };
        function adimlar(v) {
            var e_1, _a;
            var S = v.S, tn = function (s) { return S && S.X[s] ? adX(S.X, s) : ''; }, yv = [1.5, 1, .7][v.ayar.ak];
            try {
                for (var _b = __values(v.A || []), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var a = _c.value;
                    if (a.t === 'mac') {
                        cal('mac');
                        perde('<b>Uzak Ada</b><span>Yerleşimler kuruluyor</span>', '', 2200);
                    }
                    else if (a.t === 'zar') {
                        cal('zar');
                        perde("<span>".concat(tn(a.s), "</span><div class=\"adzz\">").concat(zar(a.z[0], 's')).concat(zar(a.z[1], 'k'), "</div><b class=\"by\">").concat(a.z[0] + a.z[1], "</b>"), 'zr', 1350 * yv);
                    }
                    else if (a.t === 'olay') {
                        cal('kart');
                        var o = M.OLAYLAR[a.k];
                        perde("<b class=\"by\">".concat(a.n, "</b><b>").concat(o[0], "</b>").concat(a.k ? "<span>".concat(o[1], "</span>") : ''), 'ol', (a.k ? 3200 : 1400) * yv);
                    }
                    else if (a.t === 'ur') {
                        if (a.L.length) {
                            cal('al');
                            uc(a.L);
                        }
                        if (a.bk && a.bk.length)
                            not("Bankada yeterli ".concat(a.bk.map(kk).join(' ve '), " yok, kimse alamad\u0131"));
                    }
                    else if (a.t === 'yol' || a.t === 'yer' || a.t === 'seh' || a.t === 'gemit' || a.t === 'onar') {
                        cal('koy');
                        if (!S || !S.kur)
                            not("".concat(tn(a.s), " ").concat({ yol: a.g ? 'gemi kurdu' : 'yol kurdu', yer: 'yerleşim kurdu', seh: 'şehir kurdu', gemit: 'gemi taşıdı', onar: 'yolunu onardı' }[a.t]));
                    }
                    else if (a.t === 'kart') {
                        cal('kart');
                        not("".concat(tn(a.s), " f\u0131rsat kart\u0131 ald\u0131"));
                    }
                    else if (a.t === 'hrs') {
                        cal('hrs');
                        not("".concat(tn(a.s), " ").concat(a.ko ? 'korsanı' : 'haydudu', " ta\u015F\u0131d\u0131").concat(a.k >= 0 ? ", ".concat(tn(a.k), " bir kart kaybetti") : ''));
                    }
                    else if (a.t === 'at')
                        not("".concat(tn(a.s), " ").concat(a.n, " kart b\u0131rakt\u0131"));
                    else if (a.t === 'oyk') {
                        cal(a.k === 's' ? 'hrs' : 'odul');
                        perde("".concat(kay(KR[a.k]), "<span>").concat(tn(a.s), "</span><b>").concat(M.KART[a.k].ad, "</b>").concat(a.k === 't' ? "<span>".concat(M.KAY[a.kk], ": ").concat(a.n, " kart toplad\u0131</span>") : ''), 'kt', 2200 * yv);
                    }
                    else if (a.t === 'teklif') {
                        cal('kart');
                    }
                    else if (a.t === 'takas') {
                        cal('takas');
                        if (a.k < 0)
                            not("".concat(tn(a.s), " bankaya ").concat(say(a.ver), " verdi, ").concat(say(a.al), " ald\u0131"));
                        else
                            perde("<div class=\"adt\"><div><span>".concat(tn(a.s), "</span>").concat(kes(a.ver), "</div><i>\u21C4</i><div><span>").concat(tn(a.k), "</span>").concat(kes(a.al), "</div></div>"), 'tk', 2300 * yv);
                    }
                    else if (a.t === 'uz' && a.s >= 0) {
                        cal('odul');
                        perde("".concat(kay(10), "<b>En uzun yol</b><span>").concat(tn(a.s), ", ").concat(a.n, " par\u00E7a, 2 puan</span>"), 'od', 2600 * yv, 26);
                    }
                    else if (a.t === 'ord') {
                        cal('odul');
                        perde("".concat(kay(11), "<b>Ada muhaf\u0131z\u0131</b><span>").concat(tn(a.s), ", ").concat(a.n, " muhaf\u0131z, 2 puan</span>"), 'od', 2600 * yv, 26);
                    }
                    else if (a.t === 'lim') {
                        cal('odul');
                        perde("".concat(kay(12), "<b>Liman reisi</b><span>").concat(tn(a.s), ", 2 puan</span>"), 'od', 2600 * yv, 26);
                    }
                    else if (a.t === 'oz') {
                        cal('odul');
                        perde("<b>Yeni ada</b><span>".concat(tn(a.s), ", ").concat(a.n, " puan fazla</span>"), 'od', 2300 * yv, 20);
                    }
                    else if (a.t === 'sis') {
                        cal('sis');
                        not("Sis a\u00E7\u0131ld\u0131: ".concat(M.ARAD[a.a].toLocaleLowerCase('tr')).concat(a.k >= 0 ? ", ".concat(tn(a.s), " 1 ").concat(kk(a.k), " ald\u0131") : ''));
                    }
                    else if (a.t === 'sure') {
                        cal('yok');
                        perde('<b>Süre doldu</b>', 'h', 1300);
                    }
                    else if (a.t === 'macson')
                        cal('mac');
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_1) throw e_1.error; }
            }
        }
        var ntT = 0;
        function not(h) { var e = document.createElement('div'); e.className = 'adn'; e.textContent = ''; e.innerHTML = h; var y = $('.adn'); if (y)
            y.parentNode.removeChild(y); V.appendChild(e); clearTimeout(ntT); ntT = setTimeout(function () { if (e.parentNode)
            e.parentNode.removeChild(e); }, 2600); }
        var kagit = function (n) { var k = ''; for (var i = 0; i < n; i++)
            k += "<u class=\"kf\" style=\"left:".concat((Math.random() * 100).toFixed(1), "%;background:").concat(KNF[i % 5], ";-webkit-animation-delay:").concat((Math.random() * 1.2).toFixed(2), "s;animation-delay:").concat((Math.random() * 1.2).toFixed(2), "s;animation-duration:").concat((2.4 + Math.random() * 1.8).toFixed(2), "s\"></u>"); return k; };
        function perde(h, s, ms, kf) { clearTimeout(prT); var e = $('#adP'); e.innerHTML = "<div class=\"adp ".concat(s, "\">").concat(kagit(kf || 0), "<div>").concat(h, "</div></div>"); prT = setTimeout(function () { var y = $('.adp'); if (y)
            y.className += ' git'; prT = setTimeout(function () { e.innerHTML = ''; }, 260); }, ms); }
        function ada(ilk) { var S = D.S; if (ilk || D.mac !== mac) {
            th.sifirla();
            mac = D.mac;
        } var n = S.zr && S.at ? D.ayar.ol ? S.zr[1] : S.zr[0] + S.zr[1] : 0; th.ciz(S, { n: n }); var B = $('.ctB'), K = $('#adB'), a = th.alan(), em = Math.min(K.clientWidth / (a.x1 - a.x0), K.clientHeight / (a.y1 - a.y0)); B.style.fontSize = em.toFixed(2) + 'px'; B.style.marginLeft = -(a.x1 - a.x0) * em / 2 + 'px'; B.style.marginTop = -(a.y1 - a.y0) * em / 2 + 'px'; yaz('#adZ', n ? D.ayar.ol ? "<div class=\"adol\">".concat(n, "</div>") : zar(S.zr[0], 's') + zar(S.zr[1], 'k') : ''); }
        function durum() {
            var S = D.S, kim = tAd(S.s), b = S.bek;
            if (S.tk)
                return [tAd(S.tk.s), "".concat(say(S.tk.ver), " verir, ").concat(say(S.tk.al), " ister")];
            if (S.faz === 'bek') {
                var L_1 = [];
                b.forEach(function (x) { var a = tAd(x.s); if (L_1.indexOf(a) < 0)
                    L_1.push(a); });
                return [b[0].t === 'at' ? '7 geldi' : 'Seçim yapılıyor', "".concat(L_1.join(', ')).concat(b[0].t === 'at' ? ' kart bırakıyor' : '')];
            }
            if (S.faz === 'kur')
                return [kim, S.kur.i < S.X.length ? 'İlk yerleşimini kuruyor' : 'İkinci yerleşimini kuruyor'];
            if (S.faz === 'hirsiz')
                return [kim, 'Haydudu taşıyor'];
            return [S.X[S.s].bot ? kim : "S\u0131ra ".concat(kim).concat(EKD(kim)), S.faz === 'zar' ? 'Zar atılacak' : S.cf && S.cf.k === 2 ? 'Eşli sıra: bankayla takas ve yapı' : 'Takas ve yapı'];
        }
        function yan() {
            var S = D.S, d = durum();
            yaz('#adS', "<div class=\"ady\"><h1>".concat(d[0], "</h1><p>").concat(d[1], "</p>").concat(S.biter ? '<em id="adV"></em>' : '', "</div><div class=\"adx n").concat(S.X.length, "\">").concat(S.X.map(function (x, s) { return "<div id=\"adX".concat(s, "\" class=\"d").concat((S.uz === s) + (S.or === s) + (S.lu === s), " ").concat(S.s === s ? 'su' : '', "\" style=\"background:").concat(S.s === s ? RK[s][1] : 'rgba(10,7,5,.62)', ";color:").concat(S.s === s ? RK[s][2] : '#fff', "\"><u style=\"background:").concat(RK[s][1], "\"></u><b>").concat(tAd(s), "</b><p>").concat(x.n, " kaynak").concat(x.k ? ", ".concat(x.k, " f\u0131rsat") : '').concat(x.sv ? ", ".concat(x.sv, " muhaf\u0131z") : '', "</p><span>").concat(S.uz === s ? kay(10) : '').concat(S.or === s ? kay(11) : '').concat(S.lu === s ? kay(12) : '', "</span><strong>").concat(x.p, "</strong></div>"); }).join(''), "</div><div class=\"adh\">Hedef ").concat(S.B.hd, " puan, destede ").concat(S.ds, " f\u0131rsat kart\u0131</div>"));
            saat(1);
        }
        function koy(ilk) {
            var du = D.durum;
            V.className = 'adtv o-' + du;
            clearTimeout(sn);
            if (du === 'oyun') {
                yaz('#adO', '');
                yan();
                ada(ilk);
                return;
            }
            if (du === 'son' && D.S) {
                yan();
                ada(ilk);
                sn = setTimeout(function () { if (acik)
                    sonuc(); }, ilk ? 0 : 2200);
                return;
            }
            yaz('#adS', '');
            yaz('#adZ', '');
            mac = -1;
            if (du === 'bitti')
                return sonuc();
            var A = D.ayar, B = [A.mod === 'deniz' ? "A\u00E7\u0131k Deniz, ".concat(M.SENARYO[A.sn2].ad) : 'Ana oyun'].concat(A.dh ? ['insaflı haydut'] : [], A.lu ? ['liman reisi'] : [], A.ol ? ['olay kartları'] : [], D.bots ? ["".concat(D.bots > 1 ? D.bots + ' bilgisayar' : 'bilgisayar', " (").concat(SV[A.sev], ")")] : []);
            yaz('#adO', "<div class=\"adl\"><h1>Uzak Ada</h1><p>".concat(B.join(', '), "</p><div class=\"adlk\">").concat([0, 1, 2, 3, 4].map(function (k) { return kay(k); }).join(''), "</div><div class=\"adlo\">").concat(D.takim ? D.takim.map(function (L, t) { return "<section style=\"background:".concat(RK[t][1], ";color:").concat(RK[t][2], "\">").concat(L.map(ad).join('<br>'), "</section>"); }).join('') : D.sira.map(function (i, t) { return "<section style=\"background:".concat(RK[t % 6][1], ";color:").concat(RK[t % 6][2], "\">").concat(ad(i), "</section>"); }).join(''), "</div></div>"));
        }
        function sonuc() {
            var Q = D.sonuc, bit = D.durum === 'bitti' || !Q, L = D.kisi.map(function (k, i) { return i; }).sort(function (a, b) { return D.kisi[b].g - D.kisi[a].g || D.kisi[b].en - D.kisi[a].en; }), nk = function (x) { return [x.yer && "".concat(x.yer, " yerle\u015Fim"), x.seh && "".concat(x.seh, " \u015Fehir"), x.uz && 'en uzun yol', x.or && 'ada muhafızı', x.lu && 'liman reisi', x.pk && "".concat(x.pk, " an\u0131t"), x.oz && "adalar ".concat(x.oz)].filter(function (y) { return y; }).join(', '); };
            yaz('#adO', "<div class=\"ads\">".concat(bit ? "<h1>Gecenin birincisi ".concat(L.length ? ad(L[0]) : '', "</h1><ol>").concat(L.slice(0, 6).map(function (i, n) { return "<li class=\"".concat(n ? '' : 'kz', "\"><em>").concat(n + 1, "</em><b>").concat(ad(i), "</b><strong>").concat(D.kisi[i].g, " oyun</strong></li>"); }).join(''), "</ol>") : "<h1>".concat(Q.kz.length > 1 ? 'Berabere' : "".concat(adX(Q.X, Q.kz[0]), " kazand\u0131"), "</h1><ol>").concat(Q.X.map(function (x, s) { return s; }).sort(function (a, b) { return Q.X[b].p - Q.X[a].p; }).map(function (s, n) { return "<li class=\"".concat(Q.kz.indexOf(s) >= 0 ? 'kz' : '', "\"><u style=\"background:").concat(RK[s][1], "\"></u><em>").concat(n + 1, "</em><b>").concat(adX(Q.X, s), "</b><span>").concat(nk(Q.X[s]), "</span><strong>").concat(Q.X[s].p, "</strong></li>"); }).join(''), "</ol>"), "</div>"));
        }
        function saat(zorla) { var S = D && D.S, e = $('#adV'); if (!S || !S.biter || !e)
            return; var k = Math.max(0, Math.min(S.sure, S.biter - Math.max(simdi(), S.bas))), s = Math.ceil(k / 1000); if (!zorla && s === sonSn)
            return; if (s !== sonSn && s <= 10 && s > 0)
            cal('tik'); sonSn = s; e.textContent = "".concat(Math.floor(s / 60), ":").concat(s % 60 < 10 ? '0' : '').concat(s % 60); e.className = s <= 15 ? 'az' : ''; }
        var saatT = setInterval(function () { try {
            saat();
        }
        catch (e) {
            void e;
        } }, 200), boy = function () { if (D && D.S && acik)
            ada(); };
        window.addEventListener('resize', boy);
        function sohbet(x) { var e = document.createElement('div'); e.className = 'adm'; var m = String(x.m); e.innerHTML = "<b>".concat(kac(x.ad), "</b> ").concat(kac(m.length > 60 ? m.slice(0, 58) + '…' : m)); var y = $('.adm'); if (y)
            y.parentNode.removeChild(y); V.appendChild(e); cal('mesaj'); setTimeout(function () { if (e.parentNode)
            e.parentNode.removeChild(e); }, 4200); }
        function kapat() { acik = false; clearInterval(saatT); clearTimeout(tikT); clearTimeout(prT); clearTimeout(sn); clearTimeout(ntT); olT.forEach(clearTimeout); window.removeEventListener('resize', boy); kok.innerHTML = ''; }
        T.pano('');
        document.body.className = 'e-ada';
        return { al: al, yerlestir: yerlestir, kapat: kapat, sohbet: sohbet, sonV: sonV, yer: function () { return ({ v: yer, a: 99, b: 0 }); }, nabiz: function (y) { var f = false; D.kisi.forEach(function (k, i) { var n = y.indexOf(i) >= 0 ? 1 : 0; if (!!k.yok !== !!n) {
                k.yok = n;
                f = true;
            } }); if (f && D.durum !== 'son')
                koy(1); }, bilgi: function () { return "ada v".concat(D && D.v); }, _: { D: function () { return D; }, mesgul: function () { return false; }, yer: function () { return yer; } } };
    }
    g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { ada: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
