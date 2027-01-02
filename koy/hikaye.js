// İzbe Köy'ün hikâye ekranı: oyuna ilk girişte açılır, anlatıcı okur, "Geç" ile oyuna geçilir. Ana ekran da oyun sayfası da bunu kullanır.
(function (g) {
  'use strict';
  const D = g.KOY_SOZ;
  // o: { kok: 'koy/' klasörünün bulunduğu yer ('' ya da '../'), v, cikis(): ses çıkışı, dokun: ses için önce dokunmak gerekir }. Kapanınca çözülen söz döner
  function ac(o) {
    return new Promise(bitti => {
      const e = document.createElement('div'); e.className = 'kyHk'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Köyün hikâyesi'); e.innerHTML = '<div class="kyHs_"></div><h1>İzbe Köy</h1><div class="kyHm"><div class="kyHy">' + D.HIKAYE.map(p => '<p>' + p + '</p>').join('') + '</div></div><footer><small>Dinlemek için ekrana dokun</small><button type="button">Geç</button></footer>'; document.body.appendChild(e);
      const kt = e.querySelector('.kyHs_'), P = [].slice.call(e.querySelectorAll('p')), m = e.querySelector('.kyHm'), boy = () => Math.max(kt.clientWidth, Math.round(kt.clientHeight * 1920 / 1080)); let SH = null, bas = false, bek = 0, kapali = false, dz = 0;
      const S = g.KOY_SES.kur({ kok: o.kok + 'koy/ses/', v: 2, cikis: o.cikis, ad: () => '', parca: L => { const i = +String(L[0]).slice(1) - 1; P.forEach((p, j) => { p.className = j === i ? 'su' : j < i ? 'ok' : ''; }); const p = P[i]; if (p) try { m.scrollTo({ top: p.offsetTop - 24, behavior: 'smooth' }); } catch (x) { m.scrollTop = p.offsetTop - 24; } if (i === P.length - 1) S.alt('dua', .45); } });
      try { SH = g.KOY_SAHNE.kur(kt, { kok: o.kok, v: o.v, en: boy(), ek: Math.min(2, g.devicePixelRatio || 1), hafif: 1, ses: (a, y, k) => S.efekt(a, y, k * .6) }); SH.ver({ gece: 1, tur: 2, isik: Array(15).fill(0).map((x, i) => i % 3 ? 1 : 0), kahve: 1 }); SH.bak([700, 640], 1.25, .5); dz = setTimeout(() => SH && SH.bak([1180, 560], 1.45, .5), 1200); } catch (x) { console.warn('sahne', x); }
      const basla = () => { if (bas) return; if (!o.cikis()) { if (++bek === 4) e.className += ' sessiz'; return; } bas = true; e.className = 'kyHk'; S.ortam({ gece: .8, derin: .8, ates: .35 }); S.anlat(D.HIKAYE.map((x, i) => [i ? 901 + i : 900, ['h' + (i + 1)]])); }, yok = setInterval(basla, 300), bk = () => { if (SH) SH.boyut(boy()); };
      const kapat = () => { if (kapali) return; kapali = true; clearInterval(yok); clearTimeout(dz); S.kapat(); removeEventListener('resize', bk); removeEventListener('popstate', kapat); document.removeEventListener('visibilitychange', gz); e.className += ' git'; setTimeout(() => { if (SH) SH.kapat(); e.remove(); }, 500); bitti(); }, gz = () => { if (document.visibilityState !== 'visible') S.sustur(1); };
      addEventListener('resize', bk); addEventListener('popstate', kapat); document.addEventListener('visibilitychange', gz); e.querySelector('button').addEventListener('click', x => { x.stopPropagation(); kapat(); }); e.addEventListener('click', x => { x.stopPropagation(); if (o.ac) o.ac(); }); e.querySelector('button').focus({ preventScroll: true });
    });
  }
  g.KOY_HIKAYE = { ac };
})(typeof globalThis !== 'undefined' ? globalThis : window);
