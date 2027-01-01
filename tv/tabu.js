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
    var TUR = { hayvan: 'Hayvanlar', film: 'Film ve dizi', muzik: 'Müzik', kultur: 'Kültür sanat', bilim: 'Bilim', yemek: 'Yemek', spor: 'Spor', cografya: 'Coğrafya', tarih: 'Tarih', meslek: 'Meslekler', esya: 'Eşya', deyim: 'Deyim ve atasözü' }, ZOR = ['Karışık', 'Kolay', 'Orta', 'Zor'];
    var BOY = .8, NK = .012, RR = .2, prof = function (v) { var a = NK + (RR - NK) * Math.pow(Math.sin(Math.min(1, v / .66) * Math.PI / 2), 1.5); return v > .84 ? a * Math.sqrt(Math.max(0, 1 - Math.pow((v - .84) / .16, 2) * .42)) : a; };
    var N = 80, HC = [0];
    for (var i = 1; i <= N; i++)
        HC.push(HC[i - 1] + Math.pow(prof((i - .5) / N), 2));
    var DOLU = .74, TAM = HC[Math.round(N * DOLU)];
    var ust = function (q) { var h = q * TAM; for (var i = 1; i <= N; i++)
        if (HC[i] >= h)
            return (i - 1 + (h - HC[i - 1]) / (HC[i] - HC[i - 1])) / N; return 1; }, alt = function (q) { var h = HC[N] - q * TAM; for (var i = 1; i <= N; i++)
        if (HC[i] >= h)
            return (i - 1 + (h - HC[i - 1]) / (HC[i] - HC[i - 1])) / N; return 1; };
    function kumSaati(tuval) {
        var c = tuval.getContext('2d');
        var W = 0, H = 0, D = 1;
        function boyut(w, h, d) { W = w; H = h; D = d || 1; tuval.width = Math.round(w * D); tuval.height = Math.round(h * D); tuval.style.width = w + 'px'; tuval.style.height = h + 'px'; }
        var hazne = function (s) { c.beginPath(); for (var i = 0; i <= N; i++) {
            var v = i / N, x = prof(v), y = s * v * BOY / 2;
            if (i)
                c.lineTo(x, y);
            else
                c.moveTo(x, y);
        } for (var i = N; i >= 0; i--) {
            var v = i / N;
            c.lineTo(-prof(v), s * v * BOY / 2);
        } c.closePath(); };
        var tahta = function (y) { var k = c.createLinearGradient(-.3, 0, .3, 0); k.addColorStop(0, '#6E3B16'); k.addColorStop(.28, '#C98A4B'); k.addColorStop(.55, '#A5652E'); k.addColorStop(1, '#552B0E'); c.fillStyle = k; var w = .285, h = .062, r = .02; c.beginPath(); c.moveTo(-w + r, y); c.lineTo(w - r, y); c.quadraticCurveTo(w, y, w, y + r); c.lineTo(w, y + h - r); c.quadraticCurveTo(w, y + h, w - r, y + h); c.lineTo(-w + r, y + h); c.quadraticCurveTo(-w, y + h, -w, y + h - r); c.lineTo(-w, y + r); c.quadraticCurveTo(-w, y, -w + r, y); c.fill(); c.fillStyle = 'rgba(255,225,170,.35)'; c.fillRect(-w + r, y + .006, (w - r) * 2, .007); };
        function ciz(q, akar, t, aci, az) {
            var e_1, _a, e_2, _b, e_3, _c;
            if (!W)
                return;
            q = Math.max(0, Math.min(1, q));
            var o = Math.min(H / 1.0, W / .62);
            c.setTransform(D * o, 0, 0, D * o, D * W / 2, D * H / 2);
            c.clearRect(-2, -2, 4, 4);
            if (aci) {
                var s = 1 - .34 * Math.sin(aci);
                c.scale(s, s);
                c.rotate(aci);
            }
            c.fillStyle = '#7A431B';
            c.fillRect(-.262, -.44, .026, .88);
            c.fillRect(.236, -.44, .026, .88);
            c.fillStyle = 'rgba(255,214,150,.4)';
            c.fillRect(-.257, -.44, .006, .88);
            c.fillRect(.241, -.44, .006, .88);
            var ac = az ? '#FF8A6B' : '#F7CF6B', ko = az ? '#D63A26' : '#D08C1F', kum = function (y0, y1) { var k = c.createLinearGradient(-RR, y0, RR, y1); k.addColorStop(0, ac); k.addColorStop(1, ko); return k; };
            try {
                for (var _d = __values([-1, 1]), _e = _d.next(); !_e.done; _e = _d.next()) {
                    var s = _e.value;
                    hazne(s);
                    c.fillStyle = 'rgba(191,226,240,.17)';
                    c.fill();
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
                }
                finally { if (e_1) throw e_1.error; }
            }
            if (q > .001) {
                var v = ust(q), y = -v * BOY / 2, cu = akar || q < .999 ? Math.min(.05, v * .13) : 0;
                c.save();
                hazne(-1);
                c.clip();
                c.fillStyle = kum(-.4, 0);
                c.beginPath();
                c.moveTo(-.3, y);
                c.quadraticCurveTo(0, y + cu * 2, .3, y);
                c.lineTo(.3, .02);
                c.lineTo(-.3, .02);
                c.fill();
                c.restore();
            }
            var yb = BOY / 2;
            if (q < .999) {
                var v = alt(1 - q), y = v * BOY / 2, tp = Math.min(.055, (1 - v) * .28);
                yb = y - tp;
                c.save();
                hazne(1);
                c.clip();
                c.fillStyle = kum(0, .42);
                c.beginPath();
                c.moveTo(-.3, y + tp * .9);
                c.quadraticCurveTo(-.06, y + tp * .2, 0, yb);
                c.quadraticCurveTo(.06, y + tp * .2, .3, y + tp * .9);
                c.lineTo(.3, .45);
                c.lineTo(-.3, .45);
                c.fill();
                c.restore();
            }
            if (akar && q > .001) {
                c.fillStyle = ac;
                c.fillRect(-.0055, -.012, .011, yb + .012);
                for (var i = 0; i < 9; i++) {
                    var p = (t / 420 + i * .111) % 1, x = Math.sin(i * 7.3 + Math.floor(t / 420 + i * .111) * 2.1) * .016;
                    c.fillRect(x - .004, p * yb, .008, .012);
                }
                for (var i = 0; i < 5; i++) {
                    var p = (t / 300 + i * .2) % 1, x = (i - 2) * .014 * (1 + p);
                    c.fillRect(x - .003, yb - .03 * Math.sin(p * Math.PI) + p * .01, .007, .007);
                }
            }
            c.lineWidth = .011;
            c.strokeStyle = 'rgba(214,240,250,.85)';
            try {
                for (var _f = __values([-1, 1]), _g = _f.next(); !_g.done; _g = _f.next()) {
                    var s = _g.value;
                    hazne(s);
                    c.stroke();
                }
            }
            catch (e_2_1) { e_2 = { error: e_2_1 }; }
            finally {
                try {
                    if (_g && !_g.done && (_b = _f.return)) _b.call(_f);
                }
                finally { if (e_2) throw e_2.error; }
            }
            c.lineWidth = .014;
            c.lineCap = 'round';
            c.strokeStyle = 'rgba(255,255,255,.5)';
            try {
                for (var _h = __values([-1, 1]), _j = _h.next(); !_j.done; _j = _h.next()) {
                    var s = _j.value;
                    c.beginPath();
                    for (var i = 34; i <= 62; i++) {
                        var v = i / N, x = -prof(v) * .78, y = s * v * BOY / 2;
                        if (i === 34)
                            c.moveTo(x, y);
                        else
                            c.lineTo(x, y);
                    }
                    c.stroke();
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (_j && !_j.done && (_c = _h.return)) _c.call(_h);
                }
                finally { if (e_3) throw e_3.error; }
            }
            tahta(-.462);
            tahta(.4);
        }
        return { boyut: boyut, ciz: ciz };
    }
    var PAR = ['10,4 50,4 42,14 18,14', '54,7 54,47 47,52 44,46 44,17', '54,53 54,93 44,83 44,54 47,48', '10,96 50,96 42,86 18,86', '6,53 6,93 16,83 16,54 13,48', '6,7 6,47 13,52 16,46 16,17', '12,50 18,45 42,45 48,50 42,55 18,55'], RAK = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
    var rakam = function (n) { return "<svg class=\"sgR\" viewBox=\"0 0 60 100\">".concat(PAR.map(function (p, i) { return "<polygon class=\"".concat(RAK[n].indexOf('abcdefg'[i]) >= 0 ? 'y' : 's', "\" points=\"").concat(p, "\"/>"); }).join(''), "</svg>"); };
    var sayac = function (sn) { sn = Math.max(0, sn); var d = Math.floor(sn / 60), s = sn % 60; return "".concat(rakam(d % 10), "<svg class=\"sgN\" viewBox=\"0 0 20 100\"><rect class=\"y\" x=\"5\" y=\"28\" width=\"11\" height=\"11\"/><rect class=\"y\" x=\"5\" y=\"62\" width=\"11\" height=\"11\"/></svg>").concat(rakam(Math.floor(s / 10))).concat(rakam(s % 10)); };
    var kutular = function (ms, son) { var n = -1; return ms.split(' ').map(function (k) { n++; return "<span class=\"hkK\">".concat(__spreadArray([], __read(k), false).map(function (c) { var i = n++; return c === '_' ? '<i></i>' : /[^\wçğıöşüâîûÇĞİÖŞÜÂÎÛ]/.test(c) ? "<u>".concat(c, "</u>") : "<i class=\"a".concat(i === son ? ' yn' : '', "\">").concat(c, "</i>"); }).join(''), "</span>"); }).join(' '); };
    var enUzun = function (ms) { return Math.max.apply(Math, __spreadArray([], __read(ms.split(' ').map(function (k) { return __spreadArray([], __read(k), false).length; })), false)); };
    g.TABU = { TUR: TUR, ZOR: ZOR, kumSaati: kumSaati, sayac: sayac, kutular: kutular, enUzun: enUzun };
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
    var X = g.TABU, TUR = X.TUR, ZOR = X.ZOR, TKM = ['Hardal', 'Buz'], KNF = ['#E8B030', '#EE4B36', '#BFE2F0', '#2BB673', '#FBF3E2'];
    var kac = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); }, buyuk = function (s) { try {
        return String(s).toLocaleUpperCase('tr');
    }
    catch (e) {
        return String(s).replace(/i/g, 'İ').toUpperCase();
    } }, eks = function (n) { return n < 0 ? '−' + -n : String(n); };
    function kur(T) {
        var kok = T.sahne, $ = function (s) { return kok.querySelector(s); }, $$ = function (s) { return Array.from(kok.querySelectorAll(s)); };
        var D = null, acik = true, tikT = 0, yer = 0, prT = 0, KS = null, sonSn = -1, ky = -1, yeniH = -1, hzr = false, sayK = 0, rf = 0, sonCz = 0;
        var nota = T.nota, gur = T.gur, simdi = T.simdi;
        var SES = { dogru: function () { nota(0, 784, .2, .14); nota(.09, 1175, .4, .14); }, tabu: function () { nota(0, 155, .5, .2, 'sawtooth'); nota(0, 147, .5, .14, 'square'); }, pas: function () { gur(0, 1.4, 900, .09, .8); nota(0, 392, .16, .08); }, ac: function () { gur(0, 1.8, 1700, .04); nota(.03, 660, .25, .1); nota(.12, 880, .3, .07); }, harf: function () { nota(0, 988, .18, .12); nota(.08, 1319, .35, .1); }, tik: function () { return gur(0, 1.7, 2300, .022, 3); }, tak: function () { return gur(0, 1.7, 1700, .022, 3); }, say: function () { return nota(0, 523, .16, .12); }, basla: function () { return nota(0, 1046, .6, .15); }, bitti: function () { [392, 330, 262].forEach(function (f, i) { return nota(i * .17, f, .6, .15); }); gur(0, 2.4, 300, .2, .7); }, mac: function () { [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) { return nota(i * .15, f, .8, .15); }); [523, 659, 784].forEach(function (f) { return nota(1.15, f, 1.6, .08); }); for (var i = 0; i < 44; i++)
                gur(.7 + i * .075 + Math.random() * .05, .55, 1400 + Math.random() * 1100, .05); }, mesaj: function () { return nota(0, 1046, .12, .05); } }, cal = function (k) { try {
            SES[k]();
        }
        catch (e) {
            void e;
        } };
        var ad = function (i) { return D.kisi[i] ? kac(D.kisi[i].ad) : 'Kalktı'; }, yaz = function (s, h) { var e = $(s); if (e && e.getAttribute('data-h') !== h) {
            e.setAttribute('data-h', h);
            e.innerHTML = h;
            return true;
        } return false; }, sinif = function (e, k, v) { if (e) {
            if (v)
                e.classList.add(k);
            else
                e.classList.remove(k);
        } };
        kok.innerHTML = '<div class="tabv"><div id="taL"><div id="taPu"></div><div id="taSn"></div></div><div id="taM"><div id="taKim"></div><div id="taHr"></div><div id="taYs"></div></div><div id="taR"><div id="taKu"></div><div id="taSy"></div><div id="taDu"></div></div><div id="taOr"></div><div id="taP"></div></div>';
        var V = kok.firstChild, tuval = document.createElement('canvas');
        $('#taKu').appendChild(tuval);
        KS = X.kumSaati(tuval);
        var boy = function () { var e = $('#taKu'); if (e)
            KS.boyut(e.clientWidth, e.clientHeight, Math.min(1.5, g.devicePixelRatio || 1)); };
        boy();
        g.addEventListener('resize', boy);
        var sonV = function () { return D.v; };
        function al(v) { if (v.v <= D.v)
            return; var e = D; D = v; adimlar(v, e); yer = v.v; T.bildir(); koy(); tik(); }
        function yerlestir(c) { D = c; yer = c.v; T.bildir(); koy(); tik(); }
        function tik() {
            var _this = this;
            clearTimeout(tikT);
            if (D.durum !== 'oyun' || !D.uyan)
                return;
            var v = D.v;
            tikT = setTimeout(function () { return __awaiter(_this, void 0, void 0, function () { var c; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, T.iste({ is: 'tik', oyun: 'tabu', izle: T.izle() })];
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
                                D.uyan = Math.max(c.uyan, simdi() + 500);
                                tik();
                            }
                        }
                        else
                            al(c);
                        return [2];
                }
            }); }); }, Math.max(40, D.uyan - simdi() + 450));
        }
        function adimlar(v, e) {
            var e_1, _a;
            try {
                for (var _b = __values(v.A || []), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var a = _c.value;
                    if (a.t === 'son') {
                        cal(a.s === 'd' ? 'dogru' : a.s === 't' ? 'tabu' : 'pas');
                        perde("<b>".concat(a.s === 'd' ? 'Doğru!' : a.s === 't' ? 'Tabu!' : 'Pas', "</b><span>").concat(kac(buyuk(a.k)), "</span>"), a.s, 1000);
                    }
                    else if (a.t === 'gec') {
                        cal('tabu');
                        perde("<b>Tabu!</b><span>".concat(kac(buyuk(a.k)), "</span>"), 't', 1300);
                    }
                    else if (a.t === 'ac' && a.a)
                        cal('ac');
                    else if (a.t === 'harf') {
                        cal('harf');
                        yeniH = a.i;
                        setTimeout(function () { yeniH = -1; }, 1000);
                    }
                    else if (a.t === 'bitti') {
                        cal('bitti');
                        perde("<b>S\u00FCre bitti</b><span>".concat(a.d, " do\u011Fru</span>"), 's', 1500);
                        if (!(e.S && e.S.sure))
                            perde("<b>Tur bitti</b><span>".concat(a.d, " do\u011Fru</span>"), 's', 1500);
                    }
                    else if (a.t === 'mac') {
                        cal('mac');
                        perde("<b>".concat(v.S.tk ? 'Takımlar hazır' : 'Oyun başlıyor', "</b><span>").concat(v.ayar.hd, " puana ula\u015Fan kazan\u0131r</span>"), '', 1900);
                    }
                    else if (a.t === 'macson') {
                        cal('mac');
                        var Q = v.sonuc;
                        if (Q)
                            perde("<b>".concat(Q.tk ? "".concat(TKM[Q.p[0] >= Q.p[1] ? 0 : 1], " tak\u0131m\u0131") : Q.kz.map(ad).join(' ve '), "</b><span>oyunu kazand\u0131</span>"), 'bn', 4200, 46);
                    }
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
            k += "<i class=\"kf\" style=\"left:".concat((Math.random() * 100).toFixed(1), "%;background:").concat(KNF[i % 5], ";-webkit-animation-delay:").concat((Math.random() * 1.4).toFixed(2), "s;animation-delay:").concat((Math.random() * 1.4).toFixed(2), "s;animation-duration:").concat((2.4 + Math.random() * 1.8).toFixed(2), "s\"></i>"); return k; };
        function perde(h, s, ms, kf) { clearTimeout(prT); var e = $('#taP'); e.innerHTML = "<div class=\"tavp ".concat(s, "\">").concat(kagit(kf || 0), "<div>").concat(h, "</div></div>"); prT = setTimeout(function () { var y = $('.tavp'); if (y)
            y.className += ' git'; prT = setTimeout(function () { e.innerHTML = ''; }, 260); }, ms); }
        function puan() {
            var S = D.S, su = S.faz === 'oyna' ? S.lt : S.at;
            yaz('#taPu', S.tk ? S.tk.map(function (L, t) { return "<div class=\"tavk t".concat(t).concat(su === t ? ' su' : '', "\"><b>").concat(TKM[t], "</b><strong>").concat(eks(S.p[t]), "</strong><p>").concat(L.map(function (i) { return i === S.an ? "<u>".concat(ad(i), "</u>") : ad(i); }).join(', '), "</p></div>"); }).join('') : S.o.map(function (i, n) { return "<div class=\"tavk kk".concat(S.an === i ? ' su' : '').concat(S.o.length > 3 ? ' az' : '', "\"><b>").concat(ad(i), "</b><strong>").concat(eks(S.p[n]), "</strong></div>"); }).join(''));
            var k = S.sn;
            yaz('#taSn', k && S.faz === 'oyna' ? "<div class=\"tavs s".concat(k.s, "\"><span>\u00D6nceki kart</span><em>").concat(k.s === 'd' ? 'Doğru' : k.s === 't' ? 'Tabu' : 'Pas', "</em><b>").concat(kac(k.k), "</b><p>").concat(k.y.map(kac).join(', '), "</p></div>") : '');
        }
        function harfBoy(ms) {
            var e_2, _a;
            var W = innerWidth * .445, H = innerHeight * .25, K = ms.split(' ').map(function (k) { return k.length; });
            for (var b = innerHeight * .098; b > 8; b *= .95) {
                var s = 1, x = 0, uy = true;
                try {
                    for (var K_1 = (e_2 = void 0, __values(K)), K_1_1 = K_1.next(); !K_1_1.done; K_1_1 = K_1.next()) {
                        var n = K_1_1.value;
                        var w = n * b * 1.1;
                        if (w > W) {
                            uy = false;
                            break;
                        }
                        if (x && x + b * .55 + w > W) {
                            s++;
                            x = w;
                        }
                        else
                            x += (x ? b * .55 : 0) + w;
                    }
                }
                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                finally {
                    try {
                        if (K_1_1 && !K_1_1.done && (_a = K_1.return)) _a.call(K_1);
                    }
                    finally { if (e_2) throw e_2.error; }
                }
                if (uy && s * b * 1.42 <= H)
                    return b;
            }
            return 8;
        }
        function tur() {
            var S = D.S, A = D.ayar, on = simdi() < S.bas, d = S.L.filter(function (x) { return x.s === 'd'; }).length;
            sinif(V, 'tahz', on);
            yaz('#taKim', "<b>".concat(ad(S.an), "</b> anlat\u0131yor"));
            if (on) {
                yaz('#taHr', '');
                yaz('#taYs', '');
                ky = -1;
                yaz('#taOr', "<div class=\"tasy\"><p>".concat(S.tk ? "".concat(TKM[S.lt], " tak\u0131m\u0131 tahmin edecek") : 'Herkes tahmin edecek', "</p><strong></strong></div>"));
            }
            else {
                yaz('#taOr', '');
                var b = harfBoy(S.ms);
                yaz('#taHr', "<div style=\"font-size:".concat(b.toFixed(1), "px\">").concat(X.kutular(S.ms, yeniH), "</div>"));
                if (ky !== S.kid || $$('#taYs .ty').length !== S.ys.length) {
                    ky = S.kid;
                    var e = $('#taYs');
                    e.removeAttribute('data-h');
                    e.className = 'n' + S.ys.length;
                    e.innerHTML = S.ys.map(function (y) { return "<div class=\"ty".concat(y ? ' ac' : '', "\"><b>").concat(y ? kac(y) : '', "</b></div>"); }).join('');
                }
                else
                    $$('#taYs .ty').forEach(function (e, i) { var y = S.ys[i], a = e.classList.contains('ac'); if (y && !a) {
                        e.firstChild.textContent = y;
                        e.className = 'ty ac dn';
                    }
                    else if (!y && a) {
                        e.firstChild.textContent = '';
                        e.className = 'ty';
                    } });
            }
            yaz('#taDu', "<b>".concat(d, " do\u011Fru</b><p>").concat([A.ps > 9 || !A.ps ? '' : "".concat(Math.max(0, A.ps - S.pas), " pas kald\u0131"), on ? '' : "".concat(TUR[S.tur], ", ").concat(ZOR[S.zor].toLowerCase())].filter(function (x) { return x; }).join('<br>'), "</p>"));
        }
        function ara() {
            var S = D.S, L = S.L, d = L.filter(function (x) { return x.s === 'd'; }).length, t = L.filter(function (x) { return x.s === 't'; }).length, pn = d - (D.ayar.tc ? t : 0);
            yaz('#taKim', S.tn ? "<b>".concat(S.tk ? "".concat(TKM[S.lt], " tak\u0131m\u0131") : ad(S.lan), "</b> ").concat(pn > 0 ? '+' : '').concat(eks(pn), " puan") : '');
            yaz('#taHr', '');
            yaz('#taYs', '');
            ky = -1;
            yaz('#taDu', '');
            var M = L.slice(-10), iki = M.length > 5;
            var sr = S.bit ? '<div class="tasi"><h1>Oyun bitti</h1><p>Sonuç telefondan gösterilir</p></div>' : "<div class=\"tasi".concat(S.tk ? ' t' + S.at : '', "\"><p>").concat(S.tk ? "S\u0131ra ".concat(TKM[S.at], " tak\u0131m\u0131nda") : 'Sırada', "</p><h1>").concat(ad(S.an), "</h1><p>").concat(D.kisi[S.an] && D.kisi[S.an].yok ? 'telefonu kapalı' : 'hazır olunca telefonundan başlatır', "</p></div>");
            yaz('#taOr', "".concat(M.length || S.sn && S.sn.s === '' ? "<ul class=\"tasl".concat(iki ? ' iki' : '', "\">").concat(M.map(function (x) { return "<li class=\"s".concat(x.s, "\"><b>").concat(kac(x.k), "</b><em>").concat(x.s === 'd' ? x.b !== undefined && x.b >= 0 ? ad(x.b) : 'Doğru' : x.s === 't' ? 'Tabu' : 'Pas', "</em></li>"); }).join('')).concat(S.sn && S.sn.s === '' ? "<li><b>".concat(kac(S.sn.k), "</b><em>").concat(iki ? 'Kaldı' : 'Süre yetmedi', "</em></li>") : '', "</ul>") : '').concat(sr));
            sinif($('#taOr'), 'dl', M.length > 0);
        }
        function koy() {
            var du = D.durum;
            V.className = 'tabv o-' + du + (du === 'oyun' ? ' f-' + D.S.faz : '');
            if (du === 'oyun') {
                puan();
                if (D.S.faz === 'oyna')
                    tur();
                else
                    ara();
                saat(1);
                don();
                return;
            }
            cancelAnimationFrame(rf);
            rf = 0;
            yaz('#taOr', '');
            ky = -1;
            var A = D.ayar;
            if (du === 'lobi') {
                KS.ciz(1, false, 0, 0, false);
                var B = [A.tur.length ? A.tur.length < 4 ? A.tur.map(function (t) { return TUR[t]; }).join(', ') : "".concat(A.tur.length, " t\u00FCr") : 'Karışık türler', "".concat(ZOR[A.zr]).concat(A.zr ? '' : ' zorluk'), A.sn ? "".concat(A.sn, " saniye") : 'Süresiz, turda 5 kart', A.hh ? "".concat(A.hh, " harf hakk\u0131") : 'Harf hakkı yok'];
                yaz('#taOr', "<div class=\"tavl\"><h1>Tabu</h1><p>".concat(B.map(kac).join('<br>'), "</p>").concat(D.takim ? D.takim.map(function (L, t) { return "<section class=\"t".concat(t, "\"><h2>").concat(TKM[t], " tak\u0131m\u0131</h2><ul>").concat(L.map(function (i) { return "<li>".concat(ad(i), "</li>"); }).join(''), "</ul></section>"); }).join('') : "<section class=\"tkb\"><h2>Oyuncular</h2><ul>".concat(D.sira.map(function (i) { return "<li>".concat(ad(i), "</li>"); }).join(''), "</ul></section>"), "</div>"));
                return;
            }
            var Q = D.sonuc, bit = du === 'bitti' || !Q, L = D.kisi.map(function (k, i) { return i; }).sort(function (a, b) { return D.kisi[b].g - D.kisi[a].g || D.kisi[b].al + D.kisi[b].bl - D.kisi[a].al - D.kisi[a].bl; }), iyi = L.slice().sort(function (a, b) { return D.kisi[b].al - D.kisi[a].al; })[0];
            yaz('#taOr', bit ? "<div class=\"tavs2\"><h1>Gecenin birincisi ".concat(L.length ? ad(L[0]) : '', "</h1><ol>").concat(L.slice(0, 6).map(function (i, n) { return "<li class=\"".concat(n ? '' : 'kz', "\"><em>").concat(n + 1, "</em><b>").concat(ad(i), "</b><strong>").concat(D.kisi[i].g, " oyun</strong></li>"); }).join(''), "</ol></div>") : Q.tk ? "<div class=\"tavs2\"><h1>".concat(TKM[Q.p[0] >= Q.p[1] ? 0 : 1], " tak\u0131m\u0131 kazand\u0131</h1><div class=\"tavi\">").concat(Q.tk.map(function (T_, t) { return "<section class=\"t".concat(t, "\"><b>").concat(TKM[t], "</b><strong>").concat(eks(Q.p[t]), "</strong><p>").concat(T_.map(ad).join(', '), "</p></section>"); }).join(''), "</div>").concat(iyi !== undefined && D.kisi[iyi].al ? "<p class=\"iy\">En iyi anlatan ".concat(ad(iyi), ", ").concat(D.kisi[iyi].al, " kelime</p>") : '', "</div>") : "<div class=\"tavs2\"><h1>".concat(Q.kz.map(ad).join(' ve '), " kazand\u0131</h1><ol>").concat(Q.o.map(function (i, n) { return [i, Q.p[n]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 6).map(function (q, n) { return "<li class=\"".concat(Q.kz.indexOf(q[0]) >= 0 ? 'kz' : '', "\"><em>").concat(n + 1, "</em><b>").concat(ad(q[0]), "</b><strong>").concat(eks(q[1]), "</strong></li>"); }).join(''), "</ol></div>"));
        }
        function saat(zorla) {
            var S = D && D.S;
            if (!S || D.durum !== 'oyun')
                return;
            var t = simdi(), oy = S.faz === 'oyna', on = oy && t < S.bas, kl = S.sure && oy ? Math.max(0, S.biter - Math.max(t, S.bas)) : 0, az = oy && !on && S.sure && kl < 10500, q = oy ? S.sure ? kl / S.sure : 1 - S.L.length / 5 : S.tn ? 0 : 1;
            var a = 0;
            if (on) {
                var p = Math.min(1, Math.max(0, (t - S.bas + 3200) / 1000));
                a = p < 1 ? Math.PI * (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2) : 0;
            }
            KS.ciz(on && a > 0 ? 0 : q, oy && !on && (!S.sure || kl > 0), t, a, az);
            var s = S.sure ? oy ? Math.ceil((on ? S.sure : kl) / 1000) : S.tn ? 0 : D.ayar.sn : D.ayar.sn;
            if (zorla || s !== sonSn) {
                yaz('#taSy', S.sure || D.ayar.sn ? X.sayac(s) : "<b>".concat(oy ? 5 - S.L.length : 5, "</b><small>kart kald\u0131</small>"));
                if (oy && !on && S.sure && s !== sonSn && s <= 10 && s > 0)
                    cal(s % 2 ? 'tik' : 'tak');
                sonSn = s;
            }
            sinif(V, 'az', az);
            if (on) {
                var k = Math.min(3, Math.ceil((S.bas - t) / 1000)), e = $('.tasy strong');
                if (e && k !== sayK) {
                    sayK = k;
                    var y = document.createElement('strong');
                    y.textContent = k;
                    e.parentNode.replaceChild(y, e);
                    cal('say');
                }
            }
            else {
                sayK = 0;
                if (oy && hzr) {
                    cal('basla');
                    tur();
                }
            }
            hzr = on;
        }
        function don() { if (rf)
            return; var f = function (z) { rf = 0; if (!acik)
            return; if (z - sonCz > 40) {
            sonCz = z;
            try {
                saat();
            }
            catch (e) {
                console.warn('çizim', e);
            }
        } if (D.durum === 'oyun' && D.S.faz === 'oyna')
            rf = requestAnimationFrame(f); }; rf = requestAnimationFrame(f); }
        function sohbet(x) { var e = document.createElement('div'); e.className = 'tavb'; var m = String(x.m); e.innerHTML = "<b>".concat(kac(x.ad), "</b> ").concat(kac(m.length > 60 ? m.slice(0, 58) + '…' : m)); var y = $('.tavb'); if (y)
            y.parentNode.removeChild(y); V.appendChild(e); cal('mesaj'); setTimeout(function () { if (e.parentNode)
            e.parentNode.removeChild(e); }, 4200); }
        function kapat() { acik = false; clearTimeout(tikT); clearTimeout(prT); cancelAnimationFrame(rf); g.removeEventListener('resize', boy); kok.innerHTML = ''; }
        T.pano('');
        document.body.className = 'e-tabu';
        return { al: al, yerlestir: yerlestir, kapat: kapat, sohbet: sohbet, sonV: sonV, yer: function () { return ({ v: yer, a: 99, b: 0 }); }, nabiz: function (y) { var f = false; D.kisi.forEach(function (k, i) { var n = y.indexOf(i) >= 0 ? 1 : 0; if (!!k.yok !== !!n) {
                k.yok = n;
                f = true;
            } }); if (f)
                koy(); }, bilgi: function () { return "tabu v".concat(D && D.v); }, _: { D: function () { return D; }, mesgul: function () { return false; }, yer: function () { return yer; } } };
    }
    g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { tabu: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
