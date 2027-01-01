// Monopoly'nin ek kuralları: adları ve açıklamaları. Hem kasa sayfası hem herkesin kendi telefonunda oynadığı sayfa kullanır.
(function (g) {
  'use strict';
  const KISA = 'kısaltır', UZUN = 'uzatır';
  const KURALLAR = [
    ['tapu', 'Başlangıçta tapu dağıtılır', KISA, 'Herkese karışık ikişer tapu düşer, parası baştan kasaya ödenir.'],
    ['otel3', '3 evden sonra otel', KISA, 'Otel için 4 yerine 3 ev yeter.'],
    ['sure', 'Süreli oyun', KISA, 'Süre dolunca o tur tamamlanır, en varlıklı oyuncu kazanır. Süre yalnız oynarken işler.'],
    ['hedef', 'Servet hedefi', KISA, 'Biri bu varlığa ulaşınca bir tur daha oynanır, en varlıklı oyuncu kazanır.'],
    ['ilkiflas', 'İlk iflasta oyun biter', KISA, 'Biri batınca oyun biter, kalanların en varlıklısı kazanır.'],
    ['piyon', 'Piyon Özellikleri', 'biraz uzatır', 'Her piyonun kendine göre bir artısı, bir eksisi olur. En az üç oyuncu gerekir.'],
    ['setsiz', 'Takım olmadan ev kurulur', 'çok kısaltır', 'Tek tapuya da ev ve otel yapılır. Kapalıysa renk takımının tamamı gerekir.'],
    ['otopark', 'Otoparkta biriken alınır', 'biraz kısaltır', 'Vergi ve cezalar otoparkta birikir, Ücretsiz Otopark’a gelen hepsini alır. Kapalıysa bu paralar kasaya gider.'],
    ['ciftmaas', 'Başlangıç’a tam basana çift maaş', 'biraz kısaltır', 'Tam Başlangıç karesinde duran ₺200 yerine ₺400 alır.'],
    ['cift1', 'Çift 1 ikramiyesi', 'biraz kısaltır', 'İki zar da 1 gelirse kasa ₺100 verir. Çift attığı için yine tekrar oynar.'],
    ['hizzar', 'Hız zarı', 'biraz uzatır', 'İlk turdan sonra arada bir, beklenmedik anda üçüncü zar gelir. Herkese her 4 sırasında bir kez düşer. 1, 2, 3 toplama eklenir. Otobüs: zarlardan biri ya da toplam kadar gidilir. Tapu: hamleden sonra sıradaki boş tapuya, hepsi satıldıysa kira ödenecek ilk yere geçilir. Dur: hareket yok, sıra geçer.'],
    ['yardim', 'Sosyal devlet yardımı', 'biraz uzatır', 'Başlangıçtan geçen, o anda varlığı en az olan kişiyse maaşına ₺200 eklenir.'],
    ['cark', 'Çarkıfelek', 'biraz uzatır', 'Her 3 turda bir, sıra ilk başlayana gelince açılır. Çarktan çıkan kişi ₺0 ile ₺500 arası kazanır.'],
    ['zarf', 'Kapalı zarf açık artırma', 'biraz uzatır', 'Teklifler zar telefonunda sırayla gizlice yazılır, en yüksek yazan alır. Tapuyu almayan ya da alamayan katılamaz. İki kişi kalınca teklif en az liste fiyatının yarısı olur.'],
    ['hapiskira', 'Kodesteyken kira yok', UZUN, 'Kodesteki oyuncunun yerlerine gelen kira ödemez.'],
    ['esit', 'Yapılar aynı fiyata geri satılır', UZUN, 'Ev ve otel kasaya alış fiyatına satılır. Kapalıysa yarı fiyatına.'],
    ['haber', 'Şehir haberleri', UZUN, 'Yazdığın tur sayısında bir haber çıkar. Derbi, lodos, inşaat yasağı, deprem gibi 16 haber var, hangisinin geleceği belli olmaz. Etkisi bir sonraki habere kadar sürer.']
  ];
  g.MONO_KURAL = { KURALLAR, KISA };
})(typeof globalThis !== 'undefined' ? globalThis : window);
