// GG Oyun sunucusunun çekirdeği: şifre, masalar, katılma, bağlantı, sohbet ve masada oyun değiştirme. Oyun kuralı bilmez.
// Her oyun kendi dosyasında OYUN_SUNUCU'ya yazılır ve aynı kalıbı doldurur (bkz. monopoly.js sonundaki liste).
(function (g) {
  'use strict';
  const GUN = 86400000, BEKLE = 120000, KOPUK = 35000, EN_MASA = 12;
  const HATA = m => { const e = new Error(m); e.oyun = 1; return e; }, sart = (x, m) => { if (!x) throw HATA(m); };
  const onalti = u => [...u].map(b => b.toString(16).padStart(2, '0')).join(''), rasg = n => onalti(crypto.getRandomValues(new Uint8Array(n)));
  const ozet = async s => onalti(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))));
  const sifreOz = async (s, tuz) => { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(s), 'PBKDF2', false, ['deriveBits']); return onalti(new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(tuz), iterations: 210000 }, k, 256))); };
  const esit = (a, b) => { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; let t = 0; for (let i = 0; i < a.length; i++) t |= a.charCodeAt(i) ^ b.charCodeAt(i); return !t; };
  const zar6 = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 900000 + 100000);
  const temiz = (s, n) => String(s == null ? '' : s).normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  // Sayfanın en düşük uygun sürümü: ortak/ortak.js içindeki SR ile birlikte artar
  const SURUMU = 2, ESKI_OLUR = ['durumSifre', 'giris', 'durum', 'gor', 'tik', 'soh', 'sorun', 'cik', 'masalar'];

  // Depo: { ayarOku, ayarYaz, ekle, kodla, idyle, izle, yaz, sil, liste, gor, sohEkle, sohOku, deneme }. yay(konu, olay, veri)
  function kur(depo, yay, simdiki = () => Date.now()) {
    const OY = {}, oyunu = r => { const o = OY[r.veri.oyun]; sart(o, 'Bu oyun artık yok'); return o; };
    // Oku, değiştir, sürüm değişmediyse yaz; değiştiyse baştan. oy: isteği yapan sayfanın oyunu
    async function islem(bul, fn, oy) {
      for (let n = 0; n < 8; n++) {
        const r = await bul(); sart(r, 'Masa bulunamadı'); sart(!oy || r.veri.oyun === oy, 'Masada başka oyuna geçildi'); const simdi = simdiki(), T = r.veri; T.adim = []; const c = await fn(r, T, simdi, oyunu(r).once(T)); if (c === false) return { r, simdi, ayni: 1 };
        const Y = r.veri, adim = Y.adim || []; Y.adim = []; r.v++; if (!await depo.yaz(r.id, r.v - 1, { v: r.v, durum: r.durum, kisi: r.kisi, veri: Y, kod: r.kod })) { await new Promise(z => setTimeout(z, 20 + Math.random() * 90)); continue; }
        const G = oyunu(r).yayin(r, simdi, adim); await yay(r.konu, 'd', G); return { r, simdi, G, ek: c };
      }
      throw HATA('Masa çok meşgul, bir daha dene');
    }
    // jeton: id.sıra.gizli
    async function kisiBul(j) { const m = /^([0-9a-f-]{36})\.(\d{1,2})\.([0-9a-f]{40})$/.exec(String(j || '')); sart(m, 'Bu masaya girişin yok'); const h = await ozet(m[3]); return { id: m[1], h, bul: () => depo.idyle(m[1]), sira: r => { const i = r.kisi.findIndex(k => k.h && esit(k.h, h)); sart(i >= 0, 'Bu masadaki yerin kapatılmış'); return i; } }; }
    const jetonla = async (r, i) => { const s = rasg(20); r.kisi[i].h = await ozet(s); return `${r.id}.${i}.${s}`; };
    async function cihazMi(c) { const A = await depo.ayarOku(), h = await ozet(String(c || '')); return !!A && (A.cihaz || []).some(x => esit(x.h, h) && x.son > simdiki()); }
    const adKontrol = (r, ad, ben = -1) => { sart(ad.length > 0, 'Adını yaz'); sart(!r.kisi.some((k, i) => i !== ben && k.ad.toLocaleLowerCase('tr') === ad.toLocaleLowerCase('tr')), 'Bu ad alınmış, başka bir ad yaz'); };
    async function dene(ip, an, sinir, pencere) { const n = await depo.deneme(an + ':' + ip, simdiki() - pencere), t = await depo.deneme(an + ':*', simdiki() - pencere); sart(n < sinir && t < sinir * 12, 'Çok fazla yanlış deneme oldu, biraz sonra tekrar dene'); return () => depo.denemeYaz([an + ':' + ip, an + ':*'], simdiki()); }
    const sahipsiz = (r, simdi) => { const i = r.kisi.findIndex(k => k.ev); return i < 0 || simdi - (r.gor[i] || 0) > BEKLE ? 1 : 0; };
    const evSahibi = (r, i) => sart(r.kisi[i].ev, 'Bunu yalnız masayı açan yapar');
    // Bir yer silinince bağlantı kaydı da kayar
    async function kaydir(r, i) { const y = {}; for (const a in r.gor) if (+a !== i) y[+a > i ? +a - 1 : a] = r.gor[a]; r.gor = y; await depo.gorKur(r.id, y); }
    const sifreli = async b => sart(await cihazMi(b.cihaz), 'Önce şifrenle gir');

    const IS = {
      /* şifre */
      async durumSifre() { const A = await depo.ayarOku(); return { kurulu: !!(A && A.sifre) }; },
      async giris(b, ip) { const yanlis = await dene(ip, 'sif', 8, 900000), A = await depo.ayarOku(); sart(A && A.sifre, 'Önce şifre belirlenmeli'); if (!esit(await sifreOz(String(b.sifre || '').slice(0, 100), A.tuz), A.sifre)) { await yanlis(); throw HATA('Şifre yanlış'); } const c = rasg(24); await depo.ayarYaz({ cihaz: [...(A.cihaz || []).filter(x => x.son > simdiki()).slice(-9), { h: await ozet(c), son: simdiki() + 180 * GUN }] }); return { cihaz: c }; },
      async sifreDegis(b, ip) { await sifreli(b); const yanlis = await dene(ip, 'sif', 8, 900000), A = await depo.ayarOku(); if (!esit(await sifreOz(String(b.eski || '').slice(0, 100), A.tuz), A.sifre)) { await yanlis(); throw HATA('Eski şifre yanlış'); } const s = String(b.sifre || ''); sart(s.length >= 6 && s.length <= 100, 'Şifre en az 6 karakter olsun'); const tuz = rasg(16), c = rasg(24); await depo.ayarYaz({ sifre: await sifreOz(s, tuz), tuz, cihaz: [{ h: await ozet(c), son: simdiki() + 180 * GUN }] }); return { cihaz: c }; },
      async cik(b) { const A = await depo.ayarOku(), h = await ozet(String(b.cihaz || '')); if (A) await depo.ayarYaz({ cihaz: (A.cihaz || []).filter(x => !esit(x.h, h)) }); return {}; },
      /* masa açma ve listesi: yalnız şifreyle girilmiş telefon */
      async masaAc(b) {
        await sifreli(b); const O = Object.hasOwn(OY, String(b.oyun)) && OY[b.oyun]; sart(O, 'Oyunu seç'); const ad = temiz(b.ad, 14); sart(ad, 'Adını yaz'); await depo.temizle(simdiki() - 45 * GUN); sart((await depo.liste()).length < EN_MASA, 'Çok fazla masa var, eskilerden birini sil');
        const r = { id: crypto.randomUUID(), v: 1, konu: rasg(16), izle: rasg(12), durum: 'lobi', kisi: [], veri: { oyun: b.oyun, ...O.veri() }, gor: {} }; O.ayarAl(r.veri, b.ayar, 1); r.veri.ayar.tv = 0; r.kisi.push(O.kisi(r, { ad, piyon: b.piyon, pul: b.pul, cins: b.cins, ev: 1 })); const jeton = await jetonla(r, 0);
        for (let n = 0; ; n++) { r.kod = zar6(); if (await depo.ekle(r)) break; sart(n < 8, 'Masa açılamadı, bir daha dene'); } await depo.gor(r.id, 0, simdiki()); return { jeton, oyun: b.oyun };
      },
      async masalar(b) { await sifreli(b); return { masa: (await depo.liste()).map(r => ({ id: r.id, durum: r.durum, kisi: r.kisi.map(k => k.ad), oyun: r.oyun, harita: r.harita || null, tur: r.tur || 0, el: r.el || 0, an: r.guncel })) }; },
      // Açık masalar herkese görünür ama kodu, anahtarı verilmez. Kapatma ve kilit yalnız şifreli telefonda
      async acik(b) { const an = simdiki(); return { yetki: b.cihaz && await cihazMi(b.cihaz) ? 1 : 0, masa: (await depo.liste()).filter(r => OY[r.oyun]).map(r => { const K = r.kisi.map((k, i) => ({ ad: k.ad, bot: k.bot, gitti: k.gitti, var: an - ((r.gor || {})[i] || 0) < KOPUK })).filter(k => !k.bot && !k.gitti); const O = OY[r.oyun], dolu = K.length >= O.EN; return { id: r.id, oyun: r.oyun, durum: r.durum, kapali: O.yalnizLobi && (r.durum !== 'lobi' || r.kilit || dolu) ? 1 : 0, harita: r.harita || null, tur: r.tur || 0, el: r.el || 0, kilit: r.kilit ? 1 : 0, dolu: dolu ? 1 : 0, kisi: K.map(k => ({ ad: k.ad, v: k.var ? 1 : 0 })), an: r.guncel }; }) }; },
      async masaKilit(b) { await sifreli(b); const { r } = await islem(() => depo.idyle(String(b.id)), async (r, T) => { T.kilit = b.kilit ? 1 : 0; }); return { kilit: r.veri.kilit }; },
      async masaGir(b) { await sifreli(b); let jeton; const { r } = await islem(() => depo.idyle(String(b.id)), async r => { jeton = await jetonla(r, r.kisi.findIndex(k => k.ev)); }); return { jeton, oyun: r.veri.oyun }; },
      async masaSil(b) { await sifreli(b); const r = await depo.idyle(String(b.id)); if (r) { await depo.sil(r.id); await yay(r.konu, 'kapandi', {}); } return {}; },
      /* katılma: kod hangi oyununsa telefon o oyunun sayfasına gider */
      async kodBak(b, ip) { if (b.masa) { const m = await depo.idyle(String(b.masa)); sart(m, 'Bu masa kapatılmış'); const O = oyunu(m); return { oyun: m.veri.oyun, ...(O.bilgi ? O.bilgi(m) : {}) }; } const kod = String(b.kod || '').replace(/\D/g, ''); sart(kod.length === 6, 'Kod 6 haneli'); const yanlis = await dene(ip, 'kod', 15, 900000), d = await depo.donusle(kod); if (d) return { oyun: d.veri.oyun, donus: 1 }; const m = await depo.kodla(kod); if (!m) { await yanlis(); throw HATA('Bu kodla açık masa yok'); } const O = oyunu(m); return { oyun: m.veri.oyun, ...(O.bilgi ? O.bilgi(m) : {}) }; },
      async katil(b, ip) {
        const ad = temiz(b.ad, 14), gir = async m => { let jeton; const { r } = await islem(() => depo.idyle(m.id), async (r, T, simdi) => { sart(!T.kilit || r.kisi.some(k => !k.bot && k.ad.toLocaleLowerCase('tr') === ad.toLocaleLowerCase('tr')), 'Masa kilitli, yeni kişi alınmıyor'); const i = oyunu(r).katil(r, T, simdi, ad, b); r.gor[i] = simdi; jeton = await jetonla(r, i); await depo.gor(r.id, i, simdi); }); return { jeton, oyun: r.veri.oyun }; };
        if (b.masa) { const m = await depo.idyle(String(b.masa)); sart(m, 'Bu masa kapatılmış'); sart(await depo.deneme('kat:' + ip, simdiki() - 900000) < 30, 'Çok sık katılma denendi, biraz sonra tekrar dene'); await depo.denemeYaz(['kat:' + ip], simdiki()); return gir(m); }
        const kod = String(b.kod || '').replace(/\D/g, ''); sart(kod.length === 6, 'Kod 6 haneli'); const yanlis = await dene(ip, 'kod', 15, 900000);
        // Dönüş kodu: ev sahibinin verdiği tek kullanımlık kodla kendi yerine geri girer
        const d = await depo.donusle(kod); if (d) { let jeton; await islem(() => depo.idyle(d.id), async r => { const D = r.veri.donus; sart(D && D.kod === kod && D.son > simdiki(), 'Kodun süresi dolmuş'); jeton = await jetonla(r, D.i); r.veri.donus = null; r.kisi[D.i].uzak = 0; }); await depo.gor(d.id, +jeton.split('.')[1], simdiki()); return { jeton, oyun: d.veri.oyun }; }
        const m = await depo.kodla(kod); if (!m) { await yanlis(); throw HATA('Bu kodla açık masa yok'); }
        return gir(m);
      },
      async durum(b) {
        if (b.izle) { const r = await depo.izle(String(b.izle)); sart(r, 'Masa bulunamadı'); const O = oyunu(r); return { ...O.gorunum(r, simdiki(), 1), konu: r.konu, ben: -1, sohbet: [], ...O.ek(r, -1) }; }
        const k = await kisiBul(b.jeton), r = await k.bul(); sart(r, 'Masa bulunamadı'); const i = k.sira(r), O = oyunu(r); await depo.gor(r.id, i, simdiki()); r.gor[i] = simdiki(); if (r.kisi[i].uzak && O.dondu) await O.dondu(k);
        return { ...O.gorunum(r, simdiki(), 1), konu: r.konu, ben: i, izle: r.kisi[i].ev ? r.izle : null, sohbet: await depo.sohOku(r.id), ...O.ek(r, i) };
      },
      // Kalp atışı: bağlı olduğunu bildirir, kaçırdığı sürüm varsa öğrenir
      async gor(b) { const yok = (r, i) => r.kisi.map((x, j) => !x.bot && j !== i && simdiki() - (r.gor[j] || 0) > KOPUK ? j : -1).filter(j => j >= 0); if (b.izle) { const r = await depo.izle(String(b.izle)); sart(r, 'Masa kapatılmış'); return { v: r.v, simdi: simdiki(), yok: yok(r, -1), sy: sahipsiz(r, simdiki()) }; } const k = await kisiBul(b.jeton), r = await depo.kisa(k.id); sart(r, 'Masa kapatılmış'); const i = k.sira(r); await depo.gor(k.id, i, simdiki()); if (r.kisi[i].uzak) for (const ad in OY) if (OY[ad].dondu) await OY[ad].dondu(k); r.gor[i] = simdiki(); return { v: r.v, simdi: simdiki(), yok: yok(r, i), sy: sahipsiz(r, simdiki()) }; },
      // Zamanı gelen işi telefonlardan ya da TV'den biri haber verir, zamanı sunucu denetler
      async tik(b) { const k = b.izle ? null : await kisiBul(b.jeton), O = Object.hasOwn(OY, String(b.oyun)) && OY[b.oyun]; sart(O, 'Oyun belli değil'); return O.tik(k, k ? k.bul : () => depo.izle(String(b.izle))); },
      // Aynı kişiler, aynı kod ve aynı TV ile başka oyuna geçilir. Her oyun parasını baştan dağıtır, ayarları masada saklanır
      async oyunDegis(b) {
        const k = await kisiBul(b.jeton), O = Object.hasOwn(OY, String(b.oyun)) && OY[b.oyun]; sart(O, 'Oyunu seç');
        const { G, r } = await islem(k.bul, async (r, T) => {
          evSahibi(r, k.sira(r)); sart(T.oyun !== b.oyun, 'Zaten bu oyundasınız'); sart(oyunu(r).bosMu(r), 'Önce süren oyunu bitir');
          const L = r.kisi.map((x, i) => ({ x, i })).filter(q => !q.x.gitti && !(q.x.bot && q.x.oto && T.oyun !== 'tombala') && !(O.botsuz && q.x.bot)); while (L.length > O.EN && L.some(q => q.x.bot)) L.splice(L.map(q => !!q.x.bot).lastIndexOf(true), 1); sart(L.length <= O.EN, `Bu oyun en çok ${O.EN} kişilik, önce ${L.length - O.EN} kişi masadan kalkmalı`);
          const ayarlar = { ...(T.ayarlar || {}), [T.oyun]: T.ayar }, gor = r.gor; r.veri = { oyun: b.oyun, ...O.veri(), ayarlar, ...(T.kilit ? { kilit: 1 } : {}) }; if (ayarlar[b.oyun]) Object.assign(r.veri.ayar, ayarlar[b.oyun]); r.veri.ayar.tv = T.ayar.tv ? 1 : 0; r.veri.ayar.hiz = T.ayar.hiz; r.veri.adim = [];
          r.kisi = []; r.gor = {}; L.forEach((q, n) => { const y = O.kisi(r, { ad: q.x.ad, piyon: q.x.piyon, pul: q.x.pul, ev: q.x.ev, bot: q.x.bot }); if (q.x.h) y.h = q.x.h; r.kisi.push(y); if (gor[q.i]) r.gor[n] = gor[q.i]; }); r.durum = 'lobi'; await depo.gorKur(r.id, r.gor);
        }); void r; return G;
      },
      // Telefondaki bekçinin yakaladığı sorun: kayda düşer ki nedeni sonradan bulunabilsin
      async sorun(b) { const k = await kisiBul(b.jeton), a = 'sorun:' + k.id; if (await depo.deneme(a, simdiki() - 600000) >= 10) return {}; await depo.denemeYaz([a], simdiki()); const y = x => String(x === undefined ? '' : x).replace(/[^\p{L}\p{N} .,:;()_\/-]/gu, ' ').slice(0, 160); console.error('SORUN', JSON.stringify({ sr: b.sr | 0, oyun: y(b.oyun), ne: y(b.ne), ek: y(b.ek), tip: y(b.tip), kn: b.kn | 0, v: b.v | 0, cihaz: y(b.cihaz) })); return {}; },
      async soh(b) { const k = await kisiBul(b.jeton), r = await depo.kisa(k.id); sart(r, 'Masa kapatılmış'); const i = k.sira(r), m = temiz(b.m, 160); sart(m, 'Mesaj boş'); sart(await depo.deneme('soh:' + r.id + i, simdiki() - 10000) < 8, 'Biraz yavaş, mesajların geçiyor'); await depo.denemeYaz(['soh:' + r.id + i], simdiki()); const x = { i, ad: r.kisi[i].ad, m, an: simdiki() }; await depo.sohEkle(r.id, x); await yay(r.konu, 'soh', x); return x; }
    };
    for (const ad in g.OYUN_SUNUCU) { const O = OY[ad] = g.OYUN_SUNUCU[ad]({ depo, yay, simdiki, islem, kisiBul, adKontrol, evSahibi, sahipsiz, kaydir }); for (const is in O.is) { if (Object.hasOwn(IS, is)) throw new Error('iki oyunda aynı istek adı: ' + is); IS[is] = O.is[is]; } }
    // Sayfası eski kalmış telefon yeni pencereleri tanımaz ve oyunu durdurur: hamlesi alınmaz, ne yapacağı söylenir
    return async (b, ip) => { try { sart(b && typeof b === 'object' && Object.hasOwn(IS, b.is), 'Bilinmeyen istek'); sart(ESKI_OLUR.includes(b.is) || b.sr >= SURUMU, 'Uygulama yenilendi. Sayfayı bir kez yenile, oyun kaldığı yerden sürer'); return { ok: 1, sr: SURUMU, ...await IS[b.is](b, String(ip || '?').slice(0, 60)) }; } catch (e) { if (e && e.oyun) return { ok: 0, hata: e.message }; console.error(e); return { ok: 0, hata: 'Sunucuda bir sorun oldu, bir daha dene', ic: 1 }; } };
  }
  g.CEKIRDEK = { kur, ozet, sifreOz, ARAC: { HATA, sart, temiz, zar6, rasg, KOPUK, BEKLE } };
})(globalThis);
