// Bütün oyunların ortak motoru: kayıt, sunucu, sesler, TV eşleşmesi, sayfalar arası geçiş.
(function (g) {
  'use strict';
  const SUNUCU = g.GG_SUNUCU || 'https://zfflnrerdevnflchscqe.supabase.co/functions/v1/gg-oyun?forceFunctionRegion=ap-south-1';
  // Telefondaki kayıtlar "gg_" ile başlar
  const K = g.KAYIT = { oku: (k, y) => { try { const v = localStorage.getItem('gg_' + k); return v ? JSON.parse(v) : y; } catch (e) { return y; } }, yaz: (k, v) => { try { v === null || v === undefined ? localStorage.removeItem('gg_' + k) : localStorage.setItem('gg_' + k, JSON.stringify(v)); } catch (e) {} } };
  const kac = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
  const IK = { tv: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 21h8M12 18v3"/>', yukari: '<path d="M12 19V5M6 11l6-6 6 6"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', soh: '<path d="M4 5h16v11H9l-5 4z"/>', kapat: '<path d="M6 6l12 12M18 6L6 18"/>', geri: '<path d="M15 5l-7 7 7 7"/>', kilit: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', paylas: '<path d="M12 15V4M8 8l4-4 4 4M5 13v7h14v-7"/>', parmak: '<path d="M7 4v16M12 4v16M17 4v16M4 8h16M4 16h16"/>', kop: '<path d="M4 9q8-7 16 0M7 13q5-4 10 0M12 18h.01M4 4l16 16"/>', robot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9.500 13h.01M14.500 13h.01"/>', ok: '<path d="M4 12h15M13 6l6 6-6 6"/>', tac: '<path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z"/>', degis: '<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>' };
  const ik = n => `<svg class="oIk" viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`, kodY = k => k.slice(0, 3) + ' ' + k.slice(3);
  // Oyun sayfaları bir klasör içeride durur; kök, çatının adresidir
  const KOK = new URL(g.GG_KOK || './', location.href).href, ayar = Object.assign({ ses: true }, K.oku('ayar', {}));

  /* ---------- sunucu ---------- */
  // Sayfanın sürümü. Sunucu daha yenisini isterse sayfa kendini yeniler ve masaya döner; aynı sürüm için bir kez denenir
  const SR = 2, OT = { oku(k) { try { return sessionStorage.getItem('gg_' + k); } catch (e) { return null; } }, yaz(k, v) { try { sessionStorage.setItem('gg_' + k, v); return true; } catch (e) { return false; } } };
  function sayfaYenile(ad, y) { if (OT.oku(ad) === String(y) || !OT.yaz(ad, y)) return false; location.replace(location.pathname + '?y=' + SR + '-' + Date.now().toString(36) + location.hash); return true; }
  const O = { ofs: 0 }, simdi = () => Date.now() + O.ofs, saatAl = t => { if (!t) return; const n = t - Date.now(); if (!O.ofs || n > O.ofs || O.ofs - n > 4000) O.ofs = n; };
  async function iste(b, sessiz) { b = { ...b, sr: SR };
    // Cevap gelmezse 15 saniyede vazgeçilir, yoksa düğmeler basılmaz kalır
    let c; const kes = g.AbortController ? new AbortController() : null, kt = setTimeout(() => { if (kes) kes.abort(); }, 15000); try { const r = await fetch(SUNUCU, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(b), signal: kes ? kes.signal : undefined }); c = await r.json(); clearTimeout(kt); } catch (e) { clearTimeout(kt); if (!sessiz) soyle('Sunucuya ulaşılamadı, internetini kontrol et'); return null; }
    if (!c.ok && typeof c.hata !== 'string') { if (!sessiz) soyle('Sunucu şu an cevap vermedi, bir daha dene'); return null; }
    if (!c.ok) { if (!sessiz) soyle(c.hata || 'Olmadı, bir daha dene'); return sessiz ? { hata: c.hata, ic: c.ic } : null; } saatAl(c.simdi); if (c.sr > SR) sayfaYenile('sr', c.sr); return c;
  }
  let sT = 0; function soyle(m) { const e = document.querySelector('.oMesaj'); if (!e) return; e.textContent = m; e.classList.add('var'); clearTimeout(sT); sT = setTimeout(() => e.classList.remove('var'), 3200); }

  /* ---------- sesler: hepsi burada üretilir. Oyun, sesIzin ile TV açıkken telefonu susturur ---------- */
  let ac = null; const acil = () => { try { ac = ac || new AudioContext(); if (ac.state !== 'running') ac.resume(); } catch (e) {} };
  const hazirSes = () => ayar.ses && O.sesIzin() && ac && ac.state === 'running' && document.visibilityState === 'visible'; O.sesIzin = () => true; O.sesCikis = () => hazirSes() ? ac : null;
  function gur(t, guc, f, sure = .04, q = 1.3) { if (!hazirSes()) return; const n = Math.floor(ac.sampleRate * sure), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4); const s = ac.createBufferSource(), y = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = b; y.type = 'bandpass'; y.frequency.value = f; y.Q.value = q; v.gain.value = guc; s.connect(y).connect(v).connect(ac.destination); s.start(ac.currentTime + t); }
  function nota(t, f, sure, guc = .1, tip = 'triangle') { if (!hazirSes()) return; const o = ac.createOscillator(), v = ac.createGain(), a = ac.currentTime + t; o.type = tip; o.frequency.value = f; v.gain.setValueAtTime(.0001, a); v.gain.exponentialRampToValueAtTime(guc, a + .012); v.gain.exponentialRampToValueAtTime(.0008, a + sure); o.connect(v).connect(ac.destination); o.start(a); o.stop(a + sure + .02); }

  /* ---------- masa ---------- */
  const masaOku = () => { const m = K.oku('masa', null); return m && m.j && g.oyunBul(m.oyun) ? m : null; }, masaYaz = m => K.yaz('masa', m);
  const benOku = () => Object.assign({ ad: '', piyon: 0, pul: 0 }, K.oku('ben', {})), benYaz = b => K.yaz('ben', { ...benOku(), ...b });
  const davet = kod => KOK + '#kod=' + kod;
  function masayaGir(jeton, oyun, ad) { masaYaz({ j: jeton, oyun, ad: ad || 'Kaldığın masa' }); location.href = KOK + oyun + '/'; }
  // Masada başka oyuna geçilince bu telefon da o oyunun sayfasına gider
  function gecis(oyun, izle) { if (!g.oyunBul(oyun)) { sayfaYenile('oyun', oyun); return; } const m = masaOku(); if (m && !izle) masaYaz({ ...m, oyun }); location.replace(KOK + oyun + '/' + (izle ? '#izle=' + izle : '')); }
  const anaSayfa = () => { location.href = KOK; };
  async function paylas(u, y) { try { if (navigator.share) return await navigator.share({ title: 'GG Oyun', text: y, url: u }); } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(`${y} ${u}`); soyle('Bağlantı kopyalandı'); } catch (e) { soyle(u); } }
  // Kurucu, TV'de çıkan kodu yazar; izleme anahtarı yalnız o TV'ye gider
  async function tvEsle(kod, jeton) {
    const c = await iste({ is: 'durum', jeton }); if (!c || !c.izle) return false; const h = g.KANAL('gg-'); let ok = false, sy = null; await new Promise(bit => { const son = setTimeout(bit, 9000), no = Math.random(); h.ac('tv-' + kod, (t, v) => { if (t === 'baglandi') { clearInterval(sy); const y = () => h.gonder('esles', { izle: c.izle, no }); y(); sy = setInterval(y, 900); } else if (t === 'tamam' && v.no === no) { ok = true; clearTimeout(son); bit(); } }); }); clearInterval(sy); h.kapat(); return ok;
  }
  const tvAdres = () => (KOK + 'tv').replace(/^https?:\/\//, '');
  // Masayı açan için oyun değiştirme listesi; düğmeler data-gec taşır
  const gecisListe = simdiki => `<div class="oGec">${g.OYUNLAR.filter(o => o.id !== simdiki).map(o => `<button data-gec="${o.id}"><img src="${KOK + o.resim}" alt=""><span><b>${kac(o.ad)}</b><small>${kac(o.tanit)}</small></span></button>`).join('')}</div><p class="oNot">Kişiler, masa kodu ve TV aynı kalır. Paralar yeni oyunda baştan dağıtılır.</p>`;
  async function oyunDegis(oyun, jeton) { const c = await iste({ is: 'oyunDegis', jeton, oyun }); if (c && c.oyun) gecis(c.oyun); return !!c; }
  let kilit = null; async function uyanik() { try { if (navigator.wakeLock && document.visibilityState === 'visible' && (!kilit || kilit.released)) kilit = await navigator.wakeLock.request('screen'); } catch (e) {} }
  const pyIzgara = (sec, dolu = []) => `<div class="oPy" role="radiogroup" aria-label="Piyon">${g.PIYON.map((p, n) => `<button type="button" role="radio" aria-checked="${n === sec}" data-on="pySec" data-v="${n}" ${dolu.includes(n) ? 'disabled' : ''}>${g.piyonResim(n)}<small>${p.ad}</small></button>`).join('')}</div>`;
  const pulIzgara = (sec, dolu = []) => `<div class="oPy oPl" role="radiogroup" aria-label="Pul rengi">${g.PUL.map((p, n) => `<button type="button" role="radio" aria-checked="${n === sec}" data-on="pulSec" data-v="${n}" ${dolu.includes(n) ? 'disabled' : ''}>${g.pulResim(n)}<small>${p.ad}</small></button>`).join('')}</div>`;
  const kabuk = (s = '') => { const k = el(`<div class="on ${s}"><div class="oEkran"></div><dialog class="oPen" tabindex="-1"></dialog><div class="oUcus"></div><div class="oMesaj" role="status" aria-live="polite"></div></div>`); document.body.append(k); k.addEventListener('pointerdown', acil, { passive: true }); return k; };

  g.ORT = Object.assign(O, { SR, KOK, K, kac, el, ik, kodY, ay: ayar, ayYaz: () => K.yaz('ayar', ayar), OT, sayfaYenile, simdi, saatAl, iste, soyle, acil, gur, nota, masaOku, masaYaz, benOku, benYaz, davet, masayaGir, gecis, anaSayfa, paylas, tvEsle, tvAdres, gecisListe, oyunDegis, uyanik, pyIzgara, pulIzgara, kabuk });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register(KOK + 'sw.js').catch(() => {});
})(window);
