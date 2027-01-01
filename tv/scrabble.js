// Üretilen dosya, kaynakları tv/yap.js içinde. Elle değiştirme: node tv/yap.js
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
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
(function (g) {
    'use strict';
    var BY = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ', KC = 'abcçdefgğhıijklmnoöprsştuüvyz', N = 15, ORTA = 112;
    var DAG = 'A12 E8 İ7 K7 L7 R6 N5 T5|I4 M4 O3 S3 U3|B2 D2 Ü2 Y2|C2 Ç2 Ş2 Z2|G1 H1 P1||F1 Ö1 V1|Ğ1||J1', PUAN = { '*': 0 }, TORBA = [];
    DAG.split('|').forEach(function (s, i) { if (s)
        s.split(' ').forEach(function (x) { PUAN[x[0]] = i + 1; for (var n = +x.slice(1); n--;)
            TORBA.push(x[0]); }); });
    TORBA.push('*', '*');
    var C8 = ['K..h...K', '.k...H..', '..k...h.', 'h..k...h', '....k...', '.H...H..', '..h...h.', 'K..h...k'], KARE = [];
    for (var r = 0; r < N; r++)
        for (var c = 0; c < N; c++)
            KARE.push(C8[r > 7 ? 14 - r : r][c > 7 ? 14 - c : c]);
    var buyuk = function (c) { var i = KC.indexOf(c); return i < 0 ? c : BY[i]; }, kucuk = function (c) { var i = BY.indexOf(c); return i < 0 ? c : KC[i]; }, puan = function (c) { return PUAN[c] || 0; }, BOS = new Array(226).join('.'), dolu = function (B, c) { return c >= 0 && c < 225 && B[c] !== '.'; };
    var koy = function (B, L) { var A = B.split(''); L.forEach(function (_a) {
        var _b = __read(_a, 2), c = _b[0], h = _b[1];
        A[c] = h;
    }); return A.join(''); };
    function kelime(B, c, d, yeni) {
        var bas = d === 1 ? c - c % N : c % N, son = d === 1 ? bas + 14 : bas + 210;
        var a = c, z = c;
        while (a - d >= bas && B[a - d] !== '.')
            a -= d;
        while (z + d <= son && B[z + d] !== '.')
            z += d;
        var t = 0, k = 1, y = '';
        var H = [];
        for (var i = a; i <= z; i += d) {
            var h = B[i], q = yeni.has(i) ? KARE[i] : '.';
            var p = puan(h);
            if (q === 'h')
                p *= 2;
            if (q === 'H')
                p *= 3;
            if (q === 'k')
                k *= 2;
            if (q === 'K')
                k *= 3;
            t += p;
            y += buyuk(h);
            H.push(i);
        }
        return { w: y, p: t * k, c: H, d: d };
    }
    function coz(B, L) {
        if (!L.length)
            return { hata: 'Önce kelimeni kur' };
        if (L.length > 7)
            return { hata: 'En çok 7 taş konur' };
        var S = L.map(function (x) { return x[0]; }).sort(function (a, b) { return a - b; }), yeni = new Set(S);
        if (yeni.size !== L.length || S.some(function (c) { return !Number.isInteger(c) || c < 0 || c > 224 || B[c] !== '.'; }))
            return { hata: 'O kare dolu' };
        var ys = S.every(function (c) { return Math.floor(c / N) === Math.floor(S[0] / N); }), ds = S.every(function (c) { return c % N === S[0] % N; });
        if (!ys && !ds)
            return { hata: 'Taşlar tek sırada olmalı' };
        var Y = koy(B, L), kom = function (c) { return [c % N ? c - 1 : -1, c % N < 14 ? c + 1 : -1, c - N, c + N].filter(function (x) { return x >= 0 && x < 225; }); };
        var d = ys ? 1 : N;
        if (L.length === 1) {
            var c = S[0];
            d = c % N && dolu(Y, c - 1) || c % N < 14 && dolu(Y, c + 1) ? 1 : N;
        }
        for (var c = S[0]; c <= S[S.length - 1]; c += d)
            if (Y[c] === '.')
                return { hata: 'Arada boşluk kaldı' };
        if (B === BOS) {
            if (!yeni.has(ORTA))
                return { hata: 'İlk kelime ortadaki yıldızdan geçmeli' };
            if (L.length < 2)
                return { hata: 'İlk kelime en az 2 harfli olmalı' };
        }
        else if (!S.some(function (c) { return kom(c).some(function (k) { return dolu(B, k); }); }))
            return { hata: 'Kelime tahtadaki bir harfe değmeli' };
        var A = kelime(Y, S[0], d, yeni), K = [A];
        S.forEach(function (c) { var y = kelime(Y, c, d === 1 ? N : 1, yeni); if (y.w.length > 1)
            K.push(y); });
        var T = K.filter(function (k) { return k.w.length > 1; }), yd = L.length === 7;
        return { kel: T, d: d, yd: yd ? 1 : 0, puan: T.reduce(function (t, k) { return t + k.p; }, 0) + (yd ? 50 : 0) };
    }
    function diz(B, Q, bas, d) {
        var L = [], ALT = [];
        var c = bas;
        for (var i = 0; i < Q.length; i++) {
            var q = Q[i];
            if (c < 0 || c > 224 || i && d === 1 && Math.floor(c / N) !== Math.floor(bas / N))
                return null;
            if (q.c !== undefined) {
                if (q.c !== c)
                    return null;
            }
            else if (B[c] === '.')
                L.push([c, q.h, i]);
            else if (buyuk(B[c]) === buyuk(q.h))
                ALT.push(i);
            else
                return null;
            c += d;
        }
        return { L: L, kalan: ALT };
    }
    function yonler(B, Q) { var i = Q.findIndex(function (q) { return q.c !== undefined; }); if (i < 0)
        return []; return [1, N].map(function (d) { var bas = Q[i].c - i * d; if (bas < 0 || d === 1 && Math.floor(bas / N) !== Math.floor(Q[i].c / N))
        return null; var r = diz(B, Q, bas, d); return r && r.L.length ? __assign({ d: d, bas: bas }, r) : null; }).filter(function (x) { return x; }); }
    g.SCRABBLE = { N: N, ORTA: ORTA, BY: BY, KC: KC, KARE: KARE, PUAN: PUAN, TORBA: TORBA, BOS: BOS, buyuk: buyuk, kucuk: kucuk, puan: puan, koy: koy, coz: coz, diz: diz, yonler: yonler };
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
    var M = g.SCRABBLE, TR = ['Mavi', 'Kırmızı', 'Yeşil', 'Mor'], KNF = ['#F0B93A', '#D2544A', '#3E86C9', '#4FA66A', '#F6EBD2'], SV = ['', 'kolay', 'orta', 'usta'];
    var kac = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); };
    function kur(T) {
        var kok = T.sahne, $ = function (s) { return kok.querySelector(s); };
        var D = null, acik = true, tikT = 0, yer = 0, prT = 0, pnT = 0, sonSn = -1, EK = '', mk = '', sn = 0;
        var nota = T.nota, gur = T.gur, simdi = T.simdi;
        var SES = { koy: function (n) { for (var i = 0; i < n; i++) {
                gur(i * .16 + .12, 2.6, 760 + i * 40, .032, 1.3);
                gur(i * .16 + .132, 1.2, 2300, .012, 2);
            } nota(n * .16 + .2, 784, .3, .12); nota(n * .16 + .3, 1046, .5, .12); }, yd: function () { [659, 784, 988, 1318, 1568].forEach(function (f, i) { return nota(1.5 + i * .1, f, .6, .13); }); }, degis: function () { for (var i = 0; i < 12; i++)
                gur(i * .05 + Math.random() * .03, 1.3, 700 + Math.random() * 900, .03, 1.5); }, pas: function () { return nota(0, 330, .3, .1); }, yok: function () { nota(0, 196, .2, .15, 'square'); nota(.22, 175, .4, .15, 'square'); }, oy: function () { nota(0, 523, .25, .12); nota(.14, 659, .4, .12); }, evet: function () { nota(0, 659, .2, .14); nota(.1, 988, .5, .14); }, tik: function () { return gur(0, 1.6, 2300, .022, 3); }, mac: function () { [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) { return nota(i * .15, f, .8, .15); }); [523, 659, 784].forEach(function (f) { return nota(1.15, f, 1.6, .08); }); for (var i = 0; i < 44; i++)
                gur(.7 + i * .075 + Math.random() * .05, .55, 1400 + Math.random() * 1100, .05); }, mesaj: function () { return nota(0, 1046, .12, .05); } }, cal = function (k, n) { try {
            SES[k](n);
        }
        catch (e) {
            void e;
        } };
        var ad = function (i) { return D.kisi[i] ? kac(D.kisi[i].ad) : 'Kalktı'; }, adX = function (X, s) { var x = X[s]; if (!x)
            return ''; if (x.bot) {
            var L = X.map(function (q, i) { return i; }).filter(function (i) { return X[i].bot; });
            return 'Bilgisayar' + (L.length > 1 ? ' ' + (L.indexOf(s) + 1) : '');
        } return x.o.length > 1 ? "".concat(TR[s], " tak\u0131m") : x.o.length ? ad(x.o[0]) : 'Kalktı'; }, tAd = function (s) { return adX(D.S ? D.S.X : D.sonuc.X, s); }, yaz = function (s, h) { var e = $(s); if (e && e.getAttribute('data-h') !== h) {
            e.setAttribute('data-h', h);
            e.innerHTML = h;
            return true;
        } return false; };
        var EKD = function (s) { var v = (s.replace(/[^aıouAIOUeiöüEİÖÜ]/g, '').slice(-1) || 'e'); return "".concat(/^Bilgisayar|takım$/.test(s) ? '' : '’').concat(/[çfhkpsşt]$/i.test(s) ? 't' : 'd').concat('aıouAIOU'.indexOf(v) >= 0 ? 'a' : 'e'); };
        var tas = function (c, h, s, gc) { return "<div class=\"sctT ".concat(s).concat(M.KC.indexOf(h) >= 0 ? ' jk' : '', "\" style=\"left:").concat((c % 15 * 6.6667).toFixed(3), "%;top:").concat((Math.floor(c / 15) * 6.6667).toFixed(3), "%;background-position:").concat(((c * 7 + 3) % 4 * 33.333).toFixed(2), "% 0").concat(gc === undefined ? '' : ";-webkit-animation-delay:".concat(gc, "s;animation-delay:").concat(gc, "s"), "\"><b>").concat(M.buyuk(h), "</b>").concat(M.puan(h) ? "<i>".concat(M.puan(h), "</i>") : '', "</div>"); };
        kok.innerHTML = '<div class="sctv"><div id="svB"><div id="svT"></div><div id="svN"></div></div><div id="svS"></div><div id="svO"></div><div id="svP"></div></div>';
        var V = kok.firstChild;
        var sonV = function () { return D.v; };
        function al(v) { if (v.v <= D.v)
            return; var e = D; D = v; adimlar(v, e); yer = v.v; T.bildir(); koy(); tik(); }
        function yerlestir(c) { D = c; yer = c.v; EK = ''; T.bildir(); koy(1); tik(); }
        function tik() {
            var _this = this;
            clearTimeout(tikT);
            if (D.durum !== 'oyun' || !D.uyan)
                return;
            var v = D.v;
            tikT = setTimeout(function () { return __awaiter(_this, void 0, void 0, function () { var c; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, T.iste({ is: 'tik', oyun: 'scrabble', izle: T.izle() })];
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
        function adimlar(v) {
            var e_1, _a;
            var S = v.S, tn = function (s) { return S && S.X[s] ? adX(S.X, s) : ''; };
            var _loop_1 = function (a) {
                if (a.t === 'mac') {
                    cal('mac');
                    perde("<b>Oyun ba\u015Fl\u0131yor</b><span>".concat(S.X.map(function (x, s) { return adX(S.X, s); }).join(', '), "</span>"), '', 1900);
                }
                else if (a.t === 'koy') {
                    var n = S && S.son ? S.son.c.length : 3;
                    cal('koy', n);
                    if (a.yd) {
                        cal('yd');
                        setTimeout(function () { if (acik)
                            perde("<b>7 ta\u015F birden!</b><span>".concat(kac(tn(a.s)), ", ").concat(a.p, " puan</span>"), 'bn', 2400, 34); }, 1500);
                    }
                }
                else if (a.t === 'degis') {
                    cal('degis');
                    perde("<span>".concat(kac(tn(a.s)), "</span><b>").concat(a.n, " ta\u015F de\u011Fi\u015Ftirdi</b>"), 'alt', 1300);
                }
                else if (a.t === 'pas') {
                    cal('pas');
                    perde("<span>".concat(kac(tn(a.s)), "</span><b>Pas</b>"), 'alt', 1100);
                }
                else if (a.t === 'gecersiz') {
                    cal('yok');
                    perde("<b>".concat(a.w.map(kac).join(', '), "</b><span>s\u00F6zl\u00FCkte yok, s\u0131ra ge\u00E7ti</span>"), 'h', 2400);
                }
                else if (a.t === 'sure') {
                    cal('yok');
                    perde('<b>Süre doldu</b>', 'h', 1300);
                }
                else if (a.t === 'oyla')
                    cal('oy');
                else if (a.t === 'oyson') {
                    cal(a.e ? 'evet' : 'yok');
                    perde("<b>".concat(a.w.map(kac).join(', '), "</b><span>").concat(a.e ? 'kabul edildi, sözlüğe eklendi' : 'kabul edilmedi', "</span>"), a.e ? 'e' : 'h', 1900);
                }
                else if (a.t === 'macson')
                    cal('mac');
            };
            try {
                for (var _b = __values(v.A || []), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var a = _c.value;
                    _loop_1(a);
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
        var kagit = function (n) { var k = ''; for (var i = 0; i < n; i++)
            k += "<u class=\"kf\" style=\"left:".concat((Math.random() * 100).toFixed(1), "%;background:").concat(KNF[i % 5], ";-webkit-animation-delay:").concat((Math.random() * 1.2).toFixed(2), "s;animation-delay:").concat((Math.random() * 1.2).toFixed(2), "s;animation-duration:").concat((2.4 + Math.random() * 1.8).toFixed(2), "s\"></u>"); return k; };
        function perde(h, s, ms, kf) { clearTimeout(prT); var e = $('#svP'); e.innerHTML = "<div class=\"sctp ".concat(s, "\">").concat(kagit(kf || 0), "<div>").concat(h, "</div></div>"); prT = setTimeout(function () { var y = $('.sctp'); if (y)
            y.className += ' git'; prT = setTimeout(function () { e.innerHTML = ''; }, 260); }, ms); }
        function tahta(ilk) {
            var S = D.S, sn_ = S.son ? S.son.c : [], an = S.son ? S.son.ana : [], oy = S.faz === 'oy' && S.oy ? S.oy.L : [], k = "".concat(D.mac, "|").concat(S.B, "|").concat(oy.join());
            if (k === mk)
                return;
            var yeni = !ilk && EK && S.son && EK !== S.B ? sn_.filter(function (c) { return EK[c] === '.'; }) : [];
            mk = k;
            var h = '';
            for (var c = 0; c < 225; c++)
                if (S.B[c] !== '.') {
                    var i = yeni.indexOf(c);
                    h += tas(c, S.B[c], sn_.indexOf(c) >= 0 ? i >= 0 ? 'sn in' : 'sn' : an.indexOf(c) >= 0 ? 'an' : '', i >= 0 ? (i * .16).toFixed(2) : undefined);
                }
            oy.forEach(function (q) { h += tas(q[0], q[1], 'oy'); });
            $('#svT').innerHTML = h;
            clearTimeout(pnT);
            var N = $('#svN');
            N.innerHTML = '';
            if (yeni.length) {
                var p_1 = S.son, c_1 = an[Math.floor(an.length / 2)], r_1 = Math.floor(c_1 / 15), st_1 = an.length > 1 && an[1] - an[0] === 1;
                pnT = setTimeout(function () { if (!acik)
                    return; N.innerHTML = "<div class=\"sctn\" style=\"left:".concat(Math.min(86, Math.max(14, (st_1 ? (an[0] + an[an.length - 1]) / 2 % 15 : c_1 % 15 + (c_1 % 15 > 11 ? -1.7 : 1.7)) * 6.6667 + 3.3)).toFixed(1), "%;top:").concat(((st_1 ? r_1 + (r_1 < 2 ? 1.6 : -1.1) : r_1) * 6.6667 + 3.3).toFixed(1), "%\">+").concat(p_1.p, "</div>"); pnT = setTimeout(function () { N.innerHTML = ''; }, 2600); }, yeni.length * 160 + 260);
            }
            EK = S.B;
        }
        function yan() {
            var S = D.S, x = S.X[S.s], oy = S.faz === 'oy', N_ = { p: 'pas geçti', s: 'süresi doldu', d: 'taş değiştirdi', g: 'geçersiz kelime' }, L = S.gc.slice(S.X.length > 3 ? -4 : -5).reverse();
            yaz('#svS', "<div class=\"scty\"><h1>".concat(oy ? "".concat(S.oy.w.map(kac).join(', ')) : x.bot ? "".concat(tAd(S.s), " d\u00FC\u015F\u00FCn\u00FCyor") : "S\u0131ra ".concat(tAd(S.s)).concat(EKD(tAd(S.s))), "</h1><p>").concat(oy ? "Oylan\u0131yor, ".concat(S.oy.e.length, " / ").concat(S.oy.h.length, " oy") : x.o.length > 1 ? x.o.map(ad).join(', ') : "Torbada ".concat(S.tb, " ta\u015F"), "</p>").concat(S.biter ? '<em id="svZ"></em>' : '', "</div><div class=\"sctx n").concat(S.X.length, "\">").concat(S.X.map(function (q, s) { return "<div class=\"t".concat(s).concat(S.s === s ? ' su' : '', "\"><b>").concat(tAd(s), "</b><strong>").concat(q.p, "</strong></div>"); }).join(''), "</div><ul class=\"sctg\">").concat(L.map(function (q, i) { return "<li class=\"".concat(i ? '' : 'ilk', "\"><u class=\"t").concat(q.s, "\"></u><b>").concat(q.t === 'k' ? kac(q.w[0]) : N_[q.t], "</b>").concat(q.t === 'k' ? "<strong>".concat(q.p, "</strong>") : '').concat(q.t === 'k' && q.w.length > 1 ? "<small>".concat(q.w.slice(1).map(kac).join(', '), "</small>") : '', "</li>"); }).join(''), "</ul>"));
            saat(1);
        }
        function koy(ilk) {
            var du = D.durum;
            V.className = 'sctv o-' + du;
            clearTimeout(sn);
            if (du === 'oyun') {
                tahta(ilk);
                yan();
                yaz('#svO', '');
                return;
            }
            if (du === 'son' && D.S) {
                tahta(ilk);
                sn = setTimeout(function () { if (acik)
                    sonuc(); }, ilk ? 0 : 1500);
                return;
            }
            $('#svT').innerHTML = '';
            $('#svN').innerHTML = '';
            mk = '';
            EK = '';
            yaz('#svS', '');
            if (du === 'bitti')
                return sonuc();
            var A = D.ayar, B = [A.ek ? 'Ekli kelimeler geçer' : 'Yalnız sözlükteki kelimeler', A.sn ? "kelimeye ".concat(A.sn / 60, " dakika") : 'süresiz'].concat(D.bots ? ["".concat(D.bots > 1 ? D.bots + ' bilgisayar' : 'bilgisayar', " (").concat(SV[A.sev], ")")] : []);
            var W = 'SCRABBLE';
            yaz('#svO', "<div class=\"sctl\"><div class=\"sctw\">".concat(W.split('').map(function (h, i) { return "<div class=\"sctT\" style=\"position:relative;background-position:".concat(i * 7 % 4 * 33.333, "% 0\"><b>").concat(h, "</b><i>").concat(M.puan(h), "</i></div>"); }).join(''), "</div><p>").concat(B.join(', '), "</p><div class=\"sctk\">").concat(D.takim ? D.takim.map(function (L, t) { return "<section class=\"t".concat(t, "\"><h2>").concat(TR[t], " tak\u0131m</h2>").concat(L.map(function (i) { return "<span>".concat(ad(i), "</span>"); }).join(''), "</section>"); }).join('') : "<section class=\"tkb\"><h2>Oyuncular</h2>".concat(D.sira.map(function (i) { return "<span>".concat(ad(i), "</span>"); }).join(''), "</section>"), "</div></div>"));
        }
        function sonuc() {
            clearTimeout(pnT);
            $('#svN').innerHTML = '';
            var Q = D.sonuc, bit = D.durum === 'bitti' || !Q, L = D.kisi.map(function (k, i) { return i; }).sort(function (a, b) { return D.kisi[b].g - D.kisi[a].g || D.kisi[b].en - D.kisi[a].en; }), en = L.slice().sort(function (a, b) { return D.kisi[b].en - D.kisi[a].en; })[0], adQ = function (s) { return adX(Q.X, s); };
            yaz('#svO', "<div class=\"scts\">".concat(bit ? "<h1>Gecenin birincisi ".concat(L.length ? ad(L[0]) : '', "</h1><ol>").concat(L.slice(0, 5).map(function (i, n) { return "<li class=\"".concat(n ? '' : 'kz', "\"><em>").concat(n + 1, "</em><b>").concat(ad(i), "</b><strong>").concat(D.kisi[i].g, " oyun</strong></li>"); }).join(''), "</ol>") : "<h1>".concat(Q.kz.length > 1 ? 'Berabere' : "".concat(adQ(Q.kz[0]), " kazand\u0131"), "</h1><ol>").concat(Q.X.map(function (x, s) { return s; }).sort(function (a, b) { return Q.X[b].p - Q.X[a].p; }).map(function (s, n) { return "<li class=\"".concat(Q.kz.indexOf(s) >= 0 ? 'kz' : '', "\"><em>").concat(n + 1, "</em><b>").concat(adQ(s), "</b><span>").concat(Q.bt === s ? 'elini bitirdi' : Q.X[s].el ? "elinde ".concat(Q.X[s].el.split('').map(function (h) { return h === '*' ? 'boş' : h; }).join(' ')) : '', "</span><strong>").concat(Q.X[s].p, "</strong></li>"); }).join(''), "</ol>")).concat(en !== undefined && D.kisi[en].en ? "<p>En iyi kelime ".concat(kac(D.kisi[en].ew), ", ").concat(D.kisi[en].en, " puan (").concat(ad(en), ")</p>") : '', "</div>"));
        }
        function saat(zorla) { var S = D && D.S, e = $('#svZ'); if (!S || !S.biter || !e)
            return; var k = Math.max(0, Math.min(S.sure, S.biter - Math.max(simdi(), S.bas))), s = Math.ceil(k / 1000); if (!zorla && s === sonSn)
            return; if (s !== sonSn && s <= 10 && s > 0)
            cal('tik'); sonSn = s; e.textContent = "".concat(Math.floor(s / 60), ":").concat(s % 60 < 10 ? '0' : '').concat(s % 60); e.className = s <= 15 ? 'az' : ''; }
        var saatT = setInterval(function () { try {
            saat();
        }
        catch (e) {
            void e;
        } }, 200);
        function sohbet(x) { var e = document.createElement('div'); e.className = 'sctm'; var m = String(x.m); e.innerHTML = "<b>".concat(kac(x.ad), "</b> ").concat(kac(m.length > 60 ? m.slice(0, 58) + '…' : m)); var y = $('.sctm'); if (y)
            y.parentNode.removeChild(y); V.appendChild(e); cal('mesaj'); setTimeout(function () { if (e.parentNode)
            e.parentNode.removeChild(e); }, 4200); }
        function kapat() { acik = false; clearInterval(saatT); clearTimeout(tikT); clearTimeout(prT); clearTimeout(pnT); clearTimeout(sn); kok.innerHTML = ''; }
        T.pano('');
        document.body.className = 'e-scrabble';
        return { al: al, yerlestir: yerlestir, kapat: kapat, sohbet: sohbet, sonV: sonV, yer: function () { return ({ v: yer, a: 99, b: 0 }); }, nabiz: function (y) { var f = false; D.kisi.forEach(function (k, i) { var n = y.indexOf(i) >= 0 ? 1 : 0; if (!!k.yok !== !!n) {
                k.yok = n;
                f = true;
            } }); if (f && D.durum !== 'son')
                koy(1); }, bilgi: function () { return "scrabble v".concat(D && D.v); }, _: { D: function () { return D; }, mesgul: function () { return false; }, yer: function () { return yer; } } };
    }
    g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { scrabble: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
