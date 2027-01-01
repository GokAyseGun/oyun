// Bil Bakalım Kim'in TV ekranı: panolar kutudaki gibi yan yana, üstte soru ve cevap. Kapanan kapak öne devrilir. Gizli kişiler ancak el bitince gelir.
(function (g) {
  'use strict';
  const X = g.BILKIM, KISI = X.KISI, BUL = X.BUL, TR = ['Mavi', 'Kırmızı', 'Sarı'], KNF = ['#F6C945', '#D33F31', '#2C6FC4', '#2FA866', '#F5F0E4'], KOL = { 2: { 16: [4, 4], 24: [6, 4], 36: [9, 4] }, 3: { 16: [4, 4], 24: [5, 5], 36: [6, 6] } };
  const kac = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), nu = n => (n < 10 ? '0' : '') + n, res = (n, b) => `<img src="bil/yuz/${b ? '' : 'k/'}${nu(n)}.webp" alt="">`;
  const nin = s => kac(s) + X.EK.nin(s);

  function kur(T) {
    const kok = T.sahne, $ = s => kok.querySelector(s), $$ = s => Array.from(kok.querySelectorAll(s)); let D = null, acik = true, tikT = 0, yer = 0, prT = 0, pnK = '', sonSn = -1, sn = 0; const { nota, gur } = T, simdi = T.simdi;
    const SES = { kap: () => { gur(0, 2, 620, .035, 1.1); gur(.045, 1, 300, .05, .8); }, ac: () => gur(0, 1.3, 900, .03, 1.2), evet: () => { nota(0, 659, .2, .14); nota(.1, 988, .5, .14); }, hayir: () => { nota(0, 294, .22, .16); nota(.13, 220, .5, .16); }, gecersiz: () => { nota(0, 196, .2, .15, 'square'); nota(.22, 196, .35, .15, 'square'); }, bildi: () => { [523, 659, 784, 1046].forEach((f, i) => nota(1 + i * .1, f, .6, .15)); }, degil: () => { [330, 294, 247].forEach((f, i) => nota(1 + i * .16, f, .5, .15)); }, merak: () => { nota(0, 196, .9, .1, 'sine'); nota(.45, 208, .6, .1, 'sine'); }, sira: () => { nota(0, 660, .2, .07); nota(.12, 880, .3, .07); }, el: () => { for (let i = 0; i < 24; i++) gur(i * .04, .8, 450 + i * 18, .035, 1); nota(1.05, 784, .5, .1); }, tik: () => gur(0, 1.6, 2300, .022, 3), mac: () => { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => nota(i * .15, f, .8, .15)); [523, 659, 784].forEach(f => nota(1.15, f, 1.6, .08)); for (let i = 0; i < 44; i++) gur(.7 + i * .075 + Math.random() * .05, .55, 1400 + Math.random() * 1100, .05); }, mesaj: () => nota(0, 1046, .12, .05) }, cal = k => { try { SES[k](); } catch (e) { void e; } };
    const adH = i => D.kisi[i] ? D.kisi[i].ad : 'Kalktı', ad = i => kac(adH(i)), taH = (v, s) => { const Q = v.S ? v.S.X : v.sonuc ? v.sonuc.X : [], x = Q[s]; return !x ? '' : x.bot ? 'Bilgisayar' : x.o.length > 1 ? `${TR[s]} takım` : x.o.length && v.kisi[x.o[0]] ? v.kisi[x.o[0]].ad : 'Kalktı'; }, tAd = s => kac(taH(D, s)), yaz = (s, h) => { const e = $(s); if (e && e.getAttribute('data-h') !== h) { e.setAttribute('data-h', h); e.innerHTML = h; return true; } return false; }, sinif = (e, k, v) => { if (e) { if (v) e.classList.add(k); else e.classList.remove(k); } };
    kok.innerHTML = '<div class="bilv"><div id="bvU"></div><div id="bvB"></div><div id="bvO"></div><div id="bvP"></div></div>'; const V = kok.firstChild;

    const sonV = () => D.v;
    function al(v) { if (v.v <= D.v) return; const e = D; D = v; adimlar(v, e); yer = v.v; T.bildir(); koy(); tik(); }
    function yerlestir(c) { D = c; yer = c.v; T.bildir(); koy(); tik(); }
    function tik() { clearTimeout(tikT); if (D.durum !== 'oyun' || !D.uyan) return; const v = D.v; tikT = setTimeout(async () => { const c = await T.iste({ is: 'tik', oyun: 'bil', izle: T.izle() }); if (!acik || D.v !== v) return; if (!c || c.hata) { tikT = setTimeout(tik, 2000); return; } if (c.ayni) { if (c.v > D.v) return void T.tazele(); if (c.uyan) { D.uyan = Math.max(c.uyan, simdi() + 400); tik(); } } else al(c); }, Math.max(40, D.uyan - simdi() + 300)); }
    function adimlar(v, e) {
      for (const a of v.A || []) {
        if (a.t === 'mac') cal('mac'); else if (a.t === 'el') { if (a.n > 1) cal('el'); perde(`<b>${a.n}. el</b><span>Yeni yüzler geldi</span>`, '', 1500); } else if (a.t === 'cevap') { cal(a.c ? 'evet' : 'hayir'); perde(`<span>${a.q ? BUL[a.q].s : a.dz ? 'Cevap düzeltildi' : `${kac(taH(v, a.s))} sordu`}</span><b>${a.c ? 'Evet' : 'Hayır'}</b>`, a.c ? 'e' : 'h', 2100); }
        else if (a.t === 'gecersiz') { cal('gecersiz'); perde('<b>Geçersiz soru</b><span>Ten rengi, cinsiyet, isim ve ikili soru sorulmaz</span>', 'h', 2800); } else if (a.t === 'tahmin') { const k = KISI[a.k]; cal('merak'); cal(a.d ? 'bildi' : 'degil'); perde(`<i>${res(a.k, 1)}</i><span>${kac(taH(v, a.s))} tahmin etti</span><b>${kac(k.ad)} ${X.EK.mi(k.ad)}?</b><em>${a.d ? 'Doğru, buldu!' : 'Hayır, o değil'}</em>`, `th ${a.d ? 'd' : 'y'}`, 2900, a.d ? 26 : 0); }
        else if (a.t === 'sure') { cal('hayir'); perde('<b>Süre doldu</b>', 'h', 1300); } else if (a.t === 'macson') cal('mac');
      } void e;
    }
    const kagit = n => { let k = ''; for (let i = 0; i < n; i++) k += `<u class="kf" style="left:${(Math.random() * 100).toFixed(1)}%;background:${KNF[i % 5]};-webkit-animation-delay:${(1 + Math.random()).toFixed(2)}s;animation-delay:${(1 + Math.random()).toFixed(2)}s;animation-duration:${(2.4 + Math.random() * 1.8).toFixed(2)}s"></u>`; return k; };
    function perde(h, s, ms, kf) { clearTimeout(prT); const e = $('#bvP'); e.innerHTML = `<div class="bilp ${s}">${kagit(kf || 0)}<div>${h}</div></div>`; prT = setTimeout(() => { const y = $('.bilp'); if (y) y.className += ' git'; prT = setTimeout(() => { e.innerHTML = ''; }, 260); }, ms); }

    /* ---------- panolar ---------- */
    function pano() {
      const S = D.S, nx = S.X.length, n = S.yz.length, K = KOL[nx][n], an = `${D.mac}.${S.el}.${nx}.${n}.${S.yz[0]}`;
      if (pnK !== an) {
        pnK = an; const W = nx === 2 ? 48.5 : 32.2, G = (W - 1) / K[0], Y = 74.6 / K[1]; $('#bvB').innerHTML = S.X.map((x, s) => `<div class="bilt t${s}" style="left:${(nx === 2 ? [1, 50.5] : [1, 33.9, 66.8])[s]}vw;width:${W}vw"><div class="bilb"></div><div class="bily k${n} x${nx}">${S.yz.map((q, i) => `<div class="bilk" style="left:${(.5 + G * (i % K[0])).toFixed(3)}vw;top:${(.9 + Y * Math.floor(i / K[0])).toFixed(3)}vh;width:${(G - .45).toFixed(3)}vw;height:${(Y - .9).toFixed(3)}vh"><div>${res(q)}<b>${kac(KISI[q].ad)}</b></div></div>`).join('')}</div></div>`).join('');
        S.X.forEach((x, s) => { const Lk = $$(`.bilt.t${s} .bilk`); for (let i = 0; i < n; i++) if (x.c[i] === '1') Lk[i].className = 'bilk kp'; });
      }
      let ka = 0, ac = 0; S.X.forEach((x, s) => { const tp = $(`.bilt.t${s}`), h = `<b>${tAd(s)}${x.o.length > 1 ? `<small>${x.o.map(ad).join(', ')}</small>` : ''}</b><span>${x.dis ? 'elendi' : `${x.c.split('0').length - 1} yüz`}</span><strong>${x.p}</strong>`, b = tp.firstChild; if (b.getAttribute('data-h') !== h) { b.setAttribute('data-h', h); b.innerHTML = h; } sinif(tp, 'su', S.s === s && ['soru', 'cevir', 'son'].indexOf(S.faz) >= 0); sinif(tp, 'dis', x.dis); const Lk = tp.lastChild.children; let sr = 0; for (let i = 0; i < n; i++) { const k = x.c[i] === '1', v = Lk[i].className.indexOf('kp') > 0; if (k !== v) { const y = Lk[i], c = k ? 'bilk kp' : 'bilk'; if (k) ka++; else ac++; if (sr) setTimeout(() => { y.className = c; }, sr * 55); else y.className = c; sr++; } } });
      if (ka) for (let i = 0; i < Math.min(8, ka); i++) setTimeout(() => cal('kap'), i * 70); else if (ac) cal('ac');
    }
    function ust() {
      const S = D.S, x = S.X[S.s], kim = x.bot ? 'Bilgisayar' : S.an >= 0 ? adH(S.an) : taH(D, S.s), he = taH(D, x.h), so = S.sor; let h;
      if (S.faz === 'sec') { const b = S.X.map((q, i) => i).filter(i => !S.X[i].hz); h = `<b>Gizli kişiler seçiliyor</b><span>${b.map(tAd).join(', ')} bekleniyor</span>`; } else if (S.faz === 'son') h = `<b>${kac(kim)} için son hak</b><span>${nin(he)} kişisini bulursa el berabere biter</span>`;
      else if (S.faz === 'cevir') h = `<em class="${so.c ? 'e' : 'h'}">${so.c ? 'Evet' : 'Hayır'}</em><b>${so.q ? BUL[so.q].s : `${kac(kim)} sordu`}</b><span>${kac(kim)} uymayan yüzleri kapatıyor</span>`; else h = `<b>${x.bot ? 'Bilgisayar düşünüyor' : kac(kim)}</b><span>${nin(he)} kişisini arıyor</span>`;
      if (S.faz === 'soru' && !x.bot) h = `<b>${kac(kim)} soruyor</b><span>${nin(he)} kişisini arıyor</span>`; yaz('#bvU', `<div class="bilu${S.faz === 'cevir' ? ' cv' : ''}">${h}</div>${S.biter ? '<i id="bvS"></i>' : ''}`); saat(1);
    }
    function elson() {
      const S = D.S, kz = S.kz || [], b = kz.length > 1 ? 'Berabere, iki taraf da buldu' : `${S.el}. eli ${tAd(kz[0])} aldı`; yaz('#bvO', `<div class="bile"><h1>${b}</h1><div class="n${S.X.length}">${S.X.map((x, s) => x.g === undefined ? '' : `<section class="t${s}${kz.indexOf(s) >= 0 ? ' kz' : ''}"><i>${res(S.yz[x.g], 1)}</i><b>${kac(KISI[S.yz[x.g]].ad)}</b><span>${nin(taH(D, s))} kişisi</span><strong>${x.p}</strong></section>`).join('')}</div></div>`);
    }
    function koy() {
      const du = D.durum; V.className = 'bilv o-' + du + (du === 'oyun' ? ' f-' + D.S.faz : ''); if (du === 'oyun') { pano(); ust(); if (D.S.faz === 'elson') { clearTimeout(sn); sn = setTimeout(() => { if (acik && D.S && D.S.faz === 'elson') elson(); }, $('.bilp.th') ? 2600 : 0); } else { clearTimeout(sn); yaz('#bvO', ''); } return; }
      clearTimeout(sn); pnK = ''; $('#bvB').innerHTML = ''; yaz('#bvU', ''); const A = D.ayar; if (du === 'lobi') {
        const tek = D.kisi.length < 2, B = [`${A.yz} yüz`, A.el > 1 ? `${A.el} el` : 'Tek el', tek ? 'Bilgisayara karşı' : A.ses ? 'Sorular sesli' : 'Sorular listeden', A.sn ? `${A.sn} saniye` : 'Süresiz']; yaz('#bvO', `<div class="bill"><h1>Bil Bakalım Kim</h1><p>${B.join(', ')}</p>${D.takim ? D.takim.map((L, t) => `<section class="t${t}"><h2>${TR[t]} takım</h2><ul>${L.map(i => `<li>${ad(i)}</li>`).join('')}</ul></section>`).join('') : `<section class="tkb"><h2>Oyuncular</h2><ul>${D.sira.map(i => `<li>${ad(i)}</li>`).join('')}</ul></section>`}<div class="bilyz">${[0, 30, 11, 38, 7, 52, 20, 59].map(i => `<i>${res(i)}</i>`).join('')}</div></div>`); return; }
      const Q = D.sonuc, bit = du === 'bitti' || !Q, L = D.kisi.map((k, i) => i).sort((a, b) => D.kisi[b].g - D.kisi[a].g || D.kisi[b].e - D.kisi[a].e); yaz('#bvO', bit ? `<div class="bils"><h1>Gecenin birincisi ${L.length ? ad(L[0]) : ''}</h1><ol>${L.slice(0, 6).map((i, n) => `<li class="${n ? '' : 'kz'}"><em>${n + 1}</em><b>${ad(i)}</b><strong>${D.kisi[i].g} oyun</strong></li>`).join('')}</ol></div>` : `<div class="bils"><h1>${!Q.kz.length ? 'El alan olmadı' : Q.kz.length > 1 ? 'Oyun berabere bitti' : `${kac(taH({ sonuc: Q, kisi: D.kisi }, Q.kz[0]))} kazandı`}</h1><div class="n${Q.X.length}">${Q.X.map((x, s) => `<section class="t${s}"><b>${kac(taH({ sonuc: Q, kisi: D.kisi }, s))}</b><strong>${x.p}</strong>${x.o.length > 1 ? `<p>${x.o.map(ad).join(', ')}</p>` : ''}</section>`).join('')}</div></div>`);
    }
    function saat(zorla) { const S = D && D.S, e = $('#bvS'); if (!S || !S.biter || !e) return; const k = Math.max(0, Math.min(S.sure, S.biter - Math.max(simdi(), S.bas))), s = Math.ceil(k / 1000); if (!zorla && s === sonSn) return; if (s !== sonSn && s <= 5 && s > 0) cal('tik'); sonSn = s; e.textContent = s; e.className = s <= 10 ? 'az' : ''; }
    const saatT = setInterval(() => { try { saat(); } catch (e) { void e; } }, 200);
    function sohbet(x) { const e = document.createElement('div'); e.className = 'bilm'; const m = String(x.m); e.innerHTML = `<b>${kac(x.ad)}</b> ${kac(m.length > 60 ? m.slice(0, 58) + '…' : m)}`; const y = $('.bilm'); if (y) y.parentNode.removeChild(y); V.appendChild(e); cal('mesaj'); setTimeout(() => { if (e.parentNode) e.parentNode.removeChild(e); }, 4200); }
    function kapat() { acik = false; clearInterval(saatT); clearTimeout(tikT); clearTimeout(prT); clearTimeout(sn); kok.innerHTML = ''; }
    T.pano(''); document.body.className = 'e-bil'; for (let n = 0; n < 60; n++) { const r = new Image(); r.src = `bil/yuz/k/${nu(n)}.webp`; }
    return { al, yerlestir, kapat, sohbet, sonV, yer: () => ({ v: yer, a: 99, b: 0 }), nabiz: y => { let f = false; D.kisi.forEach((k, i) => { const n = y.indexOf(i) >= 0 ? 1 : 0; if (!!k.yok !== !!n) { k.yok = n; f = true; } }); if (f) koy(); }, bilgi: () => `bil v${D && D.v}`, _: { D: () => D, mesgul: () => false, yer: () => yer } };
  }
  g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { bil: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
