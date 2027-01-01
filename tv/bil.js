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
    var HAM = [
        ["Elif", "k", "g", "c", "siyah", "uzun", 0, 0, "", "kahve", 1, "bere", 0, 1, "sari", "siyah"],
        ["Zeynep", "k", "o", "c", "siyah", "topuz", 0, 0, "", "kahve", 0, "", 1, 0, "sari", "siyah"],
        ["Nermin", "k", "g", "d", "kahve", "uzun", 0, 1, "", "mavi", 0, "", 0, 1, "kirmizi", "kahve"],
        ["Aylin", "k", "y", "g", "beyaz", "uzun", 0, 1, "", "mavi", 0, "", 0, 0, "yesil", "beyaz"],
        ["Selin", "k", "g", "d", "kizil", "uzun", 0, 1, "", "mavi", 1, "", 0, 0, "siyah", "kizil"],
        ["Derya", "k", "o", "d", "sari", "kisa", 1, 0, "", "kahve", 1, "", 1, 0, "sari", "sari"],
        ["Sevgi", "k", "o", "g", "sari", "uzun", 0, 0, "", "mavi", 1, "bere", 0, 0, "siyah", "sari"],
        ["Emine", "k", "y", "c", "beyaz", "kisa", 1, 0, "", "yesil", 0, "", 1, 0, "kirmizi", "beyaz"],
        ["Fatma", "k", "y", "g", "sari", "kisa", 1, 0, "", "kahve", 0, "", 1, 0, "mavi", "sari"],
        ["Hatice", "k", "o", "g", "kizil", "uzun", 0, 1, "", "mavi", 1, "", 0, 1, "mavi", "kizil"],
        ["Gül", "k", "g", "c", "kahve", "uzun", 1, 0, "", "kahve", 1, "", 0, 1, "mavi", "kahve"],
        ["Melek", "k", "g", "c", "kahve", "uzun", 0, 1, "", "yesil", 0, "", 0, 0, "beyaz", "kahve"],
        ["Nazlı", "k", "o", "d", "sari", "topuz", 0, 0, "", "mavi", 1, "", 1, 0, "beyaz", "sari"],
        ["Pınar", "k", "o", "c", "siyah", "uzun", 0, 1, "", "yesil", 0, "", 0, 1, "sari", "siyah"],
        ["Seda", "k", "g", "g", "kahve", "kisa", 0, 0, "", "kahve", 0, "", 1, 1, "kirmizi", "kahve"],
        ["Tuğba", "k", "g", "c", "sari", "uzun", 0, 1, "", "kahve", 0, "", 0, 1, "siyah", "sari"],
        ["Yasemin", "k", "g", "c", "sari", "topuz", 0, 0, "", "yesil", 0, "", 1, 1, "siyah", "sari"],
        ["Leyla", "k", "o", "g", "siyah", "uzun", 1, 0, "", "kahve", 0, "fotr", 0, 0, "mavi", "siyah"],
        ["Meral", "k", "o", "g", "kizil", "uzun", 0, 1, "", "yesil", 0, "", 0, 0, "kirmizi", "kizil"],
        ["Nurten", "k", "y", "d", "beyaz", "uzun", 0, 0, "", "yesil", 0, "fotr", 0, 0, "yesil", "beyaz"],
        ["Filiz", "k", "g", "d", "siyah", "uzun", 1, 0, "", "kahve", 0, "", 0, 1, "yesil", "siyah"],
        ["Gizem", "k", "o", "d", "kizil", "uzun", 1, 0, "", "mavi", 0, "", 1, 0, "siyah", "kizil"],
        ["Ebru", "k", "y", "g", "kahve", "topuz", 0, 0, "", "mavi", 0, "", 1, 1, "beyaz", "kahve"],
        ["Burcu", "k", "g", "g", "kahve", "uzun", 1, 0, "", "yesil", 0, "", 0, 0, "yesil", "kahve"],
        ["Ceren", "k", "y", "g", "beyaz", "kisa", 0, 0, "", "kahve", 1, "bere", 1, 0, "kirmizi", "beyaz"],
        ["Defne", "k", "o", "d", "kahve", "uzun", 1, 0, "", "kahve", 0, "fotr", 0, 1, "sari", "kahve"],
        ["Hülya", "k", "y", "d", "beyaz", "topuz", 0, 0, "", "kahve", 0, "", 1, 0, "mavi", "beyaz"],
        ["İpek", "k", "g", "d", "siyah", "topuz", 0, 0, "", "kahve", 1, "", 1, 0, "yesil", "siyah"],
        ["Sibel", "k", "g", "c", "siyah", "kisa", 0, 0, "", "yesil", 0, "", 1, 0, "beyaz", "siyah"],
        ["Neşe", "k", "y", "c", "beyaz", "uzun", 0, 0, "", "kahve", 1, "", 0, 0, "beyaz", "beyaz"],
        ["Kemal", "e", "y", "c", "", "kel", 0, 0, "", "kahve", 1, "", 0, 0, "yesil", "beyaz"],
        ["Hasan", "e", "o", "d", "", "kel", 0, 0, "", "yesil", 1, "", 0, 0, "siyah", "siyah"],
        ["Murat", "e", "y", "d", "beyaz", "kisa", 1, 0, "", "mavi", 0, "", 0, 0, "mavi", "beyaz"],
        ["Ahmet", "e", "g", "c", "kizil", "kisa", 0, 0, "", "kahve", 0, "", 0, 0, "siyah", "kizil"],
        ["Mehmet", "e", "g", "g", "sari", "kisa", 1, 0, "sakal", "kahve", 1, "", 0, 0, "beyaz", "sari"],
        ["Ali", "e", "y", "c", "beyaz", "kisa", 0, 0, "biyik", "kahve", 0, "", 0, 0, "yesil", "beyaz"],
        ["Mustafa", "e", "g", "c", "sari", "kisa", 0, 0, "", "yesil", 1, "bere", 0, 0, "yesil", "sari"],
        ["Osman", "e", "g", "d", "sari", "kisa", 0, 0, "", "kahve", 1, "", 0, 0, "mavi", "sari"],
        ["Yusuf", "e", "o", "c", "kahve", "kisa", 1, 0, "sakal", "yesil", 1, "", 0, 0, "siyah", "kahve"],
        ["İsmail", "e", "o", "c", "", "kel", 0, 0, "sakal", "mavi", 0, "", 0, 0, "sari", "sari"],
        ["Orhan", "e", "y", "g", "", "kel", 0, 0, "biyik", "kahve", 0, "", 0, 0, "kirmizi", "beyaz"],
        ["Cem", "e", "o", "g", "siyah", "kisa", 1, 0, "biyik", "yesil", 1, "", 0, 0, "sari", "siyah"],
        ["Can", "e", "g", "g", "siyah", "kisa", 0, 0, "biyik", "yesil", 0, "", 0, 0, "kirmizi", "siyah"],
        ["Burak", "e", "g", "d", "kizil", "kisa", 0, 0, "biyik", "kahve", 0, "bere", 0, 0, "beyaz", "kizil"],
        ["Serkan", "e", "y", "d", "", "kel", 0, 0, "biyik", "yesil", 0, "", 1, 0, "sari", "kahve"],
        ["Tolga", "e", "o", "g", "sari", "kisa", 0, 0, "", "kahve", 0, "bere", 0, 0, "mavi", "sari"],
        ["Volkan", "e", "y", "g", "kahve", "kisa", 0, 0, "", "kahve", 0, "", 0, 0, "beyaz", "kahve"],
        ["Selim", "e", "o", "d", "kizil", "uzun", 0, 0, "", "kahve", 0, "", 0, 0, "yesil", "kizil"],
        ["Tarık", "e", "y", "g", "beyaz", "kisa", 0, 0, "sakal", "mavi", 0, "", 0, 0, "sari", "beyaz"],
        ["Ufuk", "e", "g", "c", "kizil", "uzun", 0, 0, "sakal", "mavi", 0, "", 0, 0, "mavi", "kizil"],
        ["Rıza", "e", "o", "c", "siyah", "kisa", 0, 0, "", "kahve", 0, "fotr", 0, 0, "kirmizi", "siyah"],
        ["Nuri", "e", "g", "c", "kahve", "kisa", 0, 0, "biyik", "yesil", 1, "", 0, 0, "mavi", "kahve"],
        ["Levent", "e", "o", "c", "sari", "kisa", 0, 0, "sakal", "kahve", 0, "", 0, 0, "beyaz", "sari"],
        ["Kadir", "e", "g", "d", "siyah", "kisa", 0, 0, "sakal", "yesil", 1, "", 0, 0, "yesil", "siyah"],
        ["Hakan", "e", "o", "d", "kahve", "kisa", 0, 0, "", "mavi", 0, "", 0, 0, "siyah", "kahve"],
        ["Ferit", "e", "g", "g", "kahve", "kisa", 0, 0, "sakal", "mavi", 0, "fotr", 0, 0, "siyah", "kahve"],
        ["Engin", "e", "g", "g", "kahve", "kisa", 0, 0, "", "mavi", 1, "", 0, 0, "kirmizi", "kahve"],
        ["Doğan", "e", "g", "g", "siyah", "kisa", 0, 0, "sakal", "mavi", 0, "", 1, 0, "beyaz", "siyah"],
        ["Cevat", "e", "o", "d", "siyah", "kisa", 0, 0, "biyik", "kahve", 0, "", 0, 0, "sari", "siyah"],
        ["Bülent", "e", "y", "d", "beyaz", "kisa", 0, 0, "sakal", "kahve", 0, "fotr", 0, 0, "kirmizi", "beyaz"]
    ], AL = ['ad', 'c', 'yas', 'ag', 'r', 'sac', 'kiv', 'kk', 'sk', 'goz', 'gz', 'sp', 'ku', 'rj', 'gy', 'kil'];
    var KISI = HAM.map(function (h, n) { var k = { n: n }; AL.forEach(function (a, i) { k[a] = h[i]; }); return k; });
    var RENK = { siyah: 'Siyah', kahve: 'Kahverengi', sari: 'Sarı', kizil: 'Kızıl', beyaz: 'Beyaz', kirmizi: 'Kırmızı', mavi: 'Mavi', yesil: 'Yeşil' }, KOD = { siyah: '#17181B', kahve: '#6B3F22', sari: '#E3B23C', kizil: '#B4501C', beyaz: '#F1EEE7', kirmizi: '#C32A2E', mavi: '#2F66BC', yesil: '#2C8A50' };
    var q = function (id, o, k, s, f, r) { return ({ id: id, o: o, k: k, s: s, f: f, r: r }); }, rk = function (on, o, al, ek, L) { return L.map(function (_a) {
        var _b = __read(_a, 2), r = _b[0], mi = _b[1];
        return q(on + r, o, RENK[r], "".concat(ek, " ").concat(RENK[r].toLocaleLowerCase('tr'), " ").concat(mi, "?"), function (k) { return k[al] === r; }, KOD[r]);
    }); };
    var SORU = __spreadArray(__spreadArray(__spreadArray(__spreadArray([], __read(rk('s_', 'Saç rengi', 'r', 'Saçı', [['siyah', 'mı'], ['kahve', 'mi'], ['sari', 'mı'], ['kizil', 'mı'], ['beyaz', 'mı']])), false), [
        q('uzun', 'Saçı', 'Uzun', 'Saçı uzun mu?', function (k) { return k.sac === 'uzun'; }), q('kiv', 'Saçı', 'Kıvırcık', 'Saçı kıvırcık mı?', function (k) { return !!k.kiv; }), q('topuz', 'Saçı', 'Topuz', 'Saçı topuz mu?', function (k) { return k.sac === 'topuz'; }), q('kakul', 'Saçı', 'Kâküllü', 'Kâkülü var mı?', function (k) { return !!k.kk; }), q('kel', 'Saçı', 'Kel', 'Kel mi?', function (k) { return k.sac === 'kel'; }),
        q('gul', 'Yüzü', 'Gülüyor', 'Gülüyor mu?', function (k) { return k.ag !== 'c'; }), q('dis', 'Yüzü', 'Dişi görünüyor', 'Dişleri görünüyor mu?', function (k) { return k.ag === 'd'; }), q('sakal', 'Yüzü', 'Sakallı', 'Sakalı var mı?', function (k) { return k.sk === 'sakal'; }), q('biyik', 'Yüzü', 'Bıyıklı', 'Bıyığı var mı?', function (k) { return !!k.sk; }), q('ruj', 'Yüzü', 'Kırmızı ruj', 'Kırmızı ruj sürmüş mü?', function (k) { return !!k.rj; }),
        q('genc', 'Yaşı', 'Genç', 'Genç mi?', function (k) { return k.yas === 'g'; }), q('orta', 'Yaşı', 'Orta yaşlı', 'Orta yaşlı mı?', function (k) { return k.yas === 'o'; }), q('yasli', 'Yaşı', 'Yaşlı', 'Yaşlı mı?', function (k) { return k.yas === 'y'; }),
        q('gozluk', 'Üstünde', 'Gözlük', 'Gözlük takıyor mu?', function (k) { return !!k.gz; }), q('sapka', 'Üstünde', 'Şapka, bere', 'Başında şapka ya da bere var mı?', function (k) { return !!k.sp; }), q('kupe', 'Üstünde', 'Küpe', 'Küpe takıyor mu?', function (k) { return !!k.ku; })
    ], false), __read(rk('g_', 'Göz rengi', 'goz', 'Gözü', [['kahve', 'mi'], ['mavi', 'mi'], ['yesil', 'mi']])), false), __read(rk('k_', 'Kıyafet rengi', 'gy', 'Kıyafeti', [['kirmizi', 'mı'], ['mavi', 'mi'], ['yesil', 'mi'], ['sari', 'mı'], ['beyaz', 'mı'], ['siyah', 'mı']])), false), BUL = {};
    SORU.forEach(function (s) { BUL[s.id] = s; });
    var YAS = { g: 'Genç', o: 'Orta yaşlı', y: 'Yaşlı' }, AGIZ = { c: 'Gülmüyor', g: 'Gülümsüyor, diş görünmüyor', d: 'Gülüyor, diş görünüyor' };
    var ozellik = function (k) { return [YAS[k.yas], k.sac === 'kel' ? 'Kel' : k.sac === 'topuz' ? "".concat(RENK[k.r], " sa\u00E7, topuz") : "".concat(RENK[k.r], ", ").concat(k.sac === 'uzun' ? 'uzun' : 'kısa').concat(k.kiv ? ', kıvırcık' : '', " sa\u00E7"), k.kk ? 'Kâküllü' : '', k.sk === 'sakal' ? 'Sakallı ve bıyıklı' : k.sk === 'biyik' ? 'Bıyıklı, sakalsız' : '', AGIZ[k.ag], k.gz ? 'Gözlüklü' : '', k.sp === 'bere' ? 'Bereli' : k.sp ? 'Şapkalı' : '', k.ku ? 'Küpeli' : '', k.rj ? 'Kırmızı rujlu' : '', "".concat(RENK[k.goz], " g\u00F6z"), "".concat(RENK[k.gy], " k\u0131yafet")].filter(function (x) { return x; }); };
    var UN = 'aıouAIOUeiöüEİÖÜ', KCK = { A: 'a', I: 'ı', O: 'o', U: 'u', E: 'e', İ: 'i', Ö: 'ö', Ü: 'ü' }, sonU = function (s) { var L = String(s).split('').filter(function (c) { return UN.indexOf(c) >= 0; }), c = L.length ? L[L.length - 1] : 'e'; return KCK[c] || c; }, unlu = function (s) { return UN.indexOf(String(s).slice(-1)) >= 0; }, kes = function (s) { return s === 'Bilgisayar' || / takım$/.test(s) ? '' : '’'; };
    var EK = { nin: function (s) { return kes(s) + (unlu(s) ? 'n' : '') + { a: 'ın', ı: 'ın', o: 'un', u: 'un', e: 'in', i: 'in', ö: 'ün', ü: 'ün' }[sonU(s)]; }, ye: function (s) { return kes(s) + (unlu(s) ? 'y' : '') + ('aıou'.indexOf(sonU(s)) >= 0 ? 'a' : 'e'); }, de: function (s) { return kes(s) + (/[çfhkpsşt]$/i.test(s) ? 't' : 'd') + ('aıou'.indexOf(sonU(s)) >= 0 ? 'a' : 'e'); }, mi: function (s) { return ({ a: 'mı', ı: 'mı', o: 'mu', u: 'mu', e: 'mi', i: 'mi', ö: 'mü', ü: 'mü' })[sonU(s)]; } };
    g.BILKIM = { KISI: KISI, SORU: SORU, BUL: BUL, RENK: RENK, KOD: KOD, EK: EK, ozellik: ozellik };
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
    var X = g.BILKIM, KISI = X.KISI, BUL = X.BUL, TR = ['Mavi', 'Kırmızı', 'Sarı'], KNF = ['#F6C945', '#D33F31', '#2C6FC4', '#2FA866', '#F5F0E4'], KOL = { 2: { 16: [4, 4], 24: [6, 4], 36: [9, 4] }, 3: { 16: [4, 4], 24: [5, 5], 36: [6, 6] } };
    var kac = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); }, nu = function (n) { return (n < 10 ? '0' : '') + n; }, res = function (n, b) { return "<img src=\"bil/yuz/".concat(b ? '' : 'k/').concat(nu(n), ".webp\" alt=\"\">"); };
    var nin = function (s) { return kac(s) + X.EK.nin(s); };
    function kur(T) {
        var kok = T.sahne, $ = function (s) { return kok.querySelector(s); }, $$ = function (s) { return Array.from(kok.querySelectorAll(s)); };
        var D = null, acik = true, tikT = 0, yer = 0, prT = 0, pnK = '', sonSn = -1, sn = 0;
        var nota = T.nota, gur = T.gur, simdi = T.simdi;
        var SES = { kap: function () { gur(0, 2, 620, .035, 1.1); gur(.045, 1, 300, .05, .8); }, ac: function () { return gur(0, 1.3, 900, .03, 1.2); }, evet: function () { nota(0, 659, .2, .14); nota(.1, 988, .5, .14); }, hayir: function () { nota(0, 294, .22, .16); nota(.13, 220, .5, .16); }, gecersiz: function () { nota(0, 196, .2, .15, 'square'); nota(.22, 196, .35, .15, 'square'); }, bildi: function () { [523, 659, 784, 1046].forEach(function (f, i) { return nota(1 + i * .1, f, .6, .15); }); }, degil: function () { [330, 294, 247].forEach(function (f, i) { return nota(1 + i * .16, f, .5, .15); }); }, merak: function () { nota(0, 196, .9, .1, 'sine'); nota(.45, 208, .6, .1, 'sine'); }, sira: function () { nota(0, 660, .2, .07); nota(.12, 880, .3, .07); }, el: function () { for (var i = 0; i < 24; i++)
                gur(i * .04, .8, 450 + i * 18, .035, 1); nota(1.05, 784, .5, .1); }, tik: function () { return gur(0, 1.6, 2300, .022, 3); }, mac: function () { [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) { return nota(i * .15, f, .8, .15); }); [523, 659, 784].forEach(function (f) { return nota(1.15, f, 1.6, .08); }); for (var i = 0; i < 44; i++)
                gur(.7 + i * .075 + Math.random() * .05, .55, 1400 + Math.random() * 1100, .05); }, mesaj: function () { return nota(0, 1046, .12, .05); } }, cal = function (k) { try {
            SES[k]();
        }
        catch (e) {
            void e;
        } };
        var adH = function (i) { return D.kisi[i] ? D.kisi[i].ad : 'Kalktı'; }, ad = function (i) { return kac(adH(i)); }, taH = function (v, s) { var Q = v.S ? v.S.X : v.sonuc ? v.sonuc.X : [], x = Q[s]; return !x ? '' : x.bot ? 'Bilgisayar' : x.o.length > 1 ? "".concat(TR[s], " tak\u0131m") : x.o.length && v.kisi[x.o[0]] ? v.kisi[x.o[0]].ad : 'Kalktı'; }, tAd = function (s) { return kac(taH(D, s)); }, yaz = function (s, h) { var e = $(s); if (e && e.getAttribute('data-h') !== h) {
            e.setAttribute('data-h', h);
            e.innerHTML = h;
            return true;
        } return false; }, sinif = function (e, k, v) { if (e) {
            if (v)
                e.classList.add(k);
            else
                e.classList.remove(k);
        } };
        kok.innerHTML = '<div class="bilv"><div id="bvU"></div><div id="bvB"></div><div id="bvO"></div><div id="bvP"></div></div>';
        var V = kok.firstChild;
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
                    case 0: return [4, T.iste({ is: 'tik', oyun: 'bil', izle: T.izle() })];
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
        function adimlar(v, e) {
            var e_1, _a;
            try {
                for (var _b = __values(v.A || []), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var a = _c.value;
                    if (a.t === 'mac')
                        cal('mac');
                    else if (a.t === 'el') {
                        if (a.n > 1)
                            cal('el');
                        perde("<b>".concat(a.n, ". el</b><span>Yeni y\u00FCzler geldi</span>"), '', 1500);
                    }
                    else if (a.t === 'cevap') {
                        cal(a.c ? 'evet' : 'hayir');
                        perde("<span>".concat(a.q ? BUL[a.q].s : a.dz ? 'Cevap düzeltildi' : "".concat(kac(taH(v, a.s)), " sordu"), "</span><b>").concat(a.c ? 'Evet' : 'Hayır', "</b>"), a.c ? 'e' : 'h', 2100);
                    }
                    else if (a.t === 'gecersiz') {
                        cal('gecersiz');
                        perde('<b>Geçersiz soru</b><span>Ten rengi, cinsiyet, isim ve ikili soru sorulmaz</span>', 'h', 2800);
                    }
                    else if (a.t === 'tahmin') {
                        var k = KISI[a.k];
                        cal('merak');
                        cal(a.d ? 'bildi' : 'degil');
                        perde("<i>".concat(res(a.k, 1), "</i><span>").concat(kac(taH(v, a.s)), " tahmin etti</span><b>").concat(kac(k.ad), " ").concat(X.EK.mi(k.ad), "?</b><em>").concat(a.d ? 'Doğru, buldu!' : 'Hayır, o değil', "</em>"), "th ".concat(a.d ? 'd' : 'y'), 2900, a.d ? 26 : 0);
                    }
                    else if (a.t === 'sure') {
                        cal('hayir');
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
            void e;
        }
        var kagit = function (n) { var k = ''; for (var i = 0; i < n; i++)
            k += "<u class=\"kf\" style=\"left:".concat((Math.random() * 100).toFixed(1), "%;background:").concat(KNF[i % 5], ";-webkit-animation-delay:").concat((1 + Math.random()).toFixed(2), "s;animation-delay:").concat((1 + Math.random()).toFixed(2), "s;animation-duration:").concat((2.4 + Math.random() * 1.8).toFixed(2), "s\"></u>"); return k; };
        function perde(h, s, ms, kf) { clearTimeout(prT); var e = $('#bvP'); e.innerHTML = "<div class=\"bilp ".concat(s, "\">").concat(kagit(kf || 0), "<div>").concat(h, "</div></div>"); prT = setTimeout(function () { var y = $('.bilp'); if (y)
            y.className += ' git'; prT = setTimeout(function () { e.innerHTML = ''; }, 260); }, ms); }
        function pano() {
            var S = D.S, nx = S.X.length, n = S.yz.length, K = KOL[nx][n], an = "".concat(D.mac, ".").concat(S.el, ".").concat(nx, ".").concat(n, ".").concat(S.yz[0]);
            if (pnK !== an) {
                pnK = an;
                var W_1 = nx === 2 ? 48.5 : 32.2, G_1 = (W_1 - 1) / K[0], Y_1 = 74.6 / K[1];
                $('#bvB').innerHTML = S.X.map(function (x, s) { return "<div class=\"bilt t".concat(s, "\" style=\"left:").concat((nx === 2 ? [1, 50.5] : [1, 33.9, 66.8])[s], "vw;width:").concat(W_1, "vw\"><div class=\"bilb\"></div><div class=\"bily k").concat(n, " x").concat(nx, "\">").concat(S.yz.map(function (q, i) { return "<div class=\"bilk\" style=\"left:".concat((.5 + G_1 * (i % K[0])).toFixed(3), "vw;top:").concat((.9 + Y_1 * Math.floor(i / K[0])).toFixed(3), "vh;width:").concat((G_1 - .45).toFixed(3), "vw;height:").concat((Y_1 - .9).toFixed(3), "vh\"><div>").concat(res(q), "<b>").concat(kac(KISI[q].ad), "</b></div></div>"); }).join(''), "</div></div>"); }).join('');
                S.X.forEach(function (x, s) { var Lk = $$(".bilt.t".concat(s, " .bilk")); for (var i = 0; i < n; i++)
                    if (x.c[i] === '1')
                        Lk[i].className = 'bilk kp'; });
            }
            var ka = 0, ac = 0;
            S.X.forEach(function (x, s) { var tp = $(".bilt.t".concat(s)), h = "<b>".concat(tAd(s)).concat(x.o.length > 1 ? "<small>".concat(x.o.map(ad).join(', '), "</small>") : '', "</b><span>").concat(x.dis ? 'elendi' : "".concat(x.c.split('0').length - 1, " y\u00FCz"), "</span><strong>").concat(x.p, "</strong>"), b = tp.firstChild; if (b.getAttribute('data-h') !== h) {
                b.setAttribute('data-h', h);
                b.innerHTML = h;
            } sinif(tp, 'su', S.s === s && ['soru', 'cevir', 'son'].indexOf(S.faz) >= 0); sinif(tp, 'dis', x.dis); var Lk = tp.lastChild.children; var sr = 0; var _loop_1 = function (i) {
                var k = x.c[i] === '1', v = Lk[i].className.indexOf('kp') > 0;
                if (k !== v) {
                    var y_1 = Lk[i], c_1 = k ? 'bilk kp' : 'bilk';
                    if (k)
                        ka++;
                    else
                        ac++;
                    if (sr)
                        setTimeout(function () { y_1.className = c_1; }, sr * 55);
                    else
                        y_1.className = c_1;
                    sr++;
                }
            }; for (var i = 0; i < n; i++) {
                _loop_1(i);
            } });
            if (ka)
                for (var i = 0; i < Math.min(8, ka); i++)
                    setTimeout(function () { return cal('kap'); }, i * 70);
            else if (ac)
                cal('ac');
        }
        function ust() {
            var S = D.S, x = S.X[S.s], kim = x.bot ? 'Bilgisayar' : S.an >= 0 ? adH(S.an) : taH(D, S.s), he = taH(D, x.h), so = S.sor;
            var h;
            if (S.faz === 'sec') {
                var b = S.X.map(function (q, i) { return i; }).filter(function (i) { return !S.X[i].hz; });
                h = "<b>Gizli ki\u015Filer se\u00E7iliyor</b><span>".concat(b.map(tAd).join(', '), " bekleniyor</span>");
            }
            else if (S.faz === 'son')
                h = "<b>".concat(kac(kim), " i\u00E7in son hak</b><span>").concat(nin(he), " ki\u015Fisini bulursa el berabere biter</span>");
            else if (S.faz === 'cevir')
                h = "<em class=\"".concat(so.c ? 'e' : 'h', "\">").concat(so.c ? 'Evet' : 'Hayır', "</em><b>").concat(so.q ? BUL[so.q].s : "".concat(kac(kim), " sordu"), "</b><span>").concat(kac(kim), " uymayan y\u00FCzleri kapat\u0131yor</span>");
            else
                h = "<b>".concat(x.bot ? 'Bilgisayar düşünüyor' : kac(kim), "</b><span>").concat(nin(he), " ki\u015Fisini ar\u0131yor</span>");
            if (S.faz === 'soru' && !x.bot)
                h = "<b>".concat(kac(kim), " soruyor</b><span>").concat(nin(he), " ki\u015Fisini ar\u0131yor</span>");
            yaz('#bvU', "<div class=\"bilu".concat(S.faz === 'cevir' ? ' cv' : '', "\">").concat(h, "</div>").concat(S.biter ? '<i id="bvS"></i>' : ''));
            saat(1);
        }
        function elson() {
            var S = D.S, kz = S.kz || [], b = kz.length > 1 ? 'Berabere, iki taraf da buldu' : "".concat(S.el, ". eli ").concat(tAd(kz[0]), " ald\u0131");
            yaz('#bvO', "<div class=\"bile\"><h1>".concat(b, "</h1><div class=\"n").concat(S.X.length, "\">").concat(S.X.map(function (x, s) { return x.g === undefined ? '' : "<section class=\"t".concat(s).concat(kz.indexOf(s) >= 0 ? ' kz' : '', "\"><i>").concat(res(S.yz[x.g], 1), "</i><b>").concat(kac(KISI[S.yz[x.g]].ad), "</b><span>").concat(nin(taH(D, s)), " ki\u015Fisi</span><strong>").concat(x.p, "</strong></section>"); }).join(''), "</div></div>"));
        }
        function koy() {
            var du = D.durum;
            V.className = 'bilv o-' + du + (du === 'oyun' ? ' f-' + D.S.faz : '');
            if (du === 'oyun') {
                pano();
                ust();
                if (D.S.faz === 'elson') {
                    clearTimeout(sn);
                    sn = setTimeout(function () { if (acik && D.S && D.S.faz === 'elson')
                        elson(); }, $('.bilp.th') ? 2600 : 0);
                }
                else {
                    clearTimeout(sn);
                    yaz('#bvO', '');
                }
                return;
            }
            clearTimeout(sn);
            pnK = '';
            $('#bvB').innerHTML = '';
            yaz('#bvU', '');
            var A = D.ayar;
            if (du === 'lobi') {
                var tek = D.kisi.length < 2, B = ["".concat(A.yz, " y\u00FCz"), A.el > 1 ? "".concat(A.el, " el") : 'Tek el', tek ? 'Bilgisayara karşı' : A.ses ? 'Sorular sesli' : 'Sorular listeden', A.sn ? "".concat(A.sn, " saniye") : 'Süresiz'];
                yaz('#bvO', "<div class=\"bill\"><h1>Bil Bakal\u0131m Kim</h1><p>".concat(B.join(', '), "</p>").concat(D.takim ? D.takim.map(function (L, t) { return "<section class=\"t".concat(t, "\"><h2>").concat(TR[t], " tak\u0131m</h2><ul>").concat(L.map(function (i) { return "<li>".concat(ad(i), "</li>"); }).join(''), "</ul></section>"); }).join('') : "<section class=\"tkb\"><h2>Oyuncular</h2><ul>".concat(D.sira.map(function (i) { return "<li>".concat(ad(i), "</li>"); }).join(''), "</ul></section>"), "<div class=\"bilyz\">").concat([0, 30, 11, 38, 7, 52, 20, 59].map(function (i) { return "<i>".concat(res(i), "</i>"); }).join(''), "</div></div>"));
                return;
            }
            var Q = D.sonuc, bit = du === 'bitti' || !Q, L = D.kisi.map(function (k, i) { return i; }).sort(function (a, b) { return D.kisi[b].g - D.kisi[a].g || D.kisi[b].e - D.kisi[a].e; });
            yaz('#bvO', bit ? "<div class=\"bils\"><h1>Gecenin birincisi ".concat(L.length ? ad(L[0]) : '', "</h1><ol>").concat(L.slice(0, 6).map(function (i, n) { return "<li class=\"".concat(n ? '' : 'kz', "\"><em>").concat(n + 1, "</em><b>").concat(ad(i), "</b><strong>").concat(D.kisi[i].g, " oyun</strong></li>"); }).join(''), "</ol></div>") : "<div class=\"bils\"><h1>".concat(!Q.kz.length ? 'El alan olmadı' : Q.kz.length > 1 ? 'Oyun berabere bitti' : "".concat(kac(taH({ sonuc: Q, kisi: D.kisi }, Q.kz[0])), " kazand\u0131"), "</h1><div class=\"n").concat(Q.X.length, "\">").concat(Q.X.map(function (x, s) { return "<section class=\"t".concat(s, "\"><b>").concat(kac(taH({ sonuc: Q, kisi: D.kisi }, s)), "</b><strong>").concat(x.p, "</strong>").concat(x.o.length > 1 ? "<p>".concat(x.o.map(ad).join(', '), "</p>") : '', "</section>"); }).join(''), "</div></div>"));
        }
        function saat(zorla) { var S = D && D.S, e = $('#bvS'); if (!S || !S.biter || !e)
            return; var k = Math.max(0, Math.min(S.sure, S.biter - Math.max(simdi(), S.bas))), s = Math.ceil(k / 1000); if (!zorla && s === sonSn)
            return; if (s !== sonSn && s <= 5 && s > 0)
            cal('tik'); sonSn = s; e.textContent = s; e.className = s <= 10 ? 'az' : ''; }
        var saatT = setInterval(function () { try {
            saat();
        }
        catch (e) {
            void e;
        } }, 200);
        function sohbet(x) { var e = document.createElement('div'); e.className = 'bilm'; var m = String(x.m); e.innerHTML = "<b>".concat(kac(x.ad), "</b> ").concat(kac(m.length > 60 ? m.slice(0, 58) + '…' : m)); var y = $('.bilm'); if (y)
            y.parentNode.removeChild(y); V.appendChild(e); cal('mesaj'); setTimeout(function () { if (e.parentNode)
            e.parentNode.removeChild(e); }, 4200); }
        function kapat() { acik = false; clearInterval(saatT); clearTimeout(tikT); clearTimeout(prT); clearTimeout(sn); kok.innerHTML = ''; }
        T.pano('');
        document.body.className = 'e-bil';
        for (var n = 0; n < 60; n++) {
            var r = new Image();
            r.src = "bil/yuz/k/".concat(nu(n), ".webp");
        }
        return { al: al, yerlestir: yerlestir, kapat: kapat, sohbet: sohbet, sonV: sonV, yer: function () { return ({ v: yer, a: 99, b: 0 }); }, nabiz: function (y) { var f = false; D.kisi.forEach(function (k, i) { var n = y.indexOf(i) >= 0 ? 1 : 0; if (!!k.yok !== !!n) {
                k.yok = n;
                f = true;
            } }); if (f)
                koy(); }, bilgi: function () { return "bil v".concat(D && D.v); }, _: { D: function () { return D; }, mesgul: function () { return false; }, yer: function () { return yer; } } };
    }
    g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { bil: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
