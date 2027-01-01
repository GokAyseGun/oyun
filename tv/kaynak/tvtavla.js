// Tavlanın TV ekranı: solda üç boyutlu tahta, sağda oyuncular ve sıra. Bağlantı ve ses çıkışı tvcati.js'tedir.
(function (g) {
  'use strict';
  const HIZ = { y: 1.25, n: 1, h: .6 }, KNF = ['#E2AE35', '#C8372F', '#EADFC6', '#2FA06A', '#3D7DE6'];
  const kac = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), uyu = ms => new Promise(r => setTimeout(r, ms)), M = g.TAVLA;

  function kur(T) {
    const kok = T.sahne, $ = s => kok.querySelector(s); let D = null, S3 = null, acik = true, kuy = [], islenen = false, islT = 0, tikT = 0, yer = 0, araB = null, iz = null, prT = 0, zaT = 0; const { nota, gur } = T, ses = k => 'tavla/ses/' + k + '.mp3';
    const SES = { pul: u => { gur(0, 1.7 * u, 740 + Math.random() * 160, .05); gur(.003, .6 * u, 2200, .03); nota(0, 150, .09, .05 * u); }, kir: () => { gur(0, 2.4, 500, .08); gur(.01, 1.1, 1800, .05); nota(.02, 196, .35, .1); nota(.16, 156, .4, .09); }, zar: u => { gur(0, 1.5 * u + .15, 1450 + Math.random() * 500, .035, 2); gur(.004, .8 * u, 600, .05); }, sira: () => { nota(0, 660, .25, .09); nota(.12, 880, .4, .09); }, katla: () => { nota(0, 440, .2, .1); nota(.14, 587, .2, .1); nota(.28, 740, .5, .1); }, el: () => [523, 659, 784, 1046].forEach((f, i) => nota(i * .13, f, .6, .13)), mac: () => { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => nota(i * .15, f, .8, .15)); [523, 659, 784].forEach(f => nota(1.15, f, 1.6, .08)); for (let i = 0; i < 44; i++) gur(.7 + i * .075 + Math.random() * .05, .55, 1400 + Math.random() * 1100, .05); }, gele: () => { nota(0, 330, .22, .09); nota(.17, 247, .4, .09); }, mesaj: () => nota(0, 1046, .12, .05) }, cal = (k, u) => { try { SES[k](u); } catch (e) { void e; } };
    const simdi = T.simdi, ad = i => D.kisi[i] ? D.kisi[i].ad.replace('Bilgisayar ', '') : '', kimY = y => D.S.o[y], adY = y => kac(ad(kimY(y))), py = (i, s = '') => D.kisi[i] ? g.pulResim(D.kisi[i].pul, s) : '', hz = () => (HIZ[D.ayar.hiz] || 1) * (kuy.length > 2 ? .3 : 1), yaz = (s, h) => { const e = $(s); if (e && e.getAttribute('data-h') !== h) { e.setAttribute('data-h', h); e.innerHTML = h; } };
    kok.innerHTML = '<div class="tvt"><div id="tvC"></div><div id="tvZ"></div><div id="tvR"><div id="tvB"></div><div id="tvU"></div><div id="tvD"></div><div id="tvA"></div><div id="tvQ"></div></div><div id="tvL"></div><div id="tvP"></div></div>';
    const tuval = document.createElement('canvas'); $('#tvC').appendChild(tuval); try { S3 = g.TAVLA3.kur(tuval, { doku: 'tavla/tahta-sol.webp', egim: 58, fov: 22, pay: .97, ince: 1, ses: cal }); } catch (e) { console.warn('tahta', e); S3 = null; }
    const boy = () => { if (!S3) return; const e = $('#tvC'); S3.boyut(e.clientWidth, e.clientHeight, Math.min(1.5, g.devicePixelRatio || 1)); }; boy(); g.addEventListener('resize', boy); tuval.addEventListener('webglcontextlost', () => { if (acik) setTimeout(() => location.reload(), 800); });

    const bildir = T.bildir, sonV = () => kuy.length ? kuy[kuy.length - 1].v : D.v;
    function al(v) { if (v.v <= sonV()) return; if (v.kisi.length < D.kisi.length) return void T.tazele(); kuy.push(v); isle(); }
    function yerlestir(c) { D = c; kuy = []; perdeSil(); diz(); koy(); yer = c.v; bildir(); tik(); }
    function tik() { clearTimeout(tikT); if (D.durum !== 'oyun' || !D.uyan) return; const v = D.v; tikT = setTimeout(async () => { const c = await T.iste({ is: 'tik', oyun: 'tavla', izle: T.izle() }); if (!acik || D.v !== v) return; if (!c || c.hata) { tikT = setTimeout(tik, 3000); return; } if (c.ayni) { if (c.v > sonV()) return void T.tazele(); if (c.uyan) { D.uyan = Math.max(c.uyan, simdi() + 800); tik(); } } else al(c); }, Math.max(60, D.uyan - simdi() + 90 + (D.kisi.filter(k => !k.bot && !k.yok).length + 1) * 700)); }
    const zarVar = S => S.z && (S.faz === 'oyna' || S.faz === 'gele');
    const boyaKoy = () => { if (S3 && D && D.S) { const q = D.S.o.map(i => i >= 0 && D.kisi[i] ? D.kisi[i].pul : -1); S3.renk(q[0] < 0 ? q[1] === 0 ? 1 : 0 : q[0], q[1] < 0 ? q[0] === 1 ? 0 : 1 : q[1]); } else if (S3 && D && D.sira.length > 1 && D.ayar.tur !== 't') S3.renk(D.kisi[D.sira[0]].pul, D.kisi[D.sira[1]].pul); };
    function diz() { if (!S3) return; boyaKoy(); const S = D.S; if (!S) { S3.koy(M.kur(), 0); S3.zarSil(); S3.isaret({}); return; } S3.koy(S.P, 0); if (zarVar(S)) S3.zarKoy(S.z, S.zn, S.sira); else { S3.zarSil(); if (S.faz === 'ilk') [0, 1].forEach(y => { if (S.ilk[y]) S3.zarTekKoy(S.ilk[y], S.in[y], y); }); } izle(); }
    const izle = () => { if (S3) S3.isaret({ iz: iz ? iz.L : [], izK: iz ? iz.k : 0 }); };
    async function isle() {
      if (islenen) return; islenen = true; islT = Date.now(); try { while (kuy.length && acik) { const v = kuy.shift(); D = v; perdeSil(); if (v.durum === 'oyun') sinif();
        for (let i = 0; i < (v.A || []).length && acik; i++) { islT = Date.now(); try { await Promise.race([oynat(v.A[i]), uyu(20000)]); } catch (e) { console.warn('adım', v.A[i].t, e); } if (i === 0) { yer = v.v; bildir(); } }
        if (!acik) return; if (S3 && D.S && (S3.dizilim().join() !== D.S.P.join() || !zarVar(D.S))) diz(); yer = v.v; bildir(); koy(); tik(); if (!kuy.length) araOyna(); } } finally { islenen = false; }
    }
    // Oynayanın telefonunda yaptığı, daha onaylamadığı hamleler tahtada hemen görünür
    async function araOyna() { const v = araB, S = D && D.S; if (!v || !S3 || !S || D.durum !== 'oyun' || S.faz !== 'oyna' || v.kn !== D.kn || !Array.isArray(v.L) || v.L.length > 4 || !v.L.every(m => Array.isArray(m))) return; const e = M.el(S.P, S.sira, S.z, D.ayar.vk); if (!e.kur(v.L)) return; await S3.canli(S.sira, e.L(), 520); if (islenen || D.kn !== v.kn) return; const z = S.z, kal = e.zl(); if (z[0] === z[1]) S3.sonuk([kal.length <= 2, !kal.length]); else S3.sonuk([kal.indexOf(z[0]) < 0, kal.indexOf(z[1]) < 0]); }
    async function oynat(a) {
      const h = hz(), S = D.S;
      if (a.t === 'mac') { iz = null; if (S3) { S3.koy(M.kur(), 0); S3.zarSil(); S3.isaret({}); } yan(); cal('el'); await perde(`<div class="kz">${py(a.o[0], 'd')}<em>karşı</em>${py(a.o[1], 'd')}</div><b>${kac(ad(a.o[0]))} ile ${kac(ad(a.o[1]))}</b><span>${D.ayar.hedef} sayıda biter</span>`, 2500 * h); return; }
      if (a.t === 'el') { iz = null; if (S3) { S3.koy(M.kur(), 0); S3.zarSil(); S3.isaret({}); } yan(); await perde(`<b>${a.n}. el</b><span>${adY(a.kim)} başlıyor</span>`, 1400 * h); return; }
      if (a.t === 'ilkz') { yan(a.kim); if (S3) await S3.zarTek(a.z, a.zn, a.kim); await uyu(300 * h); return; }
      if (a.t === 'esit') { zarYaz('Aynı geldi'); await uyu(1100 * h); if (S3) S3.zarSil(); return; }
      if (a.t === 'ilk') { await perde(`${py(kimY(a.kim), 'd')}<b>${adY(a.kim)} başlıyor</b>`, 1500 * h); if (S3) S3.zarSil(); return; }
      if (a.t === 'zar') { iz = null; if (S3) S3.isaret({}); yan(a.kim); durum(`${adY(a.kim)} attı`); if (S3) await S3.zar(a.z, a.zn, a.kim); T.soyle(ses(M.zarNo(a.z))); zarYaz(M.zarAd(a.z), a.kim === 1); await uyu(450 * h); return; }
      if (a.t === 'gele') { await uyu(500 * h); cal('gele'); T.soyle(ses('gele')); await perde(`<b>Gele</b><span>${adY(a.kim)} oynayamıyor</span>`, 1700 * h, 'az'); return; }
      if (a.t === 'oyna') { yan(a.kim); if (S3) await S3.canli(a.kim, a.L, 560 * h); iz = { k: a.kim, L: a.L.map(m => m[0]).filter(x => x < 25) }; izle(); await uyu(160 * h); return; }
      if (a.t === 'katla') { cal('katla'); yan(1 - a.kim); await perde(`<b>${adY(a.kim)} katlıyor</b><span>Kabul edilirse bu el ${a.v} kat</span>`, 1900 * h); return; }
      if (a.t === 'kabul') { await perde(`<b>${adY(a.kim)} kabul etti</b><span>Bu el ${a.v} kat sayılır</span>`, 1600 * h); return; }
      if (a.t === 'ret' || a.t === 'pes') { await perde(`<b>${adY(a.kim)} eli bıraktı</b>`, 1500 * h); return; }
      if (a.t === 'elson') { yan(); cal('el'); if (a.mars) setTimeout(() => T.soyle(ses('mars')), 500); await perde(`${py(kimY(a.kim), 'd')}<b class="${a.mars ? 'by' : ''}">${a.mars ? 'Mars!' : `${adY(a.kim)} eli aldı`}</b><span>${a.mars ? adY(a.kim) + ', ' : ''}${a.puan} sayı</span><strong>${a.sk[0]} – ${a.sk[1]}</strong>`, 4300 * h, '', a.mars ? 30 : 0); return; }
      if (a.t === 'macson') { const i = D.sonuc ? D.sonuc.o[a.kim] : -1; cal('mac'); await perde(`${py(i, 'd')}<b class="by">${kac(ad(i))} kazandı</b><strong>${Math.max(a.sk[0], a.sk[1])} – ${Math.min(a.sk[0], a.sk[1])}</strong>${a.hukmen ? '<span>Rakibi masadan kalktı</span>' : ''}`, 5200 * h, 'bn', 46); }
    }
    function zarYaz(m, sag) { clearTimeout(zaT); const e = $('#tvZ'); e.innerHTML = `<b>${m}</b>`; e.className = 'gor' + (sag ? ' sag' : ''); zaT = setTimeout(() => { e.className = sag ? 'sag' : ''; }, 2600 * Math.max(.7, hz())); }
    function perdeSil() { clearTimeout(prT); const e = $('#tvP'); if (e && e.innerHTML) e.innerHTML = ''; }
    async function perde(h, ms, s = '', kf = 0) { let k = ''; for (let i = 0; i < kf; i++) k += `<i style="left:${(Math.random() * 100).toFixed(1)}%;background:${KNF[i % 5]};-webkit-animation-delay:${(Math.random() * 1.4).toFixed(2)}s;animation-delay:${(Math.random() * 1.4).toFixed(2)}s;animation-duration:${(2.4 + Math.random() * 1.8).toFixed(2)}s"></i>`; perdeSil(); $('#tvP').innerHTML = `<div class="vpr ${s}">${k}<div>${h}</div></div>`; await uyu(ms); if (!acik) return; const e = $('.vpr'); if (e) e.className += ' git'; prT = setTimeout(perdeSil, 280); }

    /* ---------- sağ taraf ---------- */
    const durum = h => yaz('#tvD', h ? `<p>${h}</p>` : '');
    function kart(y, su) { const S = D.S, i = kimY(y), k = D.kisi[i]; return `<div class="vkr${su ? ' su' : ''}">${py(i)}<div><b>${kac(ad(i))}</b><span>${k && k.yok && !k.bot ? 'Telefonu kapalı' : `${M.sayi(S.P[y])} adım kaldı`}</span></div>${D.ayar.kup && S.kup.v > 1 && S.kup.kim === y ? `<em>${S.kup.v}</em>` : ''}<strong>${S.sk[y]}</strong></div>`; }
    function yan(kim) {
      const S = D.S; if (!S) return; boyaKoy(); const su = y => kim !== undefined ? kim === y : S.faz === 'ilk' ? !S.ilk[y] : S.faz === 'katla' ? S.sira !== y : S.faz !== 'elson' && S.sira === y;
      yaz('#tvB', `${D.fik && D.fi < D.fik.length ? `Turnuva, ${D.fi + 1}. maç` : `${S.el}. el`}<small>${D.fik && D.fi < D.fik.length ? `${S.el}. el, ` : ''}${S.hedef} sayıda biter</small>`); yaz('#tvU', kart(1, su(1))); yaz('#tvA', kart(0, su(0))); const Q = D.sira.filter(i => S.o.indexOf(i) < 0); yaz('#tvQ', Q.length && !D.fik ? `<small>Sırada</small>${Q.slice(0, 4).map(i => py(i)).join('')}<b>${kac(ad(Q[0]))}</b>` : '');
    }
    let sonIm = ''; function altYazi() {
      const S = D.S, k = y => D.kisi[kimY(y)] || {}; if (D.durum !== 'oyun' || !S) return durum(''); const y = S.faz === 'katla' ? 1 - S.sira : S.sira, yk = k(y).yok && !k(y).bot, im = D.kn + S.faz; let m = '';
      if (S.faz === 'ilk') { const L = [0, 1].filter(q => !S.ilk[q]); m = L.length > 1 ? 'Büyük atan başlar' : `${adY(L[0])} zar atacak`; } else if (S.faz === 'elson') m = 'Sonraki el geliyor'; else if (yk) m = `${adY(y)} bekleniyor`; else if (S.faz === 'zar') m = `${adY(y)} zar atacak`; else if (S.faz === 'katla') m = `${adY(y)} düşünüyor`; else if (S.faz === 'gele') m = `${adY(y)} oynayamıyor`; else m = `${adY(y)} ${k(y).bot ? 'düşünüyor' : 'oynuyor'}`;
      durum(m); if (im !== sonIm && !k(y).bot && (S.faz === 'zar' || S.faz === 'ilk' || S.faz === 'katla')) cal('sira'); sonIm = im;
    }
    const sinif = () => { kok.firstChild.className = 'tvt d-' + D.durum; };
    function koy() {
      sinif(); const du = D.durum; if (du === 'oyun') { if (koy.du !== 'oyun') perdeSil(); koy.du = du; yan(); altYazi(); return; } const deg = koy.du !== du; koy.du = du; durum(''); clearTimeout(prT);
      if (du === 'lobi') { if (deg) diz(); else boyaKoy(); const L = D.sira, tr = D.ayar.tur === 't' && L.length > 2; $('#tvP').innerHTML = `<div class="vlb"><h1>Tavla</h1><p>${tr ? 'Turnuva, herkes herkesle' : L.length > 2 ? 'Kazanan masada kalır' : `${D.ayar.hedef} sayıda biter`}</p><ul>${L.map((i, n) => `<li>${py(i)}<b>${kac(ad(i))}</b></li>`).join('')}</ul></div>`; return; }
      const R = D.sonuc, bit = du === 'bitti', sm = R && R.sampiyon >= 0 && !bit ? R.sampiyon : -1, L = D.kisi.map((k, i) => i).filter(i => !D.kisi[i].gitti).sort((a, b) => D.kisi[b].g - D.kisi[a].g || D.kisi[b].av - D.kisi[a].av), sn = R && R.sonra && R.sonra[0] >= 0 && R.sonra[1] >= 0 ? R.sonra : null;
      $('#tvP').innerHTML = `<div class="vsn"><h1>${bit ? `Gecenin birincisi ${kac(ad(L[0]))}` : sm >= 0 ? `Turnuvanın birincisi ${kac(ad(sm))}` : R && R.o[R.kim] >= 0 ? `${kac(ad(R.o[R.kim]))} kazandı, ${Math.max(R.sk[0], R.sk[1])} – ${Math.min(R.sk[0], R.sk[1])}` : 'Maç bitti'}</h1><ol>${L.slice(0, 6).map((i, n) => `<li><em>${n + 1}</em>${py(i)}<b>${kac(ad(i))}</b><span>${D.kisi[i].mr ? `${D.kisi[i].mr} mars` : ''}</span><strong>${D.kisi[i].g} maç</strong></li>`).join('')}</ol>${!bit && sn ? `<p>Sırada <b>${kac(ad(sn[0]))} ile ${kac(ad(sn[1]))}</b></p>` : ''}</div>`; if (bit && deg) cal('mac');
    }
    function sohbet(x) { const e = document.createElement('div'); e.className = 'tvB'; const m = String(x.m); e.innerHTML = `${D.kisi[x.i] ? py(x.i) : ''}<b>${kac(m.length > 60 ? m.slice(0, 58) + '…' : m)}</b>`; const y = $('.tvB'); if (y) y.parentNode.removeChild(y); kok.firstChild.appendChild(e); cal('mesaj'); setTimeout(() => { if (e.parentNode) e.parentNode.removeChild(e); }, 4600); }
    const bekci = setInterval(() => { if (islenen && Date.now() - islT > 30000) { islenen = false; kuy = []; T.tazele(); } }, 2000);
    // Süre çubuğu sırası gelenin kartının altında yürür
    const sure = setInterval(() => { const S = D && D.S, e = $('#tvL'); if (!e) return; const t = S && D.durum === 'oyun' && S.biter && !islenen ? S.biter - simdi() : -1; e.style.width = t > 0 ? Math.min(100, t / S.sure * 100).toFixed(1) + '%' : 0; e.className = t > 0 && t < 10000 ? 'az' : ''; }, 500);
    function kapat() { acik = false; clearInterval(bekci); clearInterval(sure); clearTimeout(tikT); clearTimeout(prT); clearTimeout(zaT); g.removeEventListener('resize', boy); if (S3) S3.kapat(); S3 = null; kok.innerHTML = ''; }
    T.pano(''); document.body.className = 'e-tavla';
    (async () => { const L = ['gele', 'mars']; for (let a = 1; a < 7; a++) for (let b = 1; b <= a; b++) L.push(a * 10 + b); for (let i = 0; i < L.length && acik; i++) { try { await T.sesAl(ses(L[i])); } catch (e) { await uyu(400); } } })();
    return { al, yerlestir, kapat, sohbet, sonV, yer: () => ({ v: yer, a: 99, b: 0 }), olay: (t, v) => { if (t === 'ara') { araB = v; if (!islenen) araOyna(); } }, nabiz: y => { let f = false; D.kisi.forEach((k, i) => { const n = y.indexOf(i) >= 0 ? 1 : 0; if (!k.bot && !!k.yok !== !!n) { k.yok = n; f = true; } }); if (f && !islenen && D.durum === 'oyun') { yan(); altYazi(); } }, bilgi: () => `tavla v${D && D.v}`, _: { D: () => D, mesgul: () => islenen, S3: () => S3, yer: () => yer } };
  }
  g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { tavla: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
