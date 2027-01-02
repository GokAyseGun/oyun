// Karanlık Köy rolleri: telefon, TV ve sunucu aynı listeyi kullanır. t: taraf (k köy, v vampir, y yalnız). Resim koy/rol.webp içinde bu sıradadır.
(function (g) {
  'use strict';
  const R = [
    { id: 'muhtar', ad: 'Muhtar', t: 'k', oz: 'Mührünü gösterince oyu ağır basar.', amac: 'Vampirleri bul, köyden sürdür.', gece: 'Geceleri evindesin. Kimden şüphelendiğini işaretle.', gunduz: 'Meydanda mührünü gösterirsen herkes muhtar olduğunu öğrenir, oyun katlanır. Ama vampirler de seni tanır.' },
    { id: 'sifaci', ad: 'Şifacı', t: 'k', oz: 'Her gece birini ölümden korur.', amac: 'Vampirleri bul, köyden sürdür.', gece: 'Bu gece kimi koruyacaksın? Aynı kişiyi üst üste iki gece koruyamazsın. Kendini yalnız bir kez koruyabilirsin.' },
    { id: 'bekci', ad: 'Bekçi', t: 'k', oz: 'Bir evi gözetler, gelenleri görür.', amac: 'Vampirleri bul, köyden sürdür.', gece: 'Hangi evin önünde bekleyeceksin? O eve kim geldiyse sabah adını öğrenirsin.' },
    { id: 'jandarma', ad: 'Jandarma', t: 'k', oz: 'Birinin kapısını çalar, şüpheli mi bakar.', amac: 'Vampirleri bul, köyden sürdür.', gece: 'Kimin evini arayacaksın? Sabah şüpheli mi, temiz mi öğrenirsin. Baş Vampir temiz görünür, aklında olsun.' },
    { id: 'aga', ad: 'Ağa', t: 'k', oz: 'Birini gece mahzenine kapatır, sorguya çeker.', amac: 'Vampirleri bul, köyden sürdür.', gece: 'Mahzendeki kişiyle yazış, sonra kararını ver. Bu gece kimseyi kapatmadıysan şüphelendiğini işaretle.', gunduz: 'Gündüz birini seç. Gece mahzeninde kilitli kalır: gücünü kullanamaz, ona kimse de dokunamaz. Aynı kişiyi üst üste iki gece kapatamazsın. Masumu öldürürsen bir daha el kaldıramazsın.' },
    { id: 'avci', ad: 'Avcı', t: 'k', oz: 'Tüfeğinde sayılı fişek var.', amac: 'Vampirleri bul, köyden sürdür.', gece: 'Kime ateş edeceksin? Emin değilsen tüfeği indir. Köyden birini vurursan tüfeğini gömersin. İlk gece ateş edilmez.' },
    { id: 'falci', ad: 'Falcı', t: 'k', oz: 'Geceleri ölülerle konuşur.', amac: 'Vampirleri bul, köyden sürdür.', gece: 'Fincanı kapat, ruhlara yaz, sana cevap verirler. Sonra kimden şüphelendiğini işaretle.' },
    { id: 'koylu', ad: 'Köylü', t: 'k', oz: 'Gücü yok, aklı ve dili var.', amac: 'Vampirleri bul, köyden sürdür.', gece: 'Kapını kilitle. Kimden şüphelendiğini işaretle.' },
    { id: 'bas', ad: 'Baş Vampir', t: 'v', oz: 'Kurbanı o seçer, Jandarma’ya temiz görünür.', amac: 'Vampirlerin sayısı kalanlara eşitlenince köy sizindir.', gece: 'Bu gece kimin kanı içilecek? Son söz senin.' },
    { id: 'vampir', ad: 'Vampir', t: 'v', oz: 'Gece eve girer, kanı o içer.', amac: 'Vampirlerin sayısı kalanlara eşitlenince köy sizindir.', gece: 'Bu gece kimin kanını içeceksin?' },
    { id: 'buyucu', ad: 'Büyücü', t: 'v', oz: 'Birinin gerçekte kim olduğunu görür.', amac: 'Vampirlerin sayısı kalanlara eşitlenince köy sizindir.', gece: 'Kara kazana kimin adını söyleyeceksin? Sabah gerçek rolünü öğrenirsin.' },
    { id: 'dilbag', ad: 'Dil Bağlayan', t: 'v', oz: 'Birinin dilini bağlar, ertesi gün konuşamaz.', amac: 'Vampirlerin sayısı kalanlara eşitlenince köy sizindir.', gece: 'Kimin dilini bağlayacaksın? Yarın meydanda tek söz edemez.' },
    { id: 'deli', ad: 'Köyün Delisi', t: 'y', oz: 'Köyden sürülmek ister.', amac: 'Köyü kandır, seni sürsünler. Sürüldüğün an kazanırsın.', gece: 'Yarın ne saçmalayacağını düşün. Kimden şüphelendiğini işaretle.' },
    { id: 'kanli', ad: 'Kan Davalı', t: 'y', oz: 'Hasmını köyden sürdürmek ister.', amac: 'Hasmını meydanda suçla, köyden sürdür. Hasmın gece ölürse aklını kaçırır, Köyün Delisi olursun.', gece: 'Hasmını nasıl suçlayacağını düşün. Kimden şüphelendiğini işaretle.' },
    { id: 'kurt', ad: 'Kurt Adam', t: 'y', oz: 'Dolunayda avlanır, vampir bile öldüremez.', amac: 'Köyde en sona sen kal.', gece: 'Dolunay var. Kimin evine gireceksin? O gece o eve gelenler de sağ çıkmaz.' },
    { id: 'kacak', ad: 'Kaçak', t: 'y', oz: 'Tek derdi sağ kalmak.', amac: 'Oyun bittiğinde sağ ol, kim kazanırsa kazansın sen de kazanırsın.', gece: 'Muskanı takarsan bu gece kimse seni öldüremez. Muskan sayılı, iyi kullan.' }
  ];
  const B = {}; R.forEach((r, i) => { r.n = i; B[r.id] = r; });
  const TARAF = { k: 'Köy', v: 'Vampirler', y: 'Yalnız' };
  // Her evin adı ve rengi: köyde kim nerede otururursa otursun değişmez
  const RENK = ['#D9A441', '#7FB0C9', '#C4634A', '#8FAE6B', '#B78AC0', '#D98F6A', '#6FA79A', '#C9BE8A', '#A7768A', '#8C97C4', '#C77F2E', '#9DB59A', '#B5544F', '#7E93A0', '#CBA7A0'];
  // Kişi sayısına göre dengeli dağıtım. rs(n): 0..n-1
  const vampirSay = n => n < 7 ? 1 : n < 11 ? 2 : n < 14 ? 3 : 4, yalnizSay = n => n < 5 ? 0 : n < 10 ? 1 : n < 13 ? 2 : 3;
  function dagit(n, rs) {
    const kar = L => { const a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rs(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }, v = vampirSay(n), y = yalnizSay(n);
    const V = v === 1 ? ['vampir'] : v === 2 ? ['vampir', kar(['bas', 'buyucu', 'dilbag'])[0]] : v === 3 ? ['vampir', 'bas', kar(['buyucu', 'dilbag'])[0]] : ['vampir', 'bas', 'buyucu', 'dilbag'];
    const Y = kar(n < 6 ? ['deli', 'kacak'] : n < 8 ? ['deli', 'kanli', 'kacak'] : ['deli', 'kanli', 'kacak', 'kurt']).slice(0, y), k = n - v - y, K = ['jandarma', 'sifaci'].concat(kar(n < 7 ? ['bekci', 'avci', 'muhtar'] : ['bekci', 'avci', 'muhtar', 'falci', 'aga'])).slice(0, k); while (K.length < k) K.push('koylu');
    return V.concat(K, Y);
  }
  // Ölüm haberleri; sunucu yalnız nedeni ve sırasını yollar
  const NED = {
    vampir: ['Sabaha çıkamadı. Boynunda iki diş izi vardı.', 'Yatağında bembeyaz bulundu, damarlarında kan kalmamıştı.', 'Kapısı kilitliydi ama penceresi ardına kadar açıktı.', 'Ocağı sönmüş, aynası kırılmıştı. Kendisi buz gibiydi.'],
    kurt: ['Evi altüst olmuştu. Duvarda derin pençe izleri vardı.', 'Kapısı menteşesinden sökülmüştü. Geriye kanlı bir yemeni kaldı.'],
    avci: ['Gece bir tüfek sesi duyuldu. Kendi eşiğinde yatıyordu.', 'Göğsünde saçma yarası vardı. Ateş eden karanlığa karıştı.'],
    aga: ['Ağa’nın mahzenine indi, bir daha çıkmadı.', 'Mahzenden gece boyu sesler geldi, sabah sustu.'],
    kacti: ['Bohçasını toplayıp köyden kaçtı.'],
    surgun: ['Ormana sürüldü. Feneri ağaçların arasında söndü.', 'Ormana sürüldü. Gece yarısı bir çığlık duyuldu, sonra sessizlik.', 'Ormana sürüldü. Arkasına bakmadan karanlığa yürüdü.']
  };
  // Sabahın akışı: önce haber, sonra her ölü için bir sahne. Süreler ms
  const sabah = (ol, c) => { const e = c || 1, L = [{ t: 0, s: (ol.length ? 4600 : 6400) * e }]; let t = L[0].s; ol.forEach((o, i) => { const s = 8200 * e + (o.vs ? Math.min(9000, 2200 + o.vs * 45) * e : 0); L.push({ t, s, i }); t += s; }); return { L, top: t }; };
  const sonucS = (s, c) => (s.sur ? 11000 + (s.vs ? Math.min(9000, 2200 + s.vs * 45) : 0) : 6500) * (c || 1);
  // Hız: yavaşta süre sınırı yoktur, sahneler ve bilgisayarlar ağırdan alır
  const HIZ = { y: 1.6, n: 1, h: .7 };
  const KAZ = { koy: ['Köy kurtuldu', 'Son vampir de gitti. Ocaklar yeniden tütüyor.'], vampir: ['Köy vampirlerin', 'Son ışık da söndü. Artık kimse kapısını kilitlemiyor.'], kurt: ['Kurt Adam kazandı', 'Uluması dağları sardı, köyde ondan başka nefes yok.'], yok: ['Köyde kimse kalmadı', 'Evler boş, çeşme kendi kendine akıyor.'], yarim: ['Oyun yarıda kaldı', 'Kimin kim olduğu aşağıda.'] };
  // Anlatıcının sesi: gelen adımlara göre [gecikme, ses dosyası]
  function anlat(v) { const L = []; let bos = 0; for (const a of v.A || []) { const S = v.S; if (a.t === 'muhur') L.push([0, 'muhur']); else if (a.t === 'bosgec') { L.push([0, 'kimse']); bos = 2600; } else if (a.t === 'macson') { if (a.trf !== 'yarim') L.push([600, a.trf]); } else if (a.t === 'faz' && S) { const f = a.f; if (f === 'rol') L.push([900, 'giris']); else if (f === 'gece') L.push([bos + 700, S.tur % 2 ? 'gece' + ((S.tur - 1) / 2 % 4 + 1) : 'dolunay']); else if (f === 'sabah') L.push([900, 'sabah' + Math.min(2, S.ol.length)]); else if (f === 'sonuc') { L.push([500, S.sn.sur ? 'surgun' : 'beraat']); if (S.sn.deli) L.push([6200, 'deli']); } else L.push([300, f]); } } return L; }
  const FAZ = { rol: 'Kimsin?', gece: 'Gece', sabah: 'Sabah', konus: 'Meydan', oyla: 'Oylama', savun: 'Savunma', karar: 'Karar', sonuc: 'Köyün kararı' };
  g.KOY = { R, B, TARAF, RENK, NED, KAZ, FAZ, HIZ, anlat, sabah, sonucS, dagit, vampirSay, yalnizSay, buyuk: s => { try { return String(s).toLocaleUpperCase('tr'); } catch (e) { return String(s).toUpperCase(); } } };
})(typeof globalThis !== 'undefined' ? globalThis : window);
