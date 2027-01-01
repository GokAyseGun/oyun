// Oyun listesi. Yeni oyun: kendi klasörü, burada bir satır, sunucu/ içinde kural dosyası ve tv/kaynak içinde TV ekranı.
(function (g) {
  'use strict';
  g.OYUNLAR = [
    { id: 'monopoly', ad: 'Monopoly', resim: 'monopoly/harita/kapak.webp', zemin: '#1E2C66', en: 6, tanit: 'İstanbul ya da Muğla tahtasında, 2–6 kişi', yan: [{ ad: 'Gerçek tahtada oyna', not: 'Kasa ve zar bu telefonda, tahta masada', yol: 'monopoly/masa.html' }] },
    { id: 'tombala', ad: 'Tombala', resim: 'tombala/kapak.webp', zemin: '#0F4535', en: 12, tanit: 'Torbadan taş çekilir, 2–12 kişi' },
    { id: 'tavla', ad: 'Tavla', resim: 'tavla/kapak.webp', zemin: '#4A1722', en: 8, tanit: 'İki kişi oynar, kazanan masada kalır' }
  ];
  g.oyunBul = id => g.OYUNLAR.find(o => o.id === id) || null;
})(typeof globalThis !== 'undefined' ? globalThis : window);
