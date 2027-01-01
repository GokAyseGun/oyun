// Üretilen dosya, kaynakları tv/yap.js içinde. Elle değiştirme: node tv/yap.js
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
    var cesit = function (t) { return t >> 1; }, RENK = ['Kırmızı', 'Sarı', 'Mavi', 'Siyah'], tas = function (t) { return t > 103 ? { s: 1 } : { c: cesit(t) / 13 | 0, n: cesit(t) % 13 + 1 }; };
    var okeyi = function (gos) { var k = cesit(gos); return k % 13 === 12 ? k - 12 : k + 1; };
    var okeyMi = function (t, ok) { return t < 104 && cesit(t) === ok; }, degeri = function (t, ok) { return t > 103 ? ok : cesit(t) === ok ? -1 : cesit(t); };
    var ad = function (t, ok) { return t > 103 ? 'Sahte okey' : okeyMi(t, ok) ? 'Okey' : "".concat(RENK[tas(t).c], " ").concat(tas(t).n); };
    var PER = [], ICEREN = Array.from({ length: 52 }, function () { return []; });
    var per = function (k, s) { PER.push({ k: k, s: s, n: k.length }); k.forEach(function (x) { return ICEREN[x].push(PER.length - 1); }); };
    for (var b = 3; b < 6; b++) {
        var _loop_1 = function (c) {
            var _loop_3 = function (n) {
                per(Array.from({ length: b }, function (_, i) { return c * 13 + (n + i) % 13; }), 1);
            };
            for (var n = 0; n + b <= 14; n++) {
                _loop_3(n);
            }
        };
        for (var c = 0; c < 4; c++) {
            _loop_1(c);
        }
    }
    var _loop_2 = function (n) {
        per([0, 1, 2, 3].map(function (c) { return c * 13 + n; }), 0);
        var _loop_4 = function (y) {
            per([0, 1, 2, 3].filter(function (c) { return c !== y; }).map(function (c) { return c * 13 + n; }), 0);
        };
        for (var y = 0; y < 4; y++) {
            _loop_4(y);
        }
    };
    for (var n = 0; n < 13; n++) {
        _loop_2(n);
    }
    ICEREN.forEach(function (L) { return L.sort(function (a, b) { return PER[b].n - PER[a].n; }); });
    var say = function (L, ok) {
        var e_1, _a;
        var c = new Uint8Array(52);
        var j = 0;
        try {
            for (var L_1 = __values(L), L_1_1 = L_1.next(); !L_1_1.done; L_1_1 = L_1.next()) {
                var t = L_1_1.value;
                var d = degeri(t, ok);
                if (d < 0)
                    j++;
                else
                    c[d]++;
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (L_1_1 && !L_1_1.done && (_a = L_1.return)) _a.call(L_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
        return { c: c, j: j };
    };
    function bitis(L, ok) {
        if (L.length !== 14)
            return null;
        var _a = say(L, ok), c = _a.c, j = _a.j;
        return seriBitis(L, ok, c, j) || ciftBitis(L, ok, c, j);
    }
    function seriBitis(L, ok, c, J) {
        var Y = [];
        var n = 0;
        var bul = function (bas, j) {
            var e_2, _a, e_3, _b;
            if (++n > 60000)
                return false;
            while (bas < 52 && !c[bas])
                bas++;
            if (bas === 52) {
                if (!j)
                    return true;
                var k = j;
                try {
                    for (var Y_1 = __values(Y), Y_1_1 = Y_1.next(); !Y_1_1.done; Y_1_1 = Y_1.next()) {
                        var q = Y_1_1.value;
                        var p = PER[q.p];
                        while (k && (p.s ? p.n + q.ek < 13 : p.n + q.ek < 4)) {
                            q.ek++;
                            k--;
                        }
                    }
                }
                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                finally {
                    try {
                        if (Y_1_1 && !Y_1_1.done && (_a = Y_1.return)) _a.call(Y_1);
                    }
                    finally { if (e_2) throw e_2.error; }
                }
                if (!k)
                    return true;
                Y.forEach(function (q) { q.ek = 0; });
                return false;
            }
            var _loop_5 = function (p) {
                var e_4, _e;
                var K = PER[p].k;
                var y = 0;
                try {
                    for (var K_1 = (e_4 = void 0, __values(K)), K_1_1 = K_1.next(); !K_1_1.done; K_1_1 = K_1.next()) {
                        var x = K_1_1.value;
                        if (!c[x])
                            y++;
                    }
                }
                catch (e_4_1) { e_4 = { error: e_4_1 }; }
                finally {
                    try {
                        if (K_1_1 && !K_1_1.done && (_e = K_1.return)) _e.call(K_1);
                    }
                    finally { if (e_4) throw e_4.error; }
                }
                if (y > j)
                    return "continue";
                var al = K.map(function (x) { return c[x] ? 1 : 0; });
                K.forEach(function (x, i) { c[x] -= al[i]; });
                Y.push({ p: p, al: al, ek: 0 });
                if (bul(bas, j - y))
                    return { value: true };
                Y.pop();
                K.forEach(function (x, i) { c[x] += al[i]; });
            };
            try {
                for (var _c = __values(ICEREN[bas]), _d = _c.next(); !_d.done; _d = _c.next()) {
                    var p = _d.value;
                    var state_1 = _loop_5(p);
                    if (typeof state_1 === "object")
                        return state_1.value;
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (_d && !_d.done && (_b = _c.return)) _b.call(_c);
                }
                finally { if (e_3) throw e_3.error; }
            }
            return false;
        };
        if (!bul(0, J))
            return null;
        var E = L.slice(), cek = function (d) { var i = E.findIndex(function (t) { return degeri(t, ok) === d; }); return E.splice(i, 1)[0]; };
        return { cift: 0, per: Y.map(function (q) { var p = PER[q.p], R = p.k.map(function (x, i) { return q.al[i] ? cek(x) : cek(-1); }); var son = p.k[p.n - 1] % 13; for (var i = 0; i < q.ek; i++) {
                if (!p.s || p.k[0] % 13 + R.length < 13 && son !== 0) {
                    R.push(cek(-1));
                    son++;
                }
                else
                    R.unshift(cek(-1));
            } return R; }) };
    }
    function ciftBitis(L, ok, c, J) {
        var tek = 0;
        for (var i = 0; i < 52; i++)
            tek += c[i] & 1;
        if (tek > J)
            return null;
        var E = L.slice(), cek = function (d) { return E.splice(E.findIndex(function (t) { return degeri(t, ok) === d; }), 1)[0]; }, R = [];
        for (var i = 0; i < 52; i++) {
            for (var n = c[i]; n > 0; n -= 2)
                R.push(n > 1 ? [cek(i), cek(i)] : [cek(i), cek(-1)]);
        }
        while (E.length)
            R.push([E.pop(), E.pop()]);
        return { cift: 1, per: R };
    }
    var kova = Array.from({ length: 52 }, function () { return []; });
    function yakin(c0, sec, alt) {
        var c = c0, K = kova;
        for (var i = 0; i < 52; i++)
            K[i].length = 0;
        var top = 0;
        for (var i = 0; i < 52; i++)
            top += c[i];
        for (var i = 0; i < PER.length; i++) {
            var p = PER[i], k = p.k;
            var var_ = 0;
            for (var q = 0; q < p.n; q++)
                if (c[k[q]])
                    var_++;
            var y = p.n - var_;
            if (y > 1 || y && p.n > 3 && (!p.s || !c[k[0]] || !c[k[p.n - 1]]))
                continue;
            for (var q = 0; q < p.n; q++)
                if (c[k[q]])
                    K[k[q]].push(i);
        }
        for (var i = 0; i < 52; i++)
            if (K[i].length > 1)
                K[i].sort(function (a, b) { return PUAN(b) - PUAN(a); });
        function PUAN(i) {
            var e_5, _a;
            var v = 0;
            try {
                for (var _b = __values(PER[i].k), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var x = _c.value;
                    if (c[x])
                        v++;
                }
            }
            catch (e_5_1) { e_5 = { error: e_5_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_5) throw e_5.error; }
            }
            return v * 4 + (PER[i].n === v ? 2 : 0) - PER[i].n;
        }
        var en = alt === undefined ? -1 : alt, sc = [];
        var Y = [];
        var dugum = 0;
        var ara = function (i, u, k, e, s, kal) {
            var e_6, _a;
            while (i < 52 && !c[i])
                i++;
            if (i === 52 || k === 4) {
                var v = u + Math.min(4 - k, s + kal);
                if (v > en) {
                    en = v;
                    if (sec)
                        sc = Y.slice();
                }
                return;
            }
            if (u + Math.min(kal + Math.min(4 - k, s), 14 - 3 * k - e) <= en || ++dugum > 9000)
                return;
            try {
                for (var _b = __values(K[i]), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var a = _c.value;
                    var p = PER[a];
                    if (e + p.n - 3 > 2)
                        continue;
                    var al = 0, m = 0;
                    for (var q = 0; q < p.n; q++)
                        if (c[p.k[q]]) {
                            al++;
                            m |= 1 << q;
                        }
                    if (p.n - al > 1)
                        continue;
                    for (var q = 0; q < p.n; q++)
                        if (m >> q & 1)
                            c[p.k[q]]--;
                    Y.push([a, m]);
                    ara(i, u + al, k + 1, e + p.n - 3, s, kal - al);
                    Y.pop();
                    for (var q = 0; q < p.n; q++)
                        if (m >> q & 1)
                            c[p.k[q]]++;
                }
            }
            catch (e_6_1) { e_6 = { error: e_6_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_6) throw e_6.error; }
            }
            c[i]--;
            ara(i, u, k, e, s + 1, kal - 1);
            c[i]++;
        };
        ara(0, 0, 0, 0, 0, top);
        return sec ? { o: en, sec: sc } : en;
    }
    var ciftO = function (c) { var p = 0, s = 0; for (var i = 0; i < 52; i++) {
        if (c[i] > 1)
            p++;
        if (c[i] & 1)
            s++;
    } return p > 6 ? 14 : 2 * p + Math.min(7 - p, s); };
    var uzak = function (c, j) { return [Math.max(0, 14 - j - yakin(c)), Math.max(0, 14 - j - ciftO(c))]; };
    function perMi(L, ok) {
        var n = L.length;
        if (n < 3)
            return 0;
        var D = L.map(function (t) { return degeri(t, ok); }), G = D.filter(function (d) { return d >= 0; });
        if (!G.length)
            return n < 5 ? 1 : 0;
        var sy = G[0] % 13;
        if (n < 5 && G.every(function (d) { return d % 13 === sy; }) && new Set(G.map(function (d) { return d / 13 | 0; })).size === G.length)
            return 1;
        var c = G[0] / 13 | 0, i0 = D.findIndex(function (d) { return d >= 0; });
        if (!G.every(function (d) { return (d / 13 | 0) === c; }))
            return 0;
        var b = D[i0] % 13 - i0;
        if (b < 0 && D[i0] % 13 === 0)
            b = 13 - i0;
        if (b < 0 || b + n > 14)
            return 0;
        return D.every(function (d, i) { return d < 0 || d % 13 === (b + i) % 13; }) ? 1 : 0;
    }
    function diz(L, ok, cift) {
        var E = L.slice(), cek = function (d) { var i = E.findIndex(function (t) { return degeri(t, ok) === d; }); return i < 0 ? -1 : E.splice(i, 1)[0]; }, sira = function (t) { var d = degeri(t, ok); return d < 0 ? 99 : d; }, tek = function () { return E.slice().sort(function (a, b) { return sira(a) - sira(b); }); }, c = say(L, ok).c;
        if (cift) {
            var R = [];
            for (var i = 0; i < 52; i++)
                if (c[i] > 1)
                    R.push([cek(i), cek(i)]);
            return { ob: R, tek: tek() };
        }
        var _loop_6 = function (i) {
            if (L.length === 15 && (i === 0 || L[i] !== L[i - 1])) {
                var b = bitis(L.filter(function (_, x) { return x !== i; }), ok);
                if (b && !b.cift)
                    return { value: { ob: b.per, tek: [L[i]], bit: 1 } };
            }
        };
        for (var i = 0; i < L.length; i++) {
            var state_2 = _loop_6(i);
            if (typeof state_2 === "object")
                return state_2.value;
        }
        if (L.length === 14) {
            var b = bitis(L, ok);
            if (b && !b.cift)
                return { ob: b.per, tek: [], bit: 1 };
        }
        var y = yakin(c, 1), ob = y.sec.map(function (_a) {
            var _b = __read(_a, 2), a = _b[0], m = _b[1];
            return PER[a].k.filter(function (_, q) { return m >> q & 1; }).map(cek);
        });
        ob.sort(function (a, b) { return b.length - a.length; });
        return { ob: ob, tek: tek() };
    }
    g.OKEY = { RENK: RENK, tas: tas, cesit: cesit, okeyi: okeyi, okeyMi: okeyMi, degeri: degeri, ad: ad, say: say, bitis: bitis, yakin: yakin, ciftO: ciftO, uzak: uzak, perMi: perMi, diz: diz, PER: PER };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
(function (g) {
    'use strict';
    var RNK = ['#C31F1A', '#C98500', '#1763B8', '#1D1B1A'], SIM = ['M12 21C5 15 2 11.500 2 7.800 2 4.700 4.300 2.600 7 2.600c2 0 3.900 1.200 5 3.200 1.100-2 3-3.200 5-3.200 2.700 0 5 2.100 5 5.200 0 3.700-3 7.200-10 13.200z', 'M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 1 0 0-19z', 'M12 1.500C17 8 19.800 11.500 19.800 15.200a7.800 7.800 0 1 1-15.600 0C4.200 11.500 7 8 12 1.500z', 'M12 1.500l8.500 10.500L12 22.500 3.500 12z'], YIL = 'M12 1l3 7.200 7.800.6-6 5 1.900 7.600L12 17.300l-6.700 4.100 1.900-7.600-6-5 7.800-.6z', SR = '#0E7C74';
    var sim = function (d, r) { return "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"".concat(d, "\" fill=\"").concat(r, "\"/></svg>"); };
    function html(t, ok, s, ek) {
        if (s === void 0) { s = ''; }
        if (ek === void 0) { ek = ''; }
        var M = g.OKEY, q = M.tas(t), o = ok >= 0 && M.okeyMi(t, ok), ad = M.ad(t, ok);
        if (q.s)
            return "<i class=\"okT sh ".concat(s, "\" ").concat(ek, " aria-label=\"").concat(ad, "\">").concat(sim(YIL, SR)).concat(ok >= 0 ? "<b style=\"color:".concat(RNK[ok / 13 | 0], "\">").concat(ok % 13 + 1, "</b>") : '', "</i>");
        return "<i class=\"okT".concat(o ? ' ok' : '', " ").concat(s, "\" ").concat(ek, " aria-label=\"").concat(ad, "\"><b style=\"color:").concat(RNK[q.c], "\">").concat(q.n, "</b>").concat(sim(SIM[q.c], RNK[q.c]), "</i>");
    }
    function atlas(W, H) {
        var c = document.createElement('canvas'), x = c.getContext('2d'), w = W / 14, h = H / 5;
        c.width = W;
        c.height = H;
        x.fillStyle = '#F4E9CF';
        x.fillRect(0, 0, W, H);
        x.textAlign = 'center';
        x.textBaseline = 'alphabetic';
        var yol = function (d, r, cx, cy, b) { x.save(); x.translate(cx - b / 2, cy - b / 2); x.scale(b / 24, b / 24); x.fillStyle = r; x.fill(new Path2D(d)); x.restore(); };
        for (var k = 0; k < 4; k++)
            for (var n = 1; n < 14; n++) {
                var X = (n - .5) * w, Y = k * h;
                x.fillStyle = RNK[k];
                x.font = "900 ".concat(h * .56, "px Gabarito, Arial, sans-serif");
                x.fillText(String(n), X, Y + h * .565, w * .84);
                yol(SIM[k], RNK[k], X, Y + h * .76, h * .21);
            }
        yol(YIL, SR, w * .5, h * 4.5, h * .46);
        return c;
    }
    g.OKEYT = { html: html, atlas: atlas, RNK: RNK, SIM: SIM };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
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
    var TW = 1, TH = 1.36, TD = .34, GR = .075;
    var VS = "attribute vec3 a_p;attribute vec3 a_n;attribute vec3 a_u;uniform mat4 u_pv;uniform mat4 u_m;uniform vec3 u_goz;varying vec3 v_n;varying vec3 v_u;varying vec3 v_g;\nvoid main(){vec4 w=u_m*vec4(a_p,1.0);v_n=(u_m*vec4(a_n,0.0)).xyz;v_u=a_u;v_g=u_goz-w.xyz;gl_Position=u_pv*w;}";
    var FS = "precision mediump float;varying vec3 v_n;varying vec3 v_u;varying vec3 v_g;uniform sampler2D u_d;uniform float u_t;uniform vec4 u_c;uniform vec4 u_y;\nvoid main(){if(u_t>2.5){vec2 q=abs(v_u.xy)*u_y.xy-u_y.xy+vec2(u_y.z);float d=length(max(q,0.0))+min(max(q.x,q.y),0.0)-u_y.z;if(u_t<3.5){float s=1.0-smoothstep(-u_y.w,0.0,d);gl_FragColor=vec4(0.01,0.05,0.08,s*s*u_c.a);return;}\nfloat h=1.0-smoothstep(u_y.w*0.6,u_y.w,abs(d+u_y.w)),i=d<-u_y.w?0.16:0.0;gl_FragColor=vec4(u_c.rgb,max(h,i)*u_c.a);return;}\nif(u_t<0.5){gl_FragColor=vec4(texture2D(u_d,v_u.xy).rgb*u_c.rgb,1.0);return;}\nvec3 n=normalize(v_n),e=normalize(v_g),L=vec3(-0.42,0.80,0.43),b=normalize(e+L);float l=max(dot(n,L),0.0),s=max(dot(n,b),0.0),fr=1.0-max(dot(n,e),0.0);\nif(u_t<1.5){vec3 c=vec3(0.957,0.914,0.812);if(v_u.z>0.5)c=texture2D(u_d,u_y.xy+v_u.xy*u_y.zw).rgb;c=c*(0.46+0.60*l+0.08*n.y)+vec3(1.0,0.97,0.9)*pow(s,38.0)*0.26+vec3(0.06)*fr*fr;gl_FragColor=vec4(c*u_c.rgb,u_c.a);return;}\nvec3 c=texture2D(u_d,v_u.xy).rgb;c=c*(0.40+0.68*l)*v_u.z+vec3(1.0,0.9,0.7)*pow(s,26.0)*0.14;gl_FragColor=vec4(c,1.0);}";
    var carp = function (a, b) { var o = new Float32Array(16); for (var i = 0; i < 4; i++)
        for (var j = 0; j < 4; j++) {
            var t = 0;
            for (var k = 0; k < 4; k++)
                t += a[k * 4 + j] * b[i * 4 + k];
            o[i * 4 + j] = t;
        } return o; };
    var yum = function (t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }, mix = function (a, b, t) { return a + (b - a) * t; }, PI = Math.PI;
    function tasAg(D) {
        var e_1, _a;
        var V = [], I = [], H = [TW / 2, TD / 2, TH / 2], E = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]], adim = [];
        for (var i = 0; i <= D; i++) {
            var u = i / D * 2 - 1;
            adim.push(u);
        }
        var _loop_1 = function (e) {
            var e_2, _b;
            var a = e[1] ? [1, 0, 0] : [0, 1, 0], c = [e[1] * a[2] - e[2] * a[1], e[2] * a[0] - e[0] * a[2], e[0] * a[1] - e[1] * a[0]], b = V.length / 9;
            var nok = function (u, h) { var s = Math.sign(u), m = Math.abs(u), k = D / 2, x = Math.round(m * k); return s * (x === 0 ? 0 : x === 1 ? h - GR : h - GR + GR * Math.sin((x - 1) / (k - 1) * PI / 2)); }, ha = Math.abs(a[0]) ? H[0] : H[1], hc = Math.abs(c[0]) ? H[0] : Math.abs(c[1]) ? H[1] : H[2], he = Math.abs(e[0]) ? H[0] : Math.abs(e[1]) ? H[1] : H[2];
            var _loop_2 = function (u) {
                var e_3, _c;
                var _loop_3 = function (w) {
                    var p = [0, 1, 2].map(function (q) { return e[q] * he + a[q] * nok(u, ha) + c[q] * nok(w, hc); }), m = p.map(function (q, i) { return Math.max(-(H[i] - GR), Math.min(H[i] - GR, q)); }), d = p.map(function (q, i) { return q - m[i]; }), l = Math.hypot(d[0], d[1], d[2]) || 1, n = d.map(function (q) { return q / l; }), r = m.map(function (q, i) { return q + n[i] * GR; });
                    V.push(r[0], r[1], r[2], n[0], n[1], n[2], r[0] / TW + .5, r[2] / TH + .5, e[1] > 0 ? 1 : 0);
                };
                try {
                    for (var adim_2 = (e_3 = void 0, __values(adim)), adim_2_1 = adim_2.next(); !adim_2_1.done; adim_2_1 = adim_2.next()) {
                        var w = adim_2_1.value;
                        _loop_3(w);
                    }
                }
                catch (e_3_1) { e_3 = { error: e_3_1 }; }
                finally {
                    try {
                        if (adim_2_1 && !adim_2_1.done && (_c = adim_2.return)) _c.call(adim_2);
                    }
                    finally { if (e_3) throw e_3.error; }
                }
            };
            try {
                for (var adim_1 = (e_2 = void 0, __values(adim)), adim_1_1 = adim_1.next(); !adim_1_1.done; adim_1_1 = adim_1.next()) {
                    var u = adim_1_1.value;
                    _loop_2(u);
                }
            }
            catch (e_2_1) { e_2 = { error: e_2_1 }; }
            finally {
                try {
                    if (adim_1_1 && !adim_1_1.done && (_b = adim_1.return)) _b.call(adim_1);
                }
                finally { if (e_2) throw e_2.error; }
            }
            for (var i = 0; i < D; i++)
                for (var j = 0; j < D; j++) {
                    var q = b + i * (D + 1) + j;
                    I.push(q, q + 1, q + D + 1, q + 1, q + D + 2, q + D + 1);
                }
        };
        try {
            for (var E_1 = __values(E), E_1_1 = E_1.next(); !E_1_1.done; E_1_1 = E_1.next()) {
                var e = E_1_1.value;
                _loop_1(e);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (E_1_1 && !E_1_1.done && (_a = E_1.return)) _a.call(E_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
        return { V: V, I: I };
    }
    var KES = [[1.02, 0], [1.02, .34], [.94, .42], [.80, .42], [.74, .30], [.18, .36], [.08, 1.02], [.02, 1.10], [-.10, 1.10], [-.16, .98], [-.66, 1.04], [-.74, 1.62], [-.82, 1.70], [-.98, 1.70], [-1.06, 1.62], [-1.10, 0]];
    function istAg(IB) {
        var e_4, _a, e_5, _b, e_6, _c;
        var V = [], I = [], x = IB / 2;
        var u = 0;
        for (var i = 0; i < KES.length - 1; i++) {
            var a = KES[i], b = KES[i + 1], dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy), n = [0, -dz / l, dy / l], s = V.length / 9, k = function (y) { return .62 + Math.min(1, y / 1.1) * .42; };
            try {
                for (var _d = (e_4 = void 0, __values([[-x, a, u], [x, a, u], [x, b, u + l], [-x, b, u + l]])), _e = _d.next(); !_e.done; _e = _d.next()) {
                    var _f = __read(_e.value, 3), X = _f[0], p = _f[1], w = _f[2];
                    V.push(X, p[1], p[0], n[0], n[1], n[2], X / (IB + .3) + .5, w / 4.4, k(p[1]));
                }
            }
            catch (e_4_1) { e_4 = { error: e_4_1 }; }
            finally {
                try {
                    if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
                }
                finally { if (e_4) throw e_4.error; }
            }
            I.push(s, s + 1, s + 2, s, s + 2, s + 3);
            u += l;
        }
        try {
            for (var _g = __values([1, -1]), _h = _g.next(); !_h.done; _h = _g.next()) {
                var s = _h.value;
                var b = V.length / 9;
                V.push(s * x, .3, 0, s, 0, 0, .1, .5, .8);
                try {
                    for (var KES_1 = (e_6 = void 0, __values(KES)), KES_1_1 = KES_1.next(); !KES_1_1.done; KES_1_1 = KES_1.next()) {
                        var p = KES_1_1.value;
                        V.push(s * x, p[1], p[0], s, 0, 0, .05 + p[1] * .05, .5 + p[0] * .22, .62 + Math.min(1, p[1]) * .3);
                    }
                }
                catch (e_6_1) { e_6 = { error: e_6_1 }; }
                finally {
                    try {
                        if (KES_1_1 && !KES_1_1.done && (_c = KES_1.return)) _c.call(KES_1);
                    }
                    finally { if (e_6) throw e_6.error; }
                }
                for (var i = 1; i < KES.length; i++)
                    s > 0 ? I.push(b, b + i + 1, b + i) : I.push(b, b + i, b + i + 1);
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (_h && !_h.done && (_b = _g.return)) _b.call(_g);
            }
            finally { if (e_5) throw e_5.error; }
        }
        return { V: V, I: I };
    }
    var duz = function (a, b, f) { return ({ V: [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(function (_a) {
            var _b = __read(_a, 2), p = _b[0], q = _b[1];
            return __spreadArray([p * a, 0, q * b, 0, 1, 0], __read(f(p, q)), false);
        }), I: [0, 2, 1, 0, 3, 2] }); };
    var rasl = function (n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
    function kur(tuval, o) {
        var _this = this;
        var gl = tuval.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }) || tuval.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: false });
        if (!gl)
            return null;
        var M = g.OKEY;
        var sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS))
            throw new Error(gl.getShaderInfoLog(x)); return x; }, pr = gl.createProgram();
        gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
        gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
        ['a_p', 'a_n', 'a_u'].forEach(function (a, i) { return gl.bindAttribLocation(pr, i, a); });
        gl.linkProgram(pr);
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS))
            throw new Error(gl.getProgramInfoLog(pr));
        gl.useProgram(pr);
        var U = {};
        ['u_pv', 'u_m', 'u_goz', 'u_d', 'u_t', 'u_c', 'u_y'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
        for (var i = 0; i < 3; i++)
            gl.enableVertexAttribArray(i);
        var yukle = function (A) { var v = gl.createBuffer(), i = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(A.V), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(A.I), gl.STATIC_DRAW); return { v: v, i: i, n: A.I.length }; };
        var YB = !!o.yb, SR = YB ? 11 : 8, IB = YB ? 12.05 : 8.9, XM = 9.3, ZM = 8.1, AG = __assign({ tas: yukle(tasAg(o.sade ? 8 : 6)), kare: yukle(duz(1, 1, function (p, q) { return [p, q, 0]; })), ist: yukle(istAg(IB)) }, (o.sade ? {} : { masa: yukle(duz(XM, ZM, function (p, q) { return [p * .5 + .5, q * .5 + .5, 1]; })) }));
        var doku = function (k, mip) {
            var e_7, _a;
            var t = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, t);
            if (!k)
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([40, 112, 134]));
            else
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, k);
            try {
                for (var _b = __values([gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var a = _c.value;
                    gl.texParameteri(gl.TEXTURE_2D, a, gl.CLAMP_TO_EDGE);
                }
            }
            catch (e_7_1) { e_7 = { error: e_7_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_7) throw e_7.error; }
            }
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
            if (mip) {
                gl.generateMipmap(gl.TEXTURE_2D);
                var x = gl.getExtension('EXT_texture_filter_anisotropic');
                if (x)
                    gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4);
            }
            return t;
        };
        var acik = true;
        var DK = { tas: doku(null), masa: doku(null), ist: doku(null) };
        var resim = function (ad, n, m) { return new Promise(function (r) { var im = new Image(); im.onload = function () { if (acik) {
            var c = document.createElement('canvas');
            c.width = n;
            c.height = m;
            c.getContext('2d').drawImage(im, 0, 0, n, m);
            DK[ad] = doku(c, 1);
            iste();
        } r(); }; im.onerror = function () { return r(); }; im.src = o.doku[ad]; }); };
        var yazi = function () { return __awaiter(_this, void 0, void 0, function () { var e_8; return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    if (!document.fonts) return [3, 2];
                    return [4, Promise.race([document.fonts.load('900 60px Gabarito', '1'), new Promise(function (r) { return setTimeout(r, 2500); })])];
                case 1:
                    _a.sent();
                    _a.label = 2;
                case 2: return [3, 4];
                case 3:
                    e_8 = _a.sent();
                    void e_8;
                    return [3, 4];
                case 4:
                    if (acik) {
                        DK.tas = doku(g.OKEYT.atlas(2048, 1024), 1);
                        iste();
                    }
                    return [2];
            }
        }); }); }, hazir = Promise.all(__spreadArray([yazi(), resim('ist', 1024, 256)], __read((o.sade ? [] : [resim('masa', 1024, 1024)])), false));
        var SD = !!o.sade, ZG = SD ? 3.95 : ZM, KO = SD ? [5.7, YB ? 2.72 : 2.66] : [6.55, 5.95], TS = SD ? YB ? 1.3 : 1.42 : 1.5, RS = SD ? YB ? .47 : .68 : YB ? .8 : 1, IZ = SD ? [ZG - RS * 1.02, 7] : [6.35, 7.45];
        var XG = SD ? 7.9 : XM, bak = 0;
        var yon = function (y) { return (y - bak + 4) % 4; }, ACI = [0, PI / 2, PI, -PI / 2];
        var kose = function (y) { var p = yon(y); return [p === 0 || p === 1 ? KO[0] : -KO[0], p === 0 || p === 3 ? KO[1] : -KO[1]]; };
        var DO = YB ? SD ? { k: .56, x: -3.6, z: -1.92, n: 4 } : { k: .66, x: -2.6, z: -4.05, n: 4 } : SD ? { k: .67, x: -1.05, z: .95, n: 5 } : { k: .9, x: 0, z: -1.05, n: 5 }, DS = TS * DO.k, DX = 1.13 * DS, DZ = 1.5 * DS, DSR = YB ? 1 : 2, desteYer = function (i) { var q = i / 5 | 0; return { x: DO.x + (q % DO.n - (DO.n - 1) / 2) * DX, y: TD * DS * (i % 5 + .5), z: DO.z + ((q / DO.n | 0) - (DSR - 1) / 2) * DZ, ry: (rasl(i) - .5) * .05, rx: PI, s: DS }; };
        var GO = YB ? SD ? { x: 2.75, z: -1.92, s: .98 } : { x: 2.3, z: -4.05, s: 1.1 } : SD ? { x: 2.7, z: .95, s: TS * 1.16 } : { x: 0, z: 3.05, s: TS * 1.16 }, gosYer = function () { return ({ x: GO.x, y: TD * GO.s / 2, z: GO.z, ry: 0, rx: 0, s: GO.s }); }, atYer = function (y, n, t) { var k = kose(y); return { x: k[0] + (rasl(t) - .5) * .22, y: TD * TS * (n + .5), z: k[1] + (rasl(t + 200) - .5) * .18, ry: (rasl(t + 400) - .5) * .16, rx: 0, s: TS }; };
        var istak = function (y) { var p = yon(y), x = SD ? XG - RS * 1.04 : IZ[1]; return { p: p, x: [0, x, 0, -x][p], z: [IZ[0], 0, -IZ[0], 0][p], a: ACI[p] }; };
        var istYer = function (y, i) { var k = istak(y); if (SD && !k.p)
            return { x: 0, y: .8, z: ZG + 1.9, ry: 0, rx: 0, s: TS }; var on = i < SR, lx = ((i % SR) - (SR - 1) / 2) * 1.045 * RS, lz = (on ? .36 : -.48) * RS, ly = (on ? 1.02 : 1.72) * RS, c = Math.cos(k.a), s = Math.sin(k.a); return { x: k.x + lx * c + lz * s, y: ly, z: k.z - lx * s + lz * c, ry: k.a, rx: 1.24, s: RS }; };
        var PA = function () { return SD ? { x: XG - 3.05, z0: -1.12, z1: ZG - .1, en: 1.16 } : { x: 5.35, z0: -3.2, z1: 5.1, en: 1.3 }; };
        var PL = [], PY = {};
        function perYer(L) {
            var A = PA(), W = A.x * 2, H = A.z1 - A.z0, T = {}, KU = [];
            if (!L.length)
                return { T: T, KU: KU, s: 1 };
            var dene = function (s) { var R = [[]]; var u = 0; L.forEach(function (p, i) { var w = p.L.length * 1.03 * s; if (u && u + w + .42 * s > W) {
                R.push([]);
                u = 0;
            } R[R.length - 1].push(i); u += w + (u ? .42 * s : 0); }); return R; };
            var s = A.en, R = dene(s);
            while (s > .42 && (R.length * 1.52 * s > H || L.some(function (p) { return p.L.length * 1.03 * s > W; }))) {
                s -= .02;
                R = dene(s);
            }
            var ph = Math.min(1.72 * s, H / R.length), z0 = A.z0 + (H - ph * R.length) * (SD ? .5 : .35);
            R.forEach(function (r, n) { var w = r.reduce(function (t, i) { return t + L[i].L.length * 1.03 * s; }, 0) + (r.length - 1) * .42 * s; var x = -w / 2; r.forEach(function (i) { var b = L[i].L.length * 1.03 * s, z = z0 + ph * (n + .5); KU[i] = { x: x + b / 2, z: z, a: b / 2, b: TH * s / 2, s: s }; L[i].L.forEach(function (t, j) { T[t] = { x: x + (j + .5) * 1.03 * s, y: TD * s / 2, z: z, ry: (rasl(t) - .5) * .02, rx: 0, s: s }; }); x += b + .42 * s; }); });
            return { T: T, KU: KU, s: s };
        }
        var KU = [];
        var perKoy = function (L) { PL = (L || []).map(function (p) { return ({ y: p.y, c: p.c, L: p.L.slice() }); }); var q = perYer(PL); PY = q.T; KU = q.KU; };
        function perler(L, y, ms) {
            return __awaiter(this, void 0, void 0, function () {
                var once, q, yn, esk, D0;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            once = PY;
                            PL = L.map(function (p) { return ({ y: p.y, c: p.c, L: p.L.slice() }); });
                            q = perYer(PL), yn = Object.keys(q.T).filter(function (t) { return !once[t]; });
                            KU = q.KU;
                            PY = __assign({}, once);
                            esk = Object.keys(once).filter(function (t) { return q.T[t]; });
                            Object.keys(once).forEach(function (t) { if (!q.T[t])
                                delete PY[t]; });
                            D0 = Object.fromEntries(esk.map(function (t) { return [t, __assign({}, once[t])]; }));
                            return [4, Promise.all(__spreadArray([canlan(ms * .7, function (u) { var e = yum(u); esk.forEach(function (t) { var a = D0[t], b = q.T[t]; PY[t] = __assign(__assign({}, b), { x: mix(a.x, b.x, e), z: mix(a.z, b.z, e), y: mix(a.y, b.y, e), s: mix(a.s, b.s, e) }); }); })], __read(yn.map(function (t, i) { return __awaiter(_this, void 0, void 0, function () { var a; return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4, uyu(Math.min(ms * .9, i * 38))];
                                        case 1:
                                            _a.sent();
                                            if (!acik)
                                                return [2];
                                            D.hs[y] = Math.max(0, D.hs[y] - 1);
                                            a = istYer(y, D.hs[y]);
                                            return [4, uc(__assign(__assign({}, a), { rx: SD ? 0 : a.rx, x: a.x + (SD && !yon(y) ? q.T[t].x * .8 : 0) }), q.T[t], +t, ms, 1.1)];
                                        case 2:
                                            _a.sent();
                                            PY[t] = q.T[t];
                                            o.ses('at', .8);
                                            iste();
                                            return [2];
                                    }
                                }); }); })), false))];
                        case 1:
                            _a.sent();
                            iste();
                            return [2];
                    }
                });
            });
        }
        var W = 2, Hh = 2, PV = null, goz = [0, 10, 10];
        var eg = (o.egim || 62) * PI / 180, FV = (o.fov || 20) * PI / 180;
        function kamera() {
            var e_9, _a, e_10, _b, e_11, _c, e_12, _d, e_13, _e;
            var en = W / Hh, f = 1 / Math.tan(FV / 2), ile = [0, -Math.sin(eg), -Math.cos(eg)], ust = [0, Math.cos(eg), -Math.sin(eg)], KS = [];
            try {
                for (var _f = __values([-XG, XG]), _g = _f.next(); !_g.done; _g = _f.next()) {
                    var x = _g.value;
                    try {
                        for (var _h = (e_10 = void 0, __values([-ZG, ZG])), _j = _h.next(); !_j.done; _j = _h.next()) {
                            var z_1 = _j.value;
                            try {
                                for (var _k = (e_11 = void 0, __values(SD ? [0, .3] : [-.2, .4])), _l = _k.next(); !_l.done; _l = _k.next()) {
                                    var y = _l.value;
                                    KS.push([x, y, z_1]);
                                }
                            }
                            catch (e_11_1) { e_11 = { error: e_11_1 }; }
                            finally {
                                try {
                                    if (_l && !_l.done && (_c = _k.return)) _c.call(_k);
                                }
                                finally { if (e_11) throw e_11.error; }
                            }
                        }
                    }
                    catch (e_10_1) { e_10 = { error: e_10_1 }; }
                    finally {
                        try {
                            if (_j && !_j.done && (_b = _h.return)) _b.call(_h);
                        }
                        finally { if (e_10) throw e_10.error; }
                    }
                }
            }
            catch (e_9_1) { e_9 = { error: e_9_1 }; }
            finally {
                try {
                    if (_g && !_g.done && (_a = _f.return)) _a.call(_f);
                }
                finally { if (e_9) throw e_9.error; }
            }
            try {
                for (var _m = __values([-4, 4]), _o = _m.next(); !_o.done; _o = _m.next()) {
                    var x = _o.value;
                    KS.push(SD ? [x * .7, 1.3 * RS, -ZG] : [x, 2.4, -7]);
                }
            }
            catch (e_12_1) { e_12 = { error: e_12_1 }; }
            finally {
                try {
                    if (_o && !_o.done && (_d = _m.return)) _d.call(_m);
                }
                finally { if (e_12) throw e_12.error; }
            }
            var u = 30, kay = 0;
            for (var n = 0; n < 60; n++) {
                var mx = 0, a = 9, b = -9;
                try {
                    for (var KS_1 = (e_13 = void 0, __values(KS)), KS_1_1 = KS_1.next(); !KS_1_1.done; KS_1_1 = KS_1.next()) {
                        var p = KS_1_1.value;
                        var y = p[1] - Math.sin(eg) * u, zz = p[2] - Math.cos(eg) * u, zc = y * ile[1] + zz * ile[2], yc = y * ust[1] + zz * ust[2];
                        mx = Math.max(mx, Math.abs(p[0]) * f / en / zc);
                        a = Math.min(a, yc * f / zc);
                        b = Math.max(b, yc * f / zc);
                    }
                }
                catch (e_13_1) { e_13 = { error: e_13_1 }; }
                finally {
                    try {
                        if (KS_1_1 && !KS_1_1.done && (_e = KS_1.return)) _e.call(KS_1);
                    }
                    finally { if (e_13) throw e_13.error; }
                }
                var k = Math.max(mx, (b - a) / 2);
                u *= k / (o.pay || .985);
                kay = (a + b) / 2;
                if (Math.abs(k - (o.pay || .985)) < .0005)
                    break;
            }
            goz = [0, Math.sin(eg) * u, Math.cos(eg) * u];
            var z = ile.map(function (q) { return -q; }), N = 1, F = u + 40, P = new Float32Array([f / en, 0, 0, 0, 0, f, 0, 0, 0, kay, (F + N) / (N - F), -1, 0, 0, 2 * F * N / (N - F), 0]), V = new Float32Array([1, 0, 0, 0, 0, ust[1], z[1], 0, 0, ust[2], z[2], 0, 0, -(ust[1] * goz[1] + ust[2] * goz[2]), -(z[1] * goz[1] + z[2] * goz[2]), 1]);
            PV = carp(P, V);
            isin.a = { en: en, f: f, kay: kay, ile: ile, ust: ust };
        }
        function isin(px, py, y) { var A = isin.a, nx = px / W * 2 - 1, ny = 1 - py / Hh * 2, a = nx * A.en / A.f, b = (ny + A.kay) / A.f, d = [a, A.ust[1] * b + A.ile[1], A.ust[2] * b + A.ile[2]], t = (y - goz[1]) / d[1]; return [d[0] * t, goz[2] + d[2] * t]; }
        function ekrana(x, y, z) { var m = PV, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) / 2 * W, (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) / 2 * Hh]; }
        var D = { kal: 0, gos: -1, at: [[], [], [], []], an: [0, 0, 0, 0], hs: [0, 0, 0, 0], son: -1 }, IS = { yer: [], per: [] };
        var UC = [];
        function koy(d, b) { if (b !== undefined)
            bak = b; AN.splice(0).forEach(function (a) { return a.bit(); }); UC.length = 0; D = { kal: d.kal, gos: d.gos, at: d.at.map(function (L) { return L.slice(); }), an: d.an.slice(), hs: d.hs.slice(), son: d.son === undefined ? -1 : d.son }; perKoy(d.per); iste(); }
        var AN = [];
        var krNo = 0;
        var iste = function () { if (!krNo && acik)
            krNo = requestAnimationFrame(dongu); };
        function dongu(t) { krNo = 0; if (!acik)
            return; for (var i = AN.length - 1; i >= 0; i--) {
            var a = AN[i];
            if (a.t0 === undefined)
                a.t0 = t;
            var u = a.ms ? Math.min(1, (t - a.t0) / a.ms) : 1;
            a.f(u);
            if (u >= 1) {
                var j = AN.indexOf(a);
                if (j >= 0)
                    AN.splice(j, 1);
                a.bit();
            }
        } ciz(); if (AN.length)
            iste(); }
        var canlan = function (ms, f) { return new Promise(function (bit) { AN.push({ ms: ms, f: f, bit: bit }); iste(); }); }, uyu = function (ms) { return new Promise(function (r) { return setTimeout(r, ms); }); };
        function uc(a, b, t, ms, tepe, kat) {
            return __awaiter(this, void 0, void 0, function () { var q, H, dr, i; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        q = __assign(__assign({}, a), { t: t, kat: kat || 1 });
                        UC.push(q);
                        H = Math.max(a.y, b.y) + (tepe === undefined ? 1.5 : tepe);
                        dr = b.ry - a.ry;
                        while (dr > PI)
                            dr -= 2 * PI;
                        while (dr < -PI)
                            dr += 2 * PI;
                        return [4, canlan(ms, function (u) { var e = yum(u), k = 1 - Math.pow(Math.abs(2 * e - 1), 2.2); q.x = mix(a.x, b.x, e); q.z = mix(a.z, b.z, e); q.y = mix(a.y, b.y, e) + (H - Math.max(a.y, b.y)) * k; q.ry = a.ry + dr * e; q.rx = mix(a.rx, b.rx, yum((u - .15) / .7)); q.s = mix(a.s, b.s, e); })];
                    case 1:
                        _a.sent();
                        i = UC.indexOf(q);
                        if (i >= 0)
                            UC.splice(i, 1);
                        return [2];
                }
            }); });
        }
        function dagit(d, b, ms) {
            return __awaiter(this, void 0, void 0, function () {
                var kz, a, L, _loop_4, n;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            koy(__assign(__assign({}, d), { hs: [0, 0, 0, 0], gos: -1, at: [[], [], [], []], an: [0, 0, 0, 0], son: -1 }), b);
                            kz = YB ? 20 : 12, a = desteYer(YB ? 7 : 12), L = [];
                            a.y = 1.2;
                            a.x = DO.x;
                            if (YB) {
                                a.x = 0;
                                a.z = 0;
                                a.s = TS;
                            }
                            _loop_4 = function (n) {
                                L.push((function () { return __awaiter(_this, void 0, void 0, function () { var y, t; return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4, uyu(ms * .66 / kz * n)];
                                        case 1:
                                            _a.sent();
                                            if (!acik)
                                                return [2];
                                            y = (b + 3 + n) % 4, t = istYer(y, 3);
                                            o.ses('tas', .5);
                                            return [4, uc(__assign({}, a), __assign(__assign({}, t), { rx: SD && !yon(y) ? PI : t.rx }), -1, ms * .24, 2, 5)];
                                        case 2:
                                            _a.sent();
                                            D.hs[y] = Math.min(d.hs[y], D.hs[y] + 5);
                                            iste();
                                            return [2];
                                    }
                                }); }); })());
                            };
                            for (n = 0; n < kz; n++) {
                                _loop_4(n);
                            }
                            return [4, Promise.all(L)];
                        case 1:
                            _a.sent();
                            if (!acik)
                                return [2];
                            D.hs = d.hs.slice();
                            return [4, uyu(ms * .06)];
                        case 2:
                            _a.sent();
                            return [4, gosAc(d.gos, ms * .26)];
                        case 3:
                            _a.sent();
                            return [2];
                    }
                });
            });
        }
        function gosAc(t, ms) {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, uc(desteYer(Math.max(0, D.kal - 1)), gosYer(), t, ms, 2.2)];
                    case 1:
                        _a.sent();
                        D.gos = t;
                        o.ses('at', 1);
                        iste();
                        return [2];
                }
            }); });
        }
        function cek(y, sol, t, ms) {
            return __awaiter(this, void 0, void 0, function () { var a, x, n, b; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (sol) {
                            x = (y + 3) % 4, n = Math.min(3, D.an[x] - 1);
                            a = atYer(x, Math.max(0, n), t);
                            D.at[x].pop();
                            D.an[x]--;
                        }
                        else {
                            D.kal = Math.max(0, D.kal - 1);
                            a = desteYer(D.kal);
                        }
                        iste();
                        o.ses('tas', .7);
                        b = istYer(y, D.hs[y]);
                        return [4, uc(a, __assign(__assign({}, b), { rx: SD && !yon(y) ? sol ? 0 : PI : b.rx }), sol ? t : -1, ms, SD ? .9 : 2)];
                    case 1:
                        _a.sent();
                        D.hs[y]++;
                        iste();
                        return [2];
                }
            }); });
        }
        function don(y, x, t, ms) {
            return __awaiter(this, void 0, void 0, function () { var a; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        D.hs[y] = Math.max(0, D.hs[y] - 1);
                        a = istYer(y, D.hs[y]);
                        return [4, uc(__assign(__assign({}, a), { rx: SD && !yon(y) ? 0 : a.rx }), atYer(x, Math.min(3, D.an[x]), t), t, ms, 1)];
                    case 1:
                        _a.sent();
                        D.at[x].push(t);
                        D.an[x]++;
                        o.ses('at', .8);
                        iste();
                        return [2];
                }
            }); });
        }
        function at(y, t, ms) {
            return __awaiter(this, void 0, void 0, function () { var a, n; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        D.hs[y] = Math.max(0, D.hs[y] - 1);
                        a = istYer(y, D.hs[y]), n = Math.min(3, D.an[y]);
                        iste();
                        return [4, uc(__assign(__assign({}, a), { rx: SD && !yon(y) ? 0 : a.rx }), atYer(y, n, t), t, ms, SD ? .9 : 1.6)];
                    case 1:
                        _a.sent();
                        if (D.at[y].length > 3)
                            D.at[y].shift();
                        D.at[y].push(t);
                        D.an[y]++;
                        o.ses('at', 1);
                        iste();
                        return [2];
                }
            }); });
        }
        var sonYer = function () { return ({ x: YB ? 0 : DO.x, y: YB ? 1.1 : D.kal ? TD * DS * 5 + TD * TS * .7 : TD * TS * .7, z: YB ? .8 : DO.z, ry: .06, rx: 0, s: TS * 1.3 }); };
        function bit(y, t, ms) {
            return __awaiter(this, void 0, void 0, function () { var a; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        D.hs[y] = Math.max(0, D.hs[y] - 1);
                        a = istYer(y, 7);
                        iste();
                        return [4, uc(__assign(__assign({}, a), { rx: SD && !yon(y) ? 0 : a.rx }), sonYer(), t, ms, 3)];
                    case 1:
                        _a.sent();
                        D.son = t;
                        o.ses('bit', 1);
                        iste();
                        return [2];
                }
            }); });
        }
        var MT = new Float32Array(16);
        var mat = function (q) { var c = Math.cos(q.ry), s = Math.sin(q.ry), d = Math.cos(q.rx), e = Math.sin(q.rx), k = q.s; MT[0] = c * k; MT[1] = 0; MT[2] = -s * k; MT[3] = 0; MT[4] = s * e * k; MT[5] = d * k; MT[6] = c * e * k; MT[7] = 0; MT[8] = s * d * k; MT[9] = -e * k; MT[10] = c * d * k; MT[11] = 0; MT[12] = q.x; MT[13] = q.y; MT[14] = q.z; MT[15] = 1; return MT; };
        var bagli = null;
        var bag = function (a) { if (bagli === a)
            return; bagli = a; gl.bindBuffer(gl.ARRAY_BUFFER, a.v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, a.i); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 36, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 36, 12); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 36, 24); }, bas = function (a, m) { bag(a); gl.uniformMatrix4fv(U.u_m, false, m); gl.drawElements(gl.TRIANGLES, a.n, gl.UNSIGNED_SHORT, 0); };
        var yuzu = function (t) { var k = t < 0 ? [13, 4] : t > 103 ? [0, 4] : [M.tas(t).n - 1, M.tas(t).c]; gl.uniform4f(U.u_y, (k[0] + .03) / 14, (k[1] + .015) / 5, .94 / 14, .97 / 5); }, tasCiz = function (q, t) { yuzu(t); bas(AG.tas, mat(q)); };
        var kare = function (x, y, z, a, b, ry) { var c = Math.cos(ry), s = Math.sin(ry); MT.fill(0); MT[0] = c * a; MT[2] = -s * a; MT[5] = 1; MT[8] = s * b; MT[10] = c * b; MT[12] = x; MT[13] = y; MT[14] = z; MT[15] = 1; return MT; };
        var golge = function (x, y, z, a, b, ry, yum_, g1) { gl.uniform4f(U.u_c, 0, 0, 0, g1); gl.uniform4f(U.u_y, a, b, Math.min(a, b) * .5, yum_); bas(AG.kare, kare(x, y, z, a, b, ry)); }, tGolge = function (q, yr) { var d = Math.max(0, q.y - TD * q.s / 2 - yr), e = .16 * q.s + d * .22; golge(q.x + .06 + d * .42, yr + .012, q.z - .05 - d * .42, TW / 2 * q.s + e, TH / 2 * q.s + e, q.ry, e * 1.9, .62 / (1 + d * .55)); };
        function ciz() {
            var e_14, _a, e_15, _b, e_16, _c, e_17, _d, e_18, _e, e_19, _f;
            if (!acik || !PV || gl.isContextLost())
                return;
            gl.viewport(0, 0, tuval.width, tuval.height);
            gl.clearColor(0, 0, 0, 0);
            gl.depthMask(true);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            gl.enable(gl.DEPTH_TEST);
            gl.disable(gl.BLEND);
            gl.uniformMatrix4fv(U.u_pv, false, PV);
            gl.uniform3fv(U.u_goz, goz);
            if (!SD) {
                gl.bindTexture(gl.TEXTURE_2D, DK.masa);
                gl.uniform1f(U.u_t, 0);
                gl.uniform4f(U.u_c, 1, 1, 1, 1);
                MT.fill(0);
                MT[0] = MT[5] = MT[10] = MT[15] = 1;
                bas(AG.masa, MT);
            }
            gl.enable(gl.BLEND);
            gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.depthMask(false);
            gl.uniform1f(U.u_t, 4);
            for (var y = 0; y < 4; y++) {
                var k = kose(y), v = IS.yer.indexOf('k' + yon(y)) >= 0, p = v ? 1 : .22;
                gl.uniform4f(U.u_c, v ? .94 : .75, v ? .75 : .89, v ? .24 : .95, p);
                var a = .78 * TS, b = .98 * TS;
                gl.uniform4f(U.u_y, a, b, .26, .055);
                bas(AG.kare, kare(k[0], .008, k[1], a, b, 0));
            }
            if (IS.yer.indexOf('orta') >= 0) {
                gl.uniform4f(U.u_c, .94, .75, .24, 1);
                var a = DX * DO.n / 2 + .26, b = DZ * DSR / 2 + .24;
                gl.uniform4f(U.u_y, a, b, .34, .07);
                bas(AG.kare, kare(DO.x, .008, DO.z, a, b, 0));
            }
            gl.uniform1f(U.u_t, 3);
            var yg = Math.ceil(D.kal / 5);
            for (var i = 0; i < yg; i++) {
                var q = desteYer(i * 5), n = Math.min(5, D.kal - i * 5), e = .16 + n * .05;
                golge(q.x + .05 + n * .05, .012, q.z - .04 - n * .05, TW / 2 * DS + e, TH / 2 * DS + e, 0, e * 1.8, .6);
            }
            if (D.gos >= 0)
                tGolge(gosYer(), 0);
            for (var y = 0; y < 4; y++) {
                var k = istak(y);
                if (!SD || k.p)
                    golge(k.x + .25 * RS, .012, k.z - .18 * RS, (IB / 2 + .45) * RS, 1.5 * RS, k.a, .75 * RS, .62);
            }
            try {
                for (var KU_1 = __values(KU), KU_1_1 = KU_1.next(); !KU_1_1.done; KU_1_1 = KU_1.next()) {
                    var k = KU_1_1.value;
                    if (k)
                        golge(k.x + .05, .012, k.z - .04, k.a + .12, k.b + .12, 0, .26, .6);
                }
            }
            catch (e_14_1) { e_14 = { error: e_14_1 }; }
            finally {
                try {
                    if (KU_1_1 && !KU_1_1.done && (_a = KU_1.return)) _a.call(KU_1);
                }
                finally { if (e_14) throw e_14.error; }
            }
            var AT = [];
            for (var y = 0; y < 4; y++) {
                var L = D.at[y], b = Math.min(4, D.an[y]) - L.length;
                for (var i = Math.max(0, L.length - 4); i < L.length; i++)
                    AT.push([atYer(y, Math.max(0, b) + i, L[i]), L[i], i]);
            }
            try {
                for (var AT_1 = __values(AT), AT_1_1 = AT_1.next(); !AT_1_1.done; AT_1_1 = AT_1.next()) {
                    var _g = __read(AT_1_1.value, 3), q = _g[0], i = _g[2];
                    if (!i)
                        tGolge(q, 0);
                }
            }
            catch (e_15_1) { e_15 = { error: e_15_1 }; }
            finally {
                try {
                    if (AT_1_1 && !AT_1_1.done && (_b = AT_1.return)) _b.call(AT_1);
                }
                finally { if (e_15) throw e_15.error; }
            }
            try {
                for (var UC_1 = __values(UC), UC_1_1 = UC_1.next(); !UC_1_1.done; UC_1_1 = UC_1.next()) {
                    var q = UC_1_1.value;
                    if (q.y < 9)
                        tGolge(q, 0);
                }
            }
            catch (e_16_1) { e_16 = { error: e_16_1 }; }
            finally {
                try {
                    if (UC_1_1 && !UC_1_1.done && (_c = UC_1.return)) _c.call(UC_1);
                }
                finally { if (e_16) throw e_16.error; }
            }
            gl.depthMask(true);
            gl.disable(gl.BLEND);
            gl.uniform1f(U.u_t, 2);
            gl.bindTexture(gl.TEXTURE_2D, DK.ist);
            for (var y = 0; y < 4; y++) {
                var k = istak(y);
                if (!SD || k.p)
                    bas(AG.ist, mat({ x: k.x, y: 0, z: k.z, ry: k.a, rx: 0, s: RS }));
            }
            gl.uniform1f(U.u_t, 1);
            gl.bindTexture(gl.TEXTURE_2D, DK.tas);
            gl.uniform4f(U.u_c, 1, 1, 1, 1);
            for (var i = 0; i < D.kal; i++) {
                tasCiz(desteYer(i), -1);
            }
            if (D.gos >= 0)
                tasCiz(gosYer(), D.gos);
            try {
                for (var AT_2 = __values(AT), AT_2_1 = AT_2.next(); !AT_2_1.done; AT_2_1 = AT_2.next()) {
                    var _h = __read(AT_2_1.value, 2), q = _h[0], t = _h[1];
                    tasCiz(q, t);
                }
            }
            catch (e_17_1) { e_17 = { error: e_17_1 }; }
            finally {
                try {
                    if (AT_2_1 && !AT_2_1.done && (_d = AT_2.return)) _d.call(AT_2);
                }
                finally { if (e_17) throw e_17.error; }
            }
            for (var t in PY)
                tasCiz(PY[t], +t);
            for (var y = 0; y < 4; y++)
                if (!SD || yon(y))
                    for (var i = 0; i < D.hs[y]; i++)
                        tasCiz(istYer(y, i), o.yuz && y === bak ? o.yuz[i] : -1);
            if (D.son >= 0)
                tasCiz(sonYer(), D.son);
            try {
                for (var UC_2 = __values(UC), UC_2_1 = UC_2.next(); !UC_2_1.done; UC_2_1 = UC_2.next()) {
                    var q = UC_2_1.value;
                    if (q.kat > 1) {
                        var d = Math.abs(Math.cos(q.rx)), k = 1 - d;
                        for (var i = 0; i < q.kat; i++)
                            tasCiz(__assign(__assign({}, q), { y: q.y + i * TD * q.s * d, x: q.x + Math.cos(q.ry) * (i - 2) * 1.05 * k, z: q.z - Math.sin(q.ry) * (i - 2) * 1.05 * k }), -1);
                    }
                    else
                        tasCiz(q, q.t);
                }
            }
            catch (e_18_1) { e_18 = { error: e_18_1 }; }
            finally {
                try {
                    if (UC_2_1 && !UC_2_1.done && (_e = UC_2.return)) _e.call(UC_2);
                }
                finally { if (e_18) throw e_18.error; }
            }
            if (IS.per.length) {
                gl.enable(gl.BLEND);
                gl.depthMask(false);
                gl.uniform1f(U.u_t, 4);
                try {
                    for (var _j = __values(IS.per), _k = _j.next(); !_k.done; _k = _j.next()) {
                        var n = _k.value;
                        var k = KU[n];
                        if (!k)
                            continue;
                        var a = k.a + .13, b = k.b + .13;
                        gl.uniform4f(U.u_c, 1, .78, .2, 1);
                        gl.uniform4f(U.u_y, a, b, .2, .085);
                        bas(AG.kare, kare(k.x, TD * k.s + .02, k.z, a, b, 0));
                    }
                }
                catch (e_19_1) { e_19 = { error: e_19_1 }; }
                finally {
                    try {
                        if (_k && !_k.done && (_f = _j.return)) _f.call(_j);
                    }
                    finally { if (e_19) throw e_19.error; }
                }
                gl.depthMask(true);
                gl.disable(gl.BLEND);
            }
        }
        function bul(px, py) { var _a = __read(isin(px, py, .3), 2), x = _a[0], z = _a[1], a = .95 * TS; for (var y = 0; y < 4; y++) {
            var k = kose(y);
            if (Math.abs(x - k[0]) < a && Math.abs(z - k[1]) < a * 1.2)
                return 'k' + yon(y);
        } if (Math.abs(x - DO.x) < DX * DO.n / 2 + .4 && Math.abs(z - DO.z) < DZ * DSR / 2 + .4)
            return 'orta'; return ''; }
        function perBul(px, py, L) {
            var e_20, _a;
            var _b = __read(isin(px, py, .3), 2), x = _b[0], z = _b[1];
            var en = -1, ed = .95;
            try {
                for (var L_1 = __values(L), L_1_1 = L_1.next(); !L_1_1.done; L_1_1 = L_1.next()) {
                    var n = L_1_1.value;
                    var k = KU[n];
                    if (!k)
                        continue;
                    var d = Math.hypot(Math.max(0, Math.abs(x - k.x) - k.a), Math.max(0, Math.abs(z - k.z) - k.b));
                    if (d < ed) {
                        ed = d;
                        en = n;
                    }
                }
            }
            catch (e_20_1) { e_20 = { error: e_20_1 }; }
            finally {
                try {
                    if (L_1_1 && !L_1_1.done && (_a = L_1.return)) _a.call(L_1);
                }
                finally { if (e_20) throw e_20.error; }
            }
            return en;
        }
        var perE = function (n) { var k = KU[n], _a = __read(ekrana(k.x, .2, k.z), 2), x = _a[0], y = _a[1]; return { x: x, y: y }; };
        var kenar = function () { var a = ekrana(XG - RS * 2.2, 0, 0), b = ekrana(0, 0, -ZG + RS * 2.15), c = ekrana(0, 0, DO.z); return { x: W - a[0], y: b[1], orta: c[1] }; };
        var yerE = function (ad, n) { var p = ad === 'orta' ? desteYer(n === undefined ? 12 : n) : ad === 'gos' ? gosYer() : { x: [KO[0], KO[0], -KO[0], -KO[0]][+ad[1]], y: .3, z: [KO[1], -KO[1], -KO[1], KO[1]][+ad[1]], s: TS }, _a = __read(ekrana(p.x, p.y, p.z), 2), x = _a[0], y = _a[1], _b = __read(ekrana(p.x + p.s / 2, p.y, p.z), 1), x2 = _b[0]; return { x: x, y: y, w: (x2 - x) * 2 }; };
        function boyut(w, h, d) { W = Math.max(2, w); Hh = Math.max(2, h); if (SD) {
            XG = Math.max(7.3, Math.min(10, W / Hh * (ZG + .1)));
            KO[0] = XG - RS * 2.2 - TS * .62;
            perKoy(PL);
        } tuval.width = Math.round(W * (d || 1)); tuval.height = Math.round(Hh * (d || 1)); tuval.style.width = W + 'px'; tuval.style.height = Hh + 'px'; kamera(); iste(); }
        function kapat() { acik = false; cancelAnimationFrame(krNo); AN.length = 0; var x = gl.getExtension('WEBGL_lose_context'); if (x)
            x.loseContext(); }
        return { hazir: hazir, boyut: boyut, koy: koy, dagit: dagit, cek: cek, at: at, bit: bit, don: don, perler: perler, perBul: perBul, perE: perE, kenar: kenar, pl: function () { return PL; }, isaret: function (x) { IS = Object.assign({ yer: [], per: [] }, x); iste(); }, bul: bul, yerE: yerE, ekrana: ekrana, ciz: ciz, kapat: kapat, bak: function () { return bak; }, durum: function () { return D; }, mesgul: function () { return AN.length > 0; } };
    }
    g.OKEY3 = { kur: kur };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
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
    var M = g.OKEY, sayi = function (d) { return d % 13 + 1; }, renk = function (d) { return d / 13 | 0; };
    function oku(L, ok) {
        var n = L.length;
        if (n < 3)
            return null;
        var D = L.map(function (t) { return M.degeri(t, ok); }), i0 = D.findIndex(function (d) { return d >= 0; });
        if (i0 < 0)
            return null;
        var G = D.filter(function (d) { return d >= 0; }), s = sayi(D[i0]), c = renk(D[i0]), b = s - i0;
        var R = null;
        if (b > 0 && b + n - 1 < 14 && D.every(function (d, i) { return d < 0 || renk(d) === c && sayi(d) === b + i; }))
            R = { t: 's', c: c, b: b, n: n, p: n * b + n * (n - 1) / 2 };
        if (n < 5 && G.every(function (d) { return sayi(d) === s; }) && new Set(G.map(renk)).size === G.length && (!R || n * s > R.p))
            R = { t: 'g', s: s, n: n, rn: G.map(renk), p: n * s };
        return R;
    }
    var ciftMi = function (L, ok) { if (L.length !== 2)
        return false; var _a = __read(L.map(function (t) { return M.degeri(t, ok); }), 2), a = _a[0], b = _a[1]; return a < 0 || b < 0 || a === b; };
    var deger = function (t, ok) { var d = M.degeri(t, ok); return d < 0 ? 101 : sayi(d); }, toplam = function (H, ok) { return H.reduce(function (a, t) { return a + deger(t, ok); }, 0); };
    function yeri(p, t, ok) {
        if (p.c)
            return '';
        var q = oku(p.L, ok), d = M.degeri(t, ok);
        if (!q)
            return '';
        if (q.t === 'g')
            return q.n < 4 && (d < 0 || sayi(d) === q.s && !q.rn.includes(renk(d))) ? 'sag' : '';
        if (d < 0)
            return q.b + q.n < 14 ? 'sag' : q.b > 1 ? 'sol' : '';
        if (renk(d) !== q.c)
            return '';
        return sayi(d) === q.b + q.n ? 'sag' : sayi(d) === q.b - 1 ? 'sol' : '';
    }
    var yerler = function (mas, t, ok) { return mas.map(function (p, i) { return yeri(p, t, ok) ? i : -1; }).filter(function (i) { return i >= 0; }); }, ekle = function (p, t, y) { return (__assign(__assign({}, p), { L: y === 'sol' ? __spreadArray([t], __read(p.L), false) : __spreadArray(__spreadArray([], __read(p.L), false), [t], false) })); };
    var PER = M.PER.filter(function (p) { return !p.s || p.k[0] % 13 + p.n < 14; }), IC = Array.from({ length: 52 }, function () { return []; });
    PER.forEach(function (p, i) { p.p = p.k.reduce(function (a, k) { return a + sayi(k); }, 0); p.k.forEach(function (k) { return IC[k].push(i); }); });
    IC.forEach(function (L) { return L.sort(function (a, b) { return PER[b].p - PER[a].p; }); });
    function enIyi(H, ok, hesap) {
        var _a = M.say(H, ok), c = _a.c, J = _a.j, v = new Float64Array(52);
        var R = 0;
        for (var k = 0; k < 52; k++) {
            v[k] = hesap === 'tas' ? 20 + sayi(k) * .01 : sayi(k);
            R += c[k] * v[k];
        }
        var en = -1, sc = [], dg = 0;
        var Y = [], jv = hesap === 'tas' ? 20 : 0;
        var ara = function (i, u, kal, j) {
            var e_1, _a;
            while (i < 52 && !c[i])
                i++;
            if (u > en) {
                en = u;
                sc = Y.slice();
            }
            if (i === 52 || u + kal + j * (jv || 13) <= en || ++dg > 24000)
                return;
            try {
                for (var _b = __values(IC[i]), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var a = _c.value;
                    var p = PER[a];
                    var y = 0, al = 0, m = 0;
                    for (var q = 0; q < p.n; q++) {
                        var k = p.k[q];
                        if (c[k]) {
                            al += v[k];
                            m |= 1 << q;
                        }
                        else
                            y++;
                    }
                    if (y > j)
                        continue;
                    for (var q = 0; q < p.n; q++)
                        if (m >> q & 1)
                            c[p.k[q]]--;
                    Y.push([a, m]);
                    ara(i, u + (jv ? al + y * jv : p.p) - y * .01, kal - al, j - y);
                    Y.pop();
                    for (var q = 0; q < p.n; q++)
                        if (m >> q & 1)
                            c[p.k[q]]++;
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_1) throw e_1.error; }
            }
            c[i]--;
            ara(i, u, kal - v[i], j);
            c[i]++;
        };
        ara(0, 0, R, J);
        var E = H.slice(), cek = function (d) { return E.splice(E.findIndex(function (t) { return M.degeri(t, ok) === d; }), 1)[0]; }, per = sc.map(function (_a) {
            var _b = __read(_a, 2), a = _b[0], m = _b[1];
            return PER[a].k.map(function (k, q) { return cek(m >> q & 1 ? k : -1); });
        });
        return { p: per.reduce(function (t, L) { return t + oku(L, ok).p; }, 0), per: per, tek: E };
    }
    function ciftler(H, ok) { var c = M.say(H, ok).c, E = H.slice(), cek = function (d) { return E.splice(E.findIndex(function (t) { return M.degeri(t, ok) === d; }), 1)[0]; }, per = []; for (var k = 0; k < 52; k++)
        if (c[k] > 1)
            per.push([cek(k), cek(k)]); var J = E.filter(function (t) { return M.degeri(t, ok) < 0; }), tk = E.filter(function (t) { return M.degeri(t, ok) >= 0; }).sort(function (a, b) { return deger(b, ok) - deger(a, ok); }); while (J.length && tk.length)
        per.push([tk.shift(), J.shift()]); return { per: per, tek: tk.concat(J) }; }
    function bol(L, ok, cift) { var n = L.length, D = Array(n + 1).fill(null); D[0] = { p: 0, k: -1, g: 0 }; for (var i = 1; i <= n; i++) {
        D[i] = { p: D[i - 1].p, k: i - 1, g: 0 };
        for (var b = cift ? 2 : 3; b <= (cift ? 2 : 13) && b <= i; b++) {
            var P = L.slice(i - b, i), q = cift ? ciftMi(P, ok) ? { p: 1 } : null : oku(P, ok);
            if (q && D[i - b].p + q.p > D[i].p)
                D[i] = { p: D[i - b].p + q.p, k: i - b, g: 1 };
        }
    } var R = []; for (var i = n; i > 0; i = D[i].k)
        if (D[i].g)
            R.unshift([D[i].k, i]); return { p: D[n].p, ar: R }; }
    function diz(H, ok, cift) {
        if (cift) {
            var q_1 = ciftler(H.filter(function (t) { return M.degeri(t, ok) >= 0; }), ok), J = H.filter(function (t) { return M.degeri(t, ok) < 0; });
            return { ob: q_1.per, tek: q_1.tek.sort(function (a, b) { return M.degeri(a, ok) - M.degeri(b, ok); }).concat(J) };
        }
        var q = enIyi(H, ok), E = q.tek.slice(), ob = q.per.sort(function (a, b) { return b.length - a.length; });
        var d = function (t) { return M.degeri(t, ok); }, yak = function (a, b) { return d(a) >= 0 && d(b) >= 0 && (renk(d(a)) === renk(d(b)) ? Math.abs(d(a) - d(b)) < 3 && d(a) !== d(b) : sayi(d(a)) === sayi(d(b))); };
        E.sort(function (a, b) { return (d(a) < 0 ? 99 : d(a)) - (d(b) < 0 ? 99 : d(b)); });
        var iki = [], tek = [];
        var _loop_1 = function () {
            var a = E.shift(), i = E.findIndex(function (b) { return yak(a, b); });
            if (i < 0)
                tek.push(a);
            else
                iki.push([a, E.splice(i, 1)[0]]);
        };
        while (E.length) {
            _loop_1();
        }
        return { ob: ob.concat(iki), tek: tek };
    }
    var atilmaz = function (H, mas, t, ok, acti) { return H.length > 1 && yerler(mas, t, ok).length > 0 && (!!acti || H.some(function (x) { return !yerler(mas, x, ok).length; })); }, uyarVar = function (A) { return !!A.cz && A.uy !== 0; };
    function hepsi(H, mas, ok, o) {
        var e_2, _a;
        if (o === void 0) { o = {}; }
        var koru = new Set(o.koru || []), jk = function (t) { return M.okeyMi(t, ok); }, L = H.filter(function (t) { return !jk(t) && !koru.has(t); }), J = H.filter(function (t) { return jk(t) && !koru.has(t); });
        var en = { p: 0, y: [], m: mas }, dg = 0;
        var gor = new Set();
        var ara = function (K, m, y, p) {
            var e_3, _a;
            if (p > en.p)
                en = { p: p, y: y, m: m };
            if (y.length >= H.length - 1 || ++dg > 1200)
                return;
            var _loop_3 = function (t) {
                var e_4, _b;
                var _loop_4 = function (i) {
                    var y2 = __spreadArray(__spreadArray([], __read(y), false), [[t, i]], false), a = y2.map(function (q) { return q.join(); }).sort().join(' ');
                    if (gor.has(a))
                        return "continue";
                    gor.add(a);
                    ara(K.filter(function (x) { return x !== t; }), m.map(function (q, x) { return x === i ? ekle(q, t, yeri(q, t, ok)) : q; }), y2, p + deger(t, ok) + 1 + (t === o.sol ? 900 : 0));
                };
                try {
                    for (var _c = (e_4 = void 0, __values(yerler(m, t, ok))), _d = _c.next(); !_d.done; _d = _c.next()) {
                        var i = _d.value;
                        _loop_4(i);
                    }
                }
                catch (e_4_1) { e_4 = { error: e_4_1 }; }
                finally {
                    try {
                        if (_d && !_d.done && (_b = _c.return)) _b.call(_c);
                    }
                    finally { if (e_4) throw e_4.error; }
                }
            };
            try {
                for (var K_1 = __values(K), K_1_1 = K_1.next(); !K_1_1.done; K_1_1 = K_1.next()) {
                    var t = K_1_1.value;
                    _loop_3(t);
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (K_1_1 && !K_1_1.done && (_a = K_1.return)) _a.call(K_1);
                }
                finally { if (e_3) throw e_3.error; }
            }
        };
        ara(L, mas, [], 0);
        var y = en.y, m = en.m;
        if (J.length && (H.length - y.length - J.length < 2 || o.kal !== undefined && o.kal < 6 || J.includes(o.sol))) {
            var _loop_2 = function (t) {
                if (y.length >= H.length - 1)
                    return "break";
                var i = yerler(m, t, ok)[0];
                if (i === undefined)
                    return "break";
                y = __spreadArray(__spreadArray([], __read(y), false), [[t, i]], false);
                var q = i;
                m = m.map(function (z, x) { return x === q ? ekle(z, t, yeri(z, t, ok)) : z; });
            };
            try {
                for (var J_1 = __values(J), J_1_1 = J_1.next(); !J_1_1.done; J_1_1 = J_1.next()) {
                    var t = J_1_1.value;
                    var state_1 = _loop_2(t);
                    if (state_1 === "break")
                        break;
                }
            }
            catch (e_2_1) { e_2 = { error: e_2_1 }; }
            finally {
                try {
                    if (J_1_1 && !J_1_1.done && (_a = J_1.return)) _a.call(J_1);
                }
                finally { if (e_2) throw e_2.error; }
            }
        }
        return y;
    }
    g.YUZBIR = { oku: oku, ciftMi: ciftMi, deger: deger, toplam: toplam, yeri: yeri, yerler: yerler, ekle: ekle, hepsi: hepsi, atilmaz: atilmaz, uyarVar: uyarVar, enIyi: enIyi, ciftler: ciftler, bol: bol, diz: diz };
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
    var HIZ = { y: 1.35, n: 1, h: .6 }, KNF = ['#E8B030', '#C31F1A', '#BFE2F0', '#1763B8', '#F4E9CF'], M = g.OKEY, R = g.YUZBIR, TS = g.OKEYT.html;
    var kac = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); }, uyu = function (ms) { return new Promise(function (r) { return setTimeout(r, ms); }); };
    function kur(T) {
        var _this = this;
        var kok = T.sahne, $ = function (s) { return kok.querySelector(s); };
        var D = null, S3 = null, acik = true, kuy = [], islenen = false, islT = 0, tikT = 0, yer = 0, prT = 0, akt = -1, MAS = [];
        var nota = T.nota, gur = T.gur, ses = function (k) { return 'yuzbir/ses/' + k + '.mp3'; };
        var eks = function (n) { return n < 0 ? '−' + -n : String(n); }, SES = { ac: function () { return [523, 659, 784].forEach(function (f, i) { return nota(i * .1, f, .5, .12); }); }, cez: function () { nota(0, 311, .35, .13); nota(.2, 233, .7, .13); }, tas: function (u) { gur(0, 1.2 * u, 2100 + Math.random() * 400, .03, 2); }, at: function () { gur(0, 2.2, 1200 + Math.random() * 200, .05, 1.5); gur(.004, 1, 2800, .025); nota(0, 170, .07, .04); }, bit: function () { gur(0, 2.6, 1000, .07); gur(.006, 1.2, 2500, .03); nota(0, 150, .12, .07); }, sira: function () { nota(0, 660, .25, .09); nota(.12, 880, .4, .09); }, gos: function () { nota(0, 587, .2, .1); nota(.14, 784, .2, .1); nota(.28, 988, .5, .1); }, el: function () { return [523, 659, 784, 1046].forEach(function (f, i) { return nota(i * .13, f, .6, .13); }); }, bos: function () { nota(0, 330, .22, .09); nota(.17, 247, .4, .09); }, mac: function () { [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) { return nota(i * .15, f, .8, .15); }); [523, 659, 784].forEach(function (f) { return nota(1.15, f, 1.6, .08); }); for (var i = 0; i < 44; i++)
                gur(.7 + i * .075 + Math.random() * .05, .55, 1400 + Math.random() * 1100, .05); }, mesaj: function () { return nota(0, 1046, .12, .05); } }, cal = function (k, u) { try {
            SES[k](u);
        }
        catch (e) {
            void e;
        } };
        var simdi = T.simdi, ad = function (i) { return D.kisi[i] ? kac(D.kisi[i].ad.replace('Bilgisayar ', '')) : 'Kalktı'; }, adY = function (y) { return ad(D.S.o[y]); }, hz = function () { return (HIZ[D.ayar.hiz] || 1) * (kuy.length > 2 ? .3 : 1); }, yaz = function (s, h) { var e = $(s); if (e && e.getAttribute('data-h') !== h) {
            e.setAttribute('data-h', h);
            e.innerHTML = h;
        } };
        kok.innerHTML = '<div class="okv ybv"><div id="okC"></div><div id="okN0" class="okn"></div><div id="okN1" class="okn"></div><div id="okN2" class="okn"></div><div id="okN3" class="okn"></div><div id="okR"><div id="okB"></div><div id="okO"></div><div id="okK"></div><div id="okD"></div></div><div id="okL"></div><div id="okP"></div></div>';
        var tuval = document.createElement('canvas');
        $('#okC').appendChild(tuval);
        try {
            S3 = g.OKEY3.kur(tuval, { yb: 1, egim: 67, fov: 22, pay: .985, doku: { masa: 'okey/masa.webp', ist: 'okey/istaka.webp' }, ses: cal });
        }
        catch (e) {
            console.warn('masa', e);
            S3 = null;
        }
        var boy = function () { if (!S3)
            return; var e = $('#okC'); S3.boyut(e.clientWidth, e.clientHeight, Math.min(1.5, g.devicePixelRatio || 1)); };
        boy();
        g.addEventListener('resize', boy);
        tuval.addEventListener('webglcontextlost', function () { if (acik)
            setTimeout(function () { return location.reload(); }, 800); });
        var bildir = T.bildir, sonV = function () { return kuy.length ? kuy[kuy.length - 1].v : D.v; };
        function al(v) { if (v.v <= sonV())
            return; kuy.push(v); isle(); }
        function yerlestir(c) { D = c; kuy = []; akt = -1; perdeSil(); diz(); koy(); yer = c.v; bildir(); tik(); }
        function tik() {
            var _this = this;
            clearTimeout(tikT);
            if (D.durum !== 'oyun' || !D.uyan)
                return;
            var v = D.v;
            tikT = setTimeout(function () { return __awaiter(_this, void 0, void 0, function () { var c; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, T.iste({ is: 'tik', oyun: 'yuzbir', izle: T.izle() })];
                    case 1:
                        c = _a.sent();
                        if (!acik || D.v !== v)
                            return [2];
                        if (!c || c.hata) {
                            tikT = setTimeout(tik, 3000);
                            return [2];
                        }
                        if (c.ayni) {
                            if (c.v > sonV())
                                return [2, void T.tazele()];
                            if (c.uyan) {
                                D.uyan = Math.max(c.uyan, simdi() + 800);
                                tik();
                            }
                        }
                        else
                            al(c);
                        return [2];
                }
            }); }); }, Math.max(60, D.uyan - simdi() + 90 + (D.kisi.filter(function (k) { return !k.bot && !k.yok; }).length + 1) * 700));
        }
        var BOS = { kal: 20, gos: -1, at: [[], [], [], []], an: [0, 0, 0, 0], hs: [0, 0, 0, 0] };
        function diz() { var S = D.S; MAS = S && S.mas ? S.mas.slice() : []; if (S3)
            S3.koy(S && S.gos !== undefined ? { kal: S.kal, gos: S.gos, at: S.at, an: S.an, hs: S.hs, per: S.mas } : BOS, 0); }
        function isle() {
            return __awaiter(this, void 0, void 0, function () {
                var v, i, e_1;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (islenen)
                                return [2];
                            islenen = true;
                            islT = Date.now();
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, , 10, 11]);
                            _a.label = 2;
                        case 2:
                            if (!(kuy.length && acik)) return [3, 9];
                            v = kuy.shift();
                            D = v;
                            if (v.durum === 'oyun' && v.S.faz !== 'elson')
                                perdeSil();
                            if (v.durum === 'oyun')
                                sinif();
                            i = 0;
                            _a.label = 3;
                        case 3:
                            if (!(i < (v.A || []).length && acik)) return [3, 8];
                            islT = Date.now();
                            _a.label = 4;
                        case 4:
                            _a.trys.push([4, 6, , 7]);
                            return [4, Promise.race([oynat(v.A[i]), uyu(20000)])];
                        case 5:
                            _a.sent();
                            return [3, 7];
                        case 6:
                            e_1 = _a.sent();
                            console.warn('adım', v.A[i].t, e_1);
                            return [3, 7];
                        case 7:
                            i++;
                            return [3, 3];
                        case 8:
                            if (!acik)
                                return [2];
                            akt = -1;
                            diz();
                            yer = v.v;
                            bildir();
                            koy();
                            tik();
                            return [3, 2];
                        case 9: return [3, 11];
                        case 10:
                            islenen = false;
                            akt = -1;
                            return [7];
                        case 11: return [2];
                    }
                });
            });
        }
        function oynat(a) {
            return __awaiter(this, void 0, void 0, function () {
                var h, S, es;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            h = hz(), S = D.S, es = D.ayar.es;
                            akt = a.kim === undefined ? -1 : a.kim;
                            if (!(a.t === 'mac')) return [3, 2];
                            if (S3)
                                S3.koy(BOS, 0);
                            yan();
                            cal('el');
                            return [4, perde("<b>".concat(es ? "".concat(adY(0), " ve ").concat(adY(2)) : a.n > 1 ? "".concat(a.n, ". oyun") : 'Oyun başlıyor', "</b><span>").concat(es ? "kar\u015F\u0131 ".concat(adY(1), " ve ").concat(adY(3), ", ").concat(D.ayar.el, " el") : "".concat(D.ayar.el, " el, en az ceza yazan kazan\u0131r"), "</span>"), 2200 * h)];
                        case 1:
                            _a.sent();
                            return [2];
                        case 2:
                            if (!(a.t === 'el')) return [3, 6];
                            MAS = [];
                            perdeSil();
                            yan();
                            durum('Taşlar dağıtılıyor');
                            if (!S3) return [3, 4];
                            return [4, S3.dagit({ kal: 20, gos: a.gos, hs: [0, 1, 2, 3].map(function (q) { return q === a.bas ? 22 : 21; }) }, 0, 3300 * h)];
                        case 3:
                            _a.sent();
                            _a.label = 4;
                        case 4:
                            okey();
                            return [4, perde("<b>".concat(adY(a.bas), " ba\u015Fl\u0131yor</b><span>").concat(a.n, ". el, okey ").concat(M.RENK[S.ok / 13 | 0].toLowerCase(), " ").concat(S.ok % 13 + 1, "</span>"), 1300 * h, 'az')];
                        case 5:
                            _a.sent();
                            return [2];
                        case 6:
                            if (!(a.t === 'ac')) return [3, 10];
                            yan();
                            cal('ac');
                            if (a.ilk) {
                                durum("".concat(adY(a.kim), " ").concat(a.c ? "".concat(a.puan, " \u00E7ift a\u00E7t\u0131") : "".concat(a.puan, " ile a\u00E7t\u0131")));
                                T.soyle(ses(a.c ? 'ciftac' : 'ac'));
                            }
                            MAS = MAS.concat(a.per);
                            if (!S3) return [3, 8];
                            return [4, S3.perler(MAS, a.kim, 760 * h)];
                        case 7:
                            _a.sent();
                            _a.label = 8;
                        case 8: return [4, uyu((a.ilk ? 900 : 300) * h)];
                        case 9:
                            _a.sent();
                            return [2];
                        case 10:
                            if (!(a.t === 'isle')) return [3, 14];
                            yan();
                            durum("".concat(adY(a.kim), " ta\u015F i\u015Fledi"));
                            MAS = MAS.slice();
                            MAS[a.m] = R.ekle(MAS[a.m], a.tas, a.yer);
                            if (!S3) return [3, 12];
                            return [4, S3.perler(MAS, a.kim, 520 * h)];
                        case 11:
                            _a.sent();
                            _a.label = 12;
                        case 12: return [4, uyu(60 * h)];
                        case 13:
                            _a.sent();
                            return [2];
                        case 14:
                            if (!(a.t === 'geri')) return [3, 17];
                            yan();
                            if (!S3) return [3, 16];
                            return [4, S3.don(a.kim, (a.kim + 3) % 4, a.tas, 480 * h)];
                        case 15:
                            _a.sent();
                            _a.label = 16;
                        case 16: return [2];
                        case 17:
                            if (!(a.t === 'cez')) return [3, 19];
                            cal('cez');
                            T.soyle(ses('ceza'));
                            S.p = a.p;
                            yan();
                            return [4, perde("<b>".concat(adY(a.kim), "</b><span>").concat(a.ne === 'okey' ? 'Okey attı' : 'İşlek taş attı', ", ").concat(a.n, " ceza</span>"), 1600 * h, 'az cz')];
                        case 18:
                            _a.sent();
                            return [2];
                        case 19:
                            if (!(a.t === 'cek')) return [3, 23];
                            yan();
                            durum("".concat(adY(a.kim), " ").concat(a.sol ? 'soldan aldı' : 'taş çekti'));
                            if (!S3) return [3, 21];
                            return [4, S3.cek(a.kim, a.sol, a.tas === undefined ? -1 : a.tas, 560 * h)];
                        case 20:
                            _a.sent();
                            _a.label = 21;
                        case 21: return [4, uyu(100 * h)];
                        case 22:
                            _a.sent();
                            return [2];
                        case 23:
                            if (!(a.t === 'at')) return [3, 27];
                            yan();
                            if (!S3) return [3, 25];
                            return [4, S3.at(a.kim, a.tas, 520 * h)];
                        case 24:
                            _a.sent();
                            _a.label = 25;
                        case 25: return [4, uyu(140 * h)];
                        case 26:
                            _a.sent();
                            return [2];
                        case 27:
                            if (!(a.t === 'bos' || a.t === 'bit')) return [3, 30];
                            yan();
                            durum(a.bos ? 'Taşlar bitti' : "".concat(adY(a.kim), " bitti"));
                            T.soyle(ses(a.bos ? 'bosta' : a.okeyle ? 'okey' : a.elden ? 'elden' : 'bitti'));
                            return [4, uyu(800 * h)];
                        case 28:
                            _a.sent();
                            cal(a.bos ? 'bos' : 'el');
                            S.p = a.p;
                            yan();
                            elSonu(a, a.kat > 1 ? 30 : 0);
                            return [4, uyu((D.ayar.hiz === 'y' && D.durum === 'oyun' ? 600 : 6300) * h)];
                        case 29:
                            _a.sent();
                            return [2];
                        case 30:
                            if (!(a.t === 'macson')) return [3, 32];
                            cal('mac');
                            return [4, perde("<b class=\"by\">".concat(a.kz.map(adY).join(' ve '), "</b><span>oyunu kazand\u0131</span><strong>").concat(eks(a.p[a.kz[0]]), " ceza</strong>"), 5200 * h, 'bn', 46)];
                        case 31:
                            _a.sent();
                            _a.label = 32;
                        case 32: return [2];
                    }
                });
            });
        }
        var nasil = function (s) { return s.okeyle && s.elden ? 'Elden bitti, üstelik okey attı' : s.okeyle ? 'Okey atarak bitti' : s.elden ? 'Elden bitti' : 'Bitti'; }, kagit = function (n) { var k = ''; for (var i = 0; i < n; i++)
            k += "<i class=\"kf\" style=\"left:".concat((Math.random() * 100).toFixed(1), "%;background:").concat(KNF[i % 5], ";-webkit-animation-delay:").concat((Math.random() * 1.4).toFixed(2), "s;animation-delay:").concat((Math.random() * 1.4).toFixed(2), "s;animation-duration:").concat((2.4 + Math.random() * 1.8).toFixed(2), "s\"></i>"); return k; };
        function elSonu(s, kf) { var S = D.S, L = [0, 1, 2, 3].sort(function (a, b) { return S.p[a] - S.p[b]; }); perdeSil(); $('#okP').innerHTML = "<div class=\"okvp el yb\">".concat(kagit(kf || 0), "<div><b>").concat(s.bos ? 'Taşlar bitti' : "".concat(adY(s.kim), " bitti"), "</b><span>").concat(s.bos ? 'Herkes elindekini yazdı' : "".concat(nasil(s)).concat(s.kat > 1 ? ", her \u015Fey ".concat(s.kat, " kat") : ''), "</span><table><tr><th></th><th>Bu el</th><th>Ceza</th><th>Toplam</th></tr>").concat(L.map(function (y) { return "<tr".concat(s.kim === y ? ' class="kz"' : '', "><td>").concat(adY(y), "<small>").concat(s.kim === y ? '' : s.ac[y] === 2 ? 'çift açtı' : s.ac[y] ? 'açtı' : 'açamadı', "</small></td><td>").concat(s.yaz[y] > 0 ? '+' : '').concat(eks(s.yaz[y]), "</td><td>").concat(s.ce[y] ? "+".concat(s.ce[y]) : '', "</td><td><em>").concat(eks(S.p[y]), "</em></td></tr>"); }).join(''), "</table></div></div>"); }
        function perdeSil() { clearTimeout(prT); var e = $('#okP'); if (e && e.innerHTML)
            e.innerHTML = ''; }
        function perde(h_1, ms_1) {
            return __awaiter(this, arguments, void 0, function (h, ms, s, kf) {
                var e;
                if (s === void 0) { s = ''; }
                if (kf === void 0) { kf = 0; }
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            perdeSil();
                            $('#okP').innerHTML = "<div class=\"okvp ".concat(s, "\">").concat(kagit(kf), "<div>").concat(h, "</div></div>");
                            return [4, uyu(ms)];
                        case 1:
                            _a.sent();
                            if (!acik)
                                return [2];
                            e = $('.okvp');
                            if (e)
                                e.className += ' git';
                            prT = setTimeout(perdeSil, 280);
                            return [2];
                    }
                });
            });
        }
        var durum = function (h) { return yaz('#okD', h ? "<p>".concat(h, "</p>") : ''); };
        var okey = function () { var S = D.S; yaz('#okO', S && S.ok !== undefined ? "".concat(TS(S.ok * 2, -1), "<b>Okey</b><small>").concat(S.kal, " ta\u015F kald\u0131</small>") : ''); };
        function yan() {
            var S = D.S;
            if (!S)
                return;
            var su = function (y) { return akt >= 0 ? akt === y : S.faz !== 'elson' && S.sira === y; }, yk = function (y) { var k = D.kisi[S.o[y]]; return k && k.yok && !k.bot; };
            yaz('#okB', "".concat(S.el, ". el / ").concat(D.ayar.el));
            okey();
            yaz('#okK', D.ayar.es ? [0, 1].map(function (t) { return "<div class=\"okvk iki".concat(su(t) || su(t + 2) ? ' su' : '', "\"><b>").concat(adY(t), "</b><b>").concat(adY(t + 2), "</b><strong>").concat(eks(S.p[t] + S.p[t + 2]), "</strong></div>"); }).join('') : [0, 1, 2, 3].map(function (y) { return "<div class=\"okvk".concat(su(y) ? ' su' : '').concat(S.ac && S.ac[y] ? ' ac' : '', "\"><b>").concat(adY(y), "</b>").concat(yk(y) ? '<small>Telefonu kapalı</small>' : S.ac && S.ac[y] ? "<small>".concat(S.ac[y] === 2 ? 'Çift açtı' : 'Açtı', "</small>") : '', "<strong>").concat(eks(S.p[y]), "</strong></div>"); }).join(''));
            for (var y = 0; y < 4; y++) {
                var e = $('#okN' + y), c = 'okn' + (su(y) ? ' su' : '');
                yaz('#okN' + y, "<b>".concat(adY(y), "</b>"));
                if (e.className !== c)
                    e.className = c;
            }
        }
        var sonIm = '';
        function altYazi() { var S = D.S; if (D.durum !== 'oyun' || !S)
            return durum(''); if (S.faz === 'elson')
            return durum(D.ayar.hiz === 'y' ? 'Yeni el telefondan başlar' : 'Yeni el geliyor'); var k = D.kisi[S.o[S.sira]] || {}, im = D.kn + S.faz; durum("".concat(adY(S.sira), " ").concat(k.yok && !k.bot ? 'bekleniyor' : k.bot ? 'düşünüyor' : S.faz === 'cek' ? 'taş çekecek' : 'oynuyor')); if (im !== sonIm && !k.bot && S.faz === 'cek')
            cal('sira'); sonIm = im; }
        var sinif = function () { kok.firstChild.className = 'okv ybv o-' + D.durum; };
        function koy() {
            sinif();
            var du = D.durum, deg = koy.du !== du;
            koy.du = du;
            if (du === 'oyun') {
                yan();
                altYazi();
                if (D.S.faz === 'elson' && D.S.son && !$('.okvp'))
                    elSonu(D.S.son);
                return;
            }
            durum('');
            clearTimeout(prT);
            if (du === 'lobi') {
                if (deg)
                    diz();
                var L_1 = D.mas, iz = D.sira.filter(function (i) { return L_1.indexOf(i) < 0; }), a_1 = function (y) { return L_1[y] >= 0 ? "<b>".concat(ad(L_1[y]), "</b>") : '<b class="bs">Bilgisayar</b>'; };
                $('#okP').innerHTML = "<div class=\"okvl\"><h1>101</h1><p>".concat(D.ayar.el, " el, en az ceza yazan kazan\u0131r</p>").concat(D.ayar.es ? "<h2>Birinci tak\u0131m</h2><ul><li>".concat(a_1(0), "</li><li>").concat(a_1(2), "</li></ul><h2>\u0130kinci tak\u0131m</h2><ul><li>").concat(a_1(1), "</li><li>").concat(a_1(3), "</li></ul>") : "<ul>".concat([0, 1, 2, 3].map(function (y) { return "<li>".concat(a_1(y), "</li>"); }).join(''), "</ul>")).concat(iz.length ? "<h2>S\u0131rada ".concat(iz.map(ad).join(', '), "</h2>") : '', "</div>");
                return;
            }
            var Q = D.sonuc, bit = du === 'bitti', L = D.kisi.map(function (k, i) { return i; }).filter(function (i) { return !D.kisi[i].bot; }).sort(function (a, b) { return D.kisi[b].g - D.kisi[a].g || D.kisi[b].ew - D.kisi[a].ew; });
            $('#okP').innerHTML = bit || !Q ? "<div class=\"okvs\"><h1>Gecenin birincisi ".concat(L.length ? ad(L[0]) : '', "</h1><ol>").concat(L.slice(0, 6).map(function (i, n) { return "<li class=\"".concat(n ? '' : 'kz', "\"><em>").concat(n + 1, "</em><b>").concat(ad(i), "</b><strong>").concat(D.kisi[i].g, " oyun</strong></li>"); }).join(''), "</ol></div>") : "<div class=\"okvs\"><h1>".concat(Q.kz.map(function (y) { return ad(Q.o[y]); }).join(' ve '), " kazand\u0131</h1><ol>").concat([0, 1, 2, 3].sort(function (a, b) { return Q.tp[a] - Q.tp[b]; }).map(function (y, n) { return "<li class=\"".concat(Q.kz.indexOf(y) >= 0 ? 'kz' : '', "\"><em>").concat(n + 1, "</em><b>").concat(ad(Q.o[y]), "</b><strong>").concat(eks(Q.p[y]), "</strong></li>"); }).join(''), "</ol></div>");
            if (bit && deg)
                cal('mac');
        }
        function sohbet(x) { var e = document.createElement('div'); e.className = 'okvb'; var m = String(x.m); e.innerHTML = "<b>".concat(kac(x.ad), "</b> ").concat(kac(m.length > 60 ? m.slice(0, 58) + '…' : m)); var y = $('.okvb'); if (y)
            y.parentNode.removeChild(y); kok.firstChild.appendChild(e); cal('mesaj'); setTimeout(function () { if (e.parentNode)
            e.parentNode.removeChild(e); }, 4600); }
        var bekci = setInterval(function () { if (islenen && Date.now() - islT > 30000) {
            islenen = false;
            kuy = [];
            T.tazele();
        } }, 2000);
        var sure = setInterval(function () { var S = D && D.S, e = $('#okL'); if (!e)
            return; var t = S && D.durum === 'oyun' && S.biter && !islenen ? S.biter - simdi() : -1; e.style.width = t > 0 ? Math.min(100, t / S.sure * 100).toFixed(1) + '%' : 0; e.className = t > 0 && t < 10000 ? 'az' : ''; }, 500);
        function kapat() { acik = false; clearInterval(bekci); clearInterval(sure); clearTimeout(tikT); clearTimeout(prT); g.removeEventListener('resize', boy); if (S3)
            S3.kapat(); S3 = null; kok.innerHTML = ''; }
        T.pano('');
        document.body.className = 'e-okey e-yuzbir';
        (function () { return __awaiter(_this, void 0, void 0, function () {
            var _a, _b, k, e_2, e_3_1;
            var e_3, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 8, 9, 10]);
                        _a = __values(['ac', 'ciftac', 'ceza', 'bitti', 'okey', 'elden', 'bosta']), _b = _a.next();
                        _d.label = 1;
                    case 1:
                        if (!!_b.done) return [3, 7];
                        k = _b.value;
                        if (!acik)
                            return [2];
                        _d.label = 2;
                    case 2:
                        _d.trys.push([2, 4, , 6]);
                        return [4, T.sesAl(ses(k))];
                    case 3:
                        _d.sent();
                        return [3, 6];
                    case 4:
                        e_2 = _d.sent();
                        return [4, uyu(400)];
                    case 5:
                        _d.sent();
                        return [3, 6];
                    case 6:
                        _b = _a.next();
                        return [3, 1];
                    case 7: return [3, 10];
                    case 8:
                        e_3_1 = _d.sent();
                        e_3 = { error: e_3_1 };
                        return [3, 10];
                    case 9:
                        try {
                            if (_b && !_b.done && (_c = _a.return)) _c.call(_a);
                        }
                        finally { if (e_3) throw e_3.error; }
                        return [7];
                    case 10: return [2];
                }
            });
        }); })();
        return { al: al, yerlestir: yerlestir, kapat: kapat, sohbet: sohbet, sonV: sonV, yer: function () { return ({ v: yer, a: 99, b: 0 }); }, nabiz: function (y) { var f = false; D.kisi.forEach(function (k, i) { var n = y.indexOf(i) >= 0 ? 1 : 0; if (!k.bot && !!k.yok !== !!n) {
                k.yok = n;
                f = true;
            } }); if (f && !islenen && D.durum === 'oyun') {
                yan();
                altYazi();
            } }, bilgi: function () { return "yuzbir v".concat(D && D.v); }, _: { D: function () { return D; }, mesgul: function () { return islenen; }, S3: function () { return S3; }, yer: function () { return yer; } } };
    }
    g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { yuzbir: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
