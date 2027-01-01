// Tabu'nun telefonda ve TV'de ortak parçaları: tür adları, kum saati, dijital sayaç, harf kutuları.
(function (g) {
  'use strict';
  const TUR = { hayvan: 'Hayvanlar', film: 'Film ve dizi', muzik: 'Müzik', kultur: 'Kültür sanat', bilim: 'Bilim', yemek: 'Yemek', spor: 'Spor', cografya: 'Coğrafya', tarih: 'Tarih', meslek: 'Meslekler', esya: 'Eşya', deyim: 'Deyim ve atasözü' }, ZOR = ['Karışık', 'Kolay', 'Orta', 'Zor'];

  /* ---------- kum saati: iki hazneli cam, kum hacmine göre iner ---------- */
  const BOY = .8, NK = .012, RR = .2, prof = v => { const a = NK + (RR - NK) * Math.pow(Math.sin(Math.min(1, v / .66) * Math.PI / 2), 1.5); return v > .84 ? a * Math.sqrt(Math.max(0, 1 - Math.pow((v - .84) / .16, 2) * .42)) : a; };
  const N = 80, HC = [0]; for (let i = 1; i <= N; i++) HC.push(HC[i - 1] + Math.pow(prof((i - .5) / N), 2)); const DOLU = .74, TAM = HC[Math.round(N * DOLU)];
  // Hacim oranından seviye: üst haznede boğazdan yukarı, alt haznede tabandan yukarı
  const ust = q => { const h = q * TAM; for (let i = 1; i <= N; i++) if (HC[i] >= h) return (i - 1 + (h - HC[i - 1]) / (HC[i] - HC[i - 1])) / N; return 1; }, alt = q => { const h = HC[N] - q * TAM; for (let i = 1; i <= N; i++) if (HC[i] >= h) return (i - 1 + (h - HC[i - 1]) / (HC[i] - HC[i - 1])) / N; return 1; };
  function kumSaati(tuval) {
    const c = tuval.getContext('2d'); let W = 0, H = 0, D = 1;
    function boyut(w, h, d) { W = w; H = h; D = d || 1; tuval.width = Math.round(w * D); tuval.height = Math.round(h * D); tuval.style.width = w + 'px'; tuval.style.height = h + 'px'; }
    const hazne = s => { c.beginPath(); for (let i = 0; i <= N; i++) { const v = i / N, x = prof(v), y = s * v * BOY / 2; if (i) c.lineTo(x, y); else c.moveTo(x, y); } for (let i = N; i >= 0; i--) { const v = i / N; c.lineTo(-prof(v), s * v * BOY / 2); } c.closePath(); };
    const tahta = y => { const k = c.createLinearGradient(-.3, 0, .3, 0); k.addColorStop(0, '#6E3B16'); k.addColorStop(.28, '#C98A4B'); k.addColorStop(.55, '#A5652E'); k.addColorStop(1, '#552B0E'); c.fillStyle = k; const w = .285, h = .062, r = .02; c.beginPath(); c.moveTo(-w + r, y); c.lineTo(w - r, y); c.quadraticCurveTo(w, y, w, y + r); c.lineTo(w, y + h - r); c.quadraticCurveTo(w, y + h, w - r, y + h); c.lineTo(-w + r, y + h); c.quadraticCurveTo(-w, y + h, -w, y + h - r); c.lineTo(-w, y + r); c.quadraticCurveTo(-w, y, -w + r, y); c.fill(); c.fillStyle = 'rgba(255,225,170,.35)'; c.fillRect(-w + r, y + .006, (w - r) * 2, .007); };
    // q: üstte kalan oran, akar: kum akıyor mu, t: zaman, aci: çevrilme açısı, az: son saniyeler
    function ciz(q, akar, t, aci, az) {
      if (!W) return; q = Math.max(0, Math.min(1, q)); const o = Math.min(H / 1.0, W / .62); c.setTransform(D * o, 0, 0, D * o, D * W / 2, D * H / 2); c.clearRect(-2, -2, 4, 4); if (aci) { const s = 1 - .34 * Math.sin(aci); c.scale(s, s); c.rotate(aci); }
      c.fillStyle = '#7A431B'; c.fillRect(-.262, -.44, .026, .88); c.fillRect(.236, -.44, .026, .88); c.fillStyle = 'rgba(255,214,150,.4)'; c.fillRect(-.257, -.44, .006, .88); c.fillRect(.241, -.44, .006, .88);
      const ac = az ? '#FF8A6B' : '#F7CF6B', ko = az ? '#D63A26' : '#D08C1F', kum = (y0, y1) => { const k = c.createLinearGradient(-RR, y0, RR, y1); k.addColorStop(0, ac); k.addColorStop(1, ko); return k; };
      for (const s of [-1, 1]) { hazne(s); c.fillStyle = 'rgba(191,226,240,.17)'; c.fill(); }
      if (q > .001) { const v = ust(q), y = -v * BOY / 2, cu = akar || q < .999 ? Math.min(.05, v * .13) : 0; c.save(); hazne(-1); c.clip(); c.fillStyle = kum(-.4, 0); c.beginPath(); c.moveTo(-.3, y); c.quadraticCurveTo(0, y + cu * 2, .3, y); c.lineTo(.3, .02); c.lineTo(-.3, .02); c.fill(); c.restore(); }
      let yb = BOY / 2; if (q < .999) { const v = alt(1 - q), y = v * BOY / 2, tp = Math.min(.055, (1 - v) * .28); yb = y - tp; c.save(); hazne(1); c.clip(); c.fillStyle = kum(0, .42); c.beginPath(); c.moveTo(-.3, y + tp * .9); c.quadraticCurveTo(-.06, y + tp * .2, 0, yb); c.quadraticCurveTo(.06, y + tp * .2, .3, y + tp * .9); c.lineTo(.3, .45); c.lineTo(-.3, .45); c.fill(); c.restore(); }
      if (akar && q > .001) { c.fillStyle = ac; c.fillRect(-.0055, -.012, .011, yb + .012); for (let i = 0; i < 9; i++) { const p = (t / 420 + i * .111) % 1, x = Math.sin(i * 7.3 + Math.floor(t / 420 + i * .111) * 2.1) * .016; c.fillRect(x - .004, p * yb, .008, .012); } for (let i = 0; i < 5; i++) { const p = (t / 300 + i * .2) % 1, x = (i - 2) * .014 * (1 + p); c.fillRect(x - .003, yb - .03 * Math.sin(p * Math.PI) + p * .01, .007, .007); } }
      c.lineWidth = .011; c.strokeStyle = 'rgba(214,240,250,.85)'; for (const s of [-1, 1]) { hazne(s); c.stroke(); } c.lineWidth = .014; c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.5)'; for (const s of [-1, 1]) { c.beginPath(); for (let i = 34; i <= 62; i++) { const v = i / N, x = -prof(v) * .78, y = s * v * BOY / 2; if (i === 34) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); }
      tahta(-.462); tahta(.4);
    }
    return { boyut, ciz };
  }

  /* ---------- dijital sayaç: yedi parçalı rakamlar ---------- */
  const PAR = ['10,4 50,4 42,14 18,14', '54,7 54,47 47,52 44,46 44,17', '54,53 54,93 44,83 44,54 47,48', '10,96 50,96 42,86 18,86', '6,53 6,93 16,83 16,54 13,48', '6,7 6,47 13,52 16,46 16,17', '12,50 18,45 42,45 48,50 42,55 18,55'], RAK = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  const rakam = n => `<svg class="sgR" viewBox="0 0 60 100">${PAR.map((p, i) => `<polygon class="${RAK[n].indexOf('abcdefg'[i]) >= 0 ? 'y' : 's'}" points="${p}"/>`).join('')}</svg>`;
  const sayac = sn => { sn = Math.max(0, sn); const d = Math.floor(sn / 60), s = sn % 60; return `${rakam(d % 10)}<svg class="sgN" viewBox="0 0 20 100"><rect class="y" x="5" y="28" width="11" height="11"/><rect class="y" x="5" y="62" width="11" height="11"/></svg>${rakam(Math.floor(s / 10))}${rakam(s % 10)}`; };

  // Harf kutuları: kelimeler satır sonunda bölünmez. ms: kapalı harf alt çizgidir. son: az önce açılan harfin sırası
  const kutular = (ms, son) => { let n = -1; return ms.split(' ').map(k => { n++; return `<span class="hkK">${[...k].map(c => { const i = n++; return c === '_' ? '<i></i>' : /[^\wçğıöşüâîûÇĞİÖŞÜÂÎÛ]/.test(c) ? `<u>${c}</u>` : `<i class="a${i === son ? ' yn' : ''}">${c}</i>`; }).join('')}</span>`; }).join(' '); };
  const enUzun = ms => Math.max(...ms.split(' ').map(k => [...k].length));
  g.TABU = { TUR, ZOR, kumSaati, sayac, kutular, enUzun };
})(typeof globalThis !== 'undefined' ? globalThis : window);
