// Tavla sahnesi: sedef kakmalı ahşap tahta, pullar ve zarlar. Telefon ve TV aynı çizimi kullanır. Ağaç dokusu tahta-sol.webp'dir, gerisi burada kurulur.
(function (g) {
  'use strict';
  const XG = 7.05, ZG = 6.85, H = 5.7, BAR = .5, FS = .55, CY = .5, PR = .46, PK = .30, ZB = .62, YV = .115;
  const VS = `attribute vec3 a_p;attribute vec3 a_n;attribute vec4 a_u;uniform mat4 u_pv;uniform mat4 u_m;uniform vec3 u_goz;varying vec3 v_n;varying vec4 v_u;varying vec3 v_g;
void main(){vec4 w=u_m*vec4(a_p,1.0);v_n=(u_m*vec4(a_n,0.0)).xyz;v_u=a_u;v_g=u_goz-w.xyz;gl_Position=u_pv*w;}`;
  // u_t: 0 tahta, 1 pul, 2 zar, 3 gölge, 4 işaret
  const FS_ = `precision mediump float;varying vec3 v_n;varying vec4 v_u;varying vec3 v_g;uniform sampler2D u_d;uniform float u_t;uniform vec4 u_c;uniform vec3 u_c1;uniform vec3 u_c2;
void main(){if(u_t>2.5){float d=length(v_u.xy);if(u_t<3.5){float s=1.0-smoothstep(v_u.z,1.0,d);gl_FragColor=vec4(0.03,0.01,0.0,s*u_c.a);return;}
float h=smoothstep(0.70,0.78,d)*(1.0-smoothstep(0.92,1.0,d)),i=(1.0-smoothstep(0.72,0.80,d))*v_u.z;gl_FragColor=vec4(u_c.rgb,max(h,i)*u_c.a);return;}
vec3 n=normalize(v_n),e=normalize(v_g),L=vec3(-0.44,0.78,0.45),b=normalize(e+L);float l=max(dot(n,L),0.0),s=max(dot(n,b),0.0),fr=1.0-max(dot(n,e),0.0);
if(u_t<0.5){vec3 c=texture2D(u_d,v_u.xy).rgb;float p=pow(s,22.0);gl_FragColor=vec4(c*(0.42+0.74*l)*v_u.z+vec3(1.0,0.92,0.78)*p*0.10*v_u.z,1.0);return;}
if(u_t<1.5){vec3 c=mix(mix(u_c.rgb,u_c1,v_u.x),u_c2,v_u.y);float p=pow(s,40.0),y=max(dot(n,normalize(e+vec3(0.55,0.62,-0.56))),0.0);c=c*(0.36+0.72*l+0.12*n.y)*v_u.z+vec3(1.0,0.95,0.86)*(p*0.42+pow(y,24.0)*0.12)+c*fr*fr*fr*0.35+vec3(0.05)*fr*fr;gl_FragColor=vec4(c*u_c.a,1.0);return;}
vec3 c=texture2D(u_d,v_u.xy).rgb;float p=pow(s,46.0);c=c*(0.44+0.66*l+0.10*n.y)+vec3(1.0,0.97,0.9)*p*0.35;gl_FragColor=vec4(c*u_c.a,1.0);}`;
  const carp = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let t = 0; for (let k = 0; k < 4; k++) t += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = t; } return o; };
  const yum = t => { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;

  /* ---------- parçalar: her köşe [yer 3][yön 3][u 4] ---------- */
  function tahtaAg() {
    const V = [], I = []; const uv = (x, z) => [(x + XG) / (2 * XG), (z + ZG) / (2 * ZG)];
    // Dörtgen: köşeler, yön, gölge katsayısı; doku, üstten bakışla (verilen noktalardan) alınır
    const q = (A, n, k, D) => { const b = V.length / 10; A.forEach((p, i) => { const d = D ? D[i] : p, t = uv(d[0], d[2]); V.push(p[0], p[1], p[2], n[0], n[1], n[2], t[0], t[1], Array.isArray(k) ? k[i] : k, 0); }); I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    const yat = (x0, x1, z0, z1, y, k = 1) => q([[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], [0, 1, 0], k);
    const P = .05; // pah
    // Duvar: üst kenardan aşağı; (nx,nz) baktığı yön. Doku, çıtanın üstünden az içeriden alınır
    const duvar = (x0, z0, x1, z1, nx, nz, y0, y1, k0, k1) => { const D = (x, z) => [x - nx * .035, 0, z - nz * .035], a = [x0, y1, z0], b = [x1, y1, z1]; const i = [nx * P, nz * P]; q([a, b, [x1, y0, z1], [x0, y0, z0]], [nx, 0, nz], [k1, k1, k0, k0], [D(x0, z0), D(x1, z1), D(x1 + nx * .02, z1 + nz * .02), D(x0 + nx * .02, z0 + nz * .02)]); q([[x0 - i[0], y1 + P, z0 - i[1]], [x1 - i[0], y1 + P, z1 - i[1]], b, a], [nx * .707, .707, nz * .707], 1.12, [D(x0, z0), D(x1, z1), D(x1, z1), D(x0, z0)]); };
    const T = CY, t = T - P; yat(-XG + FS, -BAR, -H, H, 0); yat(BAR, XG - FS, -H, H, 0);
    // çıtaların üstü (pah kadar içeride)
    yat(-XG + P, -XG + FS - P, -ZG + P, ZG - P, T); yat(XG - FS + P, XG - P, -ZG + P, ZG - P, T); yat(-BAR + P, BAR - P, -H - P, H + P, T);
    const gx0 = -6.40, gx1 = -.70, orta = H + (ZG - H) / 2, gz = .47, gy = .10;
    for (const s of [1, -1]) { const z = (a, b) => s > 0 ? [a, b] : [-b, -a], y = (x0, x1, a, b, yy, k) => { const r = z(a, b); yat(x0, x1, r[0], r[1], yy, k); };
      y(-XG + FS - P, gx0, H + P, ZG - P, T); y(gx1, XG - FS + P, H + P, ZG - P, T); y(gx0, gx1, H + P, orta - gz, T); y(gx0, gx1, orta + gz, ZG - P, T); y(gx0, gx1, orta - gz, orta + gz, gy, .92);
      const dv = (x0, z0, x1, z1, nx, nz) => duvar(x0, z0 * s, x1, z1 * s, nx, nz * s, gy, T - P, .45, .7); dv(gx0, orta - gz, gx1, orta - gz, 0, 1); dv(gx0, orta + gz, gx1, orta + gz, 0, -1); dv(gx0, orta - gz, gx0, orta + gz, 1, 0); dv(gx1, orta - gz, gx1, orta + gz, -1, 0); }
    // alanın iç duvarları
    for (const s of [1, -1]) { duvar(s * BAR, -H, s * BAR, H, s, 0, 0, t, .5, .8); duvar(s * (XG - FS), -H, s * (XG - FS), H, -s, 0, 0, t, .5, .8); for (const r of [1, -1]) duvar(Math.min(s * BAR, s * (XG - FS)), r * H, Math.max(s * BAR, s * (XG - FS)), r * H, 0, -r, 0, t, .5, .8); }
    // dış duvarlar
    for (const s of [1, -1]) { duvar(s * XG, -ZG, s * XG, ZG, s, 0, -.75, t, .5, .9); duvar(-XG, s * ZG, XG, s * ZG, 0, s, -.75, t, .5, .9); } return { V, I };
  }
  // Pul: torna işi, ortası çukur, sedef ve halka kakmalı
  function pulAg(W) {
    const N = [[0, 0], [.40, 0], [.45, .035], [PR, .09], [PR, .20], [.447, .262], [.415, .292], [.375, PK], [.352, .290], [.335, .262], [.312, .250], [.25, .248], [.238, .262], [.205, .262], [.193, .248], [.125, .248], [.112, .262], [.06, .272], [0, .274]], m = i => { const r = N[i][0], u = i > 11 && i < 15 ? 1 : 0, o = i > 15 ? 1 : 0; return [u, o, i === 9 || i === 10 || i === 11 || i === 15 ? .78 : r > .3 && i < 3 ? .8 : 1]; };
    const V = [], I = []; for (let i = 0; i < N.length; i++) { const a = N[Math.max(0, i - 1)], b = N[Math.min(N.length - 1, i + 1)]; let nr = b[1] - a[1], ny = -(b[0] - a[0]); if (i === 0) { nr = 0; ny = -1; } if (i === N.length - 1) { nr = 0; ny = 1; } const l = Math.hypot(nr, ny) || 1, c = m(i); for (let j = 0; j <= W; j++) { const t = j / W * 6.28319, x = Math.cos(t), z = Math.sin(t); V.push(x * N[i][0], N[i][1], z * N[i][0], x * nr / l, ny / l, z * nr / l, c[0], c[1], c[2], 0); } }
    for (let i = 0; i < N.length - 1; i++) for (let j = 0; j < W; j++) { const a = i * (W + 1) + j, b = a + W + 1; I.push(a, b, a + 1, a + 1, b, b + 1); } return { V, I };
  }
  const EKS = { 1: [0, 1, 0], 6: [0, -1, 0], 3: [1, 0, 0], 4: [-1, 0, 0], 2: [0, 0, 1], 5: [0, 0, -1] };
  function zarAg(D) {
    const V = [], I = [], k = .5 - YV; for (let n = 1; n < 7; n++) { const e = EKS[n], a = e[1] ? [1, 0, 0] : [0, 1, 0], c = [e[1] * a[2] - e[2] * a[1], e[2] * a[0] - e[0] * a[2], e[0] * a[1] - e[1] * a[0]], b = V.length / 10, sx = (n - 1) % 3, sy = (n - 1) / 3 | 0; for (let i = 0; i <= D; i++) for (let j = 0; j <= D; j++) { const u = i / D * 2 - 1, w = j / D * 2 - 1, uu = Math.sign(u) * (Math.abs(u) > .74 ? .74 + (Math.abs(u) - .74) : Math.abs(u)), p = [0, 1, 2].map(q => (e[q] + a[q] * uu + c[q] * w) * .5), m = p.map(q => Math.max(-k, Math.min(k, q))), d = p.map((q, x) => q - m[x]), l = Math.hypot(d[0], d[1], d[2]) || 1, nn = d.map(q => q / l), r = m.map((q, x) => q + nn[x] * YV); V.push(r[0], r[1], r[2], nn[0], nn[1], nn[2], (sx + .5 + u * .485) / 3, (sy + .5 + w * .485) / 2, 1, 0); }
      for (let i = 0; i < D; i++) for (let j = 0; j < D; j++) { const q = b + i * (D + 1) + j; I.push(q, q + 1, q + D + 1, q + 1, q + D + 2, q + D + 1); } } return { V, I };
  }
  function zarDoku() {
    const c = document.createElement('canvas'); c.width = 384; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#F4ECD9'; x.fillRect(0, 0, 384, 256);
    const Y = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 4: [[-1, 1], [1, -1], [1, 1], [-1, -1]], 5: [[-1, 1], [1, -1], [1, 1], [-1, -1], [0, 0]], 6: [[-1, 1], [1, -1], [1, 1], [-1, -1], [-1, 0], [1, 0]] };
    for (let n = 1; n < 7; n++) { const mx = ((n - 1) % 3 + .5) * 128, my = (((n - 1) / 3 | 0) + .5) * 128; for (const [a, b] of Y[n]) { const px = mx + a * 31, py = my + b * 31, r = n === 1 ? 17 : 13.5; const q = x.createRadialGradient(px, py, r * .2, px, py, r); q.addColorStop(0, n === 1 ? '#A8231C' : '#2A1713'); q.addColorStop(.8, n === 1 ? '#7E140F' : '#160B09'); q.addColorStop(1, n === 1 ? '#9B4A3C' : '#5B463A'); x.fillStyle = q; x.beginPath(); x.arc(px, py, r, 0, 6.3); x.fill(); } } return c;
  }
  const levhaAg = (r, dolu) => ({ V: [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(([a, b]) => [a, 0, b, 0, 1, 0, a, b, r, dolu]), I: [0, 2, 1, 0, 3, 2] });
  const qm = (x, y, z, w) => [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)];
  const carp3 = (a, b) => { const r = Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return r; };
  // Gelen sayının yüzünü, yol bitince üste bakacak eksene götüren küp dönüşü
  function esle(n, h) { const a = EKS[n], c = a[0] * h[0] + a[1] * h[1] + a[2] * h[2]; if (c > .5) return [1, 0, 0, 0, 1, 0, 0, 0, 1]; if (c < -.5) { const k = Math.abs(a[1]) > .5 ? [1, 0, 0] : [0, 1, 0]; return [2 * k[0] * k[0] - 1, 0, 0, 0, 2 * k[1] * k[1] - 1, 0, 0, 0, 2 * k[2] * k[2] - 1]; } const [x, y, z] = [a[1] * h[2] - a[2] * h[1], a[2] * h[0] - a[0] * h[2], a[0] * h[1] - a[1] * h[0]]; return [x * x, x * y - z, x * z + y, x * y + z, y * y, y * z - x, x * z - y, y * z + x, z * z]; }
  let YOL = null; function yol(no, i) { if (!YOL) { const b = atob(g.TAVLA_YOL.s), u = new Uint8Array(b.length); for (let q = 0; q < b.length; q++) u[q] = b.charCodeAt(q); YOL = new Int16Array(u.buffer); } const m = g.TAVLA_YOL.m[no % g.TAVLA_YOL.m.length][i]; return { b: m[0] * 7, n: m[1], us: [0, 1, 2].map(e => m[2] >> 1 === e ? m[2] & 1 ? -1 : 1 : 0), vur: m[3] }; }

  // Pulun rengi oyuncunundur: #RRGGBB, gölgeleyiciye 0–1 arası gider
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), boya = n => { const p = g.PUL[n] || g.PUL[0]; return { n, c: rgb(p.c), r: rgb(p.h), o: rgb(p.o) }; };

  // o: { doku, egim (derece), ince (TV için az köşe), ses(ad, güç) }
  function kur(tuval, o) {
    const gl = tuval.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }) || tuval.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: false }); if (!gl) return null;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }, pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS_)); gl.bindAttribLocation(pr, 0, 'a_p'); gl.bindAttribLocation(pr, 1, 'a_n'); gl.bindAttribLocation(pr, 2, 'a_u'); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
    const U = {}; ['u_pv', 'u_m', 'u_goz', 'u_d', 'u_t', 'u_c', 'u_c1', 'u_c2'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); }); for (let i = 0; i < 3; i++) gl.enableVertexAttribArray(i);
    const yukle = A => { const v = gl.createBuffer(), i = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(A.V), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(A.I), gl.STATIC_DRAW); return { v, i, n: A.I.length }; };
    const AG = { tahta: yukle(tahtaAg()), pul: yukle(pulAg(o.ince ? 26 : 44)), zar: yukle(zarAg(o.ince ? 8 : 12)), golge: yukle(levhaAg(.25, 0)), koyuG: yukle(levhaAg(.62, 0)), halka: yukle(levhaAg(0, 0)), dolu: yukle(levhaAg(.42, 0)) };
    const doku = (k, bos) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (bos) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([104, 62, 34])); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, k); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t; };
    // Ağaç dokusu ikinin kuvveti ölçüye çizilir ki uzaktan bakınca titremesin (mipmap)
    let dT = doku(null, 1), dZ = doku(zarDoku()), hazirOl; const hazir = new Promise(r => { hazirOl = r; }); { const im = new Image(); im.onload = () => { if (!acik) return; const n = o.ince ? 1024 : 2048, c = document.createElement('canvas'); c.width = c.height = n; c.getContext('2d').drawImage(im, 0, 0, n, n); dT = doku(c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.generateMipmap(gl.TEXTURE_2D); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); iste(); hazirOl(); }; im.onerror = () => hazirOl(); im.src = o.doku; }

    /* ---------- kamera ---------- */
    let W = 2, Hh = 2, dpr = 1, PV = null, goz = [0, 10, 10], acik = true, bak = 0; const eg = (o.egim || 66) * Math.PI / 180, FV = (o.fov || 24) * Math.PI / 180;
    function kamera() {
      const en = W / Hh, f = 1 / Math.tan(FV / 2), ile = [0, -Math.sin(eg), -Math.cos(eg)], ust = [0, Math.cos(eg), -Math.sin(eg)], KS = []; for (const x of [-XG, XG]) for (const z of [-ZG, ZG]) for (const y of [-.3, .6]) KS.push([x, y, z]); let u = 20, kay = 0;
      // Tahta kutuya tam sığana kadar uzaklık ve dikey kayma ayarlanır
      for (let n = 0; n < 40; n++) { let mx = 0, a = 9, b = -9; for (const p of KS) { const r2 = [p[0], p[1] - Math.sin(eg) * u, p[2] - Math.cos(eg) * u], zc = r2[1] * ile[1] + r2[2] * ile[2], yc = r2[1] * ust[1] + r2[2] * ust[2]; mx = Math.max(mx, Math.abs(p[0]) * f / en / zc); a = Math.min(a, yc * f / zc); b = Math.max(b, yc * f / zc); } const k = Math.max(mx, (b - a) / 2); u *= k / (o.pay || .985); kay = (a + b) / 2; if (Math.abs(k - (o.pay || .985)) < .0005) break; }
      goz = [0, Math.sin(eg) * u, Math.cos(eg) * u]; const s = [1, 0, 0], z = ile.map(q => -q), N = .5, F = u + 30, P = new Float32Array([f / en, 0, 0, 0, 0, f, 0, 0, 0, kay, (F + N) / (N - F), -1, 0, 0, 2 * F * N / (N - F), 0]);
      const V = new Float32Array([s[0], ust[0], z[0], 0, s[1], ust[1], z[1], 0, s[2], ust[2], z[2], 0, 0, -(ust[1] * goz[1] + ust[2] * goz[2]), -(z[1] * goz[1] + z[2] * goz[2]), 1]); PV = carp(P, V); isin.a = { en, f, kay, ile, ust };
    }
    // Ekrandaki noktadan, masaya y yüksekliğinde değen yer
    function isin(px, py, y) { const A = isin.a, nx = px / W * 2 - 1, ny = 1 - py / Hh * 2, a = nx * A.en / A.f, b = (ny + A.kay) / A.f, d = [a, A.ust[1] * b + A.ile[1], A.ust[2] * b + A.ile[2]], t = (y - goz[1]) / d[1]; return [d[0] * t, goz[2] + d[2] * t]; }
    function ekrana(x, y, z) { const m = PV, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) / 2 * W, (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) / 2 * Hh]; }

    /* ---------- pulların yeri ---------- */
    const TAS = []; for (let k = 0; k < 2; k++) for (let i = 0; i < 15; i++) TAS.push({ k, h: 0, s: i, x: 0, y: 0, z: 0, a: 0, yr: 0 });
    // Ev ve toplama yuvası solda: 1–6 sol alt, 7–12 sağ alt, 13–18 sağ üst, 19–24 sol üst
    const hane = P => P < 7 ? [-BAR - 6.5 + P, 1] : P < 13 ? [BAR + P - 6.5, 1] : P < 19 ? [BAR + 18.5 - P, -1] : [-BAR - P + 18.5, -1], KAT = [[0, 5, 0], [5, 9, .5], [9, 12, 1], [12, 14, 1.5], [14, 15, 2]];
    function yer(k, h, s) {
      const ben = k === bak, yn = ben ? 1 : -1; if (h === 0) return { x: -(.92 + s * .366 + PK), y: .10 + PR, z: yn * (H + (ZG - H) / 2), a: 1, yr: .10 };
      const kt = KAT.findIndex(q => s < q[1]), q = KAT[kt], n = s - q[0] + q[2]; if (h === 25) { const kk = s > 3 ? s - 4 + .5 : s; return { x: 0, y: CY + (s > 3 ? PK : 0), z: yn * (.95 + kk * .93), a: 0, yr: CY }; }
      const [x, sz] = hane(ben ? h : 25 - h); return { x, y: kt * PK, z: sz * (H - .5 - n * .925), a: 0, yr: kt * PK };
    }
    const say = (k, h) => TAS.filter(t => t.k === k && t.h === h).length, ustte = (k, h) => TAS.filter(t => t.k === k && t.h === h).sort((a, b) => b.s - a.s)[0], otur = t => { Object.assign(t, yer(t.k, t.h, t.s)); t.uc = 0; };
    function koy(P, b) { if (b !== undefined) bak = b; AN.splice(0).forEach(a => a.bit()); CAN = []; for (let k = 0; k < 2; k++) { const L = TAS.filter(t => t.k === k); let n = 0; for (let h = 25; h >= 0; h--) for (let s = 0; s < P[k][h]; s++) { const t = L[n++]; if (t) { t.h = h; t.s = s; otur(t); } } } tut = null; iste(); }
    const dizilim = () => [0, 1].map(k => { const a = Array(26).fill(0); TAS.forEach(t => { if (t.k === k) a[t.h]++; }); return a; });

    /* ---------- hareketler ---------- */
    const AN = []; let kare = 0, sonT = 0; const iste = () => { if (!kare && acik) kare = requestAnimationFrame(dongu); };
    function dongu(t) { kare = 0; if (!acik) return; for (let i = AN.length - 1; i >= 0; i--) { const a = AN[i]; if (a.t0 === undefined) a.t0 = t; const u = a.ms ? Math.min(1, (t - a.t0) / a.ms) : 1; a.f(u); if (u >= 1) { const j = AN.indexOf(a); if (j >= 0) AN.splice(j, 1); a.bit(); } } sonT = t; ciz(); if (AN.length) iste(); }
    const canlan = (ms, f) => new Promise(bit => { AN.push({ ms, f, bit }); iste(); });
    // Pulu yeni yerine taşır: kalkar, kavisle gider, oturur
    function git(t, h, s, ms, ses) { const a = { x: t.x, y: t.y, z: t.z, a: t.a }; t.h = h; t.s = s; const b = yer(t.k, h, s), yol_ = Math.hypot(b.x - a.x, b.z - a.z), tepe = Math.max(a.y, b.y) + .55 + Math.min(1.3, yol_ * .14); t.uc = 1; return canlan(ms, u => { const e = yum(u), q = 1 - Math.pow(Math.abs(2 * e - 1), 2.4); t.x = mix(a.x, b.x, e); t.z = mix(a.z, b.z, e); t.y = mix(a.y, b.y, e) + (tepe - Math.max(a.y, b.y)) * q; t.a = mix(a.a, b.a, yum((u - .35) / .6)); t.yr = mix(t.yr, b.yr, e); t.uc = q; }).then(() => { otur(t); if (ses !== 0) o.ses('pul', Math.min(1, .55 + b.y)); iste(); }); }
    async function oynat(k, f, t, kir, ms) { const p = ustte(k, f); if (!p) return; const n = say(k, t), v = kir && t > 0 ? ustte(1 - k, 25 - t) : null; if (v) { const b = say(1 - k, 25); await Promise.all([git(p, t, n, ms), uyu(ms * .55).then(() => { o.ses('kir', 1); return git(v, 25, b, ms * 1.15); })]); } else await git(p, t, n, ms); }
    async function geri(k, f, t, kir, ms) { const p = ustte(k, t); if (!p) return; const L = [git(p, f, say(k, f), ms)]; if (kir && t > 0) { const v = ustte(1 - k, 25); if (v) L.push(git(v, 25 - t, 0, ms)); } await Promise.all(L); }
    const uyu = ms => new Promise(r => setTimeout(r, ms));
    // Ekrandaki hamleleri verilen listeye getirir: fazlasını geri alır, eksiğini oynar. Sahibi de izleyen de aynı yolu kullanır
    let CAN = [], canP = Promise.resolve(); const ayniH = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];
    function canli(k, L, ms) { const is_ = async () => { let n = 0; while (n < CAN.length && ayniH(CAN[n], L[n])) n++; while (CAN.length > n && acik) { const m = CAN.pop(); await geri(k, m[0], m[1], m[3], ms * .7); } for (; n < L.length && acik; n++) { CAN.push(L[n]); await oynat(k, L[n][0], L[n][1], L[n][3], ms); } }; canP = canP.then(is_, is_); return canP; }
    // Sürüklenen pul parmağı izler
    let tut = null; function tasi(k, h, px, py) { if (!tut) { const t = ustte(k, h); if (!t) return false; tut = { t }; } const t = tut.t, [x, z] = isin(px, py, 1.15); t.x = Math.max(-XG, Math.min(XG, x)); t.z = Math.max(-ZG, Math.min(ZG, z)); t.y = .95; t.a = 0; t.uc = 1; t.yr = 0; iste(); return true; }
    function birak(donsun) { if (!tut) return; const t = tut.t; tut = null; if (donsun) return git(t, t.h, t.s, 200, 0); }

    /* ---------- zarlar ---------- */
    let BOYA = [boya(0), boya(1)]; const renk = (a, b) => { if (BOYA[0].n === a && BOYA[1].n === b) return; BOYA = [boya(a), boya(b)]; iste(); };
    let ZAR = []; // { m: 9'luk dönüş, x,y,z, s: sönük }
    function zarYeri(no, i, n, k, f, tek) { const y = yol(no, i), A = YOL, c = Math.min(y.n - 1, Math.max(0, f)), a = Math.floor(c), b = Math.min(y.n - 1, a + 1), u = c - a, q = y.b + a * 7, r = y.b + b * 7, v = j => mix(A[q + j], A[r + j], u) / 1000; let s = 0, d = []; for (let j = 3; j < 7; j++) s += A[q + j] * A[r + j]; for (let j = 3; j < 7; j++) d.push(mix(A[q + j], A[r + j] * (s < 0 ? -1 : 1), u)); const l = Math.hypot(d[0], d[1], d[2], d[3]); let m = carp3(qm(d[0] / l, d[1] / l, d[2] / l, d[3] / l), esle(n, y.us)), p = [v(0), v(1), v(2)]; if (tek) { const sn = y.b + (y.n - 1) * 7; p[0] -= A[sn] / 1000; p[2] -= A[sn + 2] / 1000; } if (k !== bak) { m = carp3([-1, 0, 0, 0, 1, 0, 0, 0, -1], m); p = [-p[0], p[1], -p[2]]; } return { m, x: (k === bak ? 3.5 : -3.5) + p[0] * ZB, y: p[1] * ZB, z: p[2] * ZB, s: 0 }; }
    const KH = 40; async function zar(z, no, k, hizi) { const Y = [0, 1].map(i => yol(no, i)), n = Math.max(Y[0].n, Y[1].n), ms = n / KH * 1000 * (hizi || 1), V = Y[0].vur.concat(Y[1].vur).sort((a, b) => a[0] - b[0]); let s = 0; ZAR = []; await canlan(ms, u => { const t = u * n / KH; while (s < V.length && V[s][0] <= t) o.ses('zar', V[s++][1]); ZAR = [0, 1].map(i => zarYeri(no, i, z[i], k, t * KH)); }); }
    async function zarTek(z, no, k) { const y = yol(no, 1), n = y.n; let s = 0; ZAR = ZAR.filter(q => q.k !== undefined && q.k !== k); const L = ZAR; await canlan(n / KH * 1000, u => { const t = u * n / KH; while (s < y.vur.length && y.vur[s][0] <= t) o.ses('zar', y.vur[s++][1]); ZAR = L.concat([{ ...zarYeri(no, 1, z, k, t * KH, 1), k }]); }); }
    const zarKoy = (z, no, k) => { ZAR = [0, 1].map(i => zarYeri(no, i, z[i], k, 999)); iste(); }, zarTekKoy = (z, no, k) => { ZAR = ZAR.filter(q => q.k !== undefined && q.k !== k).concat([{ ...zarYeri(no, 1, z, k, 999, 1), k }]); iste(); }, zarSil = () => { if (ZAR.length) { ZAR = []; iste(); } }, sonuk = L => { ZAR.forEach((q, i) => { q.s = L[i] ? 1 : 0; }); iste(); };

    /* ---------- çizim ---------- */
    let IS = { sec: [], hedef: [], iz: [], tutan: null, kim: 0 }; const isaret = x => { IS = Object.assign({ sec: [], hedef: [], iz: [], tutan: null, kim: bak }, x); iste(); };
    const MT = new Float32Array(16), mat = (x, y, z, sx, sy, sz, a) => { MT.fill(0); if (a) { const c = Math.cos(a * 1.5708), s = Math.sin(a * 1.5708), m = PK / 2 * a; /* dik duran pul: ekseni x boyunca */ MT[0] = c; MT[1] = -s; MT[4] = s; MT[5] = c; MT[10] = 1; MT[12] = x - s * m; MT[13] = y; MT[14] = z; MT[15] = 1; return MT; } MT[0] = sx; MT[5] = sy; MT[10] = sz; MT[12] = x; MT[13] = y; MT[14] = z; MT[15] = 1; return MT; };
    let bagli = null; const bag = a => { if (bagli === a) return; bagli = a; gl.bindBuffer(gl.ARRAY_BUFFER, a.v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, a.i); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 40, 12); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 40, 24); }, bas = (a, m) => { bag(a); gl.uniformMatrix4fv(U.u_m, false, m); gl.drawElements(gl.TRIANGLES, a.n, gl.UNSIGNED_SHORT, 0); };
    function ciz() {
      if (!acik || !PV || gl.isContextLost()) return; gl.viewport(0, 0, tuval.width, tuval.height); gl.clearColor(0, 0, 0, 0); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.uniformMatrix4fv(U.u_pv, false, PV); gl.uniform3fv(U.u_goz, goz);
      gl.bindTexture(gl.TEXTURE_2D, dT); gl.uniform1f(U.u_t, 0); gl.uniform4f(U.u_c, 1, 1, 1, 1); bas(AG.tahta, mat(0, 0, 0, 1, 1, 1));
      // gölgeler: ışık sol önden gelir, yükselen pulun gölgesi sağa arkaya kayar ve dağılır
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniform1f(U.u_t, 3);
      const golge = (x, z, yr, yk, r, g1) => { const d = Math.max(0, yk - yr), rr = r * (1.22 + d * .22); gl.uniform4f(U.u_c, 0, 0, 0, g1 / (1 + d * .9)); bas(d > .05 ? AG.golge : AG.koyuG, mat(x + .10 + d * .56, yr + .006, z - .09 - d * .58, rr, 1, rr)); };
      for (const t of TAS) { if (t.a > .5) { gl.uniform4f(U.u_c, 0, 0, 0, .5); bas(AG.golge, mat(t.x + .05, .104, t.z, .30, 1, .5)); continue; } if (t.yr < .05 || t.uc || t.yr === CY) golge(t.x, t.z, t.uc ? yerY(t.x, t.z) : t.yr, t.y, PR, .62); }
      for (const q of ZAR) golge(q.x, q.z, yerY(q.x, q.z), q.y - ZB / 2, ZB * .62, .6);
      // işaretler
      gl.uniform1f(U.u_t, 4); const sira = (k, h) => { const p = yer(k, h, Math.max(0, say(k, h) - 1)); return p; };
      for (const h of IS.iz) { const p = yer(IS.izK, h, say(IS.izK, h)); gl.uniform4f(U.u_c, .75, .87, .95, .5); if (h) bas(AG.halka, mat(p.x, p.y + .012, p.z, .43, 1, .43)); }
      gl.depthMask(true); gl.disable(gl.BLEND); gl.uniform1f(U.u_t, 1);
      for (const t of TAS) { const c = BOYA[t.k]; gl.uniform4f(U.u_c, c.c[0], c.c[1], c.c[2], 1); gl.uniform3fv(U.u_c1, c.r); gl.uniform3fv(U.u_c2, c.o); bas(AG.pul, mat(t.x, t.y, t.z, 1, 1, 1, t.a)); }
      gl.uniform1f(U.u_t, 2); gl.bindTexture(gl.TEXTURE_2D, dZ); for (const q of ZAR) { const m = q.m, s = ZB; gl.uniform4f(U.u_c, 1, 1, 1, q.s ? .42 : 1); MT.fill(0); MT[0] = m[0] * s; MT[1] = m[3] * s; MT[2] = m[6] * s; MT[4] = m[1] * s; MT[5] = m[4] * s; MT[6] = m[7] * s; MT[8] = m[2] * s; MT[9] = m[5] * s; MT[10] = m[8] * s; MT[12] = q.x; MT[13] = q.y; MT[14] = q.z; MT[15] = 1; bas(AG.zar, MT); }
      gl.enable(gl.BLEND); gl.depthMask(false); gl.uniform1f(U.u_t, 4);
      for (const h of IS.sec) { const p = sira(IS.kim, h), s = IS.tutan === h; if (tut && s) continue; gl.uniform4f(U.u_c, 1, .80, .25, s ? 1 : .85); bas(AG.halka, mat(p.x, p.y + PK + .012, p.z, s ? .60 : .52, 1, s ? .60 : .52)); }
      for (const h of IS.hedef) { if (!h) { gl.disable(gl.DEPTH_TEST); const z = H + (ZG - H) / 2; gl.uniform4f(U.u_c, 1, .80, .25, .95); bas(AG.dolu, mat(-6.03, .55, z, .48, 1, .48)); gl.enable(gl.DEPTH_TEST); continue; } const k = IS.kim, n = say(k, h), v = say(1 - k, 25 - h) ? 1 : 0, p = yer(k, h, n); gl.uniform4f(U.u_c, v ? 1 : 1, v ? .42 : .80, v ? .30 : .25, 1); bas(AG.dolu, mat(p.x, p.y + (v ? PK : 0) + .02, p.z, .47, 1, .47)); }
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
    const yerY = (x, z) => Math.abs(x) < BAR || Math.abs(x) > XG - FS || Math.abs(z) > H ? CY + .01 : 0;
    // Dokunulan hane, bakan kişinin gözünden: 1–24, 25 kırık, 0 toplama yuvası
    function bul(px, py) { const [x, z] = isin(px, py, .15); if (z > H + .05 && x < 0) return 0; if (Math.abs(x) < BAR + .05) return 25; const c = Math.max(0, Math.min(5, Math.floor(Math.abs(x) - BAR))); if (Math.abs(x) > XG + .6) return -1; return x < 0 ? z > 0 ? 6 - c : 19 + c : z > 0 ? 7 + c : 18 - c; }
    function boyut(w, h, d) { W = Math.max(2, w); Hh = Math.max(2, h); dpr = d || 1; tuval.width = Math.round(W * dpr); tuval.height = Math.round(Hh * dpr); tuval.style.width = W + 'px'; tuval.style.height = Hh + 'px'; kamera(); iste(); }
    function kapat() { acik = false; cancelAnimationFrame(kare); AN.length = 0; const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }
    return { hazir, boyut, renk, koy, dizilim, canli, can: () => CAN.length, tasi, birak, tutuyor: () => !!tut, zar, zarTek, zarKoy, zarTekKoy, zarSil, sonuk, isaret, bul, yer, ekrana, ciz, kapat, bak: () => bak, mesgul: () => AN.length > 0, kare: () => sonT };
  }
  g.TAVLA3 = { kur };
})(typeof globalThis !== 'undefined' ? globalThis : window);
