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
    var kur = function () { var a = Array(26).fill(0); a[24] = 2; a[13] = 5; a[8] = 3; a[6] = 5; return [a, a.slice()]; };
    var kop = function (P) { return [P[0].slice(), P[1].slice()]; };
    var sayi = function (a) { var t = 0; for (var i = 1; i < 26; i++)
        t += i * a[i]; return t; };
    var enGeri = function (a) { var i = 25; while (i > 0 && !a[i])
        i--; return i; };
    function oyna(P, k, f, t) { var a = P[k], b = P[1 - k]; a[f]--; a[t]++; if (t > 0 && b[25 - t] === 1) {
        b[25 - t] = 0;
        b[25]++;
        return true;
    } return false; }
    function hedef(P, k, f, z, vur) {
        var a = P[k];
        if (!a[f] || a[25] && f !== 25)
            return -1;
        if (vur && a[f] < 2 && vur.indexOf(f) >= 0)
            return -1;
        var t = f - z;
        if (t > 0)
            return P[1 - k][25 - t] > 1 ? -1 : t;
        var e = enGeri(a);
        if (e > 6)
            return -1;
        return t === 0 || e === f ? 0 : -1;
    }
    var vurEk = function (vur, t, v) { return vur && v && t <= 6 ? vur.concat(t) : vur; };
    var anah = function (P, n, vur) { return P[0].join() + '|' + P[1].join() + '|' + n + '|' + (vur ? vur.join() : ''); };
    function derin(P, k, zl, vur, M) {
        if (!zl.length)
            return 0;
        var c = anah(P, zl.join(), vur);
        if (M.has(c))
            return M.get(c);
        var en = 0;
        for (var i = 0; i < zl.length && en < zl.length; i++) {
            if (i && zl[i] === zl[i - 1])
                continue;
            var r = zl.slice(0, i).concat(zl.slice(i + 1));
            for (var f = 25; f > 0 && en < zl.length; f--) {
                var t = hedef(P, k, f, zl[i], vur);
                if (t < 0)
                    continue;
                var Q = kop(P), v = oyna(Q, k, f, t);
                en = Math.max(en, 1 + derin(Q, k, r, vurEk(vur, t, v), M));
            }
        }
        M.set(c, en);
        return en;
    }
    var zarlar = function (z) { return z[0] === z[1] ? [z[0], z[0], z[0], z[0]] : [Math.max(z[0], z[1]), Math.min(z[0], z[1])]; };
    function el(P, k, z, vk) {
        var M = new Map(), B = kop(P), Z = zarlar(z), top = derin(B, k, Z, vk ? [] : null, M);
        var L = [];
        var durum = function () {
            var e_1, _a;
            var Q = kop(B);
            var zl = Z.slice(), vur = vk ? [] : null;
            try {
                for (var L_1 = __values(L), L_1_1 = L_1.next(); !L_1_1.done; L_1_1 = L_1.next()) {
                    var _b = __read(L_1_1.value, 3), f = _b[0], t = _b[1], d = _b[2];
                    var v = oyna(Q, k, f, t);
                    vur = vurEk(vur, t, v);
                    zl.splice(zl.indexOf(d), 1);
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (L_1_1 && !L_1_1.done && (_a = L_1.return)) _a.call(L_1);
                }
                finally { if (e_1) throw e_1.error; }
            }
            return { P: Q, zl: zl, vur: vur };
        };
        function sonraki() {
            var _a = durum(), Q = _a.P, zl = _a.zl, vur = _a.vur, R = [];
            if (L.length >= top)
                return R;
            for (var i = 0; i < zl.length; i++) {
                if (i && zl[i] === zl[i - 1])
                    continue;
                var r = zl.slice(0, i).concat(zl.slice(i + 1));
                for (var f = 25; f > 0; f--) {
                    var t = hedef(Q, k, f, zl[i], vur);
                    if (t < 0)
                        continue;
                    var N = kop(Q), v = oyna(N, k, f, t);
                    if (L.length + 1 + derin(N, k, r, vurEk(vur, t, v), M) === top)
                        R.push([f, t, zl[i], v ? 1 : 0]);
                }
            }
            if (top === 1 && Z.length === 2) {
                var b = R.filter(function (h) { return h[2] === Z[0]; });
                if (b.length)
                    return b;
            }
            return R;
        }
        function yollar(f) { var Y = {}, sakla = L; var git = function (h, yol) {
            var e_2, _a;
            L = sakla.concat(yol);
            try {
                for (var _b = __values(sonraki()), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var m = _c.value;
                    if (m[0] === h) {
                        var y = yol.concat([m]);
                        if (!Y[m[1]] || Y[m[1]].length > y.length || Y[m[1]].length === y.length && !Y[m[1]].some(function (q) { return q[3]; }) && y.some(function (q) { return q[3]; }))
                            Y[m[1]] = y;
                        if (m[1] > 0 && y.length < 4)
                            git(m[1], y);
                    }
                }
            }
            catch (e_2_1) { e_2 = { error: e_2_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_2) throw e_2.error; }
            }
            L = sakla;
        }; git(f, []); L = sakla; return Y; }
        return { top: top, L: function () { return L; }, P: function () { return durum().P; }, zl: function () { return durum().zl; }, sonraki: sonraki, yollar: yollar, ekle: function (m) { var h = sonraki().find(function (x) { return x[0] === m[0] && x[1] === m[1] && (m[2] === undefined || x[2] === m[2]); }); if (!h)
                return null; L = L.concat([h]); return h; }, geri: function () { var h = L[L.length - 1]; L = L.slice(0, -1); return h; }, sifirla: function () { L = []; }, tamam: function () { return L.length === top; }, kur: function (x) {
                var _this = this;
                L = [];
                return x.every(function (m) { return _this.ekle(m); });
            } };
    }
    function hepsi(P, k, z, vk) {
        var Z = zarlar(z), G = new Map();
        var top = 0;
        var git = function (Q, zl, vur, yol, son) {
            var n = 0;
            for (var i = 0; i < zl.length; i++) {
                if (i && zl[i] === zl[i - 1])
                    continue;
                var r = zl.slice(0, i).concat(zl.slice(i + 1));
                for (var f = zl.length < 4 && Z.length === 4 && !vur ? son : 25; f > 0; f--) {
                    var t = hedef(Q, k, f, zl[i], vur);
                    if (t < 0)
                        continue;
                    n++;
                    var N = kop(Q), v = oyna(N, k, f, t);
                    git(N, r, vurEk(vur, t, v), yol.concat([[f, t, zl[i], v ? 1 : 0]]), f);
                }
            }
            if (!n || !zl.length) {
                var u = yol.length;
                if (u < top)
                    return;
                if (u > top) {
                    top = u;
                    G.clear();
                }
                var c = Q[0].join() + '|' + Q[1].join();
                if (!G.has(c))
                    G.set(c, { P: Q, L: yol });
            }
        };
        var gor = new Set(), git0 = git;
        void git0;
        void gor;
        git(kop(P), Z, vk ? [] : null, [], 25);
        var R = __spreadArray([], __read(G.values()), false);
        if (top === 1 && Z.length === 2) {
            var b = R.filter(function (x) { return x.L[0][2] === Z[0]; });
            if (b.length)
                R = b;
        }
        return top ? R : [];
    }
    var bitti = function (P, k) { return P[k][0] === 15; };
    var mars = function (P, k) { return P[1 - k][0] === 0; };
    var AD = { 11: 'Hep yek', 21: 'İki bir', 22: 'Dubara', 31: 'Se yek', 32: 'Seba-i dü', 33: 'Düse', 41: 'Cihar-ı yek', 42: 'Cihar-ı dü', 43: 'Cihar-ı se', 44: 'Dört cihar', 51: 'Penc-i yek', 52: 'Penc-i dü', 53: 'Penc-ü se', 54: 'Cihar-ü penc', 55: 'Dübeş', 61: 'Şeş-i yek', 62: 'Şeş-i dü', 63: 'Şeş-ü se', 64: 'Şeş cihar', 65: 'Şeş beş', 66: 'Düşeş' };
    var zarNo = function (z) { return Math.max(z[0], z[1]) * 10 + Math.min(z[0], z[1]); }, zarAd = function (z) { return AD[zarNo(z)]; };
    g.TAVLA = { kur: kur, kop: kop, sayi: sayi, enGeri: enGeri, oyna: oyna, hedef: hedef, el: el, hepsi: hepsi, bitti: bitti, mars: mars, zarAd: zarAd, zarNo: zarNo, zarlar: zarlar };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
(function (g) { g.TAVLA_YOL = { m: [[[0, 52, 0, [[0.336, 1], [0.558, 0.36], [0.661, 0.44], [0.798, 0.34], [1.156, 0.23]]], [52, 46, 0, [[0.364, 1], [0.551, 0.45], [0.614, 0.23], [0.775, 0.51], [0.847, 0.45], [0.896, 0.21]]]], [[98, 47, 5, [[0.34, 1], [0.411, 0.26], [0.514, 0.62], [0.608, 0.4], [0.756, 0.17], [0.924, 0.23]]], [145, 60, 2, [[0.329, 1], [0.52, 0.31], [0.713, 0.39], [0.778, 0.59], [1.31, 0.29]]]], [[205, 47, 0, [[0.34, 1], [0.493, 0.62], [0.711, 0.53], [0.818, 0.46], [0.931, 0.23]]], [252, 55, 5, [[0.319, 1], [0.613, 0.66], [0.68, 0.56], [1.142, 0.39]]]], [[307, 52, 4, [[0.351, 1], [0.614, 0.58], [0.754, 0.39], [0.897, 0.54], [1.068, 0.21]]], [359, 47, 5, [[0.375, 1], [0.451, 0.33], [0.584, 0.58], [0.764, 0.62]]]], [[406, 46, 1, [[0.32, 1], [0.573, 0.45], [0.709, 0.55], [0.803, 0.17], [0.892, 0.4]]], [452, 48, 4, [[0.374, 1], [0.653, 0.32], [0.722, 0.36], [0.835, 0.2]]]], [[500, 44, 5, [[0.32, 1], [0.39, 0.59], [0.601, 0.29], [0.667, 0.24], [0.777, 0.27], [0.879, 0.27]]], [544, 47, 5, [[0.347, 0.8], [0.53, 0.25], [0.627, 0.58], [0.731, 0.2]]]], [[591, 48, 1, [[0.354, 1], [0.502, 0.86], [0.59, 0.35], [0.688, 0.3], [0.783, 0.22], [0.839, 0.67], [0.895, 0.16], [0.997, 0.22]]], [639, 46, 2, [[0.343, 1], [0.446, 0.4], [0.585, 0.37], [0.721, 0.57], [0.976, 0.3]]]], [[685, 66, 3, [[0.323, 1], [0.498, 0.8], [0.582, 0.38], [0.701, 0.16], [0.759, 0.33], [0.836, 0.64], [0.895, 0.25], [1.47, 0.31]]], [751, 44, 1, [[0.355, 1], [0.589, 0.68], [0.795, 0.17]]]], [[795, 52, 4, [[0.351, 1], [0.583, 0.62], [0.701, 0.41], [1.039, 0.48]]], [847, 62, 1, [[0.332, 1], [0.536, 0.24], [0.607, 0.54], [0.679, 0.39], [1.314, 0.36]]]], [[909, 46, 2, [[0.368, 1], [0.636, 0.33], [0.78, 0.3], [0.852, 0.2], [1.041, 0.16]]], [955, 47, 1, [[0.346, 1], [0.594, 0.17], [0.76, 0.49], [0.856, 0.3]]]], [[1002, 44, 3, [[0.303, 1], [0.518, 0.86], [0.611, 0.32], [0.71, 0.18], [0.756, 0.36]]], [1046, 55, 1, [[0.371, 1], [0.573, 0.53], [0.747, 0.36], [0.889, 0.17], [1.147, 0.41]]]], [[1101, 46, 4, [[0.301, 1], [0.53, 0.48], [0.591, 0.74], [0.743, 0.37], [0.795, 0.3], [0.911, 0.19]]], [1147, 47, 2, [[0.366, 1], [0.7, 0.36], [0.757, 0.46], [0.849, 0.16], [1.041, 0.17]]]], [[1194, 42, 1, [[0.33, 1], [0.483, 0.28], [0.571, 0.53], [0.627, 0.26], [0.783, 0.21]]], [1236, 49, 5, [[0.35, 1], [0.55, 0.23], [0.661, 0.46], [0.746, 0.18], [0.947, 0.5], [1.026, 0.17]]]], [[1285, 46, 0, [[0.309, 0.96], [0.381, 0.59], [0.603, 0.55], [0.938, 0.41]]], [1331, 46, 4, [[0.397, 0.55], [0.624, 0.35], [0.738, 0.44]]]]], s: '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' }; })(typeof globalThis !== 'undefined' ? globalThis : window);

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
(function (g) {
    'use strict';
    var XG = 7.05, ZG = 6.85, H = 5.7, BAR = .5, FS = .55, CY = .5, PR = .46, PK = .30, ZB = .62, YV = .115;
    var VS = "attribute vec3 a_p;attribute vec3 a_n;attribute vec4 a_u;uniform mat4 u_pv;uniform mat4 u_m;uniform vec3 u_goz;varying vec3 v_n;varying vec4 v_u;varying vec3 v_g;\nvoid main(){vec4 w=u_m*vec4(a_p,1.0);v_n=(u_m*vec4(a_n,0.0)).xyz;v_u=a_u;v_g=u_goz-w.xyz;gl_Position=u_pv*w;}";
    var FS_ = "precision mediump float;varying vec3 v_n;varying vec4 v_u;varying vec3 v_g;uniform sampler2D u_d;uniform float u_t;uniform vec4 u_c;uniform vec3 u_c1;uniform vec3 u_c2;\nvoid main(){if(u_t>2.5){float d=length(v_u.xy);if(u_t<3.5){float s=1.0-smoothstep(v_u.z,1.0,d);gl_FragColor=vec4(0.03,0.01,0.0,s*u_c.a);return;}\nfloat h=smoothstep(0.70,0.78,d)*(1.0-smoothstep(0.92,1.0,d)),i=(1.0-smoothstep(0.72,0.80,d))*v_u.z;gl_FragColor=vec4(u_c.rgb,max(h,i)*u_c.a);return;}\nvec3 n=normalize(v_n),e=normalize(v_g),L=vec3(-0.44,0.78,0.45),b=normalize(e+L);float l=max(dot(n,L),0.0),s=max(dot(n,b),0.0),fr=1.0-max(dot(n,e),0.0);\nif(u_t<0.5){vec3 c=texture2D(u_d,v_u.xy).rgb;float p=pow(s,22.0);gl_FragColor=vec4(c*(0.42+0.74*l)*v_u.z+vec3(1.0,0.92,0.78)*p*0.10*v_u.z,1.0);return;}\nif(u_t<1.5){vec3 c=mix(mix(u_c.rgb,u_c1,v_u.x),u_c2,v_u.y);float p=pow(s,40.0),y=max(dot(n,normalize(e+vec3(0.55,0.62,-0.56))),0.0);c=c*(0.36+0.72*l+0.12*n.y)*v_u.z+vec3(1.0,0.95,0.86)*(p*0.42+pow(y,24.0)*0.12)+c*fr*fr*fr*0.35+vec3(0.05)*fr*fr;gl_FragColor=vec4(c*u_c.a,1.0);return;}\nvec3 c=texture2D(u_d,v_u.xy).rgb;float p=pow(s,46.0);c=c*(0.44+0.66*l+0.10*n.y)+vec3(1.0,0.97,0.9)*p*0.35;gl_FragColor=vec4(c*u_c.a,1.0);}";
    var carp = function (a, b) { var o = new Float32Array(16); for (var i = 0; i < 4; i++)
        for (var j = 0; j < 4; j++) {
            var t = 0;
            for (var k = 0; k < 4; k++)
                t += a[k * 4 + j] * b[i * 4 + k];
            o[i * 4 + j] = t;
        } return o; };
    var yum = function (t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }, mix = function (a, b, t) { return a + (b - a) * t; };
    function tahtaAg() {
        var e_1, _a, e_2, _b, e_3, _c, e_4, _d;
        var V = [], I = [];
        var uv = function (x, z) { return [(x + XG) / (2 * XG), (z + ZG) / (2 * ZG)]; };
        var q = function (A, n, k, D) { var b = V.length / 10; A.forEach(function (p, i) { var d = D ? D[i] : p, t = uv(d[0], d[2]); V.push(p[0], p[1], p[2], n[0], n[1], n[2], t[0], t[1], Array.isArray(k) ? k[i] : k, 0); }); I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
        var yat = function (x0, x1, z0, z1, y, k) {
            if (k === void 0) { k = 1; }
            return q([[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], [0, 1, 0], k);
        };
        var P = .05;
        var duvar = function (x0, z0, x1, z1, nx, nz, y0, y1, k0, k1) { var D = function (x, z) { return [x - nx * .035, 0, z - nz * .035]; }, a = [x0, y1, z0], b = [x1, y1, z1]; var i = [nx * P, nz * P]; q([a, b, [x1, y0, z1], [x0, y0, z0]], [nx, 0, nz], [k1, k1, k0, k0], [D(x0, z0), D(x1, z1), D(x1 + nx * .02, z1 + nz * .02), D(x0 + nx * .02, z0 + nz * .02)]); q([[x0 - i[0], y1 + P, z0 - i[1]], [x1 - i[0], y1 + P, z1 - i[1]], b, a], [nx * .707, .707, nz * .707], 1.12, [D(x0, z0), D(x1, z1), D(x1, z1), D(x0, z0)]); };
        var T = CY, t = T - P;
        yat(-XG + FS, -BAR, -H, H, 0);
        yat(BAR, XG - FS, -H, H, 0);
        yat(-XG + P, -XG + FS - P, -ZG + P, ZG - P, T);
        yat(XG - FS + P, XG - P, -ZG + P, ZG - P, T);
        yat(-BAR + P, BAR - P, -H - P, H + P, T);
        var gx0 = -6.40, gx1 = -.70, orta = H + (ZG - H) / 2, gz = .47, gy = .10;
        var _loop_1 = function (s) {
            var z = function (a, b) { return s > 0 ? [a, b] : [-b, -a]; }, y = function (x0, x1, a, b, yy, k) { var r = z(a, b); yat(x0, x1, r[0], r[1], yy, k); };
            y(-XG + FS - P, gx0, H + P, ZG - P, T);
            y(gx1, XG - FS + P, H + P, ZG - P, T);
            y(gx0, gx1, H + P, orta - gz, T);
            y(gx0, gx1, orta + gz, ZG - P, T);
            y(gx0, gx1, orta - gz, orta + gz, gy, .92);
            var dv = function (x0, z0, x1, z1, nx, nz) { return duvar(x0, z0 * s, x1, z1 * s, nx, nz * s, gy, T - P, .45, .7); };
            dv(gx0, orta - gz, gx1, orta - gz, 0, 1);
            dv(gx0, orta + gz, gx1, orta + gz, 0, -1);
            dv(gx0, orta - gz, gx0, orta + gz, 1, 0);
            dv(gx1, orta - gz, gx1, orta + gz, -1, 0);
        };
        try {
            for (var _e = __values([1, -1]), _f = _e.next(); !_f.done; _f = _e.next()) {
                var s = _f.value;
                _loop_1(s);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_a = _e.return)) _a.call(_e);
            }
            finally { if (e_1) throw e_1.error; }
        }
        try {
            for (var _g = __values([1, -1]), _h = _g.next(); !_h.done; _h = _g.next()) {
                var s = _h.value;
                duvar(s * BAR, -H, s * BAR, H, s, 0, 0, t, .5, .8);
                duvar(s * (XG - FS), -H, s * (XG - FS), H, -s, 0, 0, t, .5, .8);
                try {
                    for (var _j = (e_3 = void 0, __values([1, -1])), _k = _j.next(); !_k.done; _k = _j.next()) {
                        var r = _k.value;
                        duvar(Math.min(s * BAR, s * (XG - FS)), r * H, Math.max(s * BAR, s * (XG - FS)), r * H, 0, -r, 0, t, .5, .8);
                    }
                }
                catch (e_3_1) { e_3 = { error: e_3_1 }; }
                finally {
                    try {
                        if (_k && !_k.done && (_c = _j.return)) _c.call(_j);
                    }
                    finally { if (e_3) throw e_3.error; }
                }
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_h && !_h.done && (_b = _g.return)) _b.call(_g);
            }
            finally { if (e_2) throw e_2.error; }
        }
        try {
            for (var _l = __values([1, -1]), _m = _l.next(); !_m.done; _m = _l.next()) {
                var s = _m.value;
                duvar(s * XG, -ZG, s * XG, ZG, s, 0, -.75, t, .5, .9);
                duvar(-XG, s * ZG, XG, s * ZG, 0, s, -.75, t, .5, .9);
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (_m && !_m.done && (_d = _l.return)) _d.call(_l);
            }
            finally { if (e_4) throw e_4.error; }
        }
        return { V: V, I: I };
    }
    function pulAg(W) {
        var N = [[0, 0], [.40, 0], [.45, .035], [PR, .09], [PR, .20], [.447, .262], [.415, .292], [.375, PK], [.352, .290], [.335, .262], [.312, .250], [.25, .248], [.238, .262], [.205, .262], [.193, .248], [.125, .248], [.112, .262], [.06, .272], [0, .274]], m = function (i) { var r = N[i][0], u = i > 11 && i < 15 ? 1 : 0, o = i > 15 ? 1 : 0; return [u, o, i === 9 || i === 10 || i === 11 || i === 15 ? .78 : r > .3 && i < 3 ? .8 : 1]; };
        var V = [], I = [];
        for (var i = 0; i < N.length; i++) {
            var a = N[Math.max(0, i - 1)], b = N[Math.min(N.length - 1, i + 1)];
            var nr = b[1] - a[1], ny = -(b[0] - a[0]);
            if (i === 0) {
                nr = 0;
                ny = -1;
            }
            if (i === N.length - 1) {
                nr = 0;
                ny = 1;
            }
            var l = Math.hypot(nr, ny) || 1, c = m(i);
            for (var j = 0; j <= W; j++) {
                var t = j / W * 6.28319, x = Math.cos(t), z = Math.sin(t);
                V.push(x * N[i][0], N[i][1], z * N[i][0], x * nr / l, ny / l, z * nr / l, c[0], c[1], c[2], 0);
            }
        }
        for (var i = 0; i < N.length - 1; i++)
            for (var j = 0; j < W; j++) {
                var a = i * (W + 1) + j, b = a + W + 1;
                I.push(a, b, a + 1, a + 1, b, b + 1);
            }
        return { V: V, I: I };
    }
    var EKS = { 1: [0, 1, 0], 6: [0, -1, 0], 3: [1, 0, 0], 4: [-1, 0, 0], 2: [0, 0, 1], 5: [0, 0, -1] };
    function zarAg(D) {
        var V = [], I = [], k = .5 - YV;
        var _loop_2 = function (n) {
            var e = EKS[n], a = e[1] ? [1, 0, 0] : [0, 1, 0], c = [e[1] * a[2] - e[2] * a[1], e[2] * a[0] - e[0] * a[2], e[0] * a[1] - e[1] * a[0]], b = V.length / 10, sx = (n - 1) % 3, sy = (n - 1) / 3 | 0;
            for (var i = 0; i <= D; i++) {
                var _loop_3 = function (j) {
                    var u = i / D * 2 - 1, w = j / D * 2 - 1, uu = Math.sign(u) * (Math.abs(u) > .74 ? .74 + (Math.abs(u) - .74) : Math.abs(u)), p = [0, 1, 2].map(function (q) { return (e[q] + a[q] * uu + c[q] * w) * .5; }), m = p.map(function (q) { return Math.max(-k, Math.min(k, q)); }), d = p.map(function (q, x) { return q - m[x]; }), l = Math.hypot(d[0], d[1], d[2]) || 1, nn = d.map(function (q) { return q / l; }), r = m.map(function (q, x) { return q + nn[x] * YV; });
                    V.push(r[0], r[1], r[2], nn[0], nn[1], nn[2], (sx + .5 + u * .485) / 3, (sy + .5 + w * .485) / 2, 1, 0);
                };
                for (var j = 0; j <= D; j++) {
                    _loop_3(j);
                }
            }
            for (var i = 0; i < D; i++)
                for (var j = 0; j < D; j++) {
                    var q = b + i * (D + 1) + j;
                    I.push(q, q + 1, q + D + 1, q + 1, q + D + 2, q + D + 1);
                }
        };
        for (var n = 1; n < 7; n++) {
            _loop_2(n);
        }
        return { V: V, I: I };
    }
    function zarDoku() {
        var e_5, _a;
        var c = document.createElement('canvas');
        c.width = 384;
        c.height = 256;
        var x = c.getContext('2d');
        x.fillStyle = '#F4ECD9';
        x.fillRect(0, 0, 384, 256);
        var Y = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 4: [[-1, 1], [1, -1], [1, 1], [-1, -1]], 5: [[-1, 1], [1, -1], [1, 1], [-1, -1], [0, 0]], 6: [[-1, 1], [1, -1], [1, 1], [-1, -1], [-1, 0], [1, 0]] };
        for (var n = 1; n < 7; n++) {
            var mx = ((n - 1) % 3 + .5) * 128, my = (((n - 1) / 3 | 0) + .5) * 128;
            try {
                for (var _b = (e_5 = void 0, __values(Y[n])), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var _d = __read(_c.value, 2), a = _d[0], b = _d[1];
                    var px = mx + a * 31, py = my + b * 31, r = n === 1 ? 17 : 13.5;
                    var q = x.createRadialGradient(px, py, r * .2, px, py, r);
                    q.addColorStop(0, n === 1 ? '#A8231C' : '#2A1713');
                    q.addColorStop(.8, n === 1 ? '#7E140F' : '#160B09');
                    q.addColorStop(1, n === 1 ? '#9B4A3C' : '#5B463A');
                    x.fillStyle = q;
                    x.beginPath();
                    x.arc(px, py, r, 0, 6.3);
                    x.fill();
                }
            }
            catch (e_5_1) { e_5 = { error: e_5_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_5) throw e_5.error; }
            }
        }
        return c;
    }
    var levhaAg = function (r, dolu) { return ({ V: [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(function (_a) {
            var _b = __read(_a, 2), a = _b[0], b = _b[1];
            return [a, 0, b, 0, 1, 0, a, b, r, dolu];
        }), I: [0, 2, 1, 0, 3, 2] }); };
    var qm = function (x, y, z, w) { return [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]; };
    var carp3 = function (a, b) { var r = Array(9); for (var i = 0; i < 3; i++)
        for (var j = 0; j < 3; j++)
            r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return r; };
    function esle(n, h) { var a = EKS[n], c = a[0] * h[0] + a[1] * h[1] + a[2] * h[2]; if (c > .5)
        return [1, 0, 0, 0, 1, 0, 0, 0, 1]; if (c < -.5) {
        var k = Math.abs(a[1]) > .5 ? [1, 0, 0] : [0, 1, 0];
        return [2 * k[0] * k[0] - 1, 0, 0, 0, 2 * k[1] * k[1] - 1, 0, 0, 0, 2 * k[2] * k[2] - 1];
    } var _a = __read([a[1] * h[2] - a[2] * h[1], a[2] * h[0] - a[0] * h[2], a[0] * h[1] - a[1] * h[0]], 3), x = _a[0], y = _a[1], z = _a[2]; return [x * x, x * y - z, x * z + y, x * y + z, y * y, y * z - x, x * z - y, y * z + x, z * z]; }
    var YOL = null;
    function yol(no, i) { if (!YOL) {
        var b = atob(g.TAVLA_YOL.s), u = new Uint8Array(b.length);
        for (var q = 0; q < b.length; q++)
            u[q] = b.charCodeAt(q);
        YOL = new Int16Array(u.buffer);
    } var m = g.TAVLA_YOL.m[no % g.TAVLA_YOL.m.length][i]; return { b: m[0] * 7, n: m[1], us: [0, 1, 2].map(function (e) { return m[2] >> 1 === e ? m[2] & 1 ? -1 : 1 : 0; }), vur: m[3] }; }
    var rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16) / 255; }); }, boya = function (n) { var p = g.PUL[n] || g.PUL[0]; return { n: n, c: rgb(p.c), r: rgb(p.h), o: rgb(p.o) }; };
    function kur(tuval, o) {
        var gl = tuval.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }) || tuval.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: false });
        if (!gl)
            return null;
        var sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS))
            throw new Error(gl.getShaderInfoLog(x)); return x; }, pr = gl.createProgram();
        gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
        gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS_));
        gl.bindAttribLocation(pr, 0, 'a_p');
        gl.bindAttribLocation(pr, 1, 'a_n');
        gl.bindAttribLocation(pr, 2, 'a_u');
        gl.linkProgram(pr);
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS))
            throw new Error(gl.getProgramInfoLog(pr));
        gl.useProgram(pr);
        var U = {};
        ['u_pv', 'u_m', 'u_goz', 'u_d', 'u_t', 'u_c', 'u_c1', 'u_c2'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
        for (var i = 0; i < 3; i++)
            gl.enableVertexAttribArray(i);
        var yukle = function (A) { var v = gl.createBuffer(), i = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(A.V), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(A.I), gl.STATIC_DRAW); return { v: v, i: i, n: A.I.length }; };
        var AG = { tahta: yukle(tahtaAg()), pul: yukle(pulAg(o.ince ? 26 : 44)), zar: yukle(zarAg(o.ince ? 8 : 12)), golge: yukle(levhaAg(.25, 0)), koyuG: yukle(levhaAg(.62, 0)), halka: yukle(levhaAg(0, 0)), dolu: yukle(levhaAg(.42, 0)) };
        var doku = function (k, bos) { var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (bos)
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([104, 62, 34]));
        else
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, k); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t; };
        var dT = doku(null, 1), dZ = doku(zarDoku()), hazirOl;
        var hazir = new Promise(function (r) { hazirOl = r; });
        {
            var im_1 = new Image();
            im_1.onload = function () { if (!acik)
                return; var n = o.ince ? 1024 : 2048, c = document.createElement('canvas'); c.width = c.height = n; c.getContext('2d').drawImage(im_1, 0, 0, n, n); dT = doku(c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.generateMipmap(gl.TEXTURE_2D); var x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x)
                gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); iste(); hazirOl(); };
            im_1.onerror = function () { return hazirOl(); };
            im_1.src = o.doku;
        }
        var W = 2, Hh = 2, dpr = 1, PV = null, goz = [0, 10, 10], acik = true, bak = 0;
        var eg = (o.egim || 66) * Math.PI / 180, FV = (o.fov || 24) * Math.PI / 180;
        function kamera() {
            var e_6, _a, e_7, _b, e_8, _c, e_9, _d;
            var en = W / Hh, f = 1 / Math.tan(FV / 2), ile = [0, -Math.sin(eg), -Math.cos(eg)], ust = [0, Math.cos(eg), -Math.sin(eg)], KS = [];
            try {
                for (var _e = __values([-XG, XG]), _f = _e.next(); !_f.done; _f = _e.next()) {
                    var x = _f.value;
                    try {
                        for (var _g = (e_7 = void 0, __values([-ZG, ZG])), _h = _g.next(); !_h.done; _h = _g.next()) {
                            var z_1 = _h.value;
                            try {
                                for (var _j = (e_8 = void 0, __values([-.3, .6])), _k = _j.next(); !_k.done; _k = _j.next()) {
                                    var y = _k.value;
                                    KS.push([x, y, z_1]);
                                }
                            }
                            catch (e_8_1) { e_8 = { error: e_8_1 }; }
                            finally {
                                try {
                                    if (_k && !_k.done && (_c = _j.return)) _c.call(_j);
                                }
                                finally { if (e_8) throw e_8.error; }
                            }
                        }
                    }
                    catch (e_7_1) { e_7 = { error: e_7_1 }; }
                    finally {
                        try {
                            if (_h && !_h.done && (_b = _g.return)) _b.call(_g);
                        }
                        finally { if (e_7) throw e_7.error; }
                    }
                }
            }
            catch (e_6_1) { e_6 = { error: e_6_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_a = _e.return)) _a.call(_e);
                }
                finally { if (e_6) throw e_6.error; }
            }
            var u = 20, kay = 0;
            for (var n = 0; n < 40; n++) {
                var mx = 0, a = 9, b = -9;
                try {
                    for (var KS_1 = (e_9 = void 0, __values(KS)), KS_1_1 = KS_1.next(); !KS_1_1.done; KS_1_1 = KS_1.next()) {
                        var p = KS_1_1.value;
                        var r2 = [p[0], p[1] - Math.sin(eg) * u, p[2] - Math.cos(eg) * u], zc = r2[1] * ile[1] + r2[2] * ile[2], yc = r2[1] * ust[1] + r2[2] * ust[2];
                        mx = Math.max(mx, Math.abs(p[0]) * f / en / zc);
                        a = Math.min(a, yc * f / zc);
                        b = Math.max(b, yc * f / zc);
                    }
                }
                catch (e_9_1) { e_9 = { error: e_9_1 }; }
                finally {
                    try {
                        if (KS_1_1 && !KS_1_1.done && (_d = KS_1.return)) _d.call(KS_1);
                    }
                    finally { if (e_9) throw e_9.error; }
                }
                var k = Math.max(mx, (b - a) / 2);
                u *= k / (o.pay || .985);
                kay = (a + b) / 2;
                if (Math.abs(k - (o.pay || .985)) < .0005)
                    break;
            }
            goz = [0, Math.sin(eg) * u, Math.cos(eg) * u];
            var s = [1, 0, 0], z = ile.map(function (q) { return -q; }), N = .5, F = u + 30, P = new Float32Array([f / en, 0, 0, 0, 0, f, 0, 0, 0, kay, (F + N) / (N - F), -1, 0, 0, 2 * F * N / (N - F), 0]);
            var V = new Float32Array([s[0], ust[0], z[0], 0, s[1], ust[1], z[1], 0, s[2], ust[2], z[2], 0, 0, -(ust[1] * goz[1] + ust[2] * goz[2]), -(z[1] * goz[1] + z[2] * goz[2]), 1]);
            PV = carp(P, V);
            isin.a = { en: en, f: f, kay: kay, ile: ile, ust: ust };
        }
        function isin(px, py, y) { var A = isin.a, nx = px / W * 2 - 1, ny = 1 - py / Hh * 2, a = nx * A.en / A.f, b = (ny + A.kay) / A.f, d = [a, A.ust[1] * b + A.ile[1], A.ust[2] * b + A.ile[2]], t = (y - goz[1]) / d[1]; return [d[0] * t, goz[2] + d[2] * t]; }
        function ekrana(x, y, z) { var m = PV, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) / 2 * W, (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) / 2 * Hh]; }
        var TAS = [];
        for (var k = 0; k < 2; k++)
            for (var i = 0; i < 15; i++)
                TAS.push({ k: k, h: 0, s: i, x: 0, y: 0, z: 0, a: 0, yr: 0 });
        var hane = function (P) { return P < 7 ? [-BAR - 6.5 + P, 1] : P < 13 ? [BAR + P - 6.5, 1] : P < 19 ? [BAR + 18.5 - P, -1] : [-BAR - P + 18.5, -1]; }, KAT = [[0, 5, 0], [5, 9, .5], [9, 12, 1], [12, 14, 1.5], [14, 15, 2]];
        function yer(k, h, s) {
            var ben = k === bak, yn = ben ? 1 : -1;
            if (h === 0)
                return { x: -(.92 + s * .366 + PK), y: .10 + PR, z: yn * (H + (ZG - H) / 2), a: 1, yr: .10 };
            var kt = KAT.findIndex(function (q) { return s < q[1]; }), q = KAT[kt], n = s - q[0] + q[2];
            if (h === 25) {
                var kk = s > 3 ? s - 4 + .5 : s;
                return { x: 0, y: CY + (s > 3 ? PK : 0), z: yn * (.95 + kk * .93), a: 0, yr: CY };
            }
            var _a = __read(hane(ben ? h : 25 - h), 2), x = _a[0], sz = _a[1];
            return { x: x, y: kt * PK, z: sz * (H - .5 - n * .925), a: 0, yr: kt * PK };
        }
        var say = function (k, h) { return TAS.filter(function (t) { return t.k === k && t.h === h; }).length; }, ustte = function (k, h) { return TAS.filter(function (t) { return t.k === k && t.h === h; }).sort(function (a, b) { return b.s - a.s; })[0]; }, otur = function (t) { Object.assign(t, yer(t.k, t.h, t.s)); t.uc = 0; };
        function koy(P, b) { if (b !== undefined)
            bak = b; AN.splice(0).forEach(function (a) { return a.bit(); }); CAN = []; var _loop_4 = function (k) {
            var L = TAS.filter(function (t) { return t.k === k; });
            var n = 0;
            for (var h = 25; h >= 0; h--)
                for (var s = 0; s < P[k][h]; s++) {
                    var t = L[n++];
                    if (t) {
                        t.h = h;
                        t.s = s;
                        otur(t);
                    }
                }
        }; for (var k = 0; k < 2; k++) {
            _loop_4(k);
        } tut = null; iste(); }
        var dizilim = function () { return [0, 1].map(function (k) { var a = Array(26).fill(0); TAS.forEach(function (t) { if (t.k === k)
            a[t.h]++; }); return a; }); };
        var AN = [];
        var kare = 0, sonT = 0;
        var iste = function () { if (!kare && acik)
            kare = requestAnimationFrame(dongu); };
        function dongu(t) { kare = 0; if (!acik)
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
        } sonT = t; ciz(); if (AN.length)
            iste(); }
        var canlan = function (ms, f) { return new Promise(function (bit) { AN.push({ ms: ms, f: f, bit: bit }); iste(); }); };
        function git(t, h, s, ms, ses) { var a = { x: t.x, y: t.y, z: t.z, a: t.a }; t.h = h; t.s = s; var b = yer(t.k, h, s), yol_ = Math.hypot(b.x - a.x, b.z - a.z), tepe = Math.max(a.y, b.y) + .55 + Math.min(1.3, yol_ * .14); t.uc = 1; return canlan(ms, function (u) { var e = yum(u), q = 1 - Math.pow(Math.abs(2 * e - 1), 2.4); t.x = mix(a.x, b.x, e); t.z = mix(a.z, b.z, e); t.y = mix(a.y, b.y, e) + (tepe - Math.max(a.y, b.y)) * q; t.a = mix(a.a, b.a, yum((u - .35) / .6)); t.yr = mix(t.yr, b.yr, e); t.uc = q; }).then(function () { otur(t); if (ses !== 0)
            o.ses('pul', Math.min(1, .55 + b.y)); iste(); }); }
        function oynat(k, f, t, kir, ms) {
            return __awaiter(this, void 0, void 0, function () { var p, n, v, b_1; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        p = ustte(k, f);
                        if (!p)
                            return [2];
                        n = say(k, t), v = kir && t > 0 ? ustte(1 - k, 25 - t) : null;
                        if (!v) return [3, 2];
                        b_1 = say(1 - k, 25);
                        return [4, Promise.all([git(p, t, n, ms), uyu(ms * .55).then(function () { o.ses('kir', 1); return git(v, 25, b_1, ms * 1.15); })])];
                    case 1:
                        _a.sent();
                        return [3, 4];
                    case 2: return [4, git(p, t, n, ms)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2];
                }
            }); });
        }
        function geri(k, f, t, kir, ms) {
            return __awaiter(this, void 0, void 0, function () { var p, L, v; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        p = ustte(k, t);
                        if (!p)
                            return [2];
                        L = [git(p, f, say(k, f), ms)];
                        if (kir && t > 0) {
                            v = ustte(1 - k, 25);
                            if (v)
                                L.push(git(v, 25 - t, 0, ms));
                        }
                        return [4, Promise.all(L)];
                    case 1:
                        _a.sent();
                        return [2];
                }
            }); });
        }
        var uyu = function (ms) { return new Promise(function (r) { return setTimeout(r, ms); }); };
        var CAN = [], canP = Promise.resolve();
        var ayniH = function (a, b) { return a && b && a[0] === b[0] && a[1] === b[1]; };
        function canli(k, L, ms) {
            var _this = this;
            var is_ = function () { return __awaiter(_this, void 0, void 0, function () { var n, m; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        n = 0;
                        while (n < CAN.length && ayniH(CAN[n], L[n]))
                            n++;
                        _a.label = 1;
                    case 1:
                        if (!(CAN.length > n && acik)) return [3, 3];
                        m = CAN.pop();
                        return [4, geri(k, m[0], m[1], m[3], ms * .7)];
                    case 2:
                        _a.sent();
                        return [3, 1];
                    case 3:
                        if (!(n < L.length && acik)) return [3, 6];
                        CAN.push(L[n]);
                        return [4, oynat(k, L[n][0], L[n][1], L[n][3], ms)];
                    case 4:
                        _a.sent();
                        _a.label = 5;
                    case 5:
                        n++;
                        return [3, 3];
                    case 6: return [2];
                }
            }); }); };
            canP = canP.then(is_, is_);
            return canP;
        }
        var tut = null;
        function tasi(k, h, px, py) { if (!tut) {
            var t_1 = ustte(k, h);
            if (!t_1)
                return false;
            tut = { t: t_1 };
        } var t = tut.t, _a = __read(isin(px, py, 1.15), 2), x = _a[0], z = _a[1]; t.x = Math.max(-XG, Math.min(XG, x)); t.z = Math.max(-ZG, Math.min(ZG, z)); t.y = .95; t.a = 0; t.uc = 1; t.yr = 0; iste(); return true; }
        function birak(donsun) { if (!tut)
            return; var t = tut.t; tut = null; if (donsun)
            return git(t, t.h, t.s, 200, 0); }
        var BOYA = [boya(0), boya(1)];
        var renk = function (a, b) { if (BOYA[0].n === a && BOYA[1].n === b)
            return; BOYA = [boya(a), boya(b)]; iste(); };
        var ZAR = [];
        function zarYeri(no, i, n, k, f, tek) { var y = yol(no, i), A = YOL, c = Math.min(y.n - 1, Math.max(0, f)), a = Math.floor(c), b = Math.min(y.n - 1, a + 1), u = c - a, q = y.b + a * 7, r = y.b + b * 7, v = function (j) { return mix(A[q + j], A[r + j], u) / 1000; }; var s = 0, d = []; for (var j = 3; j < 7; j++)
            s += A[q + j] * A[r + j]; for (var j = 3; j < 7; j++)
            d.push(mix(A[q + j], A[r + j] * (s < 0 ? -1 : 1), u)); var l = Math.hypot(d[0], d[1], d[2], d[3]); var m = carp3(qm(d[0] / l, d[1] / l, d[2] / l, d[3] / l), esle(n, y.us)), p = [v(0), v(1), v(2)]; if (tek) {
            var sn = y.b + (y.n - 1) * 7;
            p[0] -= A[sn] / 1000;
            p[2] -= A[sn + 2] / 1000;
        } if (k !== bak) {
            m = carp3([-1, 0, 0, 0, 1, 0, 0, 0, -1], m);
            p = [-p[0], p[1], -p[2]];
        } return { m: m, x: (k === bak ? 3.5 : -3.5) + p[0] * ZB, y: p[1] * ZB, z: p[2] * ZB, s: 0 }; }
        var KH = 40;
        function zar(z, no, k, hizi) {
            return __awaiter(this, void 0, void 0, function () { var Y, n, ms, V, s; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        Y = [0, 1].map(function (i) { return yol(no, i); }), n = Math.max(Y[0].n, Y[1].n), ms = n / KH * 1000 * (hizi || 1), V = Y[0].vur.concat(Y[1].vur).sort(function (a, b) { return a[0] - b[0]; });
                        s = 0;
                        ZAR = [];
                        return [4, canlan(ms, function (u) { var t = u * n / KH; while (s < V.length && V[s][0] <= t)
                                o.ses('zar', V[s++][1]); ZAR = [0, 1].map(function (i) { return zarYeri(no, i, z[i], k, t * KH); }); })];
                    case 1:
                        _a.sent();
                        return [2];
                }
            }); });
        }
        function zarTek(z, no, k) {
            return __awaiter(this, void 0, void 0, function () { var y, n, s, L; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        y = yol(no, 1), n = y.n;
                        s = 0;
                        ZAR = ZAR.filter(function (q) { return q.k !== undefined && q.k !== k; });
                        L = ZAR;
                        return [4, canlan(n / KH * 1000, function (u) { var t = u * n / KH; while (s < y.vur.length && y.vur[s][0] <= t)
                                o.ses('zar', y.vur[s++][1]); ZAR = L.concat([__assign(__assign({}, zarYeri(no, 1, z, k, t * KH, 1)), { k: k })]); })];
                    case 1:
                        _a.sent();
                        return [2];
                }
            }); });
        }
        var zarKoy = function (z, no, k) { ZAR = [0, 1].map(function (i) { return zarYeri(no, i, z[i], k, 999); }); iste(); }, zarTekKoy = function (z, no, k) { ZAR = ZAR.filter(function (q) { return q.k !== undefined && q.k !== k; }).concat([__assign(__assign({}, zarYeri(no, 1, z, k, 999, 1)), { k: k })]); iste(); }, zarSil = function () { if (ZAR.length) {
            ZAR = [];
            iste();
        } }, sonuk = function (L) { ZAR.forEach(function (q, i) { q.s = L[i] ? 1 : 0; }); iste(); };
        var IS = { sec: [], hedef: [], iz: [], tutan: null, kim: 0 };
        var isaret = function (x) { IS = Object.assign({ sec: [], hedef: [], iz: [], tutan: null, kim: bak }, x); iste(); };
        var MT = new Float32Array(16), mat = function (x, y, z, sx, sy, sz, a) { MT.fill(0); if (a) {
            var c = Math.cos(a * 1.5708), s = Math.sin(a * 1.5708), m = PK / 2 * a;
            MT[0] = c;
            MT[1] = -s;
            MT[4] = s;
            MT[5] = c;
            MT[10] = 1;
            MT[12] = x - s * m;
            MT[13] = y;
            MT[14] = z;
            MT[15] = 1;
            return MT;
        } MT[0] = sx; MT[5] = sy; MT[10] = sz; MT[12] = x; MT[13] = y; MT[14] = z; MT[15] = 1; return MT; };
        var bagli = null;
        var bag = function (a) { if (bagli === a)
            return; bagli = a; gl.bindBuffer(gl.ARRAY_BUFFER, a.v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, a.i); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 40, 12); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 40, 24); }, bas = function (a, m) { bag(a); gl.uniformMatrix4fv(U.u_m, false, m); gl.drawElements(gl.TRIANGLES, a.n, gl.UNSIGNED_SHORT, 0); };
        function ciz() {
            var e_10, _a, e_11, _b, e_12, _c, e_13, _d, e_14, _e, e_15, _f, e_16, _g;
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
            gl.bindTexture(gl.TEXTURE_2D, dT);
            gl.uniform1f(U.u_t, 0);
            gl.uniform4f(U.u_c, 1, 1, 1, 1);
            bas(AG.tahta, mat(0, 0, 0, 1, 1, 1));
            gl.enable(gl.BLEND);
            gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.depthMask(false);
            gl.uniform1f(U.u_t, 3);
            var golge = function (x, z, yr, yk, r, g1) { var d = Math.max(0, yk - yr), rr = r * (1.22 + d * .22); gl.uniform4f(U.u_c, 0, 0, 0, g1 / (1 + d * .9)); bas(d > .05 ? AG.golge : AG.koyuG, mat(x + .10 + d * .56, yr + .006, z - .09 - d * .58, rr, 1, rr)); };
            try {
                for (var TAS_1 = __values(TAS), TAS_1_1 = TAS_1.next(); !TAS_1_1.done; TAS_1_1 = TAS_1.next()) {
                    var t = TAS_1_1.value;
                    if (t.a > .5) {
                        gl.uniform4f(U.u_c, 0, 0, 0, .5);
                        bas(AG.golge, mat(t.x + .05, .104, t.z, .30, 1, .5));
                        continue;
                    }
                    if (t.yr < .05 || t.uc || t.yr === CY)
                        golge(t.x, t.z, t.uc ? yerY(t.x, t.z) : t.yr, t.y, PR, .62);
                }
            }
            catch (e_10_1) { e_10 = { error: e_10_1 }; }
            finally {
                try {
                    if (TAS_1_1 && !TAS_1_1.done && (_a = TAS_1.return)) _a.call(TAS_1);
                }
                finally { if (e_10) throw e_10.error; }
            }
            try {
                for (var ZAR_1 = __values(ZAR), ZAR_1_1 = ZAR_1.next(); !ZAR_1_1.done; ZAR_1_1 = ZAR_1.next()) {
                    var q = ZAR_1_1.value;
                    golge(q.x, q.z, yerY(q.x, q.z), q.y - ZB / 2, ZB * .62, .6);
                }
            }
            catch (e_11_1) { e_11 = { error: e_11_1 }; }
            finally {
                try {
                    if (ZAR_1_1 && !ZAR_1_1.done && (_b = ZAR_1.return)) _b.call(ZAR_1);
                }
                finally { if (e_11) throw e_11.error; }
            }
            gl.uniform1f(U.u_t, 4);
            var sira = function (k, h) { var p = yer(k, h, Math.max(0, say(k, h) - 1)); return p; };
            try {
                for (var _h = __values(IS.iz), _j = _h.next(); !_j.done; _j = _h.next()) {
                    var h = _j.value;
                    var p = yer(IS.izK, h, say(IS.izK, h));
                    gl.uniform4f(U.u_c, .75, .87, .95, .5);
                    if (h)
                        bas(AG.halka, mat(p.x, p.y + .012, p.z, .43, 1, .43));
                }
            }
            catch (e_12_1) { e_12 = { error: e_12_1 }; }
            finally {
                try {
                    if (_j && !_j.done && (_c = _h.return)) _c.call(_h);
                }
                finally { if (e_12) throw e_12.error; }
            }
            gl.depthMask(true);
            gl.disable(gl.BLEND);
            gl.uniform1f(U.u_t, 1);
            try {
                for (var TAS_2 = __values(TAS), TAS_2_1 = TAS_2.next(); !TAS_2_1.done; TAS_2_1 = TAS_2.next()) {
                    var t = TAS_2_1.value;
                    var c = BOYA[t.k];
                    gl.uniform4f(U.u_c, c.c[0], c.c[1], c.c[2], 1);
                    gl.uniform3fv(U.u_c1, c.r);
                    gl.uniform3fv(U.u_c2, c.o);
                    bas(AG.pul, mat(t.x, t.y, t.z, 1, 1, 1, t.a));
                }
            }
            catch (e_13_1) { e_13 = { error: e_13_1 }; }
            finally {
                try {
                    if (TAS_2_1 && !TAS_2_1.done && (_d = TAS_2.return)) _d.call(TAS_2);
                }
                finally { if (e_13) throw e_13.error; }
            }
            gl.uniform1f(U.u_t, 2);
            gl.bindTexture(gl.TEXTURE_2D, dZ);
            try {
                for (var ZAR_2 = __values(ZAR), ZAR_2_1 = ZAR_2.next(); !ZAR_2_1.done; ZAR_2_1 = ZAR_2.next()) {
                    var q = ZAR_2_1.value;
                    var m = q.m, s = ZB;
                    gl.uniform4f(U.u_c, 1, 1, 1, q.s ? .42 : 1);
                    MT.fill(0);
                    MT[0] = m[0] * s;
                    MT[1] = m[3] * s;
                    MT[2] = m[6] * s;
                    MT[4] = m[1] * s;
                    MT[5] = m[4] * s;
                    MT[6] = m[7] * s;
                    MT[8] = m[2] * s;
                    MT[9] = m[5] * s;
                    MT[10] = m[8] * s;
                    MT[12] = q.x;
                    MT[13] = q.y;
                    MT[14] = q.z;
                    MT[15] = 1;
                    bas(AG.zar, MT);
                }
            }
            catch (e_14_1) { e_14 = { error: e_14_1 }; }
            finally {
                try {
                    if (ZAR_2_1 && !ZAR_2_1.done && (_e = ZAR_2.return)) _e.call(ZAR_2);
                }
                finally { if (e_14) throw e_14.error; }
            }
            gl.enable(gl.BLEND);
            gl.depthMask(false);
            gl.uniform1f(U.u_t, 4);
            try {
                for (var _k = __values(IS.sec), _l = _k.next(); !_l.done; _l = _k.next()) {
                    var h = _l.value;
                    var p = sira(IS.kim, h), s = IS.tutan === h;
                    if (tut && s)
                        continue;
                    gl.uniform4f(U.u_c, 1, .80, .25, s ? 1 : .85);
                    bas(AG.halka, mat(p.x, p.y + PK + .012, p.z, s ? .60 : .52, 1, s ? .60 : .52));
                }
            }
            catch (e_15_1) { e_15 = { error: e_15_1 }; }
            finally {
                try {
                    if (_l && !_l.done && (_f = _k.return)) _f.call(_k);
                }
                finally { if (e_15) throw e_15.error; }
            }
            try {
                for (var _m = __values(IS.hedef), _o = _m.next(); !_o.done; _o = _m.next()) {
                    var h = _o.value;
                    if (!h) {
                        gl.disable(gl.DEPTH_TEST);
                        var z = H + (ZG - H) / 2;
                        gl.uniform4f(U.u_c, 1, .80, .25, .95);
                        bas(AG.dolu, mat(-6.03, .55, z, .48, 1, .48));
                        gl.enable(gl.DEPTH_TEST);
                        continue;
                    }
                    var k = IS.kim, n = say(k, h), v = say(1 - k, 25 - h) ? 1 : 0, p = yer(k, h, n);
                    gl.uniform4f(U.u_c, v ? 1 : 1, v ? .42 : .80, v ? .30 : .25, 1);
                    bas(AG.dolu, mat(p.x, p.y + (v ? PK : 0) + .02, p.z, .47, 1, .47));
                }
            }
            catch (e_16_1) { e_16 = { error: e_16_1 }; }
            finally {
                try {
                    if (_o && !_o.done && (_g = _m.return)) _g.call(_m);
                }
                finally { if (e_16) throw e_16.error; }
            }
            gl.depthMask(true);
            gl.disable(gl.BLEND);
        }
        var yerY = function (x, z) { return Math.abs(x) < BAR || Math.abs(x) > XG - FS || Math.abs(z) > H ? CY + .01 : 0; };
        function bul(px, py) { var _a = __read(isin(px, py, .15), 2), x = _a[0], z = _a[1]; if (z > H + .05 && x < 0)
            return 0; if (Math.abs(x) < BAR + .05)
            return 25; var c = Math.max(0, Math.min(5, Math.floor(Math.abs(x) - BAR))); if (Math.abs(x) > XG + .6)
            return -1; return x < 0 ? z > 0 ? 6 - c : 19 + c : z > 0 ? 7 + c : 18 - c; }
        function boyut(w, h, d) { W = Math.max(2, w); Hh = Math.max(2, h); dpr = d || 1; tuval.width = Math.round(W * dpr); tuval.height = Math.round(Hh * dpr); tuval.style.width = W + 'px'; tuval.style.height = Hh + 'px'; kamera(); iste(); }
        function kapat() { acik = false; cancelAnimationFrame(kare); AN.length = 0; var x = gl.getExtension('WEBGL_lose_context'); if (x)
            x.loseContext(); }
        return { hazir: hazir, boyut: boyut, renk: renk, koy: koy, dizilim: dizilim, canli: canli, can: function () { return CAN.length; }, tasi: tasi, birak: birak, tutuyor: function () { return !!tut; }, zar: zar, zarTek: zarTek, zarKoy: zarKoy, zarTekKoy: zarTekKoy, zarSil: zarSil, sonuk: sonuk, isaret: isaret, bul: bul, yer: yer, ekrana: ekrana, ciz: ciz, kapat: kapat, bak: function () { return bak; }, mesgul: function () { return AN.length > 0; }, kare: function () { return sonT; } };
    }
    g.TAVLA3 = { kur: kur };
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
(function (g) {
    'use strict';
    var HIZ = { y: 1.25, n: 1, h: .6 }, KNF = ['#E2AE35', '#C8372F', '#EADFC6', '#2FA06A', '#3D7DE6'];
    var kac = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); }, uyu = function (ms) { return new Promise(function (r) { return setTimeout(r, ms); }); }, M = g.TAVLA;
    function kur(T) {
        var _this = this;
        var kok = T.sahne, $ = function (s) { return kok.querySelector(s); };
        var D = null, S3 = null, acik = true, kuy = [], islenen = false, islT = 0, tikT = 0, yer = 0, araB = null, iz = null, prT = 0, zaT = 0;
        var nota = T.nota, gur = T.gur, ses = function (k) { return 'tavla/ses/' + k + '.mp3'; };
        var SES = { pul: function (u) { gur(0, 1.7 * u, 740 + Math.random() * 160, .05); gur(.003, .6 * u, 2200, .03); nota(0, 150, .09, .05 * u); }, kir: function () { gur(0, 2.4, 500, .08); gur(.01, 1.1, 1800, .05); nota(.02, 196, .35, .1); nota(.16, 156, .4, .09); }, zar: function (u) { gur(0, 1.5 * u + .15, 1450 + Math.random() * 500, .035, 2); gur(.004, .8 * u, 600, .05); }, sira: function () { nota(0, 660, .25, .09); nota(.12, 880, .4, .09); }, katla: function () { nota(0, 440, .2, .1); nota(.14, 587, .2, .1); nota(.28, 740, .5, .1); }, el: function () { return [523, 659, 784, 1046].forEach(function (f, i) { return nota(i * .13, f, .6, .13); }); }, mac: function () { [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) { return nota(i * .15, f, .8, .15); }); [523, 659, 784].forEach(function (f) { return nota(1.15, f, 1.6, .08); }); for (var i = 0; i < 44; i++)
                gur(.7 + i * .075 + Math.random() * .05, .55, 1400 + Math.random() * 1100, .05); }, gele: function () { nota(0, 330, .22, .09); nota(.17, 247, .4, .09); }, mesaj: function () { return nota(0, 1046, .12, .05); } }, cal = function (k, u) { try {
            SES[k](u);
        }
        catch (e) {
            void e;
        } };
        var simdi = T.simdi, ad = function (i) { return D.kisi[i] ? D.kisi[i].ad.replace('Bilgisayar ', '') : ''; }, kimY = function (y) { return D.S.o[y]; }, adY = function (y) { return kac(ad(kimY(y))); }, py = function (i, s) {
            if (s === void 0) { s = ''; }
            return D.kisi[i] ? g.pulResim(D.kisi[i].pul, s) : '';
        }, hz = function () { return (HIZ[D.ayar.hiz] || 1) * (kuy.length > 2 ? .3 : 1); }, yaz = function (s, h) { var e = $(s); if (e && e.getAttribute('data-h') !== h) {
            e.setAttribute('data-h', h);
            e.innerHTML = h;
        } };
        kok.innerHTML = '<div class="tvt"><div id="tvC"></div><div id="tvZ"></div><div id="tvR"><div id="tvB"></div><div id="tvU"></div><div id="tvD"></div><div id="tvA"></div><div id="tvQ"></div></div><div id="tvL"></div><div id="tvP"></div></div>';
        var tuval = document.createElement('canvas');
        $('#tvC').appendChild(tuval);
        try {
            S3 = g.TAVLA3.kur(tuval, { doku: 'tavla/tahta-sol.webp', egim: 58, fov: 22, pay: .97, ince: 1, ses: cal });
        }
        catch (e) {
            console.warn('tahta', e);
            S3 = null;
        }
        var boy = function () { if (!S3)
            return; var e = $('#tvC'); S3.boyut(e.clientWidth, e.clientHeight, Math.min(1.5, g.devicePixelRatio || 1)); };
        boy();
        g.addEventListener('resize', boy);
        tuval.addEventListener('webglcontextlost', function () { if (acik)
            setTimeout(function () { return location.reload(); }, 800); });
        var bildir = T.bildir, sonV = function () { return kuy.length ? kuy[kuy.length - 1].v : D.v; };
        function al(v) { if (v.v <= sonV())
            return; if (v.kisi.length < D.kisi.length)
            return void T.tazele(); kuy.push(v); isle(); }
        function yerlestir(c) { D = c; kuy = []; perdeSil(); diz(); koy(); yer = c.v; bildir(); tik(); }
        function tik() {
            var _this = this;
            clearTimeout(tikT);
            if (D.durum !== 'oyun' || !D.uyan)
                return;
            var v = D.v;
            tikT = setTimeout(function () { return __awaiter(_this, void 0, void 0, function () { var c; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, T.iste({ is: 'tik', oyun: 'tavla', izle: T.izle() })];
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
        var zarVar = function (S) { return S.z && (S.faz === 'oyna' || S.faz === 'gele'); };
        var boyaKoy = function () { if (S3 && D && D.S) {
            var q = D.S.o.map(function (i) { return i >= 0 && D.kisi[i] ? D.kisi[i].pul : -1; });
            S3.renk(q[0] < 0 ? q[1] === 0 ? 1 : 0 : q[0], q[1] < 0 ? q[0] === 1 ? 0 : 1 : q[1]);
        }
        else if (S3 && D && D.sira.length > 1 && D.ayar.tur !== 't')
            S3.renk(D.kisi[D.sira[0]].pul, D.kisi[D.sira[1]].pul); };
        function diz() { if (!S3)
            return; boyaKoy(); var S = D.S; if (!S) {
            S3.koy(M.kur(), 0);
            S3.zarSil();
            S3.isaret({});
            return;
        } S3.koy(S.P, 0); if (zarVar(S))
            S3.zarKoy(S.z, S.zn, S.sira);
        else {
            S3.zarSil();
            if (S.faz === 'ilk')
                [0, 1].forEach(function (y) { if (S.ilk[y])
                    S3.zarTekKoy(S.ilk[y], S.in[y], y); });
        } izle(); }
        var izle = function () { if (S3)
            S3.isaret({ iz: iz ? iz.L : [], izK: iz ? iz.k : 0 }); };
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
                            _a.trys.push([1, , 11, 12]);
                            _a.label = 2;
                        case 2:
                            if (!(kuy.length && acik)) return [3, 10];
                            v = kuy.shift();
                            D = v;
                            perdeSil();
                            if (v.durum === 'oyun')
                                sinif();
                            i = 0;
                            _a.label = 3;
                        case 3:
                            if (!(i < (v.A || []).length && acik)) return [3, 9];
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
                            if (i === 0) {
                                yer = v.v;
                                bildir();
                            }
                            _a.label = 8;
                        case 8:
                            i++;
                            return [3, 3];
                        case 9:
                            if (!acik)
                                return [2];
                            if (S3 && D.S && (S3.dizilim().join() !== D.S.P.join() || !zarVar(D.S)))
                                diz();
                            yer = v.v;
                            bildir();
                            koy();
                            tik();
                            if (!kuy.length)
                                araOyna();
                            return [3, 2];
                        case 10: return [3, 12];
                        case 11:
                            islenen = false;
                            return [7];
                        case 12: return [2];
                    }
                });
            });
        }
        function araOyna() {
            return __awaiter(this, void 0, void 0, function () { var v, S, e, z, kal; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        v = araB, S = D && D.S;
                        if (!v || !S3 || !S || D.durum !== 'oyun' || S.faz !== 'oyna' || v.kn !== D.kn || !Array.isArray(v.L) || v.L.length > 4 || !v.L.every(function (m) { return Array.isArray(m); }))
                            return [2];
                        e = M.el(S.P, S.sira, S.z, D.ayar.vk);
                        if (!e.kur(v.L))
                            return [2];
                        return [4, S3.canli(S.sira, e.L(), 520)];
                    case 1:
                        _a.sent();
                        if (islenen || D.kn !== v.kn)
                            return [2];
                        z = S.z, kal = e.zl();
                        if (z[0] === z[1])
                            S3.sonuk([kal.length <= 2, !kal.length]);
                        else
                            S3.sonuk([kal.indexOf(z[0]) < 0, kal.indexOf(z[1]) < 0]);
                        return [2];
                }
            }); });
        }
        function oynat(a) {
            return __awaiter(this, void 0, void 0, function () {
                var h, S, i;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            h = hz(), S = D.S;
                            if (!(a.t === 'mac')) return [3, 2];
                            iz = null;
                            if (S3) {
                                S3.koy(M.kur(), 0);
                                S3.zarSil();
                                S3.isaret({});
                            }
                            yan();
                            cal('el');
                            return [4, perde("<div class=\"kz\">".concat(py(a.o[0], 'd'), "<em>kar\u015F\u0131</em>").concat(py(a.o[1], 'd'), "</div><b>").concat(kac(ad(a.o[0])), " ile ").concat(kac(ad(a.o[1])), "</b><span>").concat(D.ayar.hedef, " say\u0131da biter</span>"), 2500 * h)];
                        case 1:
                            _a.sent();
                            return [2];
                        case 2:
                            if (!(a.t === 'el')) return [3, 4];
                            iz = null;
                            if (S3) {
                                S3.koy(M.kur(), 0);
                                S3.zarSil();
                                S3.isaret({});
                            }
                            yan();
                            return [4, perde("<b>".concat(a.n, ". el</b><span>").concat(adY(a.kim), " ba\u015Fl\u0131yor</span>"), 1400 * h)];
                        case 3:
                            _a.sent();
                            return [2];
                        case 4:
                            if (!(a.t === 'ilkz')) return [3, 8];
                            yan(a.kim);
                            if (!S3) return [3, 6];
                            return [4, S3.zarTek(a.z, a.zn, a.kim)];
                        case 5:
                            _a.sent();
                            _a.label = 6;
                        case 6: return [4, uyu(300 * h)];
                        case 7:
                            _a.sent();
                            return [2];
                        case 8:
                            if (!(a.t === 'esit')) return [3, 10];
                            zarYaz('Aynı geldi');
                            return [4, uyu(1100 * h)];
                        case 9:
                            _a.sent();
                            if (S3)
                                S3.zarSil();
                            return [2];
                        case 10:
                            if (!(a.t === 'ilk')) return [3, 12];
                            return [4, perde("".concat(py(kimY(a.kim), 'd'), "<b>").concat(adY(a.kim), " ba\u015Fl\u0131yor</b>"), 1500 * h)];
                        case 11:
                            _a.sent();
                            if (S3)
                                S3.zarSil();
                            return [2];
                        case 12:
                            if (!(a.t === 'zar')) return [3, 16];
                            iz = null;
                            if (S3)
                                S3.isaret({});
                            yan(a.kim);
                            durum("".concat(adY(a.kim), " att\u0131"));
                            if (!S3) return [3, 14];
                            return [4, S3.zar(a.z, a.zn, a.kim)];
                        case 13:
                            _a.sent();
                            _a.label = 14;
                        case 14:
                            T.soyle(ses(M.zarNo(a.z)));
                            zarYaz(M.zarAd(a.z), a.kim === 1);
                            return [4, uyu(450 * h)];
                        case 15:
                            _a.sent();
                            return [2];
                        case 16:
                            if (!(a.t === 'gele')) return [3, 19];
                            return [4, uyu(500 * h)];
                        case 17:
                            _a.sent();
                            cal('gele');
                            T.soyle(ses('gele'));
                            return [4, perde("<b>Gele</b><span>".concat(adY(a.kim), " oynayam\u0131yor</span>"), 1700 * h, 'az')];
                        case 18:
                            _a.sent();
                            return [2];
                        case 19:
                            if (!(a.t === 'oyna')) return [3, 23];
                            yan(a.kim);
                            if (!S3) return [3, 21];
                            return [4, S3.canli(a.kim, a.L, 560 * h)];
                        case 20:
                            _a.sent();
                            _a.label = 21;
                        case 21:
                            iz = { k: a.kim, L: a.L.map(function (m) { return m[0]; }).filter(function (x) { return x < 25; }) };
                            izle();
                            return [4, uyu(160 * h)];
                        case 22:
                            _a.sent();
                            return [2];
                        case 23:
                            if (!(a.t === 'katla')) return [3, 25];
                            cal('katla');
                            yan(1 - a.kim);
                            return [4, perde("<b>".concat(adY(a.kim), " katl\u0131yor</b><span>Kabul edilirse bu el ").concat(a.v, " kat</span>"), 1900 * h)];
                        case 24:
                            _a.sent();
                            return [2];
                        case 25:
                            if (!(a.t === 'kabul')) return [3, 27];
                            return [4, perde("<b>".concat(adY(a.kim), " kabul etti</b><span>Bu el ").concat(a.v, " kat say\u0131l\u0131r</span>"), 1600 * h)];
                        case 26:
                            _a.sent();
                            return [2];
                        case 27:
                            if (!(a.t === 'ret' || a.t === 'pes')) return [3, 29];
                            return [4, perde("<b>".concat(adY(a.kim), " eli b\u0131rakt\u0131</b>"), 1500 * h)];
                        case 28:
                            _a.sent();
                            return [2];
                        case 29:
                            if (!(a.t === 'elson')) return [3, 31];
                            yan();
                            cal('el');
                            if (a.mars)
                                setTimeout(function () { return T.soyle(ses('mars')); }, 500);
                            return [4, perde("".concat(py(kimY(a.kim), 'd'), "<b class=\"").concat(a.mars ? 'by' : '', "\">").concat(a.mars ? 'Mars!' : "".concat(adY(a.kim), " eli ald\u0131"), "</b><span>").concat(a.mars ? adY(a.kim) + ', ' : '').concat(a.puan, " say\u0131</span><strong>").concat(a.sk[0], " \u2013 ").concat(a.sk[1], "</strong>"), 4300 * h, '', a.mars ? 30 : 0)];
                        case 30:
                            _a.sent();
                            return [2];
                        case 31:
                            if (!(a.t === 'macson')) return [3, 33];
                            i = D.sonuc ? D.sonuc.o[a.kim] : -1;
                            cal('mac');
                            return [4, perde("".concat(py(i, 'd'), "<b class=\"by\">").concat(kac(ad(i)), " kazand\u0131</b><strong>").concat(Math.max(a.sk[0], a.sk[1]), " \u2013 ").concat(Math.min(a.sk[0], a.sk[1]), "</strong>").concat(a.hukmen ? '<span>Rakibi masadan kalktı</span>' : ''), 5200 * h, 'bn', 46)];
                        case 32:
                            _a.sent();
                            _a.label = 33;
                        case 33: return [2];
                    }
                });
            });
        }
        function zarYaz(m, sag) { clearTimeout(zaT); var e = $('#tvZ'); e.innerHTML = "<b>".concat(m, "</b>"); e.className = 'gor' + (sag ? ' sag' : ''); zaT = setTimeout(function () { e.className = sag ? 'sag' : ''; }, 2600 * Math.max(.7, hz())); }
        function perdeSil() { clearTimeout(prT); var e = $('#tvP'); if (e && e.innerHTML)
            e.innerHTML = ''; }
        function perde(h_1, ms_1) {
            return __awaiter(this, arguments, void 0, function (h, ms, s, kf) {
                var k, i, e;
                if (s === void 0) { s = ''; }
                if (kf === void 0) { kf = 0; }
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            k = '';
                            for (i = 0; i < kf; i++)
                                k += "<i style=\"left:".concat((Math.random() * 100).toFixed(1), "%;background:").concat(KNF[i % 5], ";-webkit-animation-delay:").concat((Math.random() * 1.4).toFixed(2), "s;animation-delay:").concat((Math.random() * 1.4).toFixed(2), "s;animation-duration:").concat((2.4 + Math.random() * 1.8).toFixed(2), "s\"></i>");
                            perdeSil();
                            $('#tvP').innerHTML = "<div class=\"vpr ".concat(s, "\">").concat(k, "<div>").concat(h, "</div></div>");
                            return [4, uyu(ms)];
                        case 1:
                            _a.sent();
                            if (!acik)
                                return [2];
                            e = $('.vpr');
                            if (e)
                                e.className += ' git';
                            prT = setTimeout(perdeSil, 280);
                            return [2];
                    }
                });
            });
        }
        var durum = function (h) { return yaz('#tvD', h ? "<p>".concat(h, "</p>") : ''); };
        function kart(y, su) { var S = D.S, i = kimY(y), k = D.kisi[i]; return "<div class=\"vkr".concat(su ? ' su' : '', "\">").concat(py(i), "<div><b>").concat(kac(ad(i)), "</b><span>").concat(k && k.yok && !k.bot ? 'Telefonu kapalı' : "".concat(M.sayi(S.P[y]), " ad\u0131m kald\u0131"), "</span></div>").concat(D.ayar.kup && S.kup.v > 1 && S.kup.kim === y ? "<em>".concat(S.kup.v, "</em>") : '', "<strong>").concat(S.sk[y], "</strong></div>"); }
        function yan(kim) {
            var S = D.S;
            if (!S)
                return;
            boyaKoy();
            var su = function (y) { return kim !== undefined ? kim === y : S.faz === 'ilk' ? !S.ilk[y] : S.faz === 'katla' ? S.sira !== y : S.faz !== 'elson' && S.sira === y; };
            yaz('#tvB', "".concat(D.fik && D.fi < D.fik.length ? "Turnuva, ".concat(D.fi + 1, ". ma\u00E7") : "".concat(S.el, ". el"), "<small>").concat(D.fik && D.fi < D.fik.length ? "".concat(S.el, ". el, ") : '').concat(S.hedef, " say\u0131da biter</small>"));
            yaz('#tvU', kart(1, su(1)));
            yaz('#tvA', kart(0, su(0)));
            var Q = D.sira.filter(function (i) { return S.o.indexOf(i) < 0; });
            yaz('#tvQ', Q.length && !D.fik ? "<small>S\u0131rada</small>".concat(Q.slice(0, 4).map(function (i) { return py(i); }).join(''), "<b>").concat(kac(ad(Q[0])), "</b>") : '');
        }
        var sonIm = '';
        function altYazi() {
            var S = D.S, k = function (y) { return D.kisi[kimY(y)] || {}; };
            if (D.durum !== 'oyun' || !S)
                return durum('');
            var y = S.faz === 'katla' ? 1 - S.sira : S.sira, yk = k(y).yok && !k(y).bot, im = D.kn + S.faz;
            var m = '';
            if (S.faz === 'ilk') {
                var L = [0, 1].filter(function (q) { return !S.ilk[q]; });
                m = L.length > 1 ? 'Büyük atan başlar' : "".concat(adY(L[0]), " zar atacak");
            }
            else if (S.faz === 'elson')
                m = 'Sonraki el geliyor';
            else if (yk)
                m = "".concat(adY(y), " bekleniyor");
            else if (S.faz === 'zar')
                m = "".concat(adY(y), " zar atacak");
            else if (S.faz === 'katla')
                m = "".concat(adY(y), " d\u00FC\u015F\u00FCn\u00FCyor");
            else if (S.faz === 'gele')
                m = "".concat(adY(y), " oynayam\u0131yor");
            else
                m = "".concat(adY(y), " ").concat(k(y).bot ? 'düşünüyor' : 'oynuyor');
            durum(m);
            if (im !== sonIm && !k(y).bot && (S.faz === 'zar' || S.faz === 'ilk' || S.faz === 'katla'))
                cal('sira');
            sonIm = im;
        }
        var sinif = function () { kok.firstChild.className = 'tvt d-' + D.durum; };
        function koy() {
            sinif();
            var du = D.durum;
            if (du === 'oyun') {
                if (koy.du !== 'oyun')
                    perdeSil();
                koy.du = du;
                yan();
                altYazi();
                return;
            }
            var deg = koy.du !== du;
            koy.du = du;
            durum('');
            clearTimeout(prT);
            if (du === 'lobi') {
                if (deg)
                    diz();
                else
                    boyaKoy();
                var L_1 = D.sira, tr = D.ayar.tur === 't' && L_1.length > 2;
                $('#tvP').innerHTML = "<div class=\"vlb\"><h1>Tavla</h1><p>".concat(tr ? 'Turnuva, herkes herkesle' : L_1.length > 2 ? 'Kazanan masada kalır' : "".concat(D.ayar.hedef, " say\u0131da biter"), "</p><ul>").concat(L_1.map(function (i, n) { return "<li>".concat(py(i), "<b>").concat(kac(ad(i)), "</b></li>"); }).join(''), "</ul></div>");
                return;
            }
            var R = D.sonuc, bit = du === 'bitti', sm = R && R.sampiyon >= 0 && !bit ? R.sampiyon : -1, L = D.kisi.map(function (k, i) { return i; }).filter(function (i) { return !D.kisi[i].gitti; }).sort(function (a, b) { return D.kisi[b].g - D.kisi[a].g || D.kisi[b].av - D.kisi[a].av; }), sn = R && R.sonra && R.sonra[0] >= 0 && R.sonra[1] >= 0 ? R.sonra : null;
            $('#tvP').innerHTML = "<div class=\"vsn\"><h1>".concat(bit ? "Gecenin birincisi ".concat(kac(ad(L[0]))) : sm >= 0 ? "Turnuvan\u0131n birincisi ".concat(kac(ad(sm))) : R && R.o[R.kim] >= 0 ? "".concat(kac(ad(R.o[R.kim])), " kazand\u0131, ").concat(Math.max(R.sk[0], R.sk[1]), " \u2013 ").concat(Math.min(R.sk[0], R.sk[1])) : 'Maç bitti', "</h1><ol>").concat(L.slice(0, 6).map(function (i, n) { return "<li><em>".concat(n + 1, "</em>").concat(py(i), "<b>").concat(kac(ad(i)), "</b><span>").concat(D.kisi[i].mr ? "".concat(D.kisi[i].mr, " mars") : '', "</span><strong>").concat(D.kisi[i].g, " ma\u00E7</strong></li>"); }).join(''), "</ol>").concat(!bit && sn ? "<p>S\u0131rada <b>".concat(kac(ad(sn[0])), " ile ").concat(kac(ad(sn[1])), "</b></p>") : '', "</div>");
            if (bit && deg)
                cal('mac');
        }
        function sohbet(x) { var e = document.createElement('div'); e.className = 'tvB'; var m = String(x.m); e.innerHTML = "".concat(D.kisi[x.i] ? py(x.i) : '', "<b>").concat(kac(m.length > 60 ? m.slice(0, 58) + '…' : m), "</b>"); var y = $('.tvB'); if (y)
            y.parentNode.removeChild(y); kok.firstChild.appendChild(e); cal('mesaj'); setTimeout(function () { if (e.parentNode)
            e.parentNode.removeChild(e); }, 4600); }
        var bekci = setInterval(function () { if (islenen && Date.now() - islT > 30000) {
            islenen = false;
            kuy = [];
            T.tazele();
        } }, 2000);
        var sure = setInterval(function () { var S = D && D.S, e = $('#tvL'); if (!e)
            return; var t = S && D.durum === 'oyun' && S.biter && !islenen ? S.biter - simdi() : -1; e.style.width = t > 0 ? Math.min(100, t / S.sure * 100).toFixed(1) + '%' : 0; e.className = t > 0 && t < 10000 ? 'az' : ''; }, 500);
        function kapat() { acik = false; clearInterval(bekci); clearInterval(sure); clearTimeout(tikT); clearTimeout(prT); clearTimeout(zaT); g.removeEventListener('resize', boy); if (S3)
            S3.kapat(); S3 = null; kok.innerHTML = ''; }
        T.pano('');
        document.body.className = 'e-tavla';
        (function () { return __awaiter(_this, void 0, void 0, function () { var L, a, b, i, e_2; return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    L = ['gele', 'mars'];
                    for (a = 1; a < 7; a++)
                        for (b = 1; b <= a; b++)
                            L.push(a * 10 + b);
                    i = 0;
                    _a.label = 1;
                case 1:
                    if (!(i < L.length && acik)) return [3, 7];
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 6]);
                    return [4, T.sesAl(ses(L[i]))];
                case 3:
                    _a.sent();
                    return [3, 6];
                case 4:
                    e_2 = _a.sent();
                    return [4, uyu(400)];
                case 5:
                    _a.sent();
                    return [3, 6];
                case 6:
                    i++;
                    return [3, 1];
                case 7: return [2];
            }
        }); }); })();
        return { al: al, yerlestir: yerlestir, kapat: kapat, sohbet: sohbet, sonV: sonV, yer: function () { return ({ v: yer, a: 99, b: 0 }); }, olay: function (t, v) { if (t === 'ara') {
                araB = v;
                if (!islenen)
                    araOyna();
            } }, nabiz: function (y) { var f = false; D.kisi.forEach(function (k, i) { var n = y.indexOf(i) >= 0 ? 1 : 0; if (!k.bot && !!k.yok !== !!n) {
                k.yok = n;
                f = true;
            } }); if (f && !islenen && D.durum === 'oyun') {
                yan();
                altYazi();
            } }, bilgi: function () { return "tavla v".concat(D && D.v); }, _: { D: function () { return D; }, mesgul: function () { return islenen; }, S3: function () { return S3; }, yer: function () { return yer; } } };
    }
    g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { tavla: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
