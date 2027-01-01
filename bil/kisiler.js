// Bil Bakalım Kim: 60 kişinin özellikleri ve sorular. Resimler bil/yuz içinde, sıra numarasıyla. Sunucu da telefon da bu dosyayı kullanır.
// Ten rengi, cinsiyet ve isim soruları kural gereği yoktur. Resimler bil/uret ile çizildi; özellik değişirse resim de yeniden çizilmelidir.
(function (g) {
  'use strict';
  const HAM = [
    // ad, e/k (yalnız panodaki denge için), yaş (g/o/y), ağız (c/g/d), saç rengi, saç, kıvırcık, kâkül, sakal, göz, gözlük, şapka, küpe, ruj, kıyafet, kıl rengi
    ["Elif","k","g","c","siyah","uzun",0,0,"","kahve",1,"bere",0,1,"sari","siyah"],
    ["Zeynep","k","o","c","siyah","topuz",0,0,"","kahve",0,"",1,0,"sari","siyah"],
    ["Nermin","k","g","d","kahve","uzun",0,1,"","mavi",0,"",0,1,"kirmizi","kahve"],
    ["Aylin","k","y","g","beyaz","uzun",0,1,"","mavi",0,"",0,0,"yesil","beyaz"],
    ["Selin","k","g","d","kizil","uzun",0,1,"","mavi",1,"",0,0,"siyah","kizil"],
    ["Derya","k","o","d","sari","kisa",1,0,"","kahve",1,"",1,0,"sari","sari"],
    ["Sevgi","k","o","g","sari","uzun",0,0,"","mavi",1,"bere",0,0,"siyah","sari"],
    ["Emine","k","y","c","beyaz","kisa",1,0,"","yesil",0,"",1,0,"kirmizi","beyaz"],
    ["Fatma","k","y","g","sari","kisa",1,0,"","kahve",0,"",1,0,"mavi","sari"],
    ["Hatice","k","o","g","kizil","uzun",0,1,"","mavi",1,"",0,1,"mavi","kizil"],
    ["Gül","k","g","c","kahve","uzun",1,0,"","kahve",1,"",0,1,"mavi","kahve"],
    ["Melek","k","g","c","kahve","uzun",0,1,"","yesil",0,"",0,0,"beyaz","kahve"],
    ["Nazlı","k","o","d","sari","topuz",0,0,"","mavi",1,"",1,0,"beyaz","sari"],
    ["Pınar","k","o","c","siyah","uzun",0,1,"","yesil",0,"",0,1,"sari","siyah"],
    ["Seda","k","g","g","kahve","kisa",0,0,"","kahve",0,"",1,1,"kirmizi","kahve"],
    ["Tuğba","k","g","c","sari","uzun",0,1,"","kahve",0,"",0,1,"siyah","sari"],
    ["Yasemin","k","g","c","sari","topuz",0,0,"","yesil",0,"",1,1,"siyah","sari"],
    ["Leyla","k","o","g","siyah","uzun",1,0,"","kahve",0,"fotr",0,0,"mavi","siyah"],
    ["Meral","k","o","g","kizil","uzun",0,1,"","yesil",0,"",0,0,"kirmizi","kizil"],
    ["Nurten","k","y","d","beyaz","uzun",0,0,"","yesil",0,"fotr",0,0,"yesil","beyaz"],
    ["Filiz","k","g","d","siyah","uzun",1,0,"","kahve",0,"",0,1,"yesil","siyah"],
    ["Gizem","k","o","d","kizil","uzun",1,0,"","mavi",0,"",1,0,"siyah","kizil"],
    ["Ebru","k","y","g","kahve","topuz",0,0,"","mavi",0,"",1,1,"beyaz","kahve"],
    ["Burcu","k","g","g","kahve","uzun",1,0,"","yesil",0,"",0,0,"yesil","kahve"],
    ["Ceren","k","y","g","beyaz","kisa",0,0,"","kahve",1,"bere",1,0,"kirmizi","beyaz"],
    ["Defne","k","o","d","kahve","uzun",1,0,"","kahve",0,"fotr",0,1,"sari","kahve"],
    ["Hülya","k","y","d","beyaz","topuz",0,0,"","kahve",0,"",1,0,"mavi","beyaz"],
    ["İpek","k","g","d","siyah","topuz",0,0,"","kahve",1,"",1,0,"yesil","siyah"],
    ["Sibel","k","g","c","siyah","kisa",0,0,"","yesil",0,"",1,0,"beyaz","siyah"],
    ["Neşe","k","y","c","beyaz","uzun",0,0,"","kahve",1,"",0,0,"beyaz","beyaz"],
    ["Kemal","e","y","c","","kel",0,0,"","kahve",1,"",0,0,"yesil","beyaz"],
    ["Hasan","e","o","d","","kel",0,0,"","yesil",1,"",0,0,"siyah","siyah"],
    ["Murat","e","y","d","beyaz","kisa",1,0,"","mavi",0,"",0,0,"mavi","beyaz"],
    ["Ahmet","e","g","c","kizil","kisa",0,0,"","kahve",0,"",0,0,"siyah","kizil"],
    ["Mehmet","e","g","g","sari","kisa",1,0,"sakal","kahve",1,"",0,0,"beyaz","sari"],
    ["Ali","e","y","c","beyaz","kisa",0,0,"biyik","kahve",0,"",0,0,"yesil","beyaz"],
    ["Mustafa","e","g","c","sari","kisa",0,0,"","yesil",1,"bere",0,0,"yesil","sari"],
    ["Osman","e","g","d","sari","kisa",0,0,"","kahve",1,"",0,0,"mavi","sari"],
    ["Yusuf","e","o","c","kahve","kisa",1,0,"sakal","yesil",1,"",0,0,"siyah","kahve"],
    ["İsmail","e","o","c","","kel",0,0,"sakal","mavi",0,"",0,0,"sari","sari"],
    ["Orhan","e","y","g","","kel",0,0,"biyik","kahve",0,"",0,0,"kirmizi","beyaz"],
    ["Cem","e","o","g","siyah","kisa",1,0,"biyik","yesil",1,"",0,0,"sari","siyah"],
    ["Can","e","g","g","siyah","kisa",0,0,"biyik","yesil",0,"",0,0,"kirmizi","siyah"],
    ["Burak","e","g","d","kizil","kisa",0,0,"biyik","kahve",0,"bere",0,0,"beyaz","kizil"],
    ["Serkan","e","y","d","","kel",0,0,"biyik","yesil",0,"",1,0,"sari","kahve"],
    ["Tolga","e","o","g","sari","kisa",0,0,"","kahve",0,"bere",0,0,"mavi","sari"],
    ["Volkan","e","y","g","kahve","kisa",0,0,"","kahve",0,"",0,0,"beyaz","kahve"],
    ["Selim","e","o","d","kizil","uzun",0,0,"","kahve",0,"",0,0,"yesil","kizil"],
    ["Tarık","e","y","g","beyaz","kisa",0,0,"sakal","mavi",0,"",0,0,"sari","beyaz"],
    ["Ufuk","e","g","c","kizil","uzun",0,0,"sakal","mavi",0,"",0,0,"mavi","kizil"],
    ["Rıza","e","o","c","siyah","kisa",0,0,"","kahve",0,"fotr",0,0,"kirmizi","siyah"],
    ["Nuri","e","g","c","kahve","kisa",0,0,"biyik","yesil",1,"",0,0,"mavi","kahve"],
    ["Levent","e","o","c","sari","kisa",0,0,"sakal","kahve",0,"",0,0,"beyaz","sari"],
    ["Kadir","e","g","d","siyah","kisa",0,0,"sakal","yesil",1,"",0,0,"yesil","siyah"],
    ["Hakan","e","o","d","kahve","kisa",0,0,"","mavi",0,"",0,0,"siyah","kahve"],
    ["Ferit","e","g","g","kahve","kisa",0,0,"sakal","mavi",0,"fotr",0,0,"siyah","kahve"],
    ["Engin","e","g","g","kahve","kisa",0,0,"","mavi",1,"",0,0,"kirmizi","kahve"],
    ["Doğan","e","g","g","siyah","kisa",0,0,"sakal","mavi",0,"",1,0,"beyaz","siyah"],
    ["Cevat","e","o","d","siyah","kisa",0,0,"biyik","kahve",0,"",0,0,"sari","siyah"],
    ["Bülent","e","y","d","beyaz","kisa",0,0,"sakal","kahve",0,"fotr",0,0,"kirmizi","beyaz"]
  ], AL = ['ad', 'c', 'yas', 'ag', 'r', 'sac', 'kiv', 'kk', 'sk', 'goz', 'gz', 'sp', 'ku', 'rj', 'gy', 'kil'];
  const KISI = HAM.map((h, n) => { const k = { n }; AL.forEach((a, i) => { k[a] = h[i]; }); return k; });
  const RENK = { siyah: 'Siyah', kahve: 'Kahverengi', sari: 'Sarı', kizil: 'Kızıl', beyaz: 'Beyaz', kirmizi: 'Kırmızı', mavi: 'Mavi', yesil: 'Yeşil' }, KOD = { siyah: '#17181B', kahve: '#6B3F22', sari: '#E3B23C', kizil: '#B4501C', beyaz: '#F1EEE7', kirmizi: '#C32A2E', mavi: '#2F66BC', yesil: '#2C8A50' };
  // id, öbek, kısa yazı, tam soru, koşul, renk
  const q = (id, o, k, s, f, r) => ({ id, o, k, s, f, r }), rk = (on, o, al, ek, L) => L.map(([r, mi]) => q(on + r, o, RENK[r], `${ek} ${RENK[r].toLocaleLowerCase('tr')} ${mi}?`, k => k[al] === r, KOD[r]));
  const SORU = [
    ...rk('s_', 'Saç rengi', 'r', 'Saçı', [['siyah', 'mı'], ['kahve', 'mi'], ['sari', 'mı'], ['kizil', 'mı'], ['beyaz', 'mı']]),
    q('uzun', 'Saçı', 'Uzun', 'Saçı uzun mu?', k => k.sac === 'uzun'), q('kiv', 'Saçı', 'Kıvırcık', 'Saçı kıvırcık mı?', k => !!k.kiv), q('topuz', 'Saçı', 'Topuz', 'Saçı topuz mu?', k => k.sac === 'topuz'), q('kakul', 'Saçı', 'Kâküllü', 'Kâkülü var mı?', k => !!k.kk), q('kel', 'Saçı', 'Kel', 'Kel mi?', k => k.sac === 'kel'),
    q('gul', 'Yüzü', 'Gülüyor', 'Gülüyor mu?', k => k.ag !== 'c'), q('dis', 'Yüzü', 'Dişi görünüyor', 'Dişleri görünüyor mu?', k => k.ag === 'd'), q('sakal', 'Yüzü', 'Sakallı', 'Sakalı var mı?', k => k.sk === 'sakal'), q('biyik', 'Yüzü', 'Bıyıklı', 'Bıyığı var mı?', k => !!k.sk), q('ruj', 'Yüzü', 'Kırmızı ruj', 'Kırmızı ruj sürmüş mü?', k => !!k.rj),
    q('genc', 'Yaşı', 'Genç', 'Genç mi?', k => k.yas === 'g'), q('orta', 'Yaşı', 'Orta yaşlı', 'Orta yaşlı mı?', k => k.yas === 'o'), q('yasli', 'Yaşı', 'Yaşlı', 'Yaşlı mı?', k => k.yas === 'y'),
    q('gozluk', 'Üstünde', 'Gözlük', 'Gözlük takıyor mu?', k => !!k.gz), q('sapka', 'Üstünde', 'Şapka, bere', 'Başında şapka ya da bere var mı?', k => !!k.sp), q('kupe', 'Üstünde', 'Küpe', 'Küpe takıyor mu?', k => !!k.ku),
    ...rk('g_', 'Göz rengi', 'goz', 'Gözü', [['kahve', 'mi'], ['mavi', 'mi'], ['yesil', 'mi']]),
    ...rk('k_', 'Kıyafet rengi', 'gy', 'Kıyafeti', [['kirmizi', 'mı'], ['mavi', 'mi'], ['yesil', 'mi'], ['sari', 'mı'], ['beyaz', 'mı'], ['siyah', 'mı']])
  ], BUL = {}; SORU.forEach(s => { BUL[s.id] = s; });
  const YAS = { g: 'Genç', o: 'Orta yaşlı', y: 'Yaşlı' }, AGIZ = { c: 'Gülmüyor', g: 'Gülümsüyor, diş görünmüyor', d: 'Gülüyor, diş görünüyor' };
  // Özellik kartı: kısa maddeler
  const ozellik = k => [YAS[k.yas], k.sac === 'kel' ? 'Kel' : k.sac === 'topuz' ? `${RENK[k.r]} saç, topuz` : `${RENK[k.r]}, ${k.sac === 'uzun' ? 'uzun' : 'kısa'}${k.kiv ? ', kıvırcık' : ''} saç`, k.kk ? 'Kâküllü' : '', k.sk === 'sakal' ? 'Sakallı ve bıyıklı' : k.sk === 'biyik' ? 'Bıyıklı, sakalsız' : '', AGIZ[k.ag], k.gz ? 'Gözlüklü' : '', k.sp === 'bere' ? 'Bereli' : k.sp ? 'Şapkalı' : '', k.ku ? 'Küpeli' : '', k.rj ? 'Kırmızı rujlu' : '', `${RENK[k.goz]} göz`, `${RENK[k.gy]} kıyafet`].filter(x => x);
  // Türkçe ekler: Ayşe’nin, Barış’ın, Bilgisayarın, Mavi takımın; Ayşe’ye, Barış’a
  const UN = 'aıouAIOUeiöüEİÖÜ', KCK = { A: 'a', I: 'ı', O: 'o', U: 'u', E: 'e', İ: 'i', Ö: 'ö', Ü: 'ü' }, sonU = s => { const L = String(s).split('').filter(c => UN.indexOf(c) >= 0), c = L.length ? L[L.length - 1] : 'e'; return KCK[c] || c; }, unlu = s => UN.indexOf(String(s).slice(-1)) >= 0, kes = s => s === 'Bilgisayar' || / takım$/.test(s) ? '' : '’';
  const EK = { nin: s => kes(s) + (unlu(s) ? 'n' : '') + { a: 'ın', ı: 'ın', o: 'un', u: 'un', e: 'in', i: 'in', ö: 'ün', ü: 'ün' }[sonU(s)], ye: s => kes(s) + (unlu(s) ? 'y' : '') + ('aıou'.indexOf(sonU(s)) >= 0 ? 'a' : 'e'), de: s => kes(s) + (/[çfhkpsşt]$/i.test(s) ? 't' : 'd') + ('aıou'.indexOf(sonU(s)) >= 0 ? 'a' : 'e'), mi: s => ({ a: 'mı', ı: 'mı', o: 'mu', u: 'mu', e: 'mi', i: 'mi', ö: 'mü', ü: 'mü' })[sonU(s)] };
  g.BILKIM = { KISI, SORU, BUL, RENK, KOD, EK, ozellik };
})(typeof globalThis !== 'undefined' ? globalThis : window);
