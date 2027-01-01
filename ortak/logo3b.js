// GG Oyun logosu: iki zar yuvarlanıp yan yana durur, üst yüzlerinde birer G. Telefonda da TV kutusunda da aynı kod çizer.
(function (g) {
  'use strict';
  const VZ = `attribute vec3 aP,aN;uniform mat3 uR;uniform vec3 uT;uniform mat4 uK;varying vec3 vY,vN,vL;varying vec3 vD;
void main(){vec3 d=uR*aP+uT;vY=aP;vN=aN;vL=uR*aN;vD=d;gl_Position=uK*vec4(d,1.);}`;
  const FZ = `precision mediump float;varying vec3 vY,vN,vL,vD;uniform mat3 uG;uniform vec3 uC,uRenk,uBoya,uGolge,uZemin;uniform sampler2D uS;uniform float uIsik;
float nk(vec2 u,vec2 c,float r){return 1.-smoothstep(r-.008,r+.008,length(u-c));}
void main(){vec3 n=normalize(vL),a=abs(vY),q=vY;vec2 u=vec2(0.);float ic=0.,kat=0.;const float d=.235;
 if(a.y>a.x&&a.y>a.z&&q.y>0.){u=vec2(q.x,q.z)*.96+.5;float m=texture2D(uS,u).a;ic=smoothstep(.44,.56,m);kat=ic*(1.-smoothstep(.44,.62,texture2D(uS,u+vec2(-.020,.022)).a));}
 else if(a.z>a.x&&a.z>a.y){u=q.xy;ic=nk(u,vec2(-d,d),.088)+nk(u,vec2(d,-d),.088);if(q.z<0.)ic+=nk(u,vec2(0.),.088);}
 else{u=vec2(q.z,q.y);ic=nk(u,vec2(-d,d),.088)+nk(u,vec2(d,-d),.088)+nk(u,vec2(d,d),.088)+nk(u,vec2(-d,-d),.088);if(q.x<0.)ic+=nk(u,vec2(0.),.088);}
 ic=min(ic,1.);vec3 L=normalize(vec3(-.45,.82,.42)),v=normalize(uC-vD),h=normalize(L+v),r=reflect(-v,n);
 float df=max(dot(n,L)*.72+.28,0.),yer=.5+.5*n.y,fr=pow(1.-max(dot(n,v),0.),4.);
 float ao=smoothstep(-.1,.75,vD.y)*.34+.66;
 vec3 isik=vec3(.74,.72,.67)*df+mix(uZemin*.55,vec3(.40,.42,.46),yer);
 vec3 c=uRenk*isik*ao;c=mix(c,uBoya*(isik*.9+.06)*ao,ic);c*=1.-.45*kat;
 float gen=smoothstep(.55,.96,dot(r,normalize(vec3(-.5,.8,.36))))*.42+smoothstep(.72,.98,dot(r,normalize(vec3(.8,.45,-.3))))*.22;
 c+=(gen*.34+fr*.22)*(1.-.5*ic)+pow(max(dot(n,h),0.),70.)*.42;
 float s=dot(vD.xz,vec2(.8,.6));c+=uRenk*.55*exp(-pow((s-uIsik)*3.2,2.))*step(.2,n.y);
 gl_FragColor=vec4(pow(min(c,1.),vec3(.94)),1.);}`;
  const VY = `attribute vec3 aP;uniform mat4 uK;varying vec2 vU;void main(){vU=aP.xz;gl_Position=uK*vec4(aP,1.);}`;
  const FY = `precision mediump float;varying vec2 vU;uniform vec4 uA,uB;uniform vec3 uGolge;
float g1(vec4 z,vec2 p){vec2 m=p-z.xy-vec2(.55,-.51)*(z.w-.5)*.9;float c=cos(z.z),s=sin(z.z);m=vec2(c*m.x-s*m.y,s*m.x+c*m.y);float y=max(z.w-.5,0.),k=.10+y*.55;vec2 q=abs(m)-.40;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.1;
 float yak=(1.-smoothstep(-.10,k+.10,d))*.62/(1.+y*1.6);vec2 m2=m-vec2(.16,-.10);vec2 q2=abs(m2)-.42;float d2=length(max(q2,0.))-.1;return max(yak,(1.-smoothstep(-.15,.62+y,d2))*.34/(1.+y));}
void main(){float a=1.-(1.-g1(uA,vU))*(1.-g1(uB,vU));gl_FragColor=vec4(uGolge*a,a);}`;
  const carp = (a, b) => { const r = Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return r; };
  const donE = (x, y, z, a) => { const c = Math.cos(a), s = Math.sin(a), d = 1 - c; return [x * x * d + c, x * y * d - z * s, x * z * d + y * s, x * y * d + z * s, y * y * d + c, y * z * d - x * s, x * z * d - y * s, y * z * d + x * s, z * z * d + c]; };
  const H = .385, Y = .115; // iç küpün yarısı ve kenar yuvarlağı: kenar 1 birim
  function kup() {
    const P = [], N = [], I = [], n = 16, E = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
    for (const [a, b, c] of E) for (const s of [1, -1]) { const bas = P.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      // köşe yuvarlağına daha çok nokta düşsün
      const k = t => { const w = t / n; return w < .3 ? -.5 + w / .3 * Y : w > .7 ? .5 - (1 - w) / .3 * Y : (w - .5) / .2 * H; }, p = [0, 0, 0]; p[a] = s * .5; p[b] = k(i); p[c] = k(j);
      const m = p.map(v => Math.max(-H, Math.min(H, v))), d = p.map((v, q) => v - m[q]), L = Math.hypot(...d) || 1; for (let q = 0; q < 3; q++) { N.push(d[q] / L); P.push(m[q] + d[q] / L * Y); }
    } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = bas + i * (n + 1) + j; if (s > 0) I.push(x, x + n + 1, x + 1, x + 1, x + n + 1, x + n + 2); else I.push(x, x + 1, x + n + 1, x + 1, x + n + 2, x + n + 1); } }
    return { P: new Float32Array(P), N: new Float32Array(N), I: new Uint16Array(I) };
  }
  const renk = h => [1, 3, 5].map(i => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 1.25));
  // Harf dokusu: kalın G, yumuşak kenarlı (uzaklık yerine bulanık örtü yeter)
  function harf(gl) { const c = document.createElement('canvas'), n = c.width = c.height = 512, x = c.getContext('2d'); x.font = '900 452px Gabarito'; x.textAlign = 'center'; x.fillStyle = '#fff'; const m = x.measureText('G'), t = m.actualBoundingBoxAscent || 320, a = m.actualBoundingBoxDescent || 6; x.shadowColor = '#fff'; x.shadowBlur = 4; x.fillText('G', n / 2, n / 2 + (t - a) / 2); const d = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, d); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return d; }

  // Atış: durduğu yerden geriye doğru hesaplanır. Zar döndükçe köşesi kadar yükselir, böylece masaya hiç batmaz
  const SON = [{ x: -.60, z: .02, y: .13 }, { x: .60, z: -.05, y: -.20 }], GEL = [{ bx: -4.6, bz: 2.0, tur: 2.25, gec: 0, sur: 1250 }, { bx: 4.9, bz: 1.4, tur: 2.0, gec: 170, sur: 1290 }];
  function durus(i, t) {
    const s = SON[i], k = GEL[i], u = Math.max(0, Math.min(1, (t - k.gec) / k.sur)), e = 1 - Math.pow(1 - u, 2.3), ka = 1 - e, dx = k.bx, dz = k.bz, L = Math.hypot(dx, dz), ex = dz / L, ez = -dx / L;
    let R = donE(0, 1, 0, s.y); const a = ka * k.tur * Math.PI * 2; R = carp(donE(ex, 0, ez, a), R); const sek = [[0, .30, 1.25], [.30, .56, .52], [.56, .74, .16]]; let h = 0; for (const [b, c, y] of sek) if (u > b && u < c) { const w = (u - b) / (c - b); h = 4 * y * w * (1 - w); if (!b) h = y * (1 - w * w) * 1.1; }
    const ust = (Math.abs(R[3]) + Math.abs(R[4]) + Math.abs(R[5])) * H + Y; return { p: [s.x + dx * ka, ust + h, s.z + dz * ka], R, yon: s.y + ka * 3, u, vur: sek.map(q => q[1]) };
  }
  function kur(c, o) {
    o = Object.assign({ zar: ['#F0E6CF', '#F0E6CF'], boya: '#17233F', zemin: '#14203A', golge: '#050A16', ses: null }, o || {});
    const gl = c.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return null;
    const pr = (v, f) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }); gl.linkProgram(p); return p; }, z = pr(VZ, FZ), y = pr(VY, FY), K = kup(), tam = (v, t) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, v, gl.STATIC_DRAW); return b; }, bP = tam(K.P, gl.ARRAY_BUFFER), bN = tam(K.N, gl.ARRAY_BUFFER), bI = tam(K.I, gl.ELEMENT_ARRAY_BUFFER), bY = tam(new Float32Array([-9, 0, -7, 9, 0, -7, -9, 0, 5, 9, 0, 5]), gl.ARRAY_BUFFER), U = (p, n) => gl.getUniformLocation(p, n), dk = harf(gl); let W = 1, Hh = 1, M, kam, rf = 0, bas = 0, son = 1e9, bitir = null, kapali = false, vurdu = {};
    function boyut(w, h, d) { c.width = Math.round(w * d); c.height = Math.round(h * d); c.style.width = w + 'px'; c.style.height = h + 'px'; W = c.width; Hh = c.height; const as = W / Hh, eg = .98, uz = 7.2, f = Math.min(3.9, 3.9 * as * 1.05), b = [0, .30, 0]; kam = [b[0], b[1] + Math.sin(eg) * uz, b[2] + Math.cos(eg) * uz]; const il = [0, -Math.sin(eg), -Math.cos(eg)], yu = [0, Math.cos(eg), -Math.sin(eg)], n = .5, fa = 30, nk = -(fa + n) / (fa - n), nt = -2 * fa * n / (fa - n), d3 = v => -(v[0] * kam[0] + v[1] * kam[1] + v[2] * kam[2]), ty = d3(yu), tz = -d3(il); M = new Float32Array([f / as, 0, 0, 0, 0, yu[1] * f, -il[1] * nk, il[1], 0, yu[2] * f, -il[2] * nk, il[2], 0, ty * f, tz * nk + nt, -tz]); ciz(); }
    function ciz() {
      if (kapali || gl.isContextLost() || !M) return; gl.viewport(0, 0, W, Hh); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const D = [0, 1].map(i => durus(i, son)), us = (p, n, v) => gl.uniform3fv(U(p, n), v);
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(y); gl.uniformMatrix4fv(U(y, 'uK'), false, M); us(y, 'uGolge', renk(o.golge)); ['uA', 'uB'].forEach((n, i) => gl.uniform4f(U(y, n), D[i].p[0], D[i].p[2], D[i].yon, D[i].p[1])); gl.bindBuffer(gl.ARRAY_BUFFER, bY); const a = gl.getAttribLocation(y, 'aP'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.useProgram(z); gl.uniformMatrix4fv(U(z, 'uK'), false, M); us(z, 'uC', kam); us(z, 'uBoya', renk(o.boya)); us(z, 'uZemin', renk(o.zemin)); gl.uniform1i(U(z, 'uS'), 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, dk); gl.uniform1f(U(z, 'uIsik'), (son - 1650) / 260 - 1.6);
      [['aP', bP], ['aN', bN]].forEach(([n, b]) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); const l = gl.getAttribLocation(z, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bI);
      D.forEach((d, i) => { us(z, 'uRenk', renk(o.zar[i])); us(z, 'uT', d.p); const r = d.R; gl.uniformMatrix3fv(U(z, 'uR'), false, [r[0], r[3], r[6], r[1], r[4], r[7], r[2], r[5], r[8]]); gl.drawElements(gl.TRIANGLES, K.I.length, gl.UNSIGNED_SHORT, 0); });
      if (o.ses && son < 2000) D.forEach((d, i) => d.vur.concat(.93).forEach((v, n) => { const k = i + '-' + n; if (d.u >= v && !vurdu[k]) { vurdu[k] = 1; o.ses([.9, .55, .35, .22][n]); } }));
    }
    function kare(t) { if (kapali) return; if (!bas) bas = t; son = t - bas; ciz(); if (son < 2600) rf = requestAnimationFrame(kare); else { son = 1e9; ciz(); rf = 0; } if (son > 1480 && bitir) { const f = bitir; bitir = null; f(); } }
    return { boyut, ciz, oynat() { cancelAnimationFrame(rf); bas = 0; son = 0; vurdu = {}; return new Promise(r => { bitir = r; rf = requestAnimationFrame(kare); }); }, an(t) { son = t; ciz(); }, kapat() { kapali = true; cancelAnimationFrame(rf); const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } };
  }
  g.LOGO3 = { kur };
})(typeof globalThis !== 'undefined' ? globalThis : window);
