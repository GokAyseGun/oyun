// Scrabble kuralları: taşlar, tahta kareleri, yerleştirme denetimi ve puan. Telefon, TV ve sunucu aynı dosyayı kullanır.
// Tahta 225 harflik bir yazıdır: '.' boş, büyük harf taş, küçük harf boş taşla konmuş harf (puanı yok). Istakada boş taş '*' ile yazılır.
(function (g) {
  'use strict';
  const BY = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ', KC = 'abcçdefgğhıijklmnoöprsştuüvyz', N = 15, ORTA = 112;
  const DAG = 'A12 E8 İ7 K7 L7 R6 N5 T5|I4 M4 O3 S3 U3|B2 D2 Ü2 Y2|C2 Ç2 Ş2 Z2|G1 H1 P1||F1 Ö1 V1|Ğ1||J1', PUAN = { '*': 0 }, TORBA = []; DAG.split('|').forEach((s, i) => { if (s) s.split(' ').forEach(x => { PUAN[x[0]] = i + 1; for (let n = +x.slice(1); n--;) TORBA.push(x[0]); }); }); TORBA.push('*', '*');
  // K3 üç kat kelime, K2 iki kat kelime, H3 üç kat harf, H2 iki kat harf
  const C8 = ['K..h...K', '.k...H..', '..k...h.', 'h..k...h', '....k...', '.H...H..', '..h...h.', 'K..h...k'], KARE = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) KARE.push(C8[r > 7 ? 14 - r : r][c > 7 ? 14 - c : c]);
  const buyuk = c => { const i = KC.indexOf(c); return i < 0 ? c : BY[i]; }, kucuk = c => { const i = BY.indexOf(c); return i < 0 ? c : KC[i]; }, puan = c => PUAN[c] || 0, BOS = new Array(226).join('.'), dolu = (B, c) => c >= 0 && c < 225 && B[c] !== '.';
  const koy = (B, L) => { const A = B.split(''); L.forEach(([c, h]) => { A[c] = h; }); return A.join(''); };
  // c hücresinden geçen, d yönündeki (1 yatay, 15 dikey) kelime
  function kelime(B, c, d, yeni) {
    const bas = d === 1 ? c - c % N : c % N, son = d === 1 ? bas + 14 : bas + 210; let a = c, z = c; while (a - d >= bas && B[a - d] !== '.') a -= d; while (z + d <= son && B[z + d] !== '.') z += d; let t = 0, k = 1, y = ''; const H = [];
    for (let i = a; i <= z; i += d) { const h = B[i], q = yeni.has(i) ? KARE[i] : '.'; let p = puan(h); if (q === 'h') p *= 2; if (q === 'H') p *= 3; if (q === 'k') k *= 2; if (q === 'K') k *= 3; t += p; y += buyuk(h); H.push(i); } return { w: y, p: t * k, c: H, d };
  }
  // L: [[hücre, harf]]. Geçerliyse kurulan kelimeler ve puan, değilse neden
  function coz(B, L) {
    if (!L.length) return { hata: 'Önce kelimeni kur' }; if (L.length > 7) return { hata: 'En çok 7 taş konur' }; const S = L.map(x => x[0]).sort((a, b) => a - b), yeni = new Set(S); if (yeni.size !== L.length || S.some(c => !Number.isInteger(c) || c < 0 || c > 224 || B[c] !== '.')) return { hata: 'O kare dolu' };
    const ys = S.every(c => Math.floor(c / N) === Math.floor(S[0] / N)), ds = S.every(c => c % N === S[0] % N); if (!ys && !ds) return { hata: 'Taşlar tek sırada olmalı' }; const Y = koy(B, L), kom = c => [c % N ? c - 1 : -1, c % N < 14 ? c + 1 : -1, c - N, c + N].filter(x => x >= 0 && x < 225);
    let d = ys ? 1 : N; if (L.length === 1) { const c = S[0]; d = c % N && dolu(Y, c - 1) || c % N < 14 && dolu(Y, c + 1) ? 1 : N; } for (let c = S[0]; c <= S[S.length - 1]; c += d) if (Y[c] === '.') return { hata: 'Arada boşluk kaldı' };
    if (B === BOS) { if (!yeni.has(ORTA)) return { hata: 'İlk kelime ortadaki yıldızdan geçmeli' }; if (L.length < 2) return { hata: 'İlk kelime en az 2 harfli olmalı' }; } else if (!S.some(c => kom(c).some(k => dolu(B, k)))) return { hata: 'Kelime tahtadaki bir harfe değmeli' };
    const A = kelime(Y, S[0], d, yeni), K = [A]; S.forEach(c => { const y = kelime(Y, c, d === 1 ? N : 1, yeni); if (y.w.length > 1) K.push(y); }); const T = K.filter(k => k.w.length > 1), yd = L.length === 7; return { kel: T, d, yd: yd ? 1 : 0, puan: T.reduce((t, k) => t + k.p, 0) + (yd ? 50 : 0) };
  }
  // Kelime bölmesindeki sıra (Q: {h} kendi taşın, {c} tahtadaki harf) bas hücresinden d yönünde tahtaya dizilir.
  // Yolda duran aynı harf kendiliğinden kullanılır, o taş ıstakada kalır
  function diz(B, Q, bas, d) {
    const L = [], ALT = []; let c = bas; for (let i = 0; i < Q.length; i++) { const q = Q[i]; if (c < 0 || c > 224 || i && d === 1 && Math.floor(c / N) !== Math.floor(bas / N)) return null; if (q.c !== undefined) { if (q.c !== c) return null; } else if (B[c] === '.') L.push([c, q.h, i]); else if (buyuk(B[c]) === buyuk(q.h)) ALT.push(i); else return null; c += d; } return { L, kalan: ALT };
  }
  // Tahtadan harf alınmışsa başlangıç bellidir: sığan yönler döner
  function yonler(B, Q) { const i = Q.findIndex(q => q.c !== undefined); if (i < 0) return []; return [1, N].map(d => { const bas = Q[i].c - i * d; if (bas < 0 || d === 1 && Math.floor(bas / N) !== Math.floor(Q[i].c / N)) return null; const r = diz(B, Q, bas, d); return r && r.L.length ? { d, bas, ...r } : null; }).filter(x => x); }
  g.SCRABBLE = { N, ORTA, BY, KC, KARE, PUAN, TORBA, BOS, buyuk, kucuk, puan, koy, coz, diz, yonler };
})(typeof globalThis !== 'undefined' ? globalThis : window);
