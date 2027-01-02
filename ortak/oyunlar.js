// Oyun listesi. Yeni oyun: kendi klasörü, burada bir satır, sunucu/ içinde kural dosyası ve tv/kaynak içinde TV ekranı.
(function (g) {
  'use strict';
  // Ana ekrandaki sıra budur, ikişer ikişer. yakin: henüz kodlanmadı, kutusu görünür ama açılmaz
  g.KUTULAR = [
    { id: 'monopoly', ad: 'Monopoly', resim: 'monopoly/harita/kapak.webp', zemin: '#1E2C66', en: 6, tanit: 'İstanbul ya da Muğla tahtasında, 2–6 kişi', yan: [{ ad: 'Gerçek tahtada oyna', not: 'Kasa ve zar bu telefonda, tahta masada', yol: 'monopoly/masa.html' }] },
    { id: 'ada', ad: 'Uzak Ada', resim: 'ada/kutu.webp', zemin: '#2A1C14', en: 12, secim: 'yok', tanit: 'Keşfet, yerleş, takas yap, 1–12 kişi' },
    { id: 'hundred', ad: 'One Z Hundred', resim: 'hundred/kutu.webp', zemin: '#7A2016', yakin: 1 },
    { id: 'portale', ad: 'Portale von Molthar', resim: 'portale/kapak.webp', zemin: '#2E2A78', yakin: 1 },
    { id: 'koy', ad: 'Karanlık Köy', resim: 'koy/kapak.webp', zemin: '#0E1926', en: 15, secim: 'yok', tanit: 'Köylü vampir, gece çöker, herkes gizlenir, tek başına da oynanır' },
    { id: 'tabu', ad: 'Tabu', resim: 'tabu/kapak.webp', zemin: '#43234F', en: 12, secim: 'yok', tanit: 'Yasaklıları söylemeden anlat, 2–12 kişi' },
    { id: 'okey', ad: 'Okey', resim: 'okey/kapak.webp', zemin: '#14505F', en: 8, secim: 'yok', tanit: 'Dört kişilik masa, boş yere bilgisayar oturur' },
    { id: 'yuzbir', ad: '101', resim: 'yuzbir/kapak.webp', zemin: '#6A4A12', en: 8, secim: 'yok', tanit: '101’le açılır, en az ceza yazan kazanır' },
    { id: 'bil', ad: 'Kim Bu', resim: 'bil/kapak.webp', zemin: '#2D3540', en: 12, secim: 'yok', tanit: 'Evet ya da hayırla gizli kişiyi bul, 1–12 kişi' },
    { id: 'tavla', ad: 'Tavla', resim: 'tavla/kapak.webp', zemin: '#4A1722', en: 8, secim: 'pul', tanit: 'İki kişi oynar, kazanan masada kalır' },
    { id: 'tombala', ad: 'Tombala', resim: 'tombala/kapak.webp', zemin: '#0F4535', en: 12, tanit: 'Torbadan taş çekilir, 2–12 kişi' },
    { id: 'scrabble', ad: 'Scrabble', resim: 'scrabble/kapak.webp', zemin: '#1B4A3C', en: 12, secim: 'yok', tanit: 'Harflerden kelime kur, 1–12 kişi' }
  ];
  g.OYUNLAR = g.KUTULAR.filter(o => !o.yakin);
  // Tavla pulları: gövde, halka, orta
  g.PUL = [{ ad: 'Fildişi', c: '#E6D6B5', h: '#8C4D24', o: '#9E1A17' }, { ad: 'Siyah', c: '#22160F', h: '#CC9E55', o: '#E6E6E0' }, { ad: 'Kırmızı', c: '#B3211D', h: '#F0D9A8', o: '#F4EAD6' }, { ad: 'Lacivert', c: '#1F3F8F', h: '#E3C37A', o: '#F4EAD6' }, { ad: 'Yeşil', c: '#17704A', h: '#E3C37A', o: '#F4EAD6' }, { ad: 'Kehribar', c: '#DB8A12', h: '#6B2A0C', o: '#6B2A0C' }, { ad: 'Turkuaz', c: '#2BA6AD', h: '#F4EAD6', o: '#0D4A52' }, { ad: 'Mor', c: '#6C3390', h: '#E3C37A', o: '#F4EAD6' }];
  g.pulResim = (n, s = '') => { const p = g.PUL[n] || g.PUL[0]; return `<i class="pulR ${s}" style="background:${p.c};background:radial-gradient(closest-side,${p.o} 22%,${p.c} 25%,${p.c} 40%,${p.h} 43%,${p.h} 58%,${p.c} 61%)"></i>`; };
  g.oyunBul = id => g.OYUNLAR.find(o => o.id === id) || null;
})(typeof globalThis !== 'undefined' ? globalThis : window);
