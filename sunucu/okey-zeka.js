// Okeyde bilgisayar oyuncu: soldan mı ortadan mı çekeceğine, hangi taşı atacağına karar verir. Yalnız kendi elini ve masada açık olanı bilir.
(function (g) {
  'use strict';
  const M = g.OKEY, r = Math.random;
  // Ortaya çıkan taşlara göre her çeşitten kaç tane kaldı
  function kalan(S, H) { const k = new Int8Array(52).fill(2), cik = t => { const d = M.degeri(t, S.ok); if (d >= 0) k[d]--; }; H.forEach(cik); cik(S.gos); S.at.forEach(L => L.forEach(cik)); return k; }
  const yol = (c, j, cf) => { const [a, b] = M.uzak(c, j); return Math.min(a, cf ? b + .6 : 99); };
  const biter = (S, H) => { let en = null; H.forEach((t, i) => { if (i && H.indexOf(t) < i) return; const b = M.bitis(H.filter(x => x !== t), S.ok); if (b) { const p = (b.cift ? 2 : 1) * (M.okeyMi(t, S.ok) ? 2 : 1); if (!en || p > en.p) en = { t, p }; } }); return en; };
  // sev: 1 kolay, 2 orta, 3 zor. Soldaki taşı ancak elini ilerletiyorsa alır
  function cek(S, y, sev) {
    const L = S.at[(y + 3) % 4], t = L[L.length - 1], H = S.H[y]; if (t === undefined) return 0; const a = M.say(H, S.ok), once = yol(a.c, a.j, sev > 1); if (biter(S, H.concat(t))) return 1; if (sev < 3 && r() < (sev === 1 ? .3 : .1)) return 0;
    const b = M.say(H.concat(t), S.ok), sonra = yol(b.c, b.j, sev > 1); if (sonra >= once) return 0; return 1;
  }
  function at(S, y, sev) {
    const H = S.H[y], b = biter(S, H); if (b && (sev > 1 || r() < .9)) return { t: b.t, bit: 1 };
    const { c, j } = M.say(H, S.ok), kal = kalan(S, H), L = []; for (const t of H) { const d = M.degeri(t, S.ok); if (d < 0 || L.some(q => q.d === d)) continue; c[d]--; L.push({ t, d, u: yol(c, j, sev > 1) }); c[d]++; }
    if (!L.length) return { t: H[0] }; const en = Math.min(...L.map(q => q.u)); if (sev === 1 || sev === 2 && r() < .4) { const A = L.filter(q => q.u <= en + (sev === 1 && r() < .2 ? 1 : .01)); return { t: A[Math.floor(r() * A.length)].t }; }
    const A = L.filter(q => q.u < en + .5), son = S.alinan ? S.alinan[(y + 1) % 4] : [];
    for (const q of A) {
      c[q.d]--; let w = 0; const hedef = 14 - j - Math.ceil(q.u); for (let k = 0; k < 52; k++) { if (kal[k] < 1 || !yararli(c, k)) continue; c[k]++; if (14 - j - M.ciftO(c) + .6 < q.u || M.yakin(c, 0, hedef) > hedef) w += kal[k]; c[k]--; } c[q.d]++;
      // Sıradakinin işine yarama ihtimali: çevresi hâlâ ortada olan taş tehlikelidir, göstergeye ve atılanlara yakın olan güvenlidir
      let z = 0; { const s = q.d % 13, r0 = q.d / 13 | 0; for (let x = 0; x < 4; x++) if (x !== r0) z += kal[x * 13 + s] * .5; for (const v of [-2, -1, 1, 2]) { const n = s + v === 13 ? 0 : s + v; if (n >= 0 && n < 13) z += kal[r0 * 13 + n] * (Math.abs(v) === 1 ? .6 : .3); } for (const a of son) if (a % 13 === s || (a / 13 | 0) === r0 && Math.abs(a % 13 - s) < 3) z += 3; } q.w = w - z * .35 + r() * .3;
    }
    A.sort((a, b) => b.w - a.w); return { t: A[0].t };
  }
  const yararli = (c, k) => { const s = k % 13, b = k - s; for (let x = 0; x < 4; x++) if (c[x * 13 + s]) return true; for (let v = -4; v < 5; v++) { const n = s + v; if (n >= 0 && n < 13 && c[b + n]) return true; } return s === 0 && (c[b + 12] || c[b + 11]) || s > 9 && c[b]; };
  g.OKEY_ZEKA = { cek, at, biter };
})(globalThis);
