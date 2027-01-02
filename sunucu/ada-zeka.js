// Uzak Ada'nın bilgisayar oyuncusu: nereye yerleşeceğini, ne kuracağını, takası, haydudu ve kartları seçer. Yalnız kendi elini ve herkesin gördüğünü kullanır.
(function (g) {
  'use strict';
  const M = g.ADA, AG = [1, 1, .85, 1.1, 1], RA = Math.random;
  const arz = (S, s) => { const G = M.geo(S.B.H), t = [0, 0, 0, 0, 0]; Object.keys(S.Y).forEach(v => { if (S.Y[v][0] === s) G.V[v].h.forEach(i => { const k = M.AR.indexOf(S.B.H[i][2]); if (k >= 0) t[k] += M.pip(S.B.H[i][3]) * S.Y[v][1]; }); }); return t; };
  function deger(S, s, v, az) {
    const G = M.geo(S.B.H), B = S.B, A = az || arz(S, s); let t = 0; const g2 = new Set(); G.V[v].h.forEach(i => { const h = B.H[i], k = M.AR.indexOf(h[2]), p = M.pip(h[3]); if (h[2] === 'a') { t += p * 1.25; return; } if (k < 0) return; t += p * AG[k] * (A[k] ? 1 : 1.35); g2.add(k); }); t += g2.size * .7;
    B.L.forEach(([e, q]) => { if (G.E[e].a === v || G.E[e].b === v) t += q === 5 ? 1.1 : .5 + Math.min(2.6, A[q] * .22); }); if (B.bo && S.oz2) { const a = adaNo(B, v); if (a > 1 && !(S.X[s].ad || []).includes(a)) t += 7; } return t;
  }
  const adaNo = (B, v) => { const L = M.geo(B.H).V[v].h.filter(i => M.kara(B.H[i][2])).map(i => B.bo[i]); return L.includes(1) ? 1 : Math.max(0, ...L); };
  const enIyi = (L, f) => { let b = null, p = -1e9; L.forEach(x => { const q = f(x); if (q > p) { p = q; b = x; } }); return b; };
  function kur(S, s, sev) { const L = M.geo(S.B.H).V.map((x, v) => v).filter(v => M.kurK(S, v)), A = arz(S, s), P = L.map(v => [deger(S, s, v, A) + RA() * (sev === 1 ? 6 : sev === 2 ? 1.5 : .2), v]).sort((a, b) => b[0] - a[0]); return P[0][1]; }
  // Kendi ağından yeni yerleşim yerine en kısa yol: { e: ilk kenar, t, d: uzaklık, v, p }
  function hedef(S, s, enCok) {
    const G = M.geo(S.B.H), A = arz(S, s), L = []; const ilk = []; G.E.forEach((E, e) => { [0, 1].forEach(t => { if (t && !S.B.bo) return; if (M.yolK(S, s, e, t)) ilk.push([e, t]); }); });
    ilk.forEach(([e, t]) => { const gor = new Set([e]), Q = [[e, 1]]; while (Q.length) { const [f, d] = Q.shift(); for (const v of [G.E[f].a, G.E[f].b]) { if (M.bosK(S, v) && !G.V[v].e.some(x => S.Yo[x] && S.Yo[x][0] === s)) { const p = deger(S, s, v, A); if (p > 3) L.push({ e, t, d, v, p }); } if (S.Y[v] && S.Y[v][0] !== s || d >= enCok) continue; for (const x of G.V[v].e) { if (gor.has(x) || S.Yo[x]) continue; const E = G.E[x], uy = t ? E.h.some(i => S.B.H[i][2] === 's' || S.B.H[i][2] === 'x') : E.h.some(i => M.kara(S.B.H[i][2])); if (!uy) continue; gor.add(x); Q.push([x, d + 1]); } } } });
    // Sise doğru keşif
    if (S.B.gz && S.B.gz.length) ilk.forEach(([e, t]) => { const q = [G.E[e].a, G.E[e].b].some(v => G.V[v].h.some(i => S.B.H[i][2] === 'x')); if (q) L.push({ e, t, d: 1, v: -1, p: 7.5 }); });
    return enIyi(L, x => x.p / (x.d + .9) + RA() * .05);
  }
  const eksik = (el, b) => b.reduce((t, n, i) => t + Math.max(0, n - el[i]), 0);
  function planlar(S, s, sev) {
    const X = S.X[s], G = M.geo(S.B.H), A = arz(S, s), L = [], kl = n => M.PARCA[n] - M.say(S, s, n); const yr = G.V.map((x, v) => v).filter(v => M.yerK(S, s, v)); if (yr.length && kl('yer') > 0) { const v = enIyi(yr, v => deger(S, s, v, A)); L.push({ p: 11 + deger(S, s, v, A) * .25, b: 'yer', h: { t: 'yer', v } }); }
    const ys = Object.keys(S.Y).map(Number).filter(v => S.Y[v][0] === s && S.Y[v][1] === 1); if (ys.length && kl('seh') > 0) { const f = v => G.V[v].h.reduce((t, i) => t + M.pip(S.B.H[i][3]), 0), v = enIyi(ys, f); L.push({ p: 9 + f(v) * .35, b: 'seh', h: { t: 'seh', v } }); }
    const hh = (kl('yol') > 0 || kl('gemi') > 0) && kl('yer') > 0 ? hedef(S, s, 4) : null; if (hh && kl(hh.t ? 'gemi' : 'yol') > 0 && !(yr.length > 1)) L.push({ p: 8.6 + hh.p * .2 - hh.d * 1.3, b: hh.t ? 'gemi' : 'yol', h: { t: hh.t ? 'gemi' : 'yol', e: hh.e } });
    if (sev > 1) { const u = M.uzun(S, s), en = S.uz >= 0 && S.uz !== s ? S.uzn : 4; if (S.uz !== s && u >= en - 1 && u > 2 && kl('yol') > 0) { const e = enIyi(G.E.map((x, e) => e).filter(e => M.yolK(S, s, e, 0)), e => { S.Yo[e] = [s, 0, 0]; const n = M.uzun(S, s); delete S.Yo[e]; return n; }); if (e !== null) L.push({ p: 8.2, b: 'yol', h: { t: 'yol', e } }); } }
    if (S.dsn > 0) L.push({ p: sev === 1 ? 4 : 6.6 + (S.or !== s && X.sv >= 1 ? .8 : 0), b: 'kart', h: { t: 'kart' } }); return L.sort((a, b) => (b.p - eksik(X.r, M.BEDEL[b.b]) * 1.1) - (a.p - eksik(X.r, M.BEDEL[a.b]) * 1.1));
  }
  function bankaT(S, s, b) { const X = S.X[s], ek = b.map((n, i) => n - X.r[i]), al = enIyi([0, 1, 2, 3, 4].filter(i => ek[i] > 0 && S.bk[i] > 0), i => ek[i]); if (al === null) return null; for (const k of [0, 1, 2, 3, 4].sort((x, y) => (X.r[y] - b[y]) - (X.r[x] - b[x]))) { const o = M.oran(S, s, k); if (k !== al && X.r[k] - b[k] >= o) return { t: 'banka', ver: k, al }; } return null; }
  function adim(S, s, sev) {
    const X = S.X[s], G = M.geo(S.B.H); if (S.by > 0) { const h = hedef(S, s, 4); if (h && M.say(S, s, h.t ? 'gemi' : 'yol') < 15) return { t: h.t ? 'gemi' : 'yol', e: h.e }; const e = G.E.findIndex((x, e) => M.yolK(S, s, e, 0)); return e >= 0 && M.say(S, s, 'yol') < 15 ? { t: 'yol', e } : { t: 'byBit' }; }
    const P = planlar(S, s, sev), kr = !S.oyn && sev > 1 ? X.k.filter(k => k.tn !== S.tn).map(k => k.k) : [], ust = P[0];
    if (kr.includes('s') && (Object.keys(S.Y).some(v => S.Y[v][0] === s && G.V[v].h.includes(S.B.hr)) || (S.or !== s && X.sv + 1 >= Math.max(3, S.or >= 0 ? S.X[S.or].sv + 1 : 3)) || RA() < .12)) return { t: 'oynaK', k: 's' };
    if (ust) { const ek = M.BEDEL[ust.b].map((n, i) => Math.max(0, n - X.r[i])), tp = M.top(ek); if (kr.includes('b') && tp > 0 && tp <= 2) { const al = []; ek.forEach((n, i) => { for (let j = 0; j < n; j++) al.push(i); }); while (al.length < 2) al.push(3 + Math.floor(RA() * 2)); if (al.every(k => S.bk[k] > al.filter(x => x === k).length - 1)) return { t: 'oynaK', k: 'b', al }; } if (kr.includes('t') && tp > 0) { const k = ek.indexOf(Math.max(...ek)), n = S.X.reduce((t, x, i) => t + (i === s ? 0 : x.r.reduce((a, b) => a + b, 0)), 0); if (n > 9) return { t: 'oynaK', k: 't', kk: k }; } if (kr.includes('y') && ['yol', 'gemi'].includes(ust.b)) return { t: 'oynaK', k: 'y' }; }
    const tp = M.top(X.r); for (let n = 0; n < P.length; n++) { const p = P[n]; if (!M.yeter(X.r, M.BEDEL[p.b])) continue; if (n && tp < 7) { const u = M.BEDEL[ust.b], k = X.r.map((x, i) => x - M.BEDEL[p.b][i]); if (eksik(X.r, u) <= 2 && eksik(k, u) > eksik(X.r, u)) continue; } return p.h; }
    for (const p of P.slice(0, sev === 1 ? 1 : 3)) { const b = bankaT(S, s, M.BEDEL[p.b]); if (b && (sev > 1 || tp > 7)) return b; }
    // Karşı tarafa takas önerisi: tek eksiği kalan plan için
    if (ust && !S.tkb && (!S.cf || S.cf.k === 1) && S.X.length > 1 && RA() < (sev === 1 ? .25 : .6)) { const u = M.BEDEL[ust.b], ek = u.map((n, i) => Math.max(0, n - X.r[i])), fz = X.r.map((n, i) => n - u[i]); const al = ek.indexOf(1), ver = enIyi([0, 1, 2, 3, 4].filter(i => fz[i] > 0), i => fz[i]); if (M.top(ek) === 1 && ver !== null) { const v = [0, 0, 0, 0, 0], a = [0, 0, 0, 0, 0]; v[ver] = fz[ver] > 2 && sev > 1 ? 2 : 1; a[al] = 1; return { t: 'teklif', ver: v, al: a }; } }
    return { t: 'bit' };
  }
  // Gelen teklif bana ne katar: 1 kabul, 0 ret. Kazanmaya yakın olanla takas yapmaz
  function cevap(S, s, ver, al, sev) { const X = S.X[s], k = S.s; if (!M.yeter(X.r, al)) return 0; if (sev > 1 && M.puan(S, k) >= S.B.hd - 2) return 0; const P = planlar(S, s, sev), yn = X.r.map((n, i) => n + ver[i] - al[i]), f = el => Math.max(...P.slice(0, 3).map(p => p.p * .3 - eksik(el, M.BEDEL[p.b]) * 1.6), -20) + M.top(el) * .25; return f(yn) > f(X.r) + (sev === 1 ? -.3 : .1) ? 1 : 0; }
  function hirsiz(S, s, sev, yr, ky) { const G = M.geo(S.B.H), L = yr.map(h => { const k = new Map(); let p = 0; G.HV[h].forEach(v => { const y = S.Y[v]; if (!y) return; const q = M.pip(S.B.H[h][3]) * y[1]; if (y[0] === s) p -= q * 2; else { p += q * (1 + M.puan(S, y[0]) * .12); k.set(y[0], (k.get(y[0]) || 0) + q); } }); const V = [...k.keys()].filter(t => M.top(S.X[t].r) > 0); if (V.length) p += 2; return { h, ko: 0, p: p + RA() * (sev === 1 ? 8 : .5), t: V.length ? enIyi(V, t => M.puan(S, t) + M.top(S.X[t].r) * .2) : -1 }; }); ky.forEach(h => { const V = [...new Set(G.HE[h].filter(e => S.Yo[e] && S.Yo[e][1] && S.Yo[e][0] !== s).map(e => S.Yo[e][0]))].filter(t => M.top(S.X[t].r) > 0); if (V.length) L.push({ h, ko: 1, p: 3 + RA() * 3, t: enIyi(V, t => M.puan(S, t)) }); }); return enIyi(L, x => x.p); }
  // Atılacak, alınacak ve verilecek kaynaklar
  function at(S, s, n) { const r = S.X[s].r.slice(), P = planlar(S, s, 2)[0], b = P ? M.BEDEL[P.b] : [0, 0, 0, 0, 0], L = [0, 0, 0, 0, 0]; for (let i = 0; i < n; i++) { const k = enIyi([0, 1, 2, 3, 4].filter(k => r[k] > 0), k => r[k] - b[k] * 1.5 + RA() * .1); r[k]--; L[k]++; } return L; }
  function al(S, s, n) { const r = S.X[s].r.slice(), L = [0, 0, 0, 0, 0], P = planlar(S, s, 2)[0], b = P ? M.BEDEL[P.b] : [1, 1, 1, 1, 1]; for (let i = 0; i < n; i++) { const k = enIyi([0, 1, 2, 3, 4].filter(k => S.bk[k] - L[k] > 0), k => (b[k] - r[k]) * 2 - r[k] * .2 + RA() * .1); if (k === null) break; L[k]++; r[k]++; } return L; }
  const dep = (S, s) => { const L = Object.keys(S.Yo).map(Number).filter(e => S.Yo[e][0] === s); return L[Math.floor(RA() * L.length)]; };
  function kurYol(S, s, v) { const G = M.geo(S.B.H), L = G.V[v].e.filter(e => M.yolK(S, s, e, 0)), pu = e => { const w = G.E[e].a === v ? G.E[e].b : G.E[e].a; return Math.max(0, ...G.V[w].k.filter(x => x !== v && M.bosK(S, x)).map(x => deger(S, s, x))) + RA() * .5; }; const e = enIyi(L, pu); return e === null ? { e: G.V[v].e.find(e => M.yolK(S, s, e, 1)), g: 1 } : { e, g: 0 }; }
  g.ADA_ZEKA = { kur, kurYol, adim, cevap, hirsiz, at, al, dep, adaNo, deger };
})(globalThis);
