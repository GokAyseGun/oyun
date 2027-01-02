// İzbe Köy'ün sesleri: anlatıcı, köylülerin konuşmaları, ortam yatakları, hayvanlar, alttan gelen ezan ve dua. Telefon ve TV aynı dosyayı kullanır.
(function (g) {
  'use strict';
  const D = g.KOY_SOZ;
  // o: { kok: ses klasörü, cikis(): çalabiliyorsa ses çıkışı (AudioContext) ya da null, ad(n): n. evin sahibinin adı, kisi(n): kendisi (c: 'k' kadın, 'e' erkek), v: sürüm }
  function kur(o) {
    const BF = {}, sonK = [], V = '?v=' + (o.v || 1); let ana = null, yat = null, acik = true, hedef = {}, YT = {}, alt_ = null, simdiC = null, is = [], kuy = [], calan = null, son = 0;
    const cik = () => acik ? o.cikis() : null;
    function dugum() { const ac = cik(); if (!ac) return null; if (!ana || ana.context !== ac) { ana = ac.createGain(); ana.gain.value = 1; ana.connect(ac.destination); yat = ac.createGain(); yat.gain.value = 1; yat.connect(ana); YT = {}; } return ac; }
    function al(k) { if (!BF[k]) { const ac = dugum(); if (!ac) return Promise.resolve(null); BF[k] = fetch(o.kok + k + '.mp3' + V).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(b => new Promise((ok, x) => { ac.decodeAudioData(b, ok, x); })).catch(e => { delete BF[k]; console.warn('ses', k, e && e.message); return null; }); } const i = sonK.indexOf(k); if (i >= 0) sonK.splice(i, 1); sonK.push(k); while (sonK.length > 70) { const e = sonK.shift(); if (!YT[e]) delete BF[e]; } return BF[k]; }
    const yumusat = (p, v, s, ac) => { const t = ac.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + s); };
    function cal(b, guc, yon, hd, t, hiz) { const ac = dugum(), s = ac.createBufferSource(), k = ac.createGain(); s.buffer = b; if (hiz) s.playbackRate.value = hiz; k.gain.value = guc; s.connect(k); if (yon && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, yon)); k.connect(p); p.connect(hd); } else k.connect(hd); s.start(t || 0); s.k = k; return s; }
    // Tek seferlik ses: hayvan, kapı, adım
    function efekt(ad, yon, guc) { if (!cik()) return; const t = Date.now(); al('d/' + ad).then(b => { if (b && cik() && Date.now() - t < 2500) cal(b, guc === undefined ? .7 : guc, yon || 0, yat); }); }
    // Ortam: { gece: .8, derin: .5 }. Dosyanın .5 ile son .5 saniyesi arası kusursuz döner
    function ortam(h) { hedef = h || {}; tik(); }
    function tik() {
      const ac = dugum(); if (!ac) return; for (const k in hedef) if (hedef[k] > 0 && !YT[k]) { const q = YT[k] = { v: 0, g: null }; al('d/' + k).then(b => { if (!b || YT[k] !== q || !cik()) { if (YT[k] === q) delete YT[k]; return; } const s = ac.createBufferSource(); q.g = ac.createGain(); q.g.gain.value = 0; s.buffer = b; s.loop = true; s.loopStart = .5; s.loopEnd = b.duration - .55; s.connect(q.g); q.g.connect(yat); s.start(0, .5 + Math.random() * 20); q.s = s; }); }
      for (const k in YT) { const q = YT[k], v = hedef[k] || 0; if (q.g && q.v !== v) { q.v = v; q.z = Date.now(); yumusat(q.g.gain, v, 2.6, ac); } if (q.g && !v && Date.now() - q.z > 3200) { try { q.s.stop(); } catch (e) { void e; } delete YT[k]; } }
    }
    // Alttan gelen ezan ya da dualar; null susturur. ad dizi olabilir: biri bitince biraz sonra öteki başlar. Aynısı çalıyorsa kesilmez, yalnız gücü ayarlanır
    function alt(ad, guc) {
      const ac = dugum(), L = ad ? [].concat(ad) : [], ky = L.join(); if (alt_ && ky && alt_.ky === ky) { alt_.g = guc || .5; if (alt_.s && ac) yumusat(alt_.s.k.gain, alt_.g, 1.6, ac); return; }
      if (alt_) { const e = alt_; alt_ = null; clearTimeout(e.t); if (e.s && ac) { yumusat(e.s.k.gain, 0, 2.4, ac); try { e.s.stop(ac.currentTime + 2.6); } catch (x) { void x; } } } if (!ky || !ac) return;
      const q = alt_ = { ky, g: guc || .5 }, oku = n => { al('d/' + L[n % L.length]).then(b => { if (!b || alt_ !== q || !cik()) return; q.s = cal(b, 0, 0, ana); yumusat(q.s.k.gain, q.g, 1.6, dugum()); if (L.length > 1) q.t = setTimeout(() => { if (alt_ === q) oku(n + 1); }, b.duration * 1000 + 5000); }); }; oku(0);
    }

    /* ---------- konuşma ---------- */
    // Parça listesi dosyalara çevrilir: [dosya, hız, kuyruk payı]. Adı hazır olmayan kişinin adı atlanır
    function dosya(L) { const C = []; L.forEach(q => { if (typeof q === 'string') C.push(['a/' + q, 1, .95]); else if (q.n !== undefined) { const a = D.adSes(o.ad(q.n)); if (a) C.push(['a/ad/' + a, 1, .95]); } else if (q.v !== undefined) { const s = D.sesi(o.kisi(q.v) || { ad: o.ad(q.v) }, q.v); q.L.forEach(x => { if (typeof x === 'number') { const a = D.adSes(o.ad(x)); if (a) C.push([s[0] + '/ad/' + a, s[1], .07]); } else C.push([s[0] + '/' + x, s[1], .05]); }); } }); return C; }
    function sustur(hemen) { kuy = []; if (calan) { const ac = dugum(); calan.S.forEach(s => { try { if (hemen || s.bas > (ac ? ac.currentTime : 0)) s.stop(); } catch (e) { void e; } }); clearTimeout(calan.t); calan = null; } kis(0); }
    function kis(a) { const ac = dugum(); if (ac && yat) yumusat(yat.gain, a ? .34 : 1, a ? .35 : 1.1, ac); }
    function oyna() {
      if (calan || !kuy.length) return; const q = kuy.shift(), ac = dugum(); if (!ac) { kuy = []; return; } const ben = calan = { S: [], t: 0, oy: q.oy }; const C = dosya(q.L); if (!C.length) { calan = null; return oyna(); }
      const t0 = Date.now(); Promise.all(C.map(c => al(c[0]))).then(B => { if (calan !== ben) return; if (!cik() || Date.now() - t0 > 6000) { calan = null; return oyna(); } kis(1); if (o.parca) o.parca(q.L); let t = ac.currentTime + .05, e = t; B.forEach((b, i) => { if (!b) return; const s = cal(b, q.oy ? .92 : 1, 0, ana, t, C[i][1]); s.bas = t; ben.S.push(s); e = t + b.duration / C[i][1]; t = Math.max(t + .1, e - C[i][2]); }); son = Date.now() + (e - ac.currentTime) * 1000; ben.t = setTimeout(() => { if (calan === ben) { calan = null; if (!kuy.length) kis(0); oyna(); } }, Math.max(60, (t - ac.currentTime) * 1000 + 120)); });
    }
    // Anlatıcı sırası: [[gecikme ms, parçalar], ...]. gec: bölüm başlayalı geçen süre. Yeni bölüm gelince bekleyenler düşer
    function anlat(L, gec) { is.forEach(clearTimeout); is = []; kuy = []; if (calan && calan.oy) sustur(); L.forEach(q => { const t = q[0] - (gec || 0); if (t < -1500) return; if (cik()) dosya(q[1]).forEach(c => al(c[0])); is.push(setTimeout(() => { if (!acik) return; kuy.push({ L: q[1] }); oyna(); }, Math.max(0, t))); }); }
    // Köylünün sözü: gerideyse eskiler atlanır. gece: önce pencere gıcırdar
    function soz(n, L, gece) { if (!L || !L.length || !cik()) return; if (gece) efekt('gicir' + (1 + n % 2), 0, .7); kuy = kuy.filter((q, i) => !q.oy || i >= kuy.length - 1); kuy.push({ L: [{ v: n, L }], oy: 1 }); oyna(); }
    const zm = setInterval(tik, 900);
    return { efekt, ortam, alt, anlat, soz, sustur, al, konusuyor: () => !!calan, sonu: () => son, kapat: () => { sustur(1); alt(null); hedef = {}; for (const k in YT) try { YT[k].s && YT[k].s.stop(); } catch (e) { void e; } acik = false; clearInterval(zm); is.forEach(clearTimeout); }, _: { YT: () => YT, kuy: () => kuy } };
  }
  // Bölüme göre ortam ve alttan gelen ses: [yataklar, ezan/dua, gücü]. i: sabah kaçıncı ölünün, hükümde kaçıncı sahnenin gösterildiği. Her ölüde ezan, her gece bir kadın bir erkek dua
  const DUA = ['dua-e1', 'dua-k1', 'dua-e2', 'dua-k2'], dualar = (d, S) => { const n = ((d.mac || 0) * 3 + S.tur) % 4; return [0, 1, 2, 3].map(k => DUA[(n + k) % 4]); }, ezan = n => n % 2 ? 'ezan2' : 'ezan';
  function hava(d, i) {
    const S = d.S, f = S && S.faz; if (d.durum === 'lobi') return [{ gece: .7, derin: .5, ates: .5 }]; if (d.durum !== 'oyun' || !S) { const t = d.sonuc && d.durum === 'son' ? d.sonuc.trf : ''; return t === 'koy' ? [{ gunduz: .8 }, 'ezan', .5] : t === 'yarim' || !t ? [{ gece: .6, derin: .4 }] : [{ gece: .6, derin: .9 }, DUA, .45]; }
    if (f === 'rol') return [{ gece: .7, derin: .55, ates: .4 }]; if (f === 'gece') return [{ gece: 1, derin: .35 }, dualar(d, S), .36]; if (f === 'yol') return [{ gece: .9, derin: .6 }, dualar(d, S), .36]; if (f === 'yuz') return [{ derin: .9, gunduz: .25 }]; if (f === 'iz') return [{ gece: .75, derin: .8 }, dualar(d, S), .36]; if (f === 'sabah') return S.ol.length ? [{ gunduz: .55, derin: .7 }, i >= 0 ? ezan(S.tur + i) : null, .5] : [{ gunduz: .9 }]; if (f === 'konus') return [{ gunduz: .5, derin: .8 }]; if (f === 'oyla') return [{ gunduz: .3, derin: .95 }]; if (f === 'savun') return [{ derin: 1, gunduz: .2 }];
    return [{ derin: 1, gunduz: .15 }, f === 'sonuc' && S.sn && S.sn.sur && i > 0 ? ezan(S.tur + 1) : f === 'karar' || S.sn && S.sn.sur ? ['dua-e1'] : null, .5];
  }
  g.KOY_SES = { kur, hava };
})(typeof globalThis !== 'undefined' ? globalThis : window);
