// Üretilen dosya, kaynakları tv/yap.js içinde. Elle değiştirme: node tv/yap.js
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
    var VS = "attribute vec3 a_p;attribute vec3 a_n;attribute vec2 a_u;attribute vec4 a_c;uniform mat4 u_pv;uniform mat4 u_m;uniform vec4 u_sal;varying vec3 v_n;varying vec2 v_u;varying vec4 v_c;varying vec3 v_g;uniform vec3 u_goz;\nvoid main(){vec3 p=a_p;float h=max(p.y,0.0);p.x+=u_sal.x*h*h*0.16+u_sal.z*sin(p.y*5.0+p.z*3.0+u_sal.w)*0.055*h;p.z+=u_sal.y*h*h*0.16+u_sal.z*sin(p.y*4.0+p.x*3.4+u_sal.w*1.3)*0.05*h;p.y*=1.0-u_sal.z*0.05*(1.0+sin(u_sal.w*0.7));vec4 w=u_m*vec4(p,1.0);v_n=(u_m*vec4(a_n,0.0)).xyz;v_u=a_u;v_c=a_c;v_g=u_goz-w.xyz;gl_Position=u_pv*w;}";
    var FS = "precision mediump float;varying vec3 v_n;varying vec2 v_u;varying vec4 v_c;varying vec3 v_g;uniform sampler2D u_doku;uniform float u_sf;\nvoid main(){if(v_c.a>2.5){float d=length(v_u);float s=1.0-smoothstep(0.15,1.0,d);gl_FragColor=vec4(0.0,0.0,0.0,s*s*0.62*u_sf);return;}\nvec3 n=normalize(v_n),e=normalize(v_g);float l=dot(n,vec3(-0.42,0.74,0.53));float y=clamp(l*0.5+0.5,0.0,1.0);y*=y;float r=1.0-clamp(dot(n,e),0.0,1.0);vec3 c=v_c.rgb;\nif(v_c.a<0.5){if(v_u.x>=0.0)c=texture2D(u_doku,v_u).rgb;vec3 b=normalize(e+vec3(-0.42,0.74,0.53));float s=pow(max(dot(n,b),0.0),28.0);c=c*(0.30+0.86*y)+vec3(1.0,0.93,0.78)*s*0.20;}\nelse if(v_c.a<1.5){c=c*(0.10+1.05*y)+c*r*r*1.35+vec3(0.09,0.012,0.02)*r;}\nelse{vec3 b=normalize(e+vec3(-0.42,0.74,0.53));float s=pow(max(dot(n,b),0.0),16.0);c=c*(0.26+0.9*y)+vec3(1.0,0.9,0.6)*s*0.45;}\ngl_FragColor=vec4(c,1.0);}";
    var carp = function (a, b) { var o = new Float32Array(16); for (var i = 0; i < 4; i++)
        for (var j = 0; j < 4; j++) {
            var t = 0;
            for (var k = 0; k < 4; k++)
                t += a[k * 4 + j] * b[i * 4 + k];
            o[i * 4 + j] = t;
        } return o; };
    var mix = function (a, b, t) { return a + (b - a) * t; }, yum = function (t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }, cik = function (t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return 1 - Math.pow(1 - t, 3); };
    function ag() { return { p: [], n: [], u: [], c: [], i: [] }; }
    function yuzey(A, U, W, f, c, ters) {
        var b = A.p.length / 3, P = [];
        for (var i = 0; i <= U; i++)
            for (var j = 0; j <= W; j++)
                P.push(f(i / U, j / W));
        var al = function (i, j) { return P[Math.max(0, Math.min(U, i)) * (W + 1) + ((j % W) + W) % W]; };
        for (var i = 0; i <= U; i++)
            for (var j = 0; j <= W; j++) {
                var p = P[i * (W + 1) + j], a = al(i - 1, j), z = al(i + 1, j), s = al(i, j - 1), t = al(i, j + 1), x = [z[0] - a[0], z[1] - a[1], z[2] - a[2]], y = [t[0] - s[0], t[1] - s[1], t[2] - s[2]];
                var n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
                var l = Math.hypot(n[0], n[1], n[2]) || 1, k = ters ? -1 / l : 1 / l;
                A.p.push(p[0], p[1], p[2]);
                A.n.push(n[0] * k, n[1] * k, n[2] * k);
                A.u.push(-1, -1);
                var q = c(i / U, j / W);
                A.c.push(q[0], q[1], q[2], q[3]);
            }
        for (var i = 0; i < U; i++)
            for (var j = 0; j < W; j++) {
                var a = b + i * (W + 1) + j;
                A.i.push(a, a + 1, a + W + 1, a + 1, a + W + 2, a + W + 1);
            }
    }
    var NOK = [[0, 0], [.02, .52], [.05, .82], [.11, 1.03], [.22, 1.17], [.36, 1.18], [.5, 1.06], [.62, .84], [.71, .58], [.77, .43], [.80, .40], [.835, .42], [.88, .56], [.94, .70], [1, .78]];
    var yarcap = function (h) { for (var i = 1; i < NOK.length; i++)
        if (h <= NOK[i][0]) {
            var a = NOK[i - 1], b = NOK[i], t = (h - a[0]) / (b[0] - a[0]);
            if (h < .05)
                return mix(a[1], b[1], Math.sqrt(t));
            var z = NOK[i - 2], y = NOK[i + 1] || b, m0 = (b[1] - z[1]) / (b[0] - z[0]) * (b[0] - a[0]), m1 = (y[1] - a[1]) / (y[0] - a[0] || 1) * (b[0] - a[0]), t2 = t * t, t3 = t2 * t;
            return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * b[1] + (t3 - t2) * m1;
        } return .78; };
    function torbaAg() {
        var A = ag(), BOY = 2.35, TP = 6.2832, kiv = function (h, a) { var s = Math.min(1, Math.max(0, (h - .12) / .6)), k = .025 + .16 * s * s; return 1 + k * (Math.sin(a * 11 + Math.sin(h * 7) * .8) * .55 + Math.sin(a * 7 + 1.7 + h * 3) * .35 + Math.sin(a * 17 + .6) * .22) + .03 * Math.sin(a * 3 + h * 9); }, K = [.50, .032, .085, 1], K2 = [.12, .008, .02, 1];
        var dis = function (h, a) { var r = yarcap(h) * kiv(h, a), sr = h > .94 ? Math.sin(a * 9) * .045 : 0; return [Math.cos(a) * r, h * BOY + sr, Math.sin(a) * r * .94]; };
        yuzey(A, 54, 88, function (u, v) { return dis(u, v * TP); }, function () { return K; }, false);
        yuzey(A, 10, 88, function (u, v) { var q = dis(1 - u * .2, v * TP), k = 1 - .10 * Math.min(1, u * 3); return [q[0] * k, q[1] - .01, q[2] * k]; }, function (u) { return u < .15 ? [.4, .03, .07, 1] : K2; }, true);
        var ip = [.80, .55, .16, 2];
        var _loop_1 = function (n) {
            yuzey(A, 66, 10, function (u, v) { var a = u * TP, b = v * TP, R = .46 * (1 + .03 * Math.sin(a * 11)), r = .055 * (1 + .18 * Math.sin(a * 40 + b * 2)); return [Math.cos(a) * (R + Math.cos(b) * r), .775 * BOY + n * .085 + Math.sin(b) * r, Math.sin(a) * (R + Math.cos(b) * r)]; }, function () { return ip; }, true);
        };
        for (var n = 0; n < 2; n++) {
            _loop_1(n);
        }
        var _loop_2 = function (n) {
            var x0 = n ? .16 : -.10, x1 = n ? .44 : -.36, y1 = n ? .84 : .98;
            yuzey(A, 16, 10, function (u, v) { var b = v * TP, x = mix(x0, x1, u) + Math.sin(u * 3.1) * (n ? .1 : -.08), y = mix(.79 * BOY, y1, u), z = .47 + Math.sin(u * 1.57) * .66, r = .042; return [x + Math.cos(b) * r, y, z + Math.sin(b) * r]; }, function () { return ip; }, true);
            yuzey(A, 10, 14, function (u, v) { var b = v * TP, r = [.05, .10, .12, .085, .10, .115, .13, .14, .145, .15, .155][Math.round(u * 10)] * (1 + (u > .35 ? .12 * Math.sin(b * 7) : 0)); return [x1 + Math.cos(b) * r, y1 + .05 - u * .42, .47 + .69 + .02 * u + Math.sin(b) * r]; }, function () { return ip; }, true);
        };
        for (var n = 0; n < 2; n++) {
            _loop_2(n);
        }
        return A;
    }
    function tasAg() {
        var e_1, _a;
        var A = ag(), TP = 6.2832, W = 56, HL = .20, y = function (R, z, nz, nr, uv) { var b = A.p.length / 3; for (var j = 0; j <= W; j++) {
            var a_1 = j / W * TP;
            A.p.push(Math.cos(a_1) * R, Math.sin(a_1) * R, z);
            A.n.push(Math.cos(a_1) * nr, Math.sin(a_1) * nr, nz);
            uv ? A.u.push(.5 + Math.cos(a_1) * R / .5 * .5 * uv, .5 - Math.sin(a_1) * R / .5 * .5) : A.u.push(-1, -1);
            var k = .92 + .08 * Math.sin(a_1 * 23);
            A.c.push(.72 * k, .50 * k, .28 * k, 0);
        } return b; }, bag = function (a, b) { for (var j = 0; j < W; j++)
            A.i.push(a + j, a + j + 1, b + j, a + j + 1, b + j + 1, b + j); };
        try {
            for (var _b = __values([1, -1]), _c = _b.next(); !_c.done; _c = _b.next()) {
                var s = _c.value;
                var o = A.p.length / 3;
                A.p.push(0, 0, HL * s);
                A.n.push(0, 0, s);
                A.u.push(.5, .5);
                A.c.push(1, 1, 1, 0);
                var d = y(.45, HL * s, s, 0, s), d2 = y(.45, HL * s, .92 * s, .39, s), e = y(.5, (HL - .05) * s, .3 * s, .95, 0);
                for (var j = 0; j < W; j++)
                    A.i.push(o, d + j, d + j + 1);
                bag(d2, e);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
        var a = y(.5, HL - .05, 0, 1, 0), b = y(.505, 0, 0, 1, 0), c = y(.5, .05 - HL, 0, 1, 0);
        bag(a, b);
        bag(b, c);
        return A;
    }
    var golgeAg = function () { return ({ p: [-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], n: [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], u: [-1, -1, 1, -1, 1, 1, -1, 1], c: [0, 0, 0, 3, 0, 0, 0, 3, 0, 0, 0, 3, 0, 0, 0, 3], i: [0, 1, 2, 0, 2, 3] }); };
    var CIZGILI = [6, 9, 18, 81, 19, 61, 66, 68, 86, 89];
    function yuz(c, no) {
        var x = c.getContext('2d'), S = c.width, m = S / 2, t = x.createRadialGradient(m * .8, m * .7, S * .05, m, m, S * .56);
        t.addColorStop(0, '#E9CD98');
        t.addColorStop(.7, '#D8B277');
        t.addColorStop(1, '#B98A4C');
        x.fillStyle = t;
        x.fillRect(0, 0, S, S);
        x.lineWidth = S * .006;
        for (var i = 0; i < 26; i++) {
            x.strokeStyle = "rgba(116,72,28,".concat(.07 + (i * 37 % 10) / 90, ")");
            x.beginPath();
            var y0 = S * (i / 25);
            x.moveTo(0, y0);
            x.bezierCurveTo(S * .3, y0 + Math.sin(i * 1.7) * S * .03, S * .6, y0 - Math.cos(i * 2.3) * S * .035, S, y0 + Math.sin(i) * S * .02);
            x.stroke();
        }
        x.lineWidth = S * .022;
        x.strokeStyle = 'rgba(255,240,205,.55)';
        x.beginPath();
        x.arc(m, m + S * .006, S * .405, 0, 6.3);
        x.stroke();
        x.strokeStyle = '#8E1B22';
        x.beginPath();
        x.arc(m, m, S * .405, 0, 6.3);
        x.stroke();
        if (!no)
            return;
        x.textAlign = 'center';
        x.textBaseline = 'alphabetic';
        x.font = "900 ".concat(S * (no > 9 ? .52 : .60), "px Gabarito,Roboto,sans-serif");
        var b = m + S * (no > 9 ? .185 : .21);
        x.fillStyle = 'rgba(255,241,208,.7)';
        x.fillText(no, m, b + S * .010);
        x.fillStyle = '#1D1712';
        x.fillText(no, m, b);
        if (CIZGILI.indexOf(no) >= 0) {
            x.fillRect(m - S * .15, b + S * .035, S * .30, S * .022);
        }
    }
    function kur(tuval, o) {
        var gl = tuval.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }) || tuval.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: false });
        if (!gl)
            return null;
        var sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS))
            throw new Error(gl.getShaderInfoLog(x)); return x; }, pr = gl.createProgram();
        gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
        gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
        gl.linkProgram(pr);
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS))
            throw new Error(gl.getProgramInfoLog(pr));
        gl.useProgram(pr);
        var U = {};
        ['pv', 'm', 'sal', 'goz', 'doku', 'sf'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, 'u_' + k); });
        var YER = ['p', 'n', 'u', 'c'].map(function (k) { return gl.getAttribLocation(pr, 'a_' + k); }), EN = [3, 3, 2, 4];
        var yukle = function (A) { var t = [A.p, A.n, A.u, A.c].map(function (d) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; }), i = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(A.i), gl.STATIC_DRAW); return { t: t, i: i, n: A.i.length }; };
        var TOR = yukle(torbaAg()), TAS = yukle(tasAg()), GOL = yukle(golgeAg()), DS = 256, dc = document.createElement('canvas');
        dc.width = dc.height = DS;
        var tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        var texNo = -1;
        var doku = function (no) { if (texNo === no)
            return; texNo = no; yuz(dc, no); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, dc); gl.generateMipmap(gl.TEXTURE_2D); };
        doku(0);
        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.clearColor(0, 0, 0, 0);
        var A_ = Object.assign({ torba: [0, 0, 1], hedef: [0, 1.5, 4.6], fov: 30, bak: 1.25 }, o || {}), PV = null;
        var GOZ = [0, 2.7, 11];
        var sal = [0, 0], salH = [0, 0], cal = 0, calH = 0, faz = 0, tas = null, giden = null, dongu = 0, son = 0, bitti = false, ozel = null;
        var ses = (o && o.ses) || (function () { });
        function boyut(w, h, d) { tuval.width = Math.max(2, Math.round(w * d)); tuval.height = Math.max(2, Math.round(h * d)); tuval.style.width = w + 'px'; tuval.style.height = h + 'px'; gl.viewport(0, 0, tuval.width, tuval.height); kamera(); ciz(); }
        function kamera() { var as = tuval.width / tuval.height, f = 1 / Math.tan(A_.fov * Math.PI / 360) * Math.min(1, as * (A_.dar || 1)), n = 1, z = 40, P = new Float32Array([f / as, 0, 0, 0, 0, f, 0, 0, 0, 0, (z + n) / (n - z), -1, 0, 0, 2 * z * n / (n - z), 0]), dy = A_.bak - GOZ[1], l = Math.hypot(dy, GOZ[2]), c = GOZ[2] / l, s = dy / l; PV = carp(P, new Float32Array([1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, -(GOZ[1] * c + GOZ[2] * s), -(-GOZ[1] * s + GOZ[2] * c), 1])); }
        var mat = function (x, y, z, b, ry, rx) { var c = Math.cos(ry), s = Math.sin(ry), d = Math.cos(rx), e = Math.sin(rx); return new Float32Array([c * b, 0, -s * b, 0, s * e * b, d * b, c * e * b, 0, s * d * b, -e * b, c * d * b, 0, x, y, z, 1]); };
        function nes(N, m, S) { gl.uniformMatrix4fv(U.m, false, m); gl.uniform4f(U.sal, S[0], S[1], S[2], S[3]); N.t.forEach(function (b, i) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(YER[i]); gl.vertexAttribPointer(YER[i], EN[i], gl.FLOAT, false, 0, 0); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, N.i); gl.drawElements(gl.TRIANGLES, N.n, gl.UNSIGNED_SHORT, 0); }
        function tasYer(k, t) { var T = A_.torba, H = A_.hedef, a = cik((t - .26) / .26), b = yum((t - .46) / .36), y0 = 1.35 * T[2], y1 = 3.0 * T[2]; return { x: mix(T[0], H[0], b), y: mix(mix(y0, y1, a), H[1], b) + Math.sin(b * 3.14) * .35, z: mix(T[1], H[2], b), b: mix(.62 * T[2], A_.hb || 1.5, b), ry: (1 - cik((t - .26) / .66)) * 15.7, rx: (1 - cik((t - .26) / .60)) * 4 }; }
        function ciz() {
            if (!PV || bitti)
                return;
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            gl.uniformMatrix4fv(U.pv, false, PV);
            gl.uniform3f(U.goz, GOZ[0], GOZ[1], GOZ[2]);
            gl.uniform1i(U.doku, 0);
            var T = A_.torba, SO = [0, 0, 0, 0];
            if (!A_.torbasiz) {
                gl.depthMask(false);
                gl.uniform1f(U.sf, 1);
                nes(GOL, new Float32Array([1.95 * T[2], 0, 0, 0, 0, 1, 0, 0, 0, 0, 1.15 * T[2], 0, T[0] + .28 * T[2], .0, T[1] - .1, 1]), SO);
                gl.depthMask(true);
                nes(TOR, mat(T[0], 0, T[1], T[2], .3, 0), [sal[0], sal[1], cal, faz]);
            }
            if (tas) {
                var q = ozel || tasYer(tas, tas.u);
                if (q.b > .01)
                    nes(TAS, mat(q.x, q.y, q.z, q.b, q.ry, q.rx), SO);
            }
        }
        function kare(t) {
            dongu = 0;
            if (bitti)
                return;
            var dt = Math.min(.05, (t - son) / 1000 || .016);
            son = t;
            faz += dt * 26;
            var y = 1 - Math.exp(-dt / .09);
            sal = sal.map(function (x, i) { return x + (salH[i] - x) * y; });
            cal += (calH - cal) * y;
            var surer = Math.abs(cal - calH) > .004 || cal > .01 || Math.abs(sal[0] - salH[0]) + Math.abs(sal[1] - salH[1]) > .004;
            if (giden) {
                var u = giden.u = Math.min(1, giden.u + dt / .26), q = tasYer(tas, 1), k = yum(u);
                ozel = { x: mix(q.x, A_.cikis ? A_.cikis[0] : q.x, k), y: mix(q.y, A_.cikis ? A_.cikis[1] : 5, k), z: q.z, b: q.b * (1 - k), ry: k * 2, rx: 0 };
                surer = true;
                if (u >= 1) {
                    giden.r();
                }
            }
            else if (tas && tas.u < 1) {
                surer = true;
                var e = tas.u;
                tas.u = Math.min(1, tas.u + dt * 1000 / tas.ms);
                var u = tas.u;
                calH = u < .30 ? 1 : 0;
                salH = u < .30 ? [Math.sin(u * 62) * .38, Math.cos(u * 47) * .24] : [0, 0];
                if (u < .3 && Math.floor(u * 40) !== Math.floor(e * 40))
                    ses('hisir');
                if (e < .27 && u >= .27)
                    ses('cik');
                if (e < .80 && u >= .80)
                    ses('tas');
                if (u >= 1) {
                    var r = tas.r;
                    tas.r = null;
                    if (r)
                        r();
                }
            }
            ciz();
            if (surer)
                dongu = requestAnimationFrame(kare);
        }
        var basla = function () { if (!dongu && !bitti) {
            son = performance.now();
            dongu = requestAnimationFrame(kare);
        } };
        var gonder = function () { return new Promise(function (r) { if (!tas || tas.u < 1) {
            tas = null;
            ozel = null;
            giden = null;
            r();
            return;
        } giden = { u: 0, r: function () { giden = null; ozel = null; tas = null; r(); } }; basla(); }); };
        return {
            boyut: boyut,
            ciz: ciz,
            yuz: yuz,
            cek: function (no, ms) {
                return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4, gonder()];
                        case 1:
                            _a.sent();
                            if (bitti)
                                return [2];
                            doku(no);
                            return [4, new Promise(function (r) { tas = { u: 0, ms: ms, r: r }; basla(); })];
                        case 2:
                            _a.sent();
                            return [2];
                    }
                }); });
            },
            gonder: function () { return gonder().then(ciz); },
            goster: function (no) { doku(no); giden = null; ozel = null; tas = { u: 1, ms: 1 }; ciz(); },
            bos: function () { tas = giden = ozel = null; ciz(); },
            karistir: function (x, y, s) { salH = [x, y]; calH = s; basla(); },
            ayar: function (x) { A_ = Object.assign(A_, x); kamera(); ciz(); },
            kapat: function () { bitti = true; cancelAnimationFrame(dongu); var e = gl.getExtension('WEBGL_lose_context'); if (e)
                e.loseContext(); }
        };
    }
    g.TORBA3 = { kur: kur, yuz: yuz };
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
    var RENK = ['#C8372F', '#2F6FD0', '#23894A', '#8E4CC0', '#DB7A14', '#11939B', '#B52F78', '#6A7F1C', '#4B4FC4', '#A3562A', '#2E8F78', '#5E6B7D'], AD = { 1: '1. çinko', 2: '2. çinko', 3: 'Tombala' }, HIZ = { y: 1.2, n: 1, h: .62 }, KNF = ['#E2AE35', '#C8372F', '#EADFC6', '#2FA06A', '#3D7DE6'];
    var kac = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); }, tl = function (n) { return (n < 0 ? '−' : '') + '₺' + String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, '.'); }, uyu = function (ms) { return new Promise(function (r) { return setTimeout(r, ms); }); };
    var unlu = function (a) { var L = a.toLowerCase().split('').filter(function (c) { return 'aıoueiöü'.indexOf(c) >= 0; }); return L[L.length - 1] || 'e'; }, nde = function (a) { return '’' + ('fstkçşhp'.indexOf(a.slice(-1).toLowerCase()) >= 0 ? 't' : 'd') + ('aıou'.indexOf(unlu(a)) >= 0 ? 'a' : 'e'); }, nin = function (a) { return '’' + ('aıoueiöü'.indexOf(a.slice(-1).toLowerCase()) >= 0 ? 'n' : '') + ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' })[unlu(a)] + 'n'; };
    function kur(T) {
        var _this = this;
        var kok = T.sahne, $ = function (s) { return kok.querySelector(s); };
        var D = null, G = null, S3 = null, acik = true, kuy = [], islenen = false, islT = 0, tikT = 0, gez = 0, sus = false, yer = 0, karT = 0, sesT = 0;
        var nota = T.nota, gur = T.gur, ses = function (k) { return 'tombala/ses/' + k + '.mp3'; };
        var SES = { hisir: function () { return gur(0, .4, 2600 + Math.random() * 1500, .07, .7); }, cik: function () { gur(0, .9, 900, .06); nota(.02, 520, .18, .08, 'triangle', 780); }, tas: function () { gur(0, 1.8, 620, .06); gur(.004, .7, 2100, .05); nota(.02, 392, .5, .07); }, sira: function () { nota(0, 660, .25, .1); nota(.12, 880, .4, .1); }, gerilim: function () { nota(0, 220, .5, .08); nota(.28, 233, .7, .08); }, cinko: function () { [659, 784, 988, 1318].forEach(function (f, i) { return nota(i * .11, f, .55, .14); }); for (var i = 0; i < 14; i++)
                gur(.4 + i * .09 + Math.random() * .05, .5, 1500 + Math.random() * 900, .05); }, tombala: function () { [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) { return nota(i * .15, f, .8, .15); }); [523, 659, 784].forEach(function (f) { return nota(1.15, f, 1.6, .08); }); for (var i = 0; i < 44; i++)
                gur(.7 + i * .075 + Math.random() * .05, .55, 1400 + Math.random() * 1100, .05); }, ac: function () { gur(0, .6, 2400, .14, .6); nota(.1, 587, .3, .1); nota(.22, 880, .5, .1); }, yanlis: function () { nota(0, 294, .2, .1); nota(.17, 220, .4, .1); }, mesaj: function () { return nota(0, 1046, .12, .05); } }, cal0 = function (k) { if (sus && k !== 'sira')
            return; try {
            SES[k]();
        }
        catch (e) {
            void e;
        } };
        var soyNo = 0, soyT = 0;
        var cal = function (k) { cal0(k); if (k === 'tas' && soyNo && !sus) {
            var n_1 = soyNo;
            soyNo = 0;
            setTimeout(function () { return T.soyle(ses(n_1)); }, 160);
            clearTimeout(soyT);
            if (D.ayar.hiz === 'y')
                soyT = setTimeout(function () { if (acik)
                    T.soyle(ses(n_1)); }, 2100);
        } };
        var simdi = T.simdi, ad = function (i) { return D.kisi[i] ? D.kisi[i].ad.replace('Bilgisayar ', '') : ''; }, py = function (i, s) {
            if (s === void 0) { s = ''; }
            return "<span class=\"py ".concat(s, "\" style=\"background:").concat(RENK[D.kisi[i].renk % 12], "\">").concat(g.piyonResim(D.kisi[i].piyon), "</span>");
        }, hz = function () { return (HIZ[D.ayar.hiz] || 1) * (kuy.length > 2 ? .3 : 1); }, yaz = function (s, h) { var e = $(s); if (e && e.getAttribute('data-h') !== h) {
            e.setAttribute('data-h', h);
            e.innerHTML = h;
        } };
        kok.innerHTML = '<div class="tbt"><div id="tbC"></div><div id="tbU"></div><div id="tbSn"></div><div id="tbD"></div><div id="tbR"></div><div id="tbL"></div><div id="tbP"></div></div>';
        var tuval = document.createElement('canvas');
        $('#tbC').appendChild(tuval);
        try {
            S3 = g.TORBA3.kur(tuval, { torba: [-2.02, 0, 1.25], hedef: [1.42, 1.72, 3.4], hb: 1.86, bak: 1.55, dar: .92, ses: cal });
        }
        catch (e) {
            console.warn('torba', e);
            S3 = null;
        }
        var boy = function () { if (!S3)
            return; var e = $('#tbC'); S3.boyut(e.clientWidth, e.clientHeight, Math.min(1.25, g.devicePixelRatio || 1)); };
        boy();
        g.addEventListener('resize', boy);
        tuval.addEventListener('webglcontextlost', function () { if (acik)
            setTimeout(function () { return location.reload(); }, 800); });
        var R = '<table>';
        for (var y = 0; y < 9; y++) {
            R += '<tr>';
            for (var x = 1; x <= 10; x++)
                R += "<td data-n=\"".concat(y * 10 + x, "\">").concat(y * 10 + x, "</td>");
            R += '</tr>';
        }
        $('#tbR').innerHTML = R + '</table>';
        var HUC = {};
        Array.prototype.forEach.call(kok.querySelectorAll('td'), function (e) { HUC[e.getAttribute('data-n')] = e; });
        var bildir = T.bildir, sonV = function () { return kuy.length ? kuy[kuy.length - 1].v : D.v; };
        function al(v) { if (v.v <= sonV())
            return; if (v.kisi.length < D.kisi.length)
            return void T.tazele(); kuy.push(v); isle(); }
        function yerlestir(c) { D = c; kuy = []; G = c.S ? c.S.cikan.length : 0; perdeSil(); koy(); yer = c.v; bildir(); tik(); }
        function tik() {
            var _this = this;
            clearTimeout(tikT);
            if (D.durum !== 'oyun' || !D.uyan)
                return;
            var v = D.v;
            tikT = setTimeout(function () { return __awaiter(_this, void 0, void 0, function () { var c; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, T.iste({ is: 'tik', oyun: 'tombala', izle: T.izle() })];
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
        function isle() {
            return __awaiter(this, void 0, void 0, function () {
                var v, once, i, e_1;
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
                            v = kuy.shift(), once = D;
                            D = v;
                            if (once.el !== v.el || !v.S)
                                G = 0;
                            perdeSil();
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
                            G = v.S ? v.S.cikan.length : 0;
                            yer = v.v;
                            bildir();
                            koy(once);
                            tik();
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
        function oynat(a) {
            return __awaiter(this, void 0, void 0, function () {
                var t;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!(a.t === 'bas')) return [3, 2];
                            koy();
                            if (S3)
                                S3.bos();
                            cal('ac');
                            return [4, perde("<b>".concat(a.el, ". el</b><span>Ortada ").concat(tl(a.pot), " var</span>"), 2900 * hz())];
                        case 1:
                            _a.sent();
                            return [2];
                        case 2:
                            if (!(a.t === 'tas')) return [3, 8];
                            ust();
                            soyNo = a.no;
                            durum(a.kim < 0 ? '' : "".concat(py(a.kim), "<b>").concat(kac(ad(a.kim)), " \u00E7ekiyor</b>"));
                            clearTimeout(karT);
                            if (!S3) return [3, 4];
                            S3.karistir(0, 0, 0);
                            return [4, S3.cek(a.no, 3300 * hz())];
                        case 3:
                            _a.sent();
                            return [3, 6];
                        case 4:
                            $('#tbC').innerHTML = "<div class=\"buy\">".concat(a.no, "</div>");
                            cal('tas');
                            return [4, uyu(900)];
                        case 5:
                            _a.sent();
                            _a.label = 6;
                        case 6:
                            G = a.n;
                            tablo();
                            son();
                            return [4, uyu(200 * hz())];
                        case 7:
                            _a.sent();
                            return [2];
                        case 8:
                            if (!(a.t === 'yanlis')) return [3, 10];
                            cal('yanlis');
                            durum("".concat(py(a.kim), "<b>").concat(kac(ad(a.kim)), " erken ba\u011F\u0131rd\u0131</b>"));
                            return [4, uyu(1300 * hz())];
                        case 9:
                            _a.sent();
                            return [2];
                        case 10:
                            if (!(a.t === 'cinko' || a.t === 'tombala')) return [3, 12];
                            t = a.t === 'tombala';
                            clearTimeout(soyT);
                            T.soyle(ses('c' + a.a));
                            setTimeout(function () { return cal(a.t); }, 950);
                            ust();
                            return [4, perde("<div class=\"kz\">".concat(a.kim.slice(0, 5).map(function (i) { return py(i, 'd'); }).join(''), "</div><b class=\"").concat(t ? 'by' : '', "\">").concat(t ? 'Tombala!' : AD[a.a] + '!', "</b><span class=\"kA\">").concat(kac(a.kim.map(ad).join(', ')), "</span><strong>").concat(a.kim.length > 1 ? 'Kişi başı ' : '').concat(tl(a.pay), "</strong>"), (t ? 7600 : 4600) * hz(), t ? 'tm' : '', t ? 44 : 20)];
                        case 11:
                            _a.sent();
                            _a.label = 12;
                        case 12: return [2];
                    }
                });
            });
        }
        var prT = null;
        function perdeSil() { clearTimeout(prT); var e = $('#tbP'); if (e.innerHTML)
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
                            $('#tbP').innerHTML = "<div class=\"prd ".concat(s, "\">").concat(k, "<div>").concat(h, "</div></div>");
                            return [4, uyu(ms)];
                        case 1:
                            _a.sent();
                            e = $('.prd');
                            if (e) {
                                e.className += ' git';
                            }
                            prT = setTimeout(perdeSil, 280);
                            return [2];
                    }
                });
            });
        }
        function ust() { var S = D.S; if (!S)
            return yaz('#tbU', ''); var A = Math.min(3, S.asama); yaz('#tbU', [1, 2, 3].map(function (a) { return "<div class=\"".concat(a < S.asama ? 'gc' : a === A ? 'su' : '', "\"><span>").concat(AD[a], "</span><b>").concat(tl(S.odul[a - 1]), "</b></div>"); }).join('')); }
        function tablo() { var S = D.S, L = S ? S.cikan.slice(0, G) : [], sn = L[L.length - 1], M = {}; L.forEach(function (x) { M[x] = 1; }); for (var i = 1; i <= 90; i++) {
            var c = i === sn ? 'sn' : M[i] ? 'v' : '';
            if (HUC[i].className !== c)
                HUC[i].className = c;
        } }
        function son() { var S = D.S, L = S ? S.cikan.slice(0, G) : []; yaz('#tbSn', L.length > 1 ? L.slice(-6, -1).reverse().map(function (x) { return "<i>".concat(x, "</i>"); }).join('') + "<span>".concat(G, ". ta\u015F</span>") : L.length ? '<span>1. taş</span>' : ''); }
        var durum = function (h) { return yaz('#tbD', h ? "<div>".concat(h, "</div>") : ''); };
        var sonBir = '';
        function kisiler() { var S = D.S, K = D.kisi.map(function (k, i) { return ({ k: k, i: i }); }).filter(function (x) { return !x.k.gitti; }), n = K.length; $('#tbL').className = n > 9 ? 'c' : n > 6 ? 'b' : ''; yaz('#tbL', K.map(function (_a) {
            var k = _a.k, i = _a.i;
            var oy = k.kart.length && S && D.durum === 'oyun', c = S && S.faz === 'cek' && S.cek === i, bir = oy && k.kal === 1;
            return "<div class=\"ks".concat(c ? ' ck' : '').concat(bir ? ' br' : '', "\">").concat(py(i), "<b>").concat(kac(ad(i)), "</b><span>").concat(k.yok && !k.bot ? 'Telefonu kapalı' : oy ? k.kal ? "".concat(k.kal, " say\u0131 kald\u0131") : 'Tamam' : tl(k.para), "</span></div>");
        }).join('')); }
        function altYazi() {
            var S = D.S;
            if (D.durum !== 'oyun' || !S)
                return durum('');
            if (S.faz === 'cek') {
                if (S.cek < 0)
                    return durum('<b class="tk">Sıradaki taş geliyor</b>');
                var k = D.kisi[S.cek];
                return durum("".concat(py(S.cek), "<b>").concat(k.yok && !k.bot ? "".concat(kac(ad(S.cek)), " bekleniyor") : "Torba ".concat(kac(ad(S.cek))).concat(nde(ad(S.cek))), "</b>"));
            }
            var B = D.kisi.map(function (k, i) { return i; }).filter(function (i) { return D.kisi[i].kart.length && !D.kisi[i].gitti && D.kisi[i].kal === 1; }), im = S.asama + '|' + B.join(',');
            if (B.length && im !== sonBir) {
                cal('gerilim');
            }
            sonBir = im;
            if (B.length)
                return durum("".concat(py(B[0]), "<b>").concat(B.length === 1 ? "".concat(kac(ad(B[0]))).concat(nin(ad(B[0])), " 1 say\u0131s\u0131 kald\u0131") : "".concat(B.length, " ki\u015Finin 1 say\u0131s\u0131 kald\u0131"), "</b>"));
            var W = D.ayar.hiz === 'y' ? D.kisi.map(function (k, i) { return i; }).filter(function (i) { var k = D.kisi[i]; return !k.bot && !k.yok && !k.gitti && k.kart.length && S.bak.indexOf(i) < 0 && !(k.oto && k.kal > 0); }) : [];
            durum(W.length ? "".concat(W.slice(0, 4).map(function (i) { return py(i); }).join(''), "<b>kart\u0131na bak\u0131yor</b>") : '');
        }
        function koy() {
            clearInterval(gez);
            sus = false;
            var du = D.durum;
            kok.firstChild.className = 'tbt d-' + du;
            if (du === 'lobi') {
                G = 0;
                ust();
                son();
                durum('');
                yaz('#tbL', '');
                var K = D.kisi;
                perdeSil();
                $('#tbP').innerHTML = "<div class=\"lb\"><h1>".concat(D.el ? "".concat(D.el + 1, ". el") : 'Tombala', "</h1><p>Telefondan kart\u0131n\u0131 se\u00E7. Kart ").concat(tl(D.ayar.fiyat), "</p><ul class=\"").concat(K.length > 6 ? 'iki' : '', "\">").concat(K.map(function (k, i) { return "<li>".concat(py(i), "<b>").concat(kac(ad(i)), "</b><span>").concat(k.n, " kart</span></li>"); }).join(''), "</ul></div>");
                sus = true;
                var at = function () { if (S3 && !islenen)
                    S3.cek(1 + Math.floor(Math.random() * 90), 3600); };
                if (S3 && !koy.lb)
                    at();
                koy.lb = 1;
                gez = setInterval(at, 7000);
                return;
            }
            if (koy.lb) {
                koy.lb = 0;
                if (S3)
                    S3.bos();
                perdeSil();
            }
            if (du === 'oyun') {
                ust();
                tablo();
                son();
                kisiler();
                altYazi();
                if (S3 && G && !islenen)
                    S3.goster(D.S.cikan[G - 1]);
                var S = D.S, y = S.faz + S.cek + '|' + D.kn;
                if (S.faz === 'cek' && koy.y !== y) {
                    if (S.cek < 0)
                        setTimeout(function () { return karistir({ x: .7, y: .3, s: .9 }); }, 60);
                    else if (!D.kisi[S.cek].bot)
                        cal('sira');
                }
                koy.y = y;
                return;
            }
            var r = D.sonuc, L = D.kisi.map(function (k, i) { return i; }).filter(function (i) { return !D.kisi[i].gitti; }).sort(function (a, b) { return D.kisi[b].para - D.kisi[a].para; }), bit = du === 'bitti';
            ust();
            tablo();
            son();
            durum('');
            yaz('#tbL', '');
            clearTimeout(prT);
            $('#tbP').innerHTML = "<div class=\"sn2\"><h1>".concat(bit ? "Gecenin birincisi ".concat(kac(ad(L[0]))) : "".concat(D.el, ". el bitti"), "</h1>").concat(!bit && r ? "<div class=\"oz2\">".concat(r.kaz.map(function (x) { return "<div class=\"".concat(x.a === 3 ? 'a3' : '', "\"><span>").concat(AD[x.a], "</span>").concat(x.kim.slice(0, 3).map(function (i) { return D.kisi[i] ? py(i) : ''; }).join(''), "<b>").concat(kac(x.kim.map(ad).join(', ')), "</b><strong>").concat(tl(x.pay), "</strong></div>"); }).join(''), "</div>") : '', "<ol class=\"").concat(L.length > 6 ? 'iki' : '', "\">").concat(L.map(function (i, n) { return "<li><em>".concat(n + 1, "</em>").concat(py(i), "<b>").concat(kac(ad(i)), "</b><strong>").concat(tl(D.kisi[i].para), "</strong></li>"); }).join(''), "</ol></div>");
            if (bit && !koy.bt)
                cal('tombala');
            koy.bt = bit;
        }
        function karistir(v) { if (!S3 || islenen || D.durum !== 'oyun' || !D.S || D.S.faz !== 'cek')
            return; var s = function (x) { return Math.max(-1, Math.min(1, +x || 0)); }; S3.karistir(s(v.x), s(v.y), Math.abs(s(v.s))); if (Date.now() - sesT > 170) {
            sesT = Date.now();
            cal('hisir');
        } clearTimeout(karT); karT = setTimeout(function () { if (S3)
            S3.karistir(0, 0, 0); }, 420); }
        function sohbet(x) { var e = document.createElement('div'); e.className = 'tbB'; var m = String(x.m); e.innerHTML = "".concat(D.kisi[x.i] ? py(x.i) : '', "<b>").concat(kac(m.length > 60 ? m.slice(0, 58) + '…' : m), "</b>"); var y = $('.tbB'); if (y)
            y.parentNode.removeChild(y); kok.firstChild.appendChild(e); cal('mesaj'); setTimeout(function () { if (e.parentNode)
            e.parentNode.removeChild(e); }, 4600); }
        var bekci = setInterval(function () { if (islenen && Date.now() - islT > 30000) {
            islenen = false;
            kuy = [];
            T.tazele();
        } }, 2000);
        function kapat() { acik = false; clearInterval(gez); clearInterval(bekci); clearTimeout(tikT); clearTimeout(karT); clearTimeout(prT); clearTimeout(soyT); g.removeEventListener('resize', boy); if (S3)
            S3.kapat(); S3 = null; kok.innerHTML = ''; }
        T.pano('');
        document.body.className = 'e-tombala';
        (function () { return __awaiter(_this, void 0, void 0, function () {
            var L, i;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        L = ['c1', 'c2', 'c3'];
                        for (i = 1; i <= 90; i++)
                            L.push(i);
                        return [4, Promise.all([0, 1, 2].map(function (n) { return __awaiter(_this, void 0, void 0, function () { var i, e_2; return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        i = n;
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
                                        i += 3;
                                        return [3, 1];
                                    case 7: return [2];
                                }
                            }); }); }))];
                    case 1:
                        _a.sent();
                        return [2];
                }
            });
        }); })();
        return { al: al, yerlestir: yerlestir, kapat: kapat, sohbet: sohbet, sonV: sonV, yer: function () { return ({ v: yer, a: 99, b: 0 }); }, olay: function (t, v) { if (t === 'kar')
                karistir(v); }, nabiz: function (y) { var f = false; D.kisi.forEach(function (k, i) { var n = y.indexOf(i) >= 0 ? 1 : 0; if (!k.bot && !!k.yok !== !!n) {
                k.yok = n;
                f = true;
            } }); if (f && !islenen && D.durum === 'oyun') {
                kisiler();
                altYazi();
            } }, _: { D: function () { return D; }, mesgul: function () { return islenen; }, G: function () { return G; }, yer: function () { return yer; } } };
    }
    g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { tombala: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
