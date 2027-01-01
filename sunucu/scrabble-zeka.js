// Scrabble bilgisayar oyuncusu: sözlük ağacında bütün hamleleri tarar (Appel ve Jacobson yöntemi), düzeyine göre birini seçer.
(function (g) {
  'use strict';
  const M = g.SCRABBLE, Z_ = g.SOZLUK, N = 15, H29 = M.BY; let T = null;
  function agac() {
    if (T) return T; const W = [...Z_.hepsi()].filter(([, f]) => !f.includes('Z')).map(([w, f]) => [Z_.buyuk(w), f.includes('C') ? 1 : 0]), K = new Map(W), n = W.reduce((t, x, i) => { const a = x[0], b = i ? W[i - 1][0] : ''; let k = 0; while (k < a.length && a[k] === b[k]) k++; return t + a.length - k; }, 1), C = new Int32Array(n * 29), S = new Uint8Array(n); let son = 1;
    for (const [w, c] of W) { let u = 0; for (const h of w) { const i = u * 29 + H29.indexOf(h); if (!C[i]) C[i] = son++; u = C[i]; } S[u] = c ? 2 : 1; } return T = { C, S, K };
  }
  const cev = c => Math.floor(c / N) + c % N * N, cevB = B => { let r = ''; for (let i = 0; i < 225; i++) r += B[cev(i)]; return r; };
  // Bütün geçerli hamleler: { L, puan, sik } . sinir: milisaniye
  function hamleler(B, el, sinir = 700) {
    const { C, S, K } = agac(), t0 = Date.now(), R = [], gor = new Set(), E = {}; for (const h of el) E[h] = (E[h] || 0) + 1; const bos = B === M.BOS;
    for (const dk of bos ? [0] : [0, 1]) {
      const A = dk ? cevB(B) : B, dolu = c => A[c] !== '.', CAP = new Array(225).fill(null), anc = new Uint8Array(225);
      for (let c = 0; c < 225; c++) { if (dolu(c)) continue; const us = c >= N && dolu(c - N), al = c < 210 && dolu(c + N); if (us || al) { let a = '', b = ''; for (let i = c - N; i >= 0 && dolu(i); i -= N) a = M.buyuk(A[i]) + a; for (let i = c + N; i < 225 && dolu(i); i += N) b += M.buyuk(A[i]); let m = 0; for (let h = 0; h < 29; h++) if (K.has(a + H29[h] + b)) m |= 1 << h; CAP[c] = m; } if (us || al || c % N && dolu(c - 1) || c % N < 14 && dolu(c + 1) || bos && c === M.ORTA) anc[c] = 1; }
      const ekle = (L, sik) => { const Y = dk ? L.map(([c, h]) => [cev(c), h]) : L.slice(), a = Y.map(x => x.join('')).sort().join(); if (gor.has(a)) return; gor.add(a); const q = M.coz(B, Y); if (q.hata) return; R.push({ L: Y, puan: q.puan, sik, uz: Y.length, w: q.kel[0].w, yan: q.kel.every(k => K.get(k.w)) }); };
      const sag = (c, u, L, sr, an) => { const disi = c >= (sr + 1) * N; if (!disi && dolu(c)) { const k = C[u * 29 + H29.indexOf(M.buyuk(A[c]))]; if (k) sag(c + 1, k, L, sr, an); return; } if (L.length && c > an && S[u]) ekle(L, S[u] === 2); if (disi || Date.now() - t0 > sinir) return; for (let h = 0; h < 29; h++) { const k = C[u * 29 + h]; if (!k || CAP[c] !== null && !(CAP[c] >> h & 1)) continue; const x = H29[h]; if (E[x]) { E[x]--; L.push([c, x]); sag(c + 1, k, L, sr, an); L.pop(); E[x]++; } if (E['*']) { E['*']--; L.push([c, M.KC[h]]); sag(c + 1, k, L, sr, an); L.pop(); E['*']++; } } };
      // Çapanın soluna yalnız kendi taşlarımız gelir; yerleri kelimenin boyu belli olunca yazılır
      const sol = (u, H, lim, an, sr) => { sag(an, u, H.map((h, i) => [an - H.length + i, h]), sr, an); if (!lim || Date.now() - t0 > sinir) return; for (let h = 0; h < 29; h++) { const k = C[u * 29 + h]; if (!k) continue; const x = H29[h]; if (E[x]) { E[x]--; H.push(x); sol(k, H, lim - 1, an, sr); H.pop(); E[x]++; } if (E['*']) { E['*']--; H.push(M.KC[h]); sol(k, H, lim - 1, an, sr); H.pop(); E['*']++; } } };
      for (let sr = 0; sr < N; sr++) { let sn = 0; for (let c = sr * N; c < (sr + 1) * N; c++) { if (!anc[c]) { sn = dolu(c) ? 0 : sn + 1; continue; } if (c % N && dolu(c - 1)) { let a = c - 1, u = 0; while (a % N && dolu(a - 1)) a--; for (let i = a; i < c && u >= 0; i++) { const k = C[u * 29 + H29.indexOf(M.buyuk(A[i]))]; u = k || -1; } if (u >= 0) sag(c, u, [], sr, c); } else sol(0, [], Math.min(sn, 6), c, sr); sn = 0; } }
    } return R;
  }
  const rs = n => Math.floor(Math.random() * n), UN = 'AEIİOÖUÜ';
  // Elde kalanın değeri: ünlü dengesi, boş taş ve tekrarlar
  const artik = (el, L) => { const A = el.slice(); L.forEach(x => { const i = A.indexOf(M.KC.includes(x[1]) ? '*' : x[1]); A.splice(i, 1); }); const u = A.filter(h => UN.includes(h)).length, s = A.filter(h => h !== '*').length - u; return A.filter(h => h === '*').length * 22 - Math.abs(u - s) * 1.6 - (A.length - new Set(A).size) * 1.2 - A.filter(h => 'JĞ'.includes(h)).length * 3; };
  // 1 kolay: sık kelime, düşük puan. 2 orta: sık kelimelerin iyilerinden. 3 usta: en yüksek puan ve iyi kalan
  function sec(B, el, sev, torba) {
    const R = hamleler(B, el, sev === 3 ? 900 : 500); if (!R.length) return null; if (sev === 3) { const ag = torba > 7 ? 1 : 0; R.forEach(r => { r.d = r.puan + ag * artik(el, r.L) + (torba ? 0 : r.uz * 2); }); R.sort((a, b) => b.d - a.d); return R[0]; }
    const S = R.filter(r => r.sik && r.yan), L = (S.length ? S : R.filter(r => r.sik).length ? R.filter(r => r.sik) : R).sort((a, b) => b.puan - a.puan); if (sev === 2) return L[Math.min(L.length - 1, rs(Math.max(1, Math.ceil(L.length * .06))))]; const k = L.filter(r => r.w.length <= 6), Q = k.length ? k : L; return Q[Math.floor(Q.length * (.3 + Math.random() * .4))];
  }
  // Hamle yoksa ya da çok düşükse değişecek taşlar
  const degis = el => { const A = el.map((h, i) => [h === '*' ? 9 : 'AEİKLRNT'.includes(h) ? 3 : 0, i]), g = new Set(); el.forEach((h, i) => { if (g.has(h)) A[i][0] -= 2; g.add(h); }); return A.filter(x => x[0] < 3).map(x => x[1]).slice(0, 5); };
  g.SCRABBLE_ZEKA = { hamleler, sec, degis };
})(globalThis);
