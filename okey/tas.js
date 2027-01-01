// Okey taşlarının görünüşü: yazı ve simge. Telefondaki ıstaka, sonuç pencereleri ve üç boyutlu masa aynı çizimi kullanır.
(function (g) {
  'use strict';
  // Her rengin simgesi ayrıdır ki renkler karışmasın: kalp, güneş, damla, baklava
  const RNK = ['#C31F1A', '#C98500', '#1763B8', '#1D1B1A'], SIM = ['M12 21C5 15 2 11.500 2 7.800 2 4.700 4.300 2.600 7 2.600c2 0 3.900 1.200 5 3.200 1.100-2 3-3.200 5-3.200 2.700 0 5 2.100 5 5.200 0 3.700-3 7.200-10 13.200z', 'M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 1 0 0-19z', 'M12 1.500C17 8 19.800 11.500 19.800 15.200a7.800 7.800 0 1 1-15.600 0C4.200 11.500 7 8 12 1.500z', 'M12 1.500l8.500 10.500L12 22.500 3.500 12z'], YIL = 'M12 1l3 7.200 7.800.6-6 5 1.900 7.600L12 17.300l-6.700 4.100 1.900-7.600-6-5 7.800-.6z', SR = '#0E7C74';
  const sim = (d, r) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="${r}"/></svg>`;
  // ok: o eldeki okeyin çeşidi; sahte okey onun yerine geçer, küçük yazıyla gösterilir
  function html(t, ok, s = '', ek = '') {
    const M = g.OKEY, q = M.tas(t), o = ok >= 0 && M.okeyMi(t, ok), ad = M.ad(t, ok); if (q.s) return `<i class="okT sh ${s}" ${ek} aria-label="${ad}">${sim(YIL, SR)}${ok >= 0 ? `<b style="color:${RNK[ok / 13 | 0]}">${ok % 13 + 1}</b>` : ''}</i>`;
    return `<i class="okT${o ? ' ok' : ''} ${s}" ${ek} aria-label="${ad}"><b style="color:${RNK[q.c]}">${q.n}</b>${sim(SIM[q.c], RNK[q.c])}</i>`;
  }
  // Üç boyutlu masanın taş yüzleri: 14 x 5 kutu, son sırada sahte okey ve boş yüz
  function atlas(W, H) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), w = W / 14, h = H / 5; c.width = W; c.height = H; x.fillStyle = '#F4E9CF'; x.fillRect(0, 0, W, H); x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    const yol = (d, r, cx, cy, b) => { x.save(); x.translate(cx - b / 2, cy - b / 2); x.scale(b / 24, b / 24); x.fillStyle = r; x.fill(new Path2D(d)); x.restore(); };
    for (let k = 0; k < 4; k++) for (let n = 1; n < 14; n++) { const X = (n - .5) * w, Y = k * h; x.fillStyle = RNK[k]; x.font = `900 ${h * .56}px Gabarito, Arial, sans-serif`; x.fillText(String(n), X, Y + h * .565, w * .84); yol(SIM[k], RNK[k], X, Y + h * .76, h * .21); }
    yol(YIL, SR, w * .5, h * 4.5, h * .46); return c;
  }
  g.OKEYT = { html, atlas, RNK, SIM };
})(typeof globalThis !== 'undefined' ? globalThis : window);
