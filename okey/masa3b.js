// Okey masası: taşlar, ıstakalar, çekme, atma, dağıtma. TV'de masanın tamamı, telefonda yalnız orta kısmı çizilir (o.sade).
(function (g) {
  'use strict';
  const TW = 1, TH = 1.36, TD = .34, GR = .075;
  const VS = `attribute vec3 a_p;attribute vec3 a_n;attribute vec3 a_u;uniform mat4 u_pv;uniform mat4 u_m;uniform vec3 u_goz;varying vec3 v_n;varying vec3 v_u;varying vec3 v_g;
void main(){vec4 w=u_m*vec4(a_p,1.0);v_n=(u_m*vec4(a_n,0.0)).xyz;v_u=a_u;v_g=u_goz-w.xyz;gl_Position=u_pv*w;}`;
  // u_t: 0 masa, 1 taş, 2 ıstaka, 3 gölge, 4 yer işareti
  const FS = `precision mediump float;varying vec3 v_n;varying vec3 v_u;varying vec3 v_g;uniform sampler2D u_d;uniform float u_t;uniform vec4 u_c;uniform vec4 u_y;
void main(){if(u_t>2.5){vec2 q=abs(v_u.xy)*u_y.xy-u_y.xy+vec2(u_y.z);float d=length(max(q,0.0))+min(max(q.x,q.y),0.0)-u_y.z;if(u_t<3.5){float s=1.0-smoothstep(-u_y.w,0.0,d);gl_FragColor=vec4(0.01,0.05,0.08,s*s*u_c.a);return;}
float h=1.0-smoothstep(u_y.w*0.6,u_y.w,abs(d+u_y.w)),i=d<-u_y.w?0.16:0.0;gl_FragColor=vec4(u_c.rgb,max(h,i)*u_c.a);return;}
if(u_t<0.5){gl_FragColor=vec4(texture2D(u_d,v_u.xy).rgb*u_c.rgb,1.0);return;}
vec3 n=normalize(v_n),e=normalize(v_g),L=vec3(-0.42,0.80,0.43),b=normalize(e+L);float l=max(dot(n,L),0.0),s=max(dot(n,b),0.0),fr=1.0-max(dot(n,e),0.0);
if(u_t<1.5){vec3 c=vec3(0.957,0.914,0.812);if(v_u.z>0.5)c=texture2D(u_d,u_y.xy+v_u.xy*u_y.zw).rgb;c=c*(0.46+0.60*l+0.08*n.y)+vec3(1.0,0.97,0.9)*pow(s,38.0)*0.26+vec3(0.06)*fr*fr;gl_FragColor=vec4(c*u_c.rgb,u_c.a);return;}
vec3 c=texture2D(u_d,v_u.xy).rgb;c=c*(0.40+0.68*l)*v_u.z+vec3(1.0,0.9,0.7)*pow(s,26.0)*0.14;gl_FragColor=vec4(c,1.0);}`;
  const carp = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let t = 0; for (let k = 0; k < 4; k++) t += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = t; } return o; };
  const yum = t => { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t, PI = Math.PI;
  // Kenarları yuvarlak taş; yazı yalnız üst yüzdedir
  function tasAg(D) {
    const V = [], I = [], H = [TW / 2, TD / 2, TH / 2], E = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]], adim = []; for (let i = 0; i <= D; i++) { const u = i / D * 2 - 1; adim.push(u); }
    for (const e of E) { const a = e[1] ? [1, 0, 0] : [0, 1, 0], c = [e[1] * a[2] - e[2] * a[1], e[2] * a[0] - e[0] * a[2], e[0] * a[1] - e[1] * a[0]], b = V.length / 9;
      // Köşe noktaları kenarda sıklaşır
      const nok = (u, h) => { const s = Math.sign(u), m = Math.abs(u), k = D / 2, x = Math.round(m * k); return s * (x === 0 ? 0 : x === 1 ? h - GR : h - GR + GR * Math.sin((x - 1) / (k - 1) * PI / 2)); }, ha = Math.abs(a[0]) ? H[0] : H[1], hc = Math.abs(c[0]) ? H[0] : Math.abs(c[1]) ? H[1] : H[2], he = Math.abs(e[0]) ? H[0] : Math.abs(e[1]) ? H[1] : H[2];
      for (const u of adim) for (const w of adim) { const p = [0, 1, 2].map(q => e[q] * he + a[q] * nok(u, ha) + c[q] * nok(w, hc)), m = p.map((q, i) => Math.max(-(H[i] - GR), Math.min(H[i] - GR, q))), d = p.map((q, i) => q - m[i]), l = Math.hypot(d[0], d[1], d[2]) || 1, n = d.map(q => q / l), r = m.map((q, i) => q + n[i] * GR); V.push(r[0], r[1], r[2], n[0], n[1], n[2], r[0] / TW + .5, r[2] / TH + .5, e[1] > 0 ? 1 : 0); }
      for (let i = 0; i < D; i++) for (let j = 0; j < D; j++) { const q = b + i * (D + 1) + j; I.push(q, q + 1, q + D + 1, q + 1, q + D + 2, q + D + 1); } } return { V, I };
  }
  // Istaka: iki basamaklı kesit, x boyunca uzatılır. Oyuncu +z tarafındadır
  const KES = [[1.02, 0], [1.02, .34], [.94, .42], [.80, .42], [.74, .30], [.18, .36], [.08, 1.02], [.02, 1.10], [-.10, 1.10], [-.16, .98], [-.66, 1.04], [-.74, 1.62], [-.82, 1.70], [-.98, 1.70], [-1.06, 1.62], [-1.10, 0]], IB = 8.9;
  function istAg() {
    const V = [], I = [], x = IB / 2; let u = 0; for (let i = 0; i < KES.length - 1; i++) { const a = KES[i], b = KES[i + 1], dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy), n = [0, -dz / l, dy / l], s = V.length / 9, k = y => .62 + Math.min(1, y / 1.1) * .42; for (const [X, p, w] of [[-x, a, u], [x, a, u], [x, b, u + l], [-x, b, u + l]]) V.push(X, p[1], p[0], n[0], n[1], n[2], X / 9.2 + .5, w / 4.4, k(p[1])); I.push(s, s + 1, s + 2, s, s + 2, s + 3); u += l; }
    for (const s of [1, -1]) { const b = V.length / 9; V.push(s * x, .3, 0, s, 0, 0, .1, .5, .8); for (const p of KES) V.push(s * x, p[1], p[0], s, 0, 0, .05 + p[1] * .05, .5 + p[0] * .22, .62 + Math.min(1, p[1]) * .3); for (let i = 1; i < KES.length; i++) s > 0 ? I.push(b, b + i + 1, b + i) : I.push(b, b + i, b + i + 1); } return { V, I };
  }
  const duz = (a, b, f) => ({ V: [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(([p, q]) => [p * a, 0, q * b, 0, 1, 0, ...f(p, q)]), I: [0, 2, 1, 0, 3, 2] });
  const rasl = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  // o: { sade, egim, fov, pay, doku: {masa, ist}, ses(ad, güç), yuz: kapak resmi için alttaki ıstakanın taşları }
  function kur(tuval, o) {
    const gl = tuval.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }) || tuval.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: false }); if (!gl) return null; const M = g.OKEY;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }, pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); ['a_p', 'a_n', 'a_u'].forEach((a, i) => gl.bindAttribLocation(pr, i, a)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
    const U = {}; ['u_pv', 'u_m', 'u_goz', 'u_d', 'u_t', 'u_c', 'u_y'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); }); for (let i = 0; i < 3; i++) gl.enableVertexAttribArray(i);
    const yukle = A => { const v = gl.createBuffer(), i = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(A.V), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(A.I), gl.STATIC_DRAW); return { v, i, n: A.I.length }; };
    const XM = 9.3, ZM = 8.1, AG = { tas: yukle(tasAg(o.sade ? 8 : 6)), kare: yukle(duz(1, 1, (p, q) => [p, q, 0])), ...(o.sade ? {} : { masa: yukle(duz(XM, ZM, (p, q) => [p * .5 + .5, q * .5 + .5, 1])), ist: yukle(istAg()) }) };
    const doku = (k, mip) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (!k) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([40, 112, 134])); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, k); for (const a of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, a, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (mip) { gl.generateMipmap(gl.TEXTURE_2D); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); } return t; };
    let acik = true; const DK = { tas: doku(null), masa: doku(null), ist: doku(null) }; const resim = (ad, n, m) => new Promise(r => { const im = new Image(); im.onload = () => { if (acik) { const c = document.createElement('canvas'); c.width = n; c.height = m; c.getContext('2d').drawImage(im, 0, 0, n, m); DK[ad] = doku(c, 1); iste(); } r(); }; im.onerror = () => r(); im.src = o.doku[ad]; });
    // Yazı tipi inmeden taşların yüzü çizilmez
    const yazi = async () => { try { if (document.fonts) await Promise.race([document.fonts.load('900 60px Gabarito', '1'), new Promise(r => setTimeout(r, 2500))]); } catch (e) { void e; } if (acik) { DK.tas = doku(g.OKEYT.atlas(2048, 1024), 1); iste(); } }, hazir = Promise.all([yazi(), ...(o.sade ? [] : [resim('masa', 1024, 1024), resim('ist', 1024, 256)])]);

    /* ---------- yerler: 0 altta, 1 sağda, 2 üstte, 3 solda oturur ---------- */
    // Telefonda masa yatay şerittir; eni ekrana göre açılır
    const SD = !!o.sade, ZG = SD ? 3.5 : ZM, KO = SD ? [6, 2.36] : [6.55, 5.95], TS = SD ? 1.42 : 1.5, YS = 1, DXM = SD ? -1.05 : 0; let XG = SD ? 7.1 : XM; let bak = 0; const yon = y => (y - bak + 4) % 4, ACI = [0, PI / 2, PI, -PI / 2];
    const kose = y => { const p = yon(y); return [p === 0 || p === 1 ? KO[0] : -KO[0], p === 0 || p === 3 ? KO[1] : -KO[1]]; };
    // Ortada ters duran taşlar beşer beşer; en son yığından çekilir
    const DX = 1.13 * TS * (SD ? .67 : .9), DZ = 1.5 * TS * (SD ? .67 : .9), DS = TS * (SD ? .67 : .9), DY = SD ? .45 : -1.05, desteYer = i => { const q = i / 5 | 0; return { x: DXM + (q % 5 - 2) * DX, y: TD * DS * (i % 5 + .5), z: DY + ((q / 5 | 0) - .5) * DZ, ry: (rasl(i) - .5) * .05, rx: PI, s: DS }; };
    const gosYer = () => ({ x: SD ? 2.7 : 0, y: TD * TS * 1.16 / 2, z: SD ? DY : 3.05, ry: 0, rx: 0, s: TS * 1.16 }), atYer = (y, n, t) => { const k = kose(y); return { x: k[0] + (rasl(t) - .5) * .22, y: TD * TS * (n + .5), z: k[1] + (rasl(t + 200) - .5) * .18, ry: (rasl(t + 400) - .5) * .16, rx: 0, s: TS }; };
    // Istakadaki taş: önde ve arkada sekizer yer
    const istYer = (y, i) => { const p = yon(y); if (SD) return { x: [0, XG + 1.6, 0, -XG - 1.6][p], y: .8, z: [ZG + 1.9, 0, -ZG - 1.7, 0][p], ry: 0, rx: 0, s: TS }; const on = i < 8, a = ACI[p], lx = ((i % 8) - 3.5) * 1.045, lz = on ? .36 : -.48, ly = on ? 1.02 : 1.72, c = Math.cos(a), s = Math.sin(a), mx = [0, 7.45, 0, -7.45][p], mz = [6.35, 0, -6.35, 0][p]; return { x: mx + lx * c + lz * s, y: ly, z: mz - lx * s + lz * c, ry: a, rx: 1.24, s: YS }; };
    const istak = y => { const p = yon(y); return { x: [0, 7.45, 0, -7.45][p], z: [6.35, 0, -6.35, 0][p], a: ACI[p] }; };

    /* ---------- kamera ---------- */
    let W = 2, Hh = 2, PV = null, goz = [0, 10, 10]; const eg = (o.egim || 62) * PI / 180, FV = (o.fov || 20) * PI / 180;
    function kamera() {
      const en = W / Hh, f = 1 / Math.tan(FV / 2), ile = [0, -Math.sin(eg), -Math.cos(eg)], ust = [0, Math.cos(eg), -Math.sin(eg)], KS = []; for (const x of [-XG, XG]) for (const z of [-ZG, ZG]) for (const y of SD ? [0, .5] : [-.2, .4]) KS.push([x, y, z]); if (!SD) for (const x of [-4, 4]) KS.push([x, 2.4, -7]); let u = 30, kay = 0;
      for (let n = 0; n < 60; n++) { let mx = 0, a = 9, b = -9; for (const p of KS) { const y = p[1] - Math.sin(eg) * u, zz = p[2] - Math.cos(eg) * u, zc = y * ile[1] + zz * ile[2], yc = y * ust[1] + zz * ust[2]; mx = Math.max(mx, Math.abs(p[0]) * f / en / zc); a = Math.min(a, yc * f / zc); b = Math.max(b, yc * f / zc); } const k = Math.max(mx, (b - a) / 2); u *= k / (o.pay || .985); kay = (a + b) / 2; if (Math.abs(k - (o.pay || .985)) < .0005) break; }
      goz = [0, Math.sin(eg) * u, Math.cos(eg) * u]; const z = ile.map(q => -q), N = 1, F = u + 40, P = new Float32Array([f / en, 0, 0, 0, 0, f, 0, 0, 0, kay, (F + N) / (N - F), -1, 0, 0, 2 * F * N / (N - F), 0]), V = new Float32Array([1, 0, 0, 0, 0, ust[1], z[1], 0, 0, ust[2], z[2], 0, 0, -(ust[1] * goz[1] + ust[2] * goz[2]), -(z[1] * goz[1] + z[2] * goz[2]), 1]); PV = carp(P, V); isin.a = { en, f, kay, ile, ust };
    }
    function isin(px, py, y) { const A = isin.a, nx = px / W * 2 - 1, ny = 1 - py / Hh * 2, a = nx * A.en / A.f, b = (ny + A.kay) / A.f, d = [a, A.ust[1] * b + A.ile[1], A.ust[2] * b + A.ile[2]], t = (y - goz[1]) / d[1]; return [d[0] * t, goz[2] + d[2] * t]; }
    function ekrana(x, y, z) { const m = PV, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) / 2 * W, (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) / 2 * Hh]; }

    /* ---------- masanın durumu ---------- */
    let D = { kal: 0, gos: -1, at: [[], [], [], []], an: [0, 0, 0, 0], hs: [0, 0, 0, 0], son: -1 }, IS = { yer: [], sira: -1 }; const UC = [];
    function koy(d, b) { if (b !== undefined) bak = b; AN.splice(0).forEach(a => a.bit()); UC.length = 0; D = { kal: d.kal, gos: d.gos, at: d.at.map(L => L.slice()), an: d.an.slice(), hs: d.hs.slice(), son: d.son === undefined ? -1 : d.son }; iste(); }
    const AN = []; let krNo = 0; const iste = () => { if (!krNo && acik) krNo = requestAnimationFrame(dongu); };
    function dongu(t) { krNo = 0; if (!acik) return; for (let i = AN.length - 1; i >= 0; i--) { const a = AN[i]; if (a.t0 === undefined) a.t0 = t; const u = a.ms ? Math.min(1, (t - a.t0) / a.ms) : 1; a.f(u); if (u >= 1) { const j = AN.indexOf(a); if (j >= 0) AN.splice(j, 1); a.bit(); } } ciz(); if (AN.length) iste(); }
    const canlan = (ms, f) => new Promise(bit => { AN.push({ ms, f, bit }); iste(); }), uyu = ms => new Promise(r => setTimeout(r, ms));
    // Taşı a yerinden b yerine kavisle taşır. t: taş numarası, -1 ise yüzü boştur
    async function uc(a, b, t, ms, tepe, kat) { const q = { ...a, t, kat: kat || 1 }; UC.push(q); const H = Math.max(a.y, b.y) + (tepe === undefined ? 1.5 : tepe); let dr = b.ry - a.ry; while (dr > PI) dr -= 2 * PI; while (dr < -PI) dr += 2 * PI; await canlan(ms, u => { const e = yum(u), k = 1 - Math.pow(Math.abs(2 * e - 1), 2.2); q.x = mix(a.x, b.x, e); q.z = mix(a.z, b.z, e); q.y = mix(a.y, b.y, e) + (H - Math.max(a.y, b.y)) * k; q.ry = a.ry + dr * e; q.rx = mix(a.rx, b.rx, yum((u - .15) / .7)); q.s = mix(a.s, b.s, e); }); const i = UC.indexOf(q); if (i >= 0) UC.splice(i, 1); }
    // Dağıtma: herkese üç seferde beşer taş, sonra gösterge açılır
    async function dagit(d, b, ms) {
      koy({ ...d, hs: [0, 0, 0, 0], gos: -1, at: [[], [], [], []], an: [0, 0, 0, 0], son: -1 }, b); const a = desteYer(12), L = []; a.y = 1.2; a.x = DXM; for (let n = 0; n < 12; n++) L.push((async () => { await uyu(ms * .055 * n); if (!acik) return; const y = (b + 3 + n) % 4, t = istYer(y, 3); o.ses('tas', .5); await uc({ ...a }, { ...t, rx: SD ? PI : t.rx }, -1, ms * .24, 2, 5); D.hs[y] = Math.min(d.hs[y], D.hs[y] + 5); iste(); })()); await Promise.all(L); if (!acik) return; D.hs = d.hs.slice(); await uyu(ms * .06); await gosAc(d.gos, ms * .26);
    }
    async function gosAc(t, ms) { await uc(desteYer(Math.max(0, D.kal - 1)), gosYer(), t, ms, 2.2); D.gos = t; o.ses('at', 1); iste(); }
    async function cek(y, sol, t, ms) { let a; if (sol) { const x = (y + 3) % 4, n = Math.min(3, D.an[x] - 1); a = atYer(x, Math.max(0, n), t); D.at[x].pop(); D.an[x]--; } else { D.kal = Math.max(0, D.kal - 1); a = desteYer(D.kal); } iste(); o.ses('tas', .7); const b = istYer(y, D.hs[y]); await uc(a, { ...b, rx: SD ? sol ? 0 : PI : b.rx }, sol ? t : -1, ms, SD ? .9 : 2); D.hs[y]++; iste(); }
    async function at(y, t, ms) { D.hs[y] = Math.max(0, D.hs[y] - 1); const a = istYer(y, D.hs[y]), n = Math.min(3, D.an[y]); iste(); await uc({ ...a, rx: SD ? 0 : a.rx }, atYer(y, n, t), t, ms, SD ? .9 : 1.6); if (D.at[y].length > 3) D.at[y].shift(); D.at[y].push(t); D.an[y]++; o.ses('at', 1); iste(); }
    const sonYer = () => ({ x: DXM, y: D.kal ? TD * DS * 5 + TD * TS * .7 : TD * TS * .7, z: DY, ry: .06, rx: 0, s: TS * 1.3 });
    async function bit(y, t, ms) { D.hs[y] = Math.max(0, D.hs[y] - 1); const a = istYer(y, 7); iste(); await uc({ ...a, rx: SD ? 0 : a.rx }, sonYer(), t, ms, 3); D.son = t; o.ses('bit', 1); iste(); }

    /* ---------- çizim ---------- */
    const MT = new Float32Array(16); // yer, y çevresinde ry, x çevresinde rx, ölçek
    const mat = q => { const c = Math.cos(q.ry), s = Math.sin(q.ry), d = Math.cos(q.rx), e = Math.sin(q.rx), k = q.s; MT[0] = c * k; MT[1] = 0; MT[2] = -s * k; MT[3] = 0; MT[4] = s * e * k; MT[5] = d * k; MT[6] = c * e * k; MT[7] = 0; MT[8] = s * d * k; MT[9] = -e * k; MT[10] = c * d * k; MT[11] = 0; MT[12] = q.x; MT[13] = q.y; MT[14] = q.z; MT[15] = 1; return MT; };
    let bagli = null; const bag = a => { if (bagli === a) return; bagli = a; gl.bindBuffer(gl.ARRAY_BUFFER, a.v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, a.i); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 36, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 36, 12); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 36, 24); }, bas = (a, m) => { bag(a); gl.uniformMatrix4fv(U.u_m, false, m); gl.drawElements(gl.TRIANGLES, a.n, gl.UNSIGNED_SHORT, 0); };
    const yuzu = t => { const k = t < 0 ? [13, 4] : t > 103 ? [0, 4] : [M.tas(t).n - 1, M.tas(t).c]; gl.uniform4f(U.u_y, (k[0] + .03) / 14, (k[1] + .015) / 5, .94 / 14, .97 / 5); }, tasCiz = (q, t) => { yuzu(t); bas(AG.tas, mat(q)); };
    const kare = (x, y, z, a, b, ry) => { const c = Math.cos(ry), s = Math.sin(ry); MT.fill(0); MT[0] = c * a; MT[2] = -s * a; MT[5] = 1; MT[8] = s * b; MT[10] = c * b; MT[12] = x; MT[13] = y; MT[14] = z; MT[15] = 1; return MT; };
    const golge = (x, y, z, a, b, ry, yum_, g1) => { gl.uniform4f(U.u_c, 0, 0, 0, g1); gl.uniform4f(U.u_y, a, b, Math.min(a, b) * .5, yum_); bas(AG.kare, kare(x, y, z, a, b, ry)); }, tGolge = (q, yr) => { const d = Math.max(0, q.y - TD * q.s / 2 - yr), e = .16 * q.s + d * .22; golge(q.x + .06 + d * .42, yr + .012, q.z - .05 - d * .42, TW / 2 * q.s + e, TH / 2 * q.s + e, q.ry, e * 1.9, .62 / (1 + d * .55)); };
    function ciz() {
      if (!acik || !PV || gl.isContextLost()) return; gl.viewport(0, 0, tuval.width, tuval.height); gl.clearColor(0, 0, 0, 0); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.uniformMatrix4fv(U.u_pv, false, PV); gl.uniform3fv(U.u_goz, goz);
      if (!SD) { gl.bindTexture(gl.TEXTURE_2D, DK.masa); gl.uniform1f(U.u_t, 0); gl.uniform4f(U.u_c, 1, 1, 1, 1); MT.fill(0); MT[0] = MT[5] = MT[10] = MT[15] = 1; bas(AG.masa, MT); }
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      // yer işaretleri: atılan taşların köşeleri ve dokunulacak yerler
      gl.uniform1f(U.u_t, 4); for (let y = 0; y < 4; y++) { const k = kose(y), v = IS.yer.indexOf('k' + yon(y)) >= 0, p = v ? 1 : .22; gl.uniform4f(U.u_c, v ? .94 : .75, v ? .75 : .89, v ? .24 : .95, p); const a = .78 * TS, b = .98 * TS; gl.uniform4f(U.u_y, a, b, .26, .055); bas(AG.kare, kare(k[0], .008, k[1], a, b, 0)); }
      if (IS.yer.indexOf('orta') >= 0) { gl.uniform4f(U.u_c, .94, .75, .24, 1); const a = DX * 2.5 + .34, b = DZ + .30; gl.uniform4f(U.u_y, a, b, .34, .07); bas(AG.kare, kare(DXM, .008, DY, a, b, 0)); }
      gl.uniform1f(U.u_t, 3); const yg = Math.ceil(D.kal / 5); for (let i = 0; i < yg; i++) { const q = desteYer(i * 5), n = Math.min(5, D.kal - i * 5), e = .16 + n * .05; golge(q.x + .05 + n * .05, .012, q.z - .04 - n * .05, TW / 2 * DS + e, TH / 2 * DS + e, 0, e * 1.8, .6); } if (D.gos >= 0) tGolge(gosYer(), 0);
      if (!SD) for (let y = 0; y < 4; y++) { const k = istak(y); golge(k.x + .25, .012, k.z - .18, IB / 2 + .45, 1.5, k.a, .75, .62); }
      const AT = []; for (let y = 0; y < 4; y++) { const L = D.at[y], b = Math.min(4, D.an[y]) - L.length; for (let i = Math.max(0, L.length - 4); i < L.length; i++) AT.push([atYer(y, Math.max(0, b) + i, L[i]), L[i], i]); } for (const [q, , i] of AT) if (!i) tGolge(q, 0); for (const q of UC) if (q.y < 9) tGolge(q, 0);
      gl.depthMask(true); gl.disable(gl.BLEND); if (!SD) { gl.uniform1f(U.u_t, 2); gl.bindTexture(gl.TEXTURE_2D, DK.ist); for (let y = 0; y < 4; y++) { const k = istak(y); bas(AG.ist, mat({ x: k.x, y: 0, z: k.z, ry: k.a, rx: 0, s: 1 })); } }
      gl.uniform1f(U.u_t, 1); gl.bindTexture(gl.TEXTURE_2D, DK.tas); gl.uniform4f(U.u_c, 1, 1, 1, 1); for (let i = 0; i < D.kal; i++) { tasCiz(desteYer(i), -1); } if (D.gos >= 0) tasCiz(gosYer(), D.gos); for (const [q, t] of AT) tasCiz(q, t); if (!SD) for (let y = 0; y < 4; y++) for (let i = 0; i < D.hs[y]; i++) tasCiz(istYer(y, i), o.yuz && y === bak ? o.yuz[i] : -1); if (D.son >= 0) tasCiz(sonYer(), D.son);
      for (const q of UC) { if (q.kat > 1) { const d = Math.abs(Math.cos(q.rx)), k = 1 - d; for (let i = 0; i < q.kat; i++) tasCiz({ ...q, y: q.y + i * TD * q.s * d, x: q.x + Math.cos(q.ry) * (i - 2) * 1.05 * k, z: q.z - Math.sin(q.ry) * (i - 2) * 1.05 * k }, -1); } else tasCiz(q, q.t); }
    }
    function bul(px, py) { const [x, z] = isin(px, py, .3), a = .95 * TS; for (let y = 0; y < 4; y++) { const k = kose(y); if (Math.abs(x - k[0]) < a && Math.abs(z - k[1]) < a * 1.2) return 'k' + yon(y); } if (Math.abs(x - DXM) < DX * 2.5 + .4 && Math.abs(z - DY) < DZ + .5) return 'orta'; return ''; }
    const yerE = (ad, n) => { const p = ad === 'orta' ? desteYer(n === undefined ? 12 : n) : ad === 'gos' ? gosYer() : { x: [KO[0], KO[0], -KO[0], -KO[0]][+ad[1]], y: .3, z: [KO[1], -KO[1], -KO[1], KO[1]][+ad[1]], s: TS }, [x, y] = ekrana(p.x, p.y, p.z), [x2] = ekrana(p.x + p.s / 2, p.y, p.z); return { x, y, w: (x2 - x) * 2 }; };
    function boyut(w, h, d) { W = Math.max(2, w); Hh = Math.max(2, h); if (SD) { XG = Math.max(6.9, Math.min(9, W / Hh * (ZG + .12))); KO[0] = XG - .95; } tuval.width = Math.round(W * (d || 1)); tuval.height = Math.round(Hh * (d || 1)); tuval.style.width = W + 'px'; tuval.style.height = Hh + 'px'; kamera(); iste(); }
    function kapat() { acik = false; cancelAnimationFrame(krNo); AN.length = 0; const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }
    return { hazir, boyut, koy, dagit, cek, at, bit, isaret: x => { IS = Object.assign({ yer: [] }, x); iste(); }, bul, yerE, ekrana, ciz, kapat, bak: () => bak, durum: () => D, mesgul: () => AN.length > 0 };
  }
  g.OKEY3 = { kur };
})(typeof globalThis !== 'undefined' ? globalThis : window);
