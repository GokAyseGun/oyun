// GG Oyun çatısı: logo açılışı, oyun kutuları, şifre, masalar ve kodla katılma. Oyunun kendisi kendi klasöründeki sayfada açılır.
(function (g) {
  'use strict';
  const A = g.ORT, { K, kac, ik, iste, soyle, acil } = A, kok = A.kabuk('cati'), $ = s => kok.querySelector(s), $$ = s => [...kok.querySelectorAll(s)], BOS = 6;
  const ACIK = matchMedia('(prefers-color-scheme:light)'), LOGO = () => `ortak/logo${ACIK.matches ? '-acik' : ''}.webp`;
  const DU = { lobi: 'Oyuncu bekliyor', oyun: 'Sürüyor', ara: 'Ara verildi', bitti: 'Bitti', son: 'El arasında' }, CH = { istanbul: 'İstanbul', mugla: 'Muğla' };
  let E = { e: 'ana' }, derin = 0, sec = null, P = null;
  const cihaz = () => K.oku('cihaz', ''), oy = () => g.oyunBul(E.o);

  /* ---------- ekranlar arası gezinme: telefonun geri tuşu da çalışır ---------- */
  function git(e, o, ek) { derin++; E = { e, o: o || E.o, d: derin, ...ek }; try { history.pushState(E, '', location.pathname); } catch (x) {} ciz(); }
  function yerine(e, o, ek) { E = { e, o: o || E.o, d: derin, ...ek }; try { history.replaceState(E, '', location.pathname); } catch (x) {} ciz(); }
  const geri = () => { if (derin > 0) history.back(); else yerine('ana'); };
  addEventListener('popstate', e => { if ($('.oPen').open) { penKapat(); derin = (e.state && e.state.d) || 0; } E = e.state && e.state.e ? e.state : { e: 'ana' }; derin = E.d || 0; ciz(); });

  const ekran = h => { const e = $('.oEkran'); e.className = 'oEkran c-' + E.e; e.innerHTML = h; e.scrollTop = 0; }, geriB = y => `<header class="oBas"><button class="oDai" data-on="geri" aria-label="Geri">${ik('geri')}</button><h1>${y}</h1></header>`;
  const NOK = { 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
  // Henüz oyunu olmayan kutular zarın yüzleridir: 3, 4, 5, 6
  const bosK = n => `<div class="kt bos"><svg viewBox="0 0 100 100" aria-hidden="true">${(NOK[n] || NOK[6]).map(([x, y]) => `<circle cx="${26 + x * 24}" cy="${26 + y * 24}" r="8.500"/>`).join('')}</svg><b>Yakında</b></div>`;
  function ana() {
    const m = A.masaOku(), n = g.KUTULAR.length, L = g.KUTULAR.map(o => `<button class="kt" data-on="${o.yakin ? 'yakinda' : 'oyun'}" data-o="${o.id}" style="--z:${o.zemin}"><img src="${o.resim}" alt="" decoding="async">${o.yakin ? '<em>Yakında</em>' : ''}<b>${kac(o.ad)}</b></button>`); for (let i = n; i < BOS; i++) L.push(bosK(i + 1));
    ekran(`<header class="cL"><img src="${LOGO()}" alt="GG"><b>Oyun</b></header><div class="izg">${L.join('')}</div><footer class="cA">${m ? `<button class="oBuy don" data-on="don"><b>Masana dön</b><span>${kac(g.oyunBul(m.oyun).ad)}</span></button>` : ''}<button class="oBuy ${m ? 'ikinci' : ''}" data-on="kod"><b>Kodla katıl</b></button><button class="oBuy ikinci" data-on="acikE"><b>Açık masalar</b></button></footer>`);
  }
  function oyun() {
    const o = oy(), m = A.masaOku(); if (!o) return yerine('ana'); const bu = m && m.oyun === o.id;
    ekran(`<div class="kpk"><img src="${o.resim}" alt=""><button class="oDai" data-on="geri" aria-label="Geri">${ik('geri')}</button></div><div class="oOrta ust"><div><h1>${kac(o.ad)}</h1><p class="oNot">${kac(o.tanit)}</p></div>
      ${bu ? `<button class="oBuy" data-on="don"><b>Masana dön</b><span>${kac(m.ad)}</span></button>` : ''}
      <button class="oBuy ${bu ? 'ikinci' : ''}" data-on="masaE"><b>Masa aç</b><span>${cihaz() ? 'Yeni oyun kur ya da eski masanı aç' : 'Şifre ister'}</span></button>
      <button class="oBuy ikinci" data-on="kod"><b>Kodla katıl</b><span>Masayı açanın verdiği 6 haneli kodla</span></button>
      ${(o.yan || []).map(y => `<button class="oBuy ikinci" data-on="yan" data-yol="${y.yol}"><b>${kac(y.ad)}</b><span>${kac(y.not)}</span></button>`).join('')}</div>`);
  }
  async function sifre() { ekran(`${geriB(E.ac ? 'Masaları yönet' : 'Masa aç')}<form class="oForm" data-f="giris"><p class="oNot">Masaları yalnız bu şifreyi bilen açar, kilitler ve kapatır.</p><label>Şifren<input name="s" type="password" autocomplete="current-password" required></label><button class="oBuy tek"><b>Gir</b></button></form>`); }
  async function masalar() {
    const o = oy() || g.OYUNLAR[0], ust = `${geriB(kac(o.ad))}<div class="oOrta ust"><button class="oBuy" data-on="yeniE"><b>Yeni masa</b><span>${kac(o.tanit)}</span></button>`; ekran(ust + '<p class="oNot">Masaların getiriliyor</p></div>');
    const c = await iste({ is: 'masalar', cihaz: cihaz() }, 1); if (E.e !== 'masalar') return; if (!c || c.hata) { if (c && c.hata && !c.ic) { K.yaz('cihaz', null); soyle('Şifreni bir daha yaz'); return yerine('sifre'); } soyle('Sunucuya ulaşılamadı'); return geri(); }
    $('.oEkran').innerHTML = ust + `${c.masa.length ? '<h2 class="cB">Kayıtlı masaların</h2>' : ''}${c.masa.map(m => { const q = g.oyunBul(m.oyun); return `<article class="oMasa"><div><b>${q ? kac(q.ad) : 'Oyun'}${m.harita ? `, ${CH[m.harita] || ''}` : ''}</b><span class="d-${m.durum}">${durumY(m)}</span><p>${m.kisi.map(kac).join(', ')}</p><small>${new Date(m.an).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</small></div><div class="oIki"><button class="oDug" data-on="masaGir" data-v="${m.id}">Aç</button><button class="oDug sade" data-on="masaSil" data-v="${m.id}">Sil</button></div></article>`; }).join('')}
      <div class="oIki"><button class="oDug sade" data-on="sifreE">Şifreyi değiştir</button><button class="oDug sade" data-on="cihazCik">Bu telefondan çık</button></div></div>`;
  }
  // Açık masalar: herkes görür ve katılır. Kilit, kapatma ve masayı açan olarak girme yalnız şifreyle girilmiş telefonda çıkar
  let acT = 0, acH = ''; async function acik(taze) {
    clearTimeout(acT); if (!taze) { acH = ''; ekran(`${geriB('Açık masalar')}<div class="oOrta ust"><p class="oNot">Masalar getiriliyor</p></div>`); }
    const c = document.visibilityState === 'visible' ? await iste({ is: 'acik', cihaz: cihaz() }, 1) : null; if (E.e !== 'acik') return; clearTimeout(acT); acT = setTimeout(() => { if (E.e === 'acik') acik(1); }, 8000);
    if (!c || c.hata) { if (!taze) $('.oEkran .oOrta').innerHTML = '<p class="oNot">Sunucuya ulaşılamadı, yeniden deneniyor.</p>'; return; }
    if (cihaz() && !c.yetki) K.yaz('cihaz', null); const y = !!c.yetki, m = A.masaOku(), L = c.masa.slice().sort((a, b) => b.kisi.some(k => k.v) - a.kisi.some(k => k.v) || b.an - a.an), h = `${L.length ? '' : '<div class="cBos"><b>Açık masa yok</b><p class="oNot">Biri masa açınca burada görünür.</p></div>'}${L.map(t => { const q = g.oyunBul(t.oyun), bn = m && m.j.startsWith(t.id), n = t.kisi.filter(k => k.v).length; return `<article class="oMasa cMs"><img src="${q ? q.resim : ''}" alt=""><div><b>${q ? kac(q.ad) : 'Oyun'}</b><span class="d-${t.durum}">${durumY(t)}${t.kilit ? ', kilitli' : t.dolu ? ', dolu' : ''}</span><p>${t.kisi.map(k => `<i class="${k.v ? 'v' : ''}">${kac(k.ad)}</i>`).join('')}</p><small>${n ? `${n} kişi şu an masada` : 'Şu an masada kimse yok'}</small></div>
      ${bn ? '<button class="oDug ana" data-on="don">Masana dön</button>' : t.kapali ? '<p class="oNot cKp">Yeni kişi alınmıyor. Masadaysan, masayı açandan dönüş kodu iste.</p>' : `<button class="oDug ana" data-on="masaKat" data-v="${t.id}" data-o="${t.oyun}">${t.kilit || t.dolu ? 'Yerime dön' : 'Katıl'}</button>`}${y ? `<div class="cYn">${bn ? '' : `<button class="oDug sade" data-on="masaGir" data-v="${t.id}">Yönet</button>`}<button class="oDug sade" data-on="kilit" data-v="${t.id}" data-k="${t.kilit ? 0 : 1}">${t.kilit ? 'Kilidi aç' : 'Kilitle'}</button><button class="oDug sade" data-on="masaSil" data-v="${t.id}">Kapat</button></div>` : ''}</article>`; }).join('')}${y ? '<p class="oNot">Yönet, masaya masayı açan olarak girer; ayarlar ve oyuncu çıkarma oradadır. Kilitli masaya yeni kişi giremez.</p>' : '<button class="oDug sade" data-on="yonet">Masaları yönet</button>'}`;
    if (h !== acH) { acH = h; $('.oEkran .oOrta').innerHTML = h; }
  }
  const durumY = m => `${DU[m.durum] || ''}${m.durum !== 'lobi' ? m.tur ? `, ${m.tur}. tur` : m.el ? `, ${m.el}. el` : '' : ''}`;
  // Tavlada pul rengi, Monopoly ve tombalada piyon seçilir; okeyde yalnız ad vardır
  let pul = 0, cins = ''; const secim = (o, dolu) => o && o.id === 'koy' ? `<b class="oEt">Kadın mısın, erkek misin?</b><div class="cCn">${[['k', 'Kadın'], ['e', 'Erkek']].map(([c, y]) => `<button type="button" data-on="cinsSec" data-v="${c}" aria-pressed="${cins === c}">${y}</button>`).join('')}</div><p class="oNot">Köyde sözlerin bu sesle okunur.</p>` : o && o.secim === 'yok' ? '' : o && o.secim === 'pul' ? (() => { if (dolu && dolu.includes(pul)) pul = g.PUL.findIndex((p, n) => !dolu.includes(n)); return `<b class="oEt">Pul rengin</b>${A.pulIzgara(pul, dolu)}`; })() : `<b class="oEt">Piyonun</b>${A.pyIzgara(sec)}`;
  // Kod yazılınca hangi oyunun masası olduğu sorulur, seçim ona göre çıkar
  let bakK = ''; async function kodBak(n) { if (n === bakK) return; bakK = n; const y = $('.oSc'); if (y) y.innerHTML = ''; if (n.length !== 6) return; const c = await iste({ is: 'kodBak', kod: n }); if (bakK !== n || E.e !== 'katil') return; const o = c && g.oyunBul(c.oyun), z = $('.oSc'); if (!o || !z) return; z.innerHTML = `<p class="oNot">${kac(o.ad)} masası</p>${c.donus ? '' : secim(o, c.dolu)}`; }
  async function masaBak(id) { const c = await iste({ is: 'kodBak', masa: id }, 1); if (E.e !== 'katil' || E.m !== id) return; if (!c) return soyle('Sunucuya ulaşılamadı'); if (c.hata) { soyle(c.hata); return geri(); } const o = g.oyunBul(c.oyun), z = $('.oSc'); if (o && z) z.innerHTML = secim(o, c.dolu); }
  function kimlik(tur) {
    const b = A.benOku(), o = oy(), k = E.k; sec = b.piyon; pul = b.pul; cins = b.cins || ''; bakK = ''; ekran(`${geriB(tur === 'yeni' ? `Yeni ${kac(o ? o.ad : '')} masası` : E.m ? `${kac(o ? o.ad : '')} masasına katıl` : 'Kodla katıl')}<form class="oForm" data-f="${tur}">${tur === 'katil' && !E.m ? `<label>Masa kodu<input class="oKod" name="k" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="000 000" value="${k ? A.kodY(k) : ''}" required></label>` : ''}<label>Adın<input name="a" maxlength="14" autocomplete="off" value="${kac(b.ad)}" required></label><div class="oSc">${tur === 'yeni' ? secim(o) : ''}</div><button class="oBuy tek"><b>${tur === 'yeni' ? 'Masayı aç' : 'Katıl'}</b></button></form>`); if (tur === 'katil' && E.m) masaBak(E.m); else if (tur === 'katil' && k) kodBak(k);
  }
  const EK = { ana, oyun, sifre, masalar, acik: () => acik(), yeni: () => kimlik('yeni'), katil: () => kimlik('katil') }; function ciz() { (EK[E.e] || ana)(); }

  /* ---------- pencereler ---------- */
  const PEN = {
    onay: p => `<div class="oPi"><p>${p.y}</p><div class="oIki"><button class="oDug" data-on="penK">Vazgeç</button><button class="oDug kir" data-on="evet">${p.e}</button></div></div>`,
    sifre: () => `<form class="oPi oForm" data-f="sifreDegis"><label>Eski şifre<input name="e" type="password" autocomplete="current-password" required></label><label>Yeni şifre<input name="s" type="password" minlength="6" autocomplete="new-password" required></label><label>Yeni şifre, bir daha<input name="s2" type="password" minlength="6" autocomplete="new-password" required></label><button class="oBuy tek"><b>Değiştir</b></button></form>`
  };
  function pen(k, b, ek) { P = { k, b, ...ek }; const d = $('.oPen'); d.innerHTML = `<header class="oPb"><h2>${b}</h2><button class="oDai koyu" data-on="penK" aria-label="Kapat">${ik('kapat')}</button></header>${PEN[k](P)}`; if (!d.open) d.showModal(); d.scrollTop = 0; }
  function penKapat() { P = null; const d = $('.oPen'); if (d.open) d.close(); }

  /* ---------- dokunuşlar ---------- */
  const IS = {
    geri, oyun: d => { git('oyun', d.o); if (d.o === 'koy') hikaye(); }, yakinda: d => soyle(`${g.KUTULAR.find(o => o.id === d.o).ad} yakında`), kod: () => git('katil', null, { k: '' }), acikE: () => git('acik'), yonet: () => git('sifre', null, { ac: 1 }), masaKat: d => git('katil', d.o, { m: d.v }), async kilit(d) { const c = await iste({ is: 'masaKilit', cihaz: cihaz(), id: d.v, kilit: d.k === '1' }); if (c) { soyle(c.kilit ? 'Masa kilitlendi, yeni kişi giremez' : 'Kilit açıldı'); acik(1); } }, yan: d => { location.href = d.yol; }, yeniE: () => git('yeni'), masaE: () => git(cihaz() ? 'masalar' : 'sifre'), sifreE: () => pen('sifre', 'Şifreyi değiştir'), penK: penKapat, evet() { const f = P.f; penKapat(); f(); },
    don() { const m = A.masaOku(); if (m) location.href = m.oyun + '/'; else ciz(); }, pySec(d) { sec = +d.v; $$('.oPy button').forEach((b, i) => b.setAttribute('aria-checked', i === sec)); }, pulSec(d) { pul = +d.v; $$('.oPl button').forEach((b, i) => b.setAttribute('aria-checked', i === pul)); },
    cinsSec(d) { cins = d.v; $$('.cCn button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === cins)); },
    async masaGir(d) { const c = await iste({ is: 'masaGir', cihaz: cihaz(), id: d.v }); if (c) A.masayaGir(c.jeton, c.oyun); },
    masaSil(d) { const ac = E.e === 'acik'; pen('onay', ac ? 'Masa kapatılsın mı?' : 'Masa silinsin mi?', { y: 'Masadakiler çıkar, oyun ve kaydı kalıcı olarak silinir.', e: ac ? 'Kapat' : 'Sil', async f() { if (!await iste({ is: 'masaSil', cihaz: cihaz(), id: d.v })) return; const m = A.masaOku(); if (m && m.j.startsWith(d.v)) A.masaYaz(null); if (E.e === 'acik') acik(1); else masalar(); } }); },
    async cihazCik() { await iste({ is: 'cik', cihaz: cihaz() }, 1); K.yaz('cihaz', null); soyle('Bu telefondan çıkıldı'); geri(); }
  };
  kok.addEventListener('click', e => { acil(); if (e.target === $('.oPen')) return penKapat(); const b = e.target.closest('[data-on]'); if (b && !b.disabled && IS[b.dataset.on]) IS[b.dataset.on](b.dataset); });
  kok.addEventListener('input', e => { const t = e.target; if (t.classList.contains('oKod')) { const n = t.value.replace(/\D/g, '').slice(0, 6); t.value = n.length > 3 ? n.slice(0, 3) + ' ' + n.slice(3) : n; if (E.e === 'katil') kodBak(n); } });
  kok.addEventListener('submit', async e => {
    const f = e.target.closest('form[data-f]'); if (!f) return; e.preventDefault(); const q = n => f.elements[n] ? f.elements[n].value : '', b = f.querySelector('button:not([type])'), t = f.dataset.f; if (b.disabled) return; b.disabled = true; let c;
    try {
      if (t === 'giris') { c = await iste({ is: 'giris', sifre: q('s') }); if (c) { K.yaz('cihaz', c.cihaz); if (E.ac) geri(); else yerine('masalar'); } }
      else if (t === 'sifreDegis') { if (q('s') !== q('s2')) return soyle('İki şifre aynı değil'); c = await iste({ is: 'sifreDegis', cihaz: cihaz(), eski: q('e'), sifre: q('s') }); if (c) { K.yaz('cihaz', c.cihaz); penKapat(); soyle('Şifren değişti, öbür telefonlardan çıkıldı'); } }
      else if (t === 'yeni') { const o = oy(); if ($('.cCn') && !cins) return soyle('Kadın mı erkek mi, seç'); A.benYaz({ ad: q('a').trim(), piyon: sec, pul, cins }); c = await iste({ is: 'masaAc', oyun: o.id, cihaz: cihaz(), ad: q('a'), piyon: sec, pul, ...(o.id === 'koy' ? { cins } : {}), ayar: K.oku('ayar_' + o.id, undefined) }); if (c) A.masayaGir(c.jeton, c.oyun); }
      else if (t === 'katil') { const kc = $('.cCn'); if (kc && !cins) return soyle('Kadın mı erkek mi, seç'); A.benYaz({ ad: q('a').trim(), piyon: sec, pul, cins }); c = await iste({ is: 'katil', ...(E.m ? { masa: E.m } : { kod: q('k') }), ad: q('a'), piyon: sec, pul, ...(kc ? { cins } : {}) }); if (c) A.masayaGir(c.jeton, c.oyun); }
    } finally { if (b.isConnected) b.disabled = false; }
  });

  // İzbe Köy'e her açılışın ilk dokunuşunda hikâye ekranı gelir; dosyaları o an yüklenir
  async function hikaye() {
    if (A.OT.oku('hikaye')) return; A.OT.yaz('hikaye', 1); const V = (/[?&]v=(\d+)/.exec(document.querySelector('script[src*="cati.js"]').src) || [0, 1])[1], yk = s => new Promise((ok, x) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = x; document.head.append(e); }), bi = s => new Promise(ok => { const e = document.createElement('link'); e.rel = 'stylesheet'; e.href = s; e.onload = e.onerror = ok; document.head.append(e); });
    try { await Promise.all(['koy/sahne.css', 'koy/hikaye.css'].map(s => bi(s + '?v=' + V))); for (const s of ['soz', 'yer', 'sahne', 'sesler', 'hikaye']) await yk('koy/' + s + '.js?v=' + V); if (E.e !== 'oyun' || E.o !== 'koy') return; await g.KOY_HIKAYE.ac({ kok: '', v: V, cikis: A.sesCikis }); } catch (x) { console.warn('hikâye', x); }
  }

  /* ---------- logo açılışı: her girişte bir kez, dokununca geçilir ---------- */
  async function logo() {
    const e = A.el('<div class="cAc"><div class="cZ"></div><b aria-label="Oyun"><i>O</i><i>y</i><i>u</i><i>n</i></b></div>'); kok.append(e); let L = null, bitti = null; const gec = new Promise(r => { bitti = r; }), uyu = ms => new Promise(r => setTimeout(r, ms)); e.addEventListener('pointerdown', () => bitti());
    try { await Promise.race([document.fonts.load('900 40px Gabarito', 'G'), uyu(900)]); const c = document.createElement('canvas'), z = e.querySelector('.cZ'); z.append(c); L = g.LOGO3.kur(c, { ...(ACIK.matches ? { zar: ['#E8B030', '#F2E9D4'], boya: '#17324A', zemin: '#A9D3E3', golge: '#0E3346' } : { zar: ['#E8B030', '#BFE2F0'], boya: '#122338', zemin: '#1B3555', golge: '#03070F' }), ses: n => A.gur(0, n * 2.2, 520 + n * 160, .05) }); if (L) L.boyut(z.clientWidth, z.clientHeight, Math.min(2, devicePixelRatio || 1)); } catch (x) { console.warn('logo', x); }
    if (L && !matchMedia('(prefers-reduced-motion:reduce)').matches) await Promise.race([L.oynat(), gec, uyu(4000)]); else if (L) L.an(1e9); e.classList.add('yaz'); await Promise.race([uyu(1000), gec]); e.classList.add('git'); kok.classList.add('gel'); setTimeout(() => { if (L) L.kapat(); e.remove(); }, 420);
  }

  const h = /^#kod=(\d{6})$/.exec(location.hash), dv = h && h[1]; E = { e: 'ana', d: 0 }; try { history.replaceState(E, '', location.pathname); } catch (x) {}
  if (dv) { ciz(); A.OT.yaz('logo', 1); git('katil', null, { k: dv }); const m = A.masaOku(); if (m) iste({ is: 'durum', jeton: m.j }, 1).then(c => { const k = c && !c.hata && (c.kod || c.benim && c.benim.kod); if (k === dv && E.e === 'katil') A.masayaGir(m.j, c.oyun, m.ad); }); }
  else { ciz(); if (!A.OT.oku('logo')) { A.OT.yaz('logo', 1); logo(); } else kok.classList.add('gel'); }
  ACIK.addEventListener('change', () => { if (E.e === 'ana') ciz(); });
  addEventListener('pageshow', e => { if (e.persisted) ciz(); });
  g.CATI = { _: { E: () => E, git } };
})(window);
