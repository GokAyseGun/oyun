// GG Oyun'un TV çatısı: logo, telefonla eşleşme, masaya bağlanma, ses çıkışı. Masada hangi oyun varsa onun TV dosyasını yükler.
(function (g) {
  'use strict';
  const SR = 2, DV = 20, SUNUCU = g.GG_SUNUCU || 'https://zfflnrerdevnflchscqe.supabase.co/functions/v1/gg-oyun?forceFunctionRegion=ap-south-1';
  const kac = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s)), el = h => { const t = document.createElement('div'); t.innerHTML = h.trim(); return t.firstChild; }, sil = e => { if (e && e.parentNode) e.parentNode.removeChild(e); };
  const oku = k => { try { return JSON.parse(localStorage.getItem('gg_tv_' + k)); } catch (e) { return null; } }, yaz = (k, v) => { try { v === null ? localStorage.removeItem('gg_tv_' + k) : localStorage.setItem('gg_tv_' + k, JSON.stringify(v)); } catch (e) { void e; } };
  let izle = null, ekr = 'basla', ofs = 0, eslik = null, kalp = 0, baslaBak = 0, bosSay = 0, oy = null, oyAd = null, bagli = false;
  const simdi = () => Date.now() + ofs, saatAl = t => { if (!t) return; const n = t - Date.now(); if (!ofs || n > ofs || ofs - n > 4000) ofs = n; }, uyu = ms => new Promise(r => setTimeout(r, ms));
  async function iste(b) { try { const r = await fetch(SUNUCU, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ ...b, sr: SR }) }), c = await r.json(); if (!c.ok) return c.ic || typeof c.hata !== 'string' ? null : { hata: c.hata }; /* geçici sunucu sorunu: masa bırakılmaz, yeniden denenir */ saatAl(c.simdi); if (c.sr > SR && oku('sr') !== c.sr) { yaz('sr', c.sr); location.replace(location.pathname + '?y=' + Date.now().toString(36)); } return c; } catch (e) { return null; } }

  /* ---------- ses çıkışı: bütün oyunların sesi buradan çıkar ---------- */
  let ac = null; const sesAc = () => { try { ac = ac || new (g.AudioContext || g.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch (e) { void e; } }, hz = () => ac && ac.state === 'running';
  const gurB = {}; function gur(t, guc, f, sure = .04, q = 1.3) { if (!hz()) return; const k = Math.round(sure * 100); if (!gurB[k]) { const n = Math.floor(ac.sampleRate * sure), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4); gurB[k] = b; } const s = ac.createBufferSource(), y = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = gurB[k]; y.type = 'bandpass'; y.frequency.value = f; y.Q.value = q; v.gain.value = guc; s.connect(y); y.connect(v); v.connect(ac.destination); s.start(ac.currentTime + t); }
  function nota(t, f, sure, guc = .1, tip = 'triangle', f2) { if (!hz()) return; const o = ac.createOscillator(), v = ac.createGain(), a = ac.currentTime + t; o.type = tip; o.frequency.setValueAtTime(f, a); if (f2) o.frequency.linearRampToValueAtTime(f2, a + sure); v.gain.setValueAtTime(.0001, a); v.gain.exponentialRampToValueAtTime(guc, a + .012); v.gain.exponentialRampToValueAtTime(.0008, a + sure); o.connect(v); v.connect(ac.destination); o.start(a); o.stop(a + sure + .02); }
  // Hazır ses dosyaları; yeni ses eskisini susturur
  const SESD = {}; let sesS = null, sonK = null; const soyL = [], sesAl = k => SESD[k] || (SESD[k] = fetch(k + '?v=1').then(r => { if (!r.ok) throw new Error('ses ' + r.status); return r.arrayBuffer(); }).then(b => new Promise((ok, x) => { sesAc(); ac.decodeAudioData(b, ok, x); })).catch(e => { delete SESD[k]; throw e; }));
  function soyle(k) { const t = Date.now(); sonK = k; sesAl(k).then(b => { if (Date.now() - t > 1500 || sonK !== k || !hz()) return; if (sesS) try { sesS.stop(); } catch (e) { void e; } const s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(); sesS = s; soyL.push(k); if (soyL.length > 20) soyL.shift(); }, e => console.warn('ses', k, e && e.message)); }

  const pano = h => { $('#pano').innerHTML = h || ''; }, ekran = (k, h) => { ekr = k; document.body.className = 'e-' + k; pano(h); };
  const bildir = () => { if (bagli && oy) g.BAGM.gonder('tv', oy.yer()); };
  // Oyunların kullandığı ortam
  const T = { DV, kac, $, $$, el, sil, oku, yaz, simdi, uyu, iste, gur, nota, soyle, sesAl, sesCikis: () => hz() ? ac : null, pano, bildir, tazele: () => tazele(), izle: () => izle, sahne: $('#sahne') };

  /* ---------- telefonla eşleşme ---------- */
  const kodY = k => k.slice(0, 3) + ' ' + k.slice(3), marka = '<div class="mrk"><img src="ortak/logo.webp" alt="GG"><b>Oyun</b></div>';
  function kodEkr() {
    oyunKapat(); baglantiKes(); izle = null; yaz('izle', null); let kod; try { kod = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000); } catch (e) { kod = String(100000 + Math.floor(Math.random() * 900000)); }
    ekran('kod', `${marka}<div class="kdS"><p>Masayı açanın telefonunda <b>TV kullan</b> düğmesine bas ve bu kodu yaz.</p><div class="kod">${kodY(kod)}</div><p class="ince" id="kodD">Telefon bekleniyor</p></div><div class="kdG">${g.OYUNLAR.slice(0, 6).map(o => `<div style="background:${o.zemin}"><img src="${o.resim}" alt=""><b>${kac(o.ad)}</b></div>`).join('')}</div>`); if (eslik) eslik.kapat(); eslik = g.KANAL('gg-');
    let oldu = false; eslik.ac('tv-' + kod, (t, v) => { if (t !== 'esles' || !/^[0-9a-f]{24}$/.test(String(v.izle))) return; eslik.gonder('tamam', { no: v.no }); if (oldu) return; oldu = true; nota(0, 660, .25, .12); nota(.12, 880, .4, .12); $('#kodD').textContent = 'Telefon bağlandı'; setTimeout(() => { eslik.kapat(); eslik = null; izle = v.izle; yaz('izle', izle); baglan(); }, 1500); });
  }
  function baglantiKes() { g.BAGM.kapat(); clearInterval(kalp); kalp = 0; bagli = false; }
  const bekle = y => ekran('bekle', `${marka}<div class="kdS"><h1>${y}</h1></div>`);

  /* ---------- masa ---------- */
  function oyunKapat() { if (oy) { try { oy.kapat(); } catch (e) { console.warn('kapat', e); } } oy = oyAd = null; T.sahne.innerHTML = ''; }
  const YUK = {}; function yukle(ad) { return YUK[ad] || (YUK[ad] = new Promise((ok, x) => { const s = document.createElement('script'); s.src = 'tv/' + ad + '.js?v=' + DV; s.onload = ok; s.onerror = () => { delete YUK[ad]; sil(s); x(new Error(ad + ' inmedi')); }; document.body.appendChild(s); })); }
  async function baglan() { bekle('Masa geliyor'); bosSay = 0; await tazele(); }
  let tazeleniyor = null; function tazele() { return tazeleniyor || (tazeleniyor = (async () => { const z = izle; try {
    const c = await iste({ is: 'durum', izle }); if (izle !== z) return; if (!c) { setTimeout(() => { if (z && izle === z) tazele(); }, 3000); return; } if (c.hata) return kodEkr();
    if (!c.ayar.tv) { if (oy || ++bosSay > 8) return kodEkr(); setTimeout(() => { if (izle === z) tazele(); }, 1500); return; }
    g.BAGM.ac(c.konu, olay); bagli = true; if (!kalp) { let n = 0; kalp = setInterval(() => { bildir(); if (++n % 4 === 0) nabiz(); }, 4000); }
    if (!oy || oyAd !== c.oyun) { const o = g.oyunBul(c.oyun); if (!o && oku('yn') !== c.oyun) { yaz('yn', c.oyun); location.reload(); return; } yaz('yn', null); oyunKapat(); bekle(o ? kac(o.ad) + ' hazırlanıyor' : 'Oyun hazırlanıyor'); await uyu(60); try { await yukle(c.oyun); } catch (e) { setTimeout(() => { if (izle === z) tazele(); }, 3000); return; } if (izle !== z) return; if (!g.TV_OYUN[c.oyun]) { location.reload(); return; } oy = g.TV_OYUN[c.oyun](T); oyAd = c.oyun; }
    await oy.yerlestir(c); bildir();
  } catch (e) { console.warn('adım tazele', e); setTimeout(() => { if (z && izle === z) tazele(); }, 4000); } finally { tazeleniyor = null; } })()); }
  function olay(t, v) {
    if (t === 'baglandi') { if (baslaBak++) tazele(); bildir(); return; } if (t === 'kapandi') return kodEkr(); if (t === 'tvsor') return bildir(); if (!oy) return;
    if (t === 'd') { saatAl(v.simdi); if (!v.ayar || !v.ayar.tv) return kodEkr(); if (v.oyun !== oyAd) return void tazele(); oy.al(v); } else if (t === 'soh') oy.sohbet(v); else if (oy.olay) oy.olay(t, v);
  }
  // Kimin telefonu kapalı, kaçan bir sürüm var mı
  async function nabiz() { const c = await iste({ is: 'gor', izle }); if (!c || c.hata || !oy || !izle) return; oy.nabiz(c.yok || []); if (c.v > oy.sonV()) { await uyu(1500); if (oy && c.v > oy.sonV()) tazele(); } }

  /* ---------- açılış: sesin açılması için kumandayla bir kez basılır ---------- */
  let L = null; async function logo() { try { if (document.fonts) await Promise.race([document.fonts.load('900 40px Gabarito', 'G'), uyu(1500)]); const c = document.createElement('canvas'), z = $('#acL'); z.appendChild(c); L = g.LOGO3.kur(c, { zar: ['#E8B030', '#BFE2F0'], boya: '#122338', zemin: '#1B3555', golge: '#03070F', ses: n => { gur(0, n * 2.4, 480 + n * 160); gur(.004, n * .7, 2000); } }); if (L) L.boyut(z.clientWidth, z.clientHeight, Math.min(1.5, g.devicePixelRatio || 1)); } catch (e) { console.warn('logo', e); L = null; } }
  let basladi = false; async function basla() {
    sesAc(); if (basladi) return; basladi = true; $('#acB').style.visibility = 'hidden'; try { const e = document.documentElement, f = e.requestFullscreen || e.webkitRequestFullscreen; if (f) { const q = f.call(e); if (q && q.catch) q.catch(() => {}); } } catch (e) { void e; } try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {}); } catch (e) { void e; }
    if (L) { const z = $('#acL'); await uyu(350); L.boyut(z.clientWidth, z.clientHeight, Math.min(1.5, g.devicePixelRatio || 1)); $('#acY').className = 'giz'; await Promise.race([L.oynat(), uyu(4500)]); $('#acY').className = 'gor'; await uyu(1100); }
    izle = oku('izle'); if (izle) baglan(); else kodEkr(); $('#acilis').className = 'git'; setTimeout(() => { if (L) L.kapat(); L = null; sil($('#acilis')); }, 500);
  }
  $('#acB').addEventListener('click', basla); $('#acB').focus(); logo(); document.addEventListener('keydown', e => { sesAc(); if (e.key === 'k') { const b = $('#bilgi'); b.style.display = b.style.display === 'block' ? 'none' : 'block'; } }); setInterval(() => { const b = $('#bilgi'); if (oy && oy.bilgi && b.style.display === 'block') b.textContent = oy.bilgi(); }, 700);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && izle && oy) tazele(); });
  g.TV = { _: { oy: () => oy, oyAd: () => oyAd, izle: () => izle, ekr: () => ekr, soy: () => soyL, sesSay: () => Object.keys(SESD).length } };
})(typeof globalThis !== 'undefined' ? globalThis : window);
