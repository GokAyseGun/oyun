// Okeyin TV ekranı: solda üç boyutlu masa, sağda puanlar ve okey. Kimsenin eli buraya gelmez; yalnız biten el gösterilir.
(function (g) {
  'use strict';
  const HIZ = { y: 1.35, n: 1, h: .6 }, KNF = ['#E8B030', '#C31F1A', '#BFE2F0', '#1763B8', '#F4E9CF'], M = g.OKEY, TS = g.OKEYT.html;
  const kac = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), uyu = ms => new Promise(r => setTimeout(r, ms));

  function kur(T) {
    const kok = T.sahne, $ = s => kok.querySelector(s); let D = null, S3 = null, acik = true, kuy = [], islenen = false, islT = 0, tikT = 0, yer = 0, prT = 0, akt = -1; const { nota, gur } = T, ses = k => 'okey/ses/' + k + '.mp3';
    const SES = { tas: u => { gur(0, 1.2 * u, 2100 + Math.random() * 400, .03, 2); }, at: () => { gur(0, 2.2, 1200 + Math.random() * 200, .05, 1.5); gur(.004, 1, 2800, .025); nota(0, 170, .07, .04); }, bit: () => { gur(0, 2.6, 1000, .07); gur(.006, 1.2, 2500, .03); nota(0, 150, .12, .07); }, sira: () => { nota(0, 660, .25, .09); nota(.12, 880, .4, .09); }, gos: () => { nota(0, 587, .2, .1); nota(.14, 784, .2, .1); nota(.28, 988, .5, .1); }, el: () => [523, 659, 784, 1046].forEach((f, i) => nota(i * .13, f, .6, .13)), bos: () => { nota(0, 330, .22, .09); nota(.17, 247, .4, .09); }, mac: () => { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => nota(i * .15, f, .8, .15)); [523, 659, 784].forEach(f => nota(1.15, f, 1.6, .08)); for (let i = 0; i < 44; i++) gur(.7 + i * .075 + Math.random() * .05, .55, 1400 + Math.random() * 1100, .05); }, mesaj: () => nota(0, 1046, .12, .05) }, cal = (k, u) => { try { SES[k](u); } catch (e) { void e; } };
    const simdi = T.simdi, ad = i => D.kisi[i] ? kac(D.kisi[i].ad.replace('Bilgisayar ', '')) : 'Kalktı', adY = y => ad(D.S.o[y]), hz = () => (HIZ[D.ayar.hiz] || 1) * (kuy.length > 2 ? .3 : 1), yaz = (s, h) => { const e = $(s); if (e && e.getAttribute('data-h') !== h) { e.setAttribute('data-h', h); e.innerHTML = h; } };
    kok.innerHTML = '<div class="okv"><div id="okC"></div><div id="okN0" class="okn"></div><div id="okN1" class="okn"></div><div id="okN2" class="okn"></div><div id="okN3" class="okn"></div><div id="okR"><div id="okB"></div><div id="okO"></div><div id="okK"></div><div id="okD"></div></div><div id="okL"></div><div id="okP"></div></div>';
    const tuval = document.createElement('canvas'); $('#okC').appendChild(tuval); try { S3 = g.OKEY3.kur(tuval, { egim: 67, fov: 22, pay: .985, doku: { masa: 'okey/masa.webp', ist: 'okey/istaka.webp' }, ses: cal }); } catch (e) { console.warn('masa', e); S3 = null; }
    const boy = () => { if (!S3) return; const e = $('#okC'); S3.boyut(e.clientWidth, e.clientHeight, Math.min(1.5, g.devicePixelRatio || 1)); }; boy(); g.addEventListener('resize', boy); tuval.addEventListener('webglcontextlost', () => { if (acik) setTimeout(() => location.reload(), 800); });

    const bildir = T.bildir, sonV = () => kuy.length ? kuy[kuy.length - 1].v : D.v;
    function al(v) { if (v.v <= sonV()) return; kuy.push(v); isle(); }
    function yerlestir(c) { D = c; kuy = []; akt = -1; perdeSil(); diz(); koy(); yer = c.v; bildir(); tik(); }
    function tik() { clearTimeout(tikT); if (D.durum !== 'oyun' || !D.uyan) return; const v = D.v; tikT = setTimeout(async () => { const c = await T.iste({ is: 'tik', oyun: 'okey', izle: T.izle() }); if (!acik || D.v !== v) return; if (!c || c.hata) { tikT = setTimeout(tik, 3000); return; } if (c.ayni) { if (c.v > sonV()) return void T.tazele(); if (c.uyan) { D.uyan = Math.max(c.uyan, simdi() + 800); tik(); } } else al(c); }, Math.max(60, D.uyan - simdi() + 90 + (D.kisi.filter(k => !k.bot && !k.yok).length + 1) * 700)); }
    const BOS = { kal: 50, gos: -1, at: [[], [], [], []], an: [0, 0, 0, 0], hs: [0, 0, 0, 0] };
    function diz() { if (!S3) return; const S = D.S; S3.koy(S && S.gos !== undefined ? { kal: S.kal, gos: S.gos, at: S.at, an: S.an, hs: S.hs, son: S.son && !S.son.bos ? S.son.tas : -1 } : BOS, 0); }
    async function isle() {
      if (islenen) return; islenen = true; islT = Date.now(); try { while (kuy.length && acik) { const v = kuy.shift(); D = v; if (v.durum === 'oyun' && v.S.faz !== 'elson') perdeSil(); if (v.durum === 'oyun') sinif();
        for (let i = 0; i < (v.A || []).length && acik; i++) { islT = Date.now(); try { await Promise.race([oynat(v.A[i]), uyu(20000)]); } catch (e) { console.warn('adım', v.A[i].t, e); } }
        if (!acik) return; akt = -1; diz(); yer = v.v; bildir(); koy(); tik(); } } finally { islenen = false; akt = -1; }
    }
    async function oynat(a) {
      const h = hz(), S = D.S, es = D.ayar.es; akt = a.kim === undefined ? -1 : a.kim;
      if (a.t === 'mac') { if (S3) S3.koy(BOS, 0); yan(); cal('el'); await perde(`<b>${es ? `${adY(0)} ve ${adY(2)}` : a.n > 1 ? `${a.n}. oyun` : 'Oyun başlıyor'}</b><span>${es ? `karşı ${adY(1)} ve ${adY(3)}` : D.ayar.bit === 'e' ? `${D.ayar.el} el oynanır` : `${D.ayar.pu} puandan düşülür`}</span>`, 2200 * h); return; }
      if (a.t === 'el') { perdeSil(); yan(); durum('Taşlar dağıtılıyor'); if (S3) await S3.dagit({ kal: 48, gos: a.gos, hs: [0, 1, 2, 3].map(q => q === a.bas ? 15 : 14) }, 0, 2900 * h); okey(); await perde(`<b>${adY(a.bas)} başlıyor</b><span>${a.n}. el, okey ${M.RENK[S.ok / 13 | 0].toLowerCase()} ${S.ok % 13 + 1}${a.kat > 1 ? ', puanlar iki kat' : ''}</span>`, 1300 * h, 'az'); return; }
      if (a.t === 'gos') { S.p = a.p; yan(); cal('gos'); T.soyle(ses('gosterge')); await perde(`<div class="bt">${TS(S.gos, -1)}</div><b>${adY(a.kim)} göstergeyi gösterdi</b><span>${es ? 'Rakip takımdan' : 'Diğerlerinden'} ${Math.max.apply(null, a.dus)} düştü</span>`, 1800 * h, 'az'); return; }
      if (a.t === 'cek') { yan(); durum(`${adY(a.kim)} ${a.sol ? 'soldan aldı' : 'taş çekti'}`); if (S3) await S3.cek(a.kim, a.sol, a.tas === undefined ? -1 : a.tas, 560 * h); await uyu(100 * h); return; }
      if (a.t === 'at') { yan(); if (S3) await S3.at(a.kim, a.tas, 520 * h); await uyu(140 * h); return; }
      if (a.t === 'bos') { cal('bos'); await uyu(300 * h); elSonu({ bos: 1, kim: -1 }); await uyu((D.ayar.hiz === 'y' ? 300 : 2000) * h); return; }
      if (a.t === 'bit') { yan(); durum(`${adY(a.kim)} bitti`); if (S3) await S3.bit(a.kim, a.tas, 800 * h); T.soyle(ses(a.okeyle ? 'okey' : a.cift ? 'cift' : 'bitti')); await uyu(700 * h); cal('el'); S.p = a.p; yan(); elSonu(a, a.okeyle || a.cift ? 30 : 0); await uyu((D.ayar.hiz === 'y' && D.durum === 'oyun' ? 600 : 5200) * h); return; }
      if (a.t === 'macson') { cal('mac'); await perde(`<b class="by">${a.kz.map(adY).join(' ve ')}</b><span>oyunu kazandı</span><strong>${a.p[a.kz[0]]} puan</strong>`, 5200 * h, 'bn', 46); }
    }
    const nasil = s => s.cift ? s.okeyle ? 'Çift bitti, üstelik okey attı' : 'Çift bitti' : s.okeyle ? 'Okey atarak bitti' : 'Bitti', kagit = n => { let k = ''; for (let i = 0; i < n; i++) k += `<i class="kf" style="left:${(Math.random() * 100).toFixed(1)}%;background:${KNF[i % 5]};-webkit-animation-delay:${(Math.random() * 1.4).toFixed(2)}s;animation-delay:${(Math.random() * 1.4).toFixed(2)}s;animation-duration:${(2.4 + Math.random() * 1.8).toFixed(2)}s"></i>`; return k; };
    // Biten el açılır: perler, ortaya bırakılan taş ve kimden kaç düştüğü
    function elSonu(s, kf) { const S = D.S; perdeSil(); $('#okP').innerHTML = `<div class="okvp el">${kagit(kf || 0)}<div>${s.bos ? '<b>Taşlar bitti</b><span>Bu elde kimsenin puanı düşmedi</span>' : `<b>${adY(s.kim)}</b><span>${nasil(s)}${s.dus ? `, ${D.ayar.es ? 'rakip takımdan' : 'diğerlerinden'} ${s.puan} düştü` : ''}</span><p class="pr">${s.per.map(p => `<em>${p.map(t => TS(t, S.ok)).join('')}</em>`).join('')}</p><p class="sn">${TS(s.tas, S.ok)}<small>Ortaya bıraktığı taş</small></p>`}</div></div>`; }
    function perdeSil() { clearTimeout(prT); const e = $('#okP'); if (e && e.innerHTML) e.innerHTML = ''; }
    async function perde(h, ms, s = '', kf = 0) { perdeSil(); $('#okP').innerHTML = `<div class="okvp ${s}">${kagit(kf)}<div>${h}</div></div>`; await uyu(ms); if (!acik) return; const e = $('.okvp'); if (e) e.className += ' git'; prT = setTimeout(perdeSil, 280); }

    /* ---------- sağ taraf ---------- */
    const durum = h => yaz('#okD', h ? `<p>${h}</p>` : '');
    const okey = () => { const S = D.S; yaz('#okO', S && S.ok !== undefined ? `${TS(S.ok * 2, -1)}<b>Okey</b><small>${S.kal} taş kaldı</small>` : ''); };
    function yan() {
      const S = D.S; if (!S) return; const su = y => akt >= 0 ? akt === y : S.faz !== 'elson' && S.sira === y, yk = y => { const k = D.kisi[S.o[y]]; return k && k.yok && !k.bot; };
      yaz('#okB', `${S.el}. el${D.ayar.bit === 'e' ? ` / ${D.ayar.el}` : ''}${S.kat > 1 ? '<small>Puanlar iki kat</small>' : ''}`); okey();
      yaz('#okK', D.ayar.es ? [0, 1].map(t => `<div class="okvk iki${su(t) || su(t + 2) ? ' su' : ''}"><b>${adY(t)}</b><b>${adY(t + 2)}</b><strong>${S.p[t]}</strong></div>`).join('') : [0, 1, 2, 3].map(y => `<div class="okvk${su(y) ? ' su' : ''}"><b>${adY(y)}</b>${yk(y) ? '<small>Telefonu kapalı</small>' : ''}<strong>${S.p[y]}</strong></div>`).join(''));
      for (let y = 0; y < 4; y++) { const e = $('#okN' + y), c = 'okn' + (su(y) ? ' su' : ''); yaz('#okN' + y, `<b>${adY(y)}</b>`); if (e.className !== c) e.className = c; }
    }
    let sonIm = ''; function altYazi() { const S = D.S; if (D.durum !== 'oyun' || !S) return durum(''); if (S.faz === 'elson') return durum(D.ayar.hiz === 'y' ? 'Yeni el telefondan başlar' : 'Yeni el geliyor'); const k = D.kisi[S.o[S.sira]] || {}, im = D.kn + S.faz; durum(`${adY(S.sira)} ${k.yok && !k.bot ? 'bekleniyor' : k.bot ? 'düşünüyor' : S.faz === 'cek' ? 'taş çekecek' : 'taş atacak'}`); if (im !== sonIm && !k.bot && S.faz === 'cek') cal('sira'); sonIm = im; }
    const sinif = () => { kok.firstChild.className = 'okv o-' + D.durum; };
    function koy() {
      sinif(); const du = D.durum, deg = koy.du !== du; koy.du = du; if (du === 'oyun') { yan(); altYazi(); if (D.S.faz === 'elson' && D.S.son && !$('.okvp')) elSonu(D.S.son); return; } durum(''); clearTimeout(prT);
      if (du === 'lobi') { if (deg) diz(); const L = D.mas, iz = D.sira.filter(i => L.indexOf(i) < 0), a = y => L[y] >= 0 ? `<b>${ad(L[y])}</b>` : '<b class="bs">Bilgisayar</b>'; $('#okP').innerHTML = `<div class="okvl"><h1>Okey</h1><p>${D.ayar.bit === 'e' ? `${D.ayar.el} el oynanır` : `${D.ayar.pu} puandan, biri sıfırlayınca biter`}</p>${D.ayar.es ? `<h2>Birinci takım</h2><ul><li>${a(0)}</li><li>${a(2)}</li></ul><h2>İkinci takım</h2><ul><li>${a(1)}</li><li>${a(3)}</li></ul>` : `<ul>${[0, 1, 2, 3].map(y => `<li>${a(y)}</li>`).join('')}</ul>`}${iz.length ? `<h2>Sırada ${iz.map(ad).join(', ')}</h2>` : ''}</div>`; return; }
      const R = D.sonuc, bit = du === 'bitti', L = D.kisi.map((k, i) => i).filter(i => !D.kisi[i].bot).sort((a, b) => D.kisi[b].g - D.kisi[a].g || D.kisi[b].ew - D.kisi[a].ew);
      $('#okP').innerHTML = bit || !R ? `<div class="okvs"><h1>Gecenin birincisi ${L.length ? ad(L[0]) : ''}</h1><ol>${L.slice(0, 6).map((i, n) => `<li class="${n ? '' : 'kz'}"><em>${n + 1}</em><b>${ad(i)}</b><strong>${D.kisi[i].g} oyun</strong></li>`).join('')}</ol></div>` : `<div class="okvs"><h1>${R.kz.map(y => ad(R.o[y])).join(' ve ')} kazandı</h1><ol>${[0, 1, 2, 3].sort((a, b) => R.p[b] - R.p[a]).map((y, n) => `<li class="${R.kz.indexOf(y) >= 0 ? 'kz' : ''}"><em>${n + 1}</em><b>${ad(R.o[y])}</b><strong>${R.p[y]}</strong></li>`).join('')}</ol></div>`; if (bit && deg) cal('mac');
    }
    function sohbet(x) { const e = document.createElement('div'); e.className = 'okvb'; const m = String(x.m); e.innerHTML = `<b>${kac(x.ad)}</b> ${kac(m.length > 60 ? m.slice(0, 58) + '…' : m)}`; const y = $('.okvb'); if (y) y.parentNode.removeChild(y); kok.firstChild.appendChild(e); cal('mesaj'); setTimeout(() => { if (e.parentNode) e.parentNode.removeChild(e); }, 4600); }
    const bekci = setInterval(() => { if (islenen && Date.now() - islT > 30000) { islenen = false; kuy = []; T.tazele(); } }, 2000);
    const sure = setInterval(() => { const S = D && D.S, e = $('#okL'); if (!e) return; const t = S && D.durum === 'oyun' && S.biter && !islenen ? S.biter - simdi() : -1; e.style.width = t > 0 ? Math.min(100, t / S.sure * 100).toFixed(1) + '%' : 0; e.className = t > 0 && t < 10000 ? 'az' : ''; }, 500);
    function kapat() { acik = false; clearInterval(bekci); clearInterval(sure); clearTimeout(tikT); clearTimeout(prT); g.removeEventListener('resize', boy); if (S3) S3.kapat(); S3 = null; kok.innerHTML = ''; }
    T.pano(''); document.body.className = 'e-okey';
    (async () => { for (const k of ['okey', 'cift', 'bitti', 'gosterge']) { if (!acik) return; try { await T.sesAl(ses(k)); } catch (e) { await uyu(400); } } })();
    return { al, yerlestir, kapat, sohbet, sonV, yer: () => ({ v: yer, a: 99, b: 0 }), nabiz: y => { let f = false; D.kisi.forEach((k, i) => { const n = y.indexOf(i) >= 0 ? 1 : 0; if (!k.bot && !!k.yok !== !!n) { k.yok = n; f = true; } }); if (f && !islenen && D.durum === 'oyun') { yan(); altYazi(); } }, bilgi: () => `okey v${D && D.v}`, _: { D: () => D, mesgul: () => islenen, S3: () => S3, yer: () => yer } };
  }
  g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { okey: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
