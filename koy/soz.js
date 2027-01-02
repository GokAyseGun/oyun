// İzbe Köy'ün bütün sözleri tek yerde: A anlatıcı, B köylüler. Sunucu yazıyı buradan kurar, koy/uret/ses.py sesleri buradan üretir, telefon ve TV aynı adla çalar.
// B içinde {} yerine bir ev sahibinin adı gelir; ad ayrı ses dosyasıdır, bu yüzden adlar hep tek başına ve eksiz durur.
(function (g) {
  'use strict';
  const HIKAYE = [
    'Karakoyak’ı haritada arama, bulamazsın. İki dağın arasında, güneşin geç gelip erken kaçtığı bir köydür. Dedelerimiz bu evleri eski bir mezarlığın üstüne kurdu. Biliyorlardı, kimseye söylemediler.',
    'O gün bugündür zemheri gelince kapılar çalınır. Ses tanıdıktır, adını söyler. Açmayacaksın.',
    'Bu kış Değirmenci açtı. Sabah sofrası kuruluydu, kendisi yoktu. Ertesi akşam kahveye geldi, çayını içti, hâl hatır sordu. Kimse bir şey demedi. Ama lambanın altında gölgesi yoktu.',
    'Şimdi aramızdan birileri bizden değil. Yüzleri aynı, sesleri aynı.',
    'Gece çöküyor. Kapını sürgüle. Tanıdığın sese de güvenme.'
  ];
  const A = {
    lobi1: 'Karakoyak’a hoş geldiniz. Yolunuz düşmüş. Çıkış yolu kardan kapandı.', lobi2: 'Oturun. Ocağa odun atın. Bu gece kimse yalnız kalmasın.',
    rol1: 'Kartını aç. Kim olduğunu yalnız sen bil.', rol2: 'Telefonuna bak. Yanındakine gösterme. Yanındaki, yanındaki olmayabilir.',
    gece0: 'İlk gece. Bu gece can alınmaz. Ama pencerelerden bakıyorlar, sizi sayıyorlar.',
    gece1: 'Gece çöktü. Kapınızı sürgüleyin.', gece2: 'Ocaklar söndü. Adınızı çağırana bakmayın.', gece3: 'Köpekler sustu. İyi saatte olsunlar geziyor.', gece4: 'Ay bulutun arkasına girdi. Üç harflilerin vaktidir.', gece5: 'Çeşme kendi kendine akmaya başladı. Kimse suya inmesin.', gece6: 'Rüzgâr kesildi. Yaprak kıpırdamıyor. Biri kapıları dinliyor.',
    ay1: 'Dolunay çıktı. Mezarlıktan duman yükseliyor.', ay2: 'Ay tepsi gibi. Mezar taşlarının gölgesi uzadı. Biri toprağı eşeliyor.', ay3: 'Dolunay var. Bu gece yalnız üç harflilerden değil, insandan da korkun.',
    iz1: 'Bakın. Köyde biri geziyor.', iz2: 'Kapılar gıcırdadı. Gölgelere iyi bakın.', iz3: 'Bir kandil yandı, bir kandil söndü. Kim çıktı, kim girdi?', iz4: 'Ayak sesi var. Topuğu önde basıyor.', iz5: 'Perdenizi aralayın. Ama sakın ses etmeyin.', kahve: 'Kahvenin ışığı yanıyor. İki gölge karşı karşıya.',
    sabah01: 'Gün ağardı. Herkes yerinde. Kapılar bir bir açıldı.', sabah02: 'Horozlar öttü. Bu gece kimse eksilmedi. Şükredin, ama sevinmeyin.', sabah11: 'Gün ağardı. Bir evin ocağı tütmüyor.', sabah12: 'Sabah oldu. Bir kapı açılmadı. Önünde kargalar bekliyor.', sabah21: 'Gün ağardı. Birden fazla kapı açılmadı. Köye kıran girmiş.',
    cin1: 'Yatağında buz gibiydi. Yüzü ters dönmüş, gözleri açık kalmıştı.', cin2: 'Kapısı içeriden sürgülüydü. Küllerin üstünde ayak izleri vardı. Topukları önde.', cin3: 'Sofra iki kişilik kurulmuştu. Karşısındaki tabağa kimse dokunmamıştı.', cin4: 'Aynası duvara çevrilmişti. Tırnaklarının altı is doluydu.', cin5: 'Gece kapıyı açmış. Gelen, anasının sesiyle seslenmiş.', cin6: 'Yorganın altında kendisi yoktu. Bir avuç saç, bir avuç kül vardı.',
    buyu1: 'Eşiğinden kırk düğümlü bir ip çıktı. Kendisi kaskatıydı.', buyu2: 'Yastığının altında adı yazılı bir muska bulundu. Mürekkebi hâlâ yaştı.', buyu3: 'Ağzı iplikle dikilmişti. Mezarlıkta bir çukur kazılmış, içi boştu.',
    avci1: 'Gece bir tüfek sesi duyuldu. Kendi eşiğinde yatıyordu.', avci2: 'Göğsünde saçma yarası vardı. Ateş eden karanlığa karıştı.', aga1: 'Ağa’nın mahzenine indi, bir daha çıkmadı.', aga2: 'Mahzenden gece boyu sesler geldi, sabah sustu.', kacti1: 'Bohçasını toplayıp köyden kaçtı.',
    surgun1: 'Ormana sürüldü. Feneri ağaçların arasında söndü.', surgun2: 'Ormana sürüldü. Gece yarısı bir çığlık duyuldu, sonra sessizlik.', surgun3: 'Ormana sürüldü. Arkasına bakmadan karanlığa yürüdü.',
    r_muhtar: 'O, köyün Muhtarıydı. Mühür sahipsiz kaldı.', r_sifaci: 'O, Şifacıydı. Artık yarayı saran yok.', r_bekci: 'O, Bekçiydi. Feneri hâlâ sıcaktı.', r_jandarma: 'O, Jandarmaydı. Düdüğü avucunda kaldı.', r_aga: 'O, köyün Ağasıydı. Mahzenin anahtarı kayıp.', r_avci: 'O, Avcıydı. Tüfeği duvarda asılı kaldı.', r_falci: 'O, Falcıydı. Fincanı kapalı duruyor.', r_kahveci: 'O, Kahveciydi. Ocağın üstünde kahve taştı.', r_koylu: 'Kendi hâlinde bir köylüydü. Günahı yoktu.',
    r_karakon: 'O, Karakoncolostu. Üç harflilerin başı gitti.', r_cin: 'O, bizden değildi. Ayakları tersti.', r_korsak: 'O, Karakorşaktı. Kapınızı çalan sesin sahibi.', r_basan: 'O, Karabasandı. Göğsünüzdeki ağırlık kalktı.', r_deli: 'O, köyün Delisiydi. Kahkahası hâlâ sokakta.', r_kanli: 'O, Kan Davalıydı. Davası yarım kaldı.', r_buyucu: 'O, Büyücüydü. Dolunayda toprağı eşeleyen oydu.', r_kacak: 'O, Kaçaktı. Kaçtığı şey onu buldu.',
    vasiyet: 'Yastığının altından bir kâğıt çıktı.',
    konus1: 'Köy çınarın altında toplandı. Kim nerede gezdi, söylesin.', konus2: 'Konuşun. Susan da suçludur, çok konuşan da.', konus3: 'Bu çınar yüz yıldır dinler. Yalanı bilir.', konus4: 'Herkes burada. Ama herkes bizden değil.', konus5: 'Gece bir gölge gören varsa, şimdi söylesin.',
    oyla1: 'Vakit geldi. Köyden kim gidecek?', oyla2: 'Bir isim söyleyin. Yanılırsanız vebali büyüktür.', oyla3: 'Parmağınızı uzatın. Köyden kim gidecek?',
    savun1: 'Köy seni suçluyor. Ayağa kalk, kendini savun.', savun2: 'Son sözün varsa şimdi söyle. Köy dinliyor.', savundil: 'Ağzını açıyor, sesi çıkmıyor. Göğsüne Karabasan çökmüş.',
    karar1: 'Karar sizin. Suçlu mu, suçsuz mu?', karar2: 'Vebali boynunuza. Suçlu mu, suçsuz mu?',
    surul1: 'Karar verildi. Ormana gidecek, arkasına bakmayacak.', surul2: 'Köy onu istemedi. Ağaçların arası onu bekliyor.', beraat1: 'Köy onu bağışladı. Bu gece kapısını iyi kapatsın.', beraat2: 'Eller indi. Köyde kalıyor. Şimdilik.',
    muhur: 'Muhtar mührünü bastı. Artık sözü ağır, canı tehlikede.', kimse: 'Bugün kimse gönderilmedi. Hâlâ aranızdalar.', vakit: 'Vakit daralıyor.',
    deli: 'Deli güle güle gitti. İstediği de buydu.', k_koy: 'Gün ağardı. Üç harfliler çekildi. Karakoyak bu kışı da gördü.', k_cin: 'Son kandil de söndü. Karakoyak artık onların. Kapınızı çalarlarsa, açmayın.', k_buyucu: 'Mezarlıktan son duman yükseldi. Köyde bir tek Büyücü kaldı.', k_yok: 'Köyde nefes alan kalmadı. Çeşme kendi kendine akıyor.'
  };
  const B = {
    // kimlik
    rl_muhtar: 'Ben Muhtarım.', rl_sifaci: 'Ben Şifacıyım.', rl_bekci: 'Ben Bekçiyim.', rl_jandarma: 'Ben Jandarmayım.', rl_aga: 'Ben Ağayım.', rl_avci: 'Ben Avcıyım.', rl_falci: 'Ben Falcıyım.', rl_kahveci: 'Ben Kahveciyim.', rl_koylu: 'Ben Köylüyüm.',
    // bilgi
    jan1: 'Ben Jandarmayım. Gece bir eve girdim, eşikte ters ayak izi vardı. {}!', jan2: 'Saklamanın âlemi yok, Jandarmayım. {}. O evde üç harfliler oturuyor.', bek1: 'Ben Bekçiyim. Gece ölü evinin kapısında birini gördüm. {}!', bek2: 'Bekçiyim, yalan söylemem. {}. O kapıdan giren oydu.',
    kah1: 'Ben Kahveciyim. Gece birini lafa tuttum, köyde kimse ölmedi. {}!', tem1: '{}. Kefilim, temiz.', tem2: '{}. Temizdir, sorana söylerim.', sif1: 'Gece biri ölümden döndü, bilen bilir. Üç harfliler boş durmuyor.', fal1: 'Fincanda bir isim göründü. {}.', fal2: 'Ölüler bana bir isim fısıldadı. {}.',
    yal1: 'Ben Jandarmayım. Gece bir evi aradım, şüpheli çıktı. {}!',
    // deli ve kan davalı
    del1: 'Ben dün gece kurtlarla horon teptim, size ne!', del2: 'Ayağı ters olan parmak kaldırsın! Ben kaldırdım, hah hah!', del3: '{}. Bana bakıp duruyor. O üç harfliyse ben de padişahım.', del4: 'Sürün beni, sürün! Ormanda baykuşlar bekliyor.', del5: 'Çeşmenin başında bir gelin saçını tarıyordu. Ayakları keçi ayağıydı. Güzeldi ama.',
    kan1: '{}. Başka bir şey demem. Köyün belası o.', kan2: 'Dedem de söylerdi. {}. Uğursuzdur, gitsin.', kan3: 'Gece dışarıda gördüm, bu gözler gördü. {}!',
    // başkasına katılma
    des1: 'Rahmetli boşuna yazmadı. {}. O gitmeli.', des2: 'Vasiyeti okudunuz. {}. Daha ne söyleyeyim?', des3: '{}. Sana soruldu, niye susuyorsun?', des4: 'Ben de aynı kanaatteyim. {}. Gitsin.', og1: 'Masumu sürerken en önde o vardı, unutmadım. {}.',
    // gölgeler
    izc1: 'Gece bir gölge gördüm, şu evden çıktı. {}!', izc2: '{}. Gece evinden biri çıktı. Nereye gidiyordun?', izc3: 'Elinde kandille biri yürüyordu, kapısı açık kalmıştı. {}.', izg1: '{}. Gece evine biri girdi. Kimdi o?', izg2: 'Gece şu kapıdan içeri bir gölge süzüldü. {}. Söyle de bilelim.',
    // içe doğma
    sup1: 'İçime bir kurt düştü. {}. Gözünü kaçırıyor.', sup2: '{}. Bu sabah pek sessiz.', sup3: '{}. Gece ışığın neden yanıyordu?', sup4: 'İçime doğuyor. {}. Bir şey saklıyor.', sup5: '{}. Gece köpekler havlarken neredeydin?', sup6: '{}. Lambanın altında gölgesi yok gibi geldi bana.', sup7: '{}. Selamımı aldı ama gözünü kırpmadı.',
    // boş söz
    bos1: 'Gece köpekler susmadı, uyuyamadım.', bos2: 'Kimseye iftira atmam, ama gözüm açık.', bos3: 'Kapımı sürgüledim, duamı ettim, sabahı buldum.', bos4: 'Bilen konuşsun, köy elden gidiyor.', bos5: 'Bu çınarın altında yalan söyleyen çarpılır.', bos6: 'Ben bir şey görmedim. Gören varsa söylesin.', bos7: 'Gece kapımı çaldılar. Anamın sesiydi. Anam öleli on yıl oldu.', bos8: 'Değirmenci gideli değirmen geceleri kendi dönüyor.', bos9: 'Ekmeği ters koydum, tuzu eşiğe döktüm. Elimden bu geliyor.', bos10: 'Mezarlığın kapısı sabah açıktı. Dün ben kapatmıştım.',
    // cevap ve savunma
    cde1: 'Bildin! Ya da bilemedin. Sür de gör.', cde2: 'Üç harfliyim desem inanır mısınız? Demem ki!', ctk1: 'Söyledim ya, bir daha sorma.', ctk2: 'Lafımın arkasındayım.', csk1: 'Kim olduğumu söylersem gece kapımı çalarlar. Ama köyden yanayım.', csk2: 'Önemli biriyim, üstüme gelmeyin. Gerisini siz anlayın.', cmu1: 'Köye yıllarımı verdim. Bana mı soruyorsunuz bunu?', cro1: 'Saklayacak bir şeyim yok.', cro2: 'Sordun, söyleyeyim.', cro3: 'İftira bu. Gece evimdeydim.', ciz1: 'Çeşmeye indim, su bitmişti. Günah mı?', ciz2: 'Hayvana bakıp döndüm. Ahır soğuktu.', cbi1: 'Kim girdi bilmiyorum. Uyuyordum, sabah eşikte çamur vardı.',
    sde1: 'Sonunda! Ormana giderim, baykuşlara selam söylerim.', sde2: 'Evet benim! Yok yok, değilim. Neyse, sürün gitsin.', sav1: 'Beni sürerseniz bu gece kim rahat uyur, belli. {}!', sav2: 'Yanlış kişiyi yargılıyorsunuz, vebalim boynunuza.', sav3: 'Ayaklarıma bakın, düz basıyorum.', sav4: 'Ekmek çarpsın, ben değilim.',
    // vasiyet
    vg1: 'Birinci gece.', vg2: 'İkinci gece.', vg3: 'Üçüncü gece.', vg4: 'Dördüncü gece.', vg5: 'Beşinci gece.', vg6: 'Altıncı gece.', vg7: 'Yedinci gece.', vg8: 'Sekizinci gece.', vte: '{}. Temiz.', vsu: '{}. Şüpheli.', vbe: 'Ölü evine giden oydu. {}.', vgo: 'Gözünüz onun üstünde olsun. {}.', vyo: 'Kimseyi göremedim. Hakkınızı helal edin.', vkt: 'Ben kimseye kötülük etmedim. Hakkınızı helal edin.'
  };
  // Parçalar: [metin ya da null (ad yeri)]
  const parca = m => m.split('{}').map(x => x.replace(/^[.!]\s*/, '').trim()), pid = (id, i, n) => n > 1 ? id + '_' + i : id;
  // de('sup1', 4) => { m: yazı, s: [ses dosyası ya da ev numarası] }. ad: numaradan ada
  function de(ad, id, ...K) { const t = B[id], L = parca(t), s = []; let j = 0; const m = t.replace(/\{\}/g, () => ad(K[j++])); j = 0; L.forEach((x, i) => { if (x) s.push(pid(id, i, L.length)); if (i < L.length - 1) s.push(K[j++]); }); return { m, s }; }
  const bir = (...P) => ({ m: P.map(p => p.m).join(' '), s: [].concat(...P.map(p => p.s)) });
  // Ses dosyası listesi: üretici ve deneme kullanır
  const dosyalar = () => { const L = {}; for (const id in B) { const P = parca(B[id]); P.forEach((x, i) => { if (x) L[pid(id, i, P.length)] = x; }); } return L; };
  const IZ = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' }, slug = s => String(s).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase().replace(/[çğıöşüâîû]/g, c => IZ[c]).replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  const ADLAR = ['Hasan Dayı', 'Emine Teyze', 'Nuri Usta', 'Fadime Nine', 'Çoban Ali', 'Zeliha Abla', 'Bakkal Rıza', 'Hatçe Gelin', 'Demirci Osman', 'Naciye Hala', 'Terzi Şükrü', 'Sultan Nine', 'Temel Kaptan', 'Kâmil Amca'];
  // Sesi hazır insan adları: masadaki ad bunlardan biriyse anlatıcı ve köylüler adıyla seslenir
  const INSAN = 'Gökay Ayşe Barış Emre Abdullah Adem Ahmet Akın Ali Alper Arda Arif Asım Aslı Asuman Atakan Ayhan Aydın Aylin Aynur Aysel Aysun Ayten Banu Batuhan Bayram Begüm Bekir Belgin Berk Berna Bilal Birol Buğra Burak Burcu Burhan Bülent Büşra Can Canan Cem Cemal Cemre Cengiz Ceren Cihan Cüneyt Çağla Çağrı Çetin Çiğdem Damla Defne Demet Deniz Derya Dilek Doğan Duygu Ebru Ece Eda Ege Ekrem Elif Emel Emin Emine Engin Ercan Erdem Erdoğan Eren Erhan Erkan Erol Ersin Esin Esra Eylül Ezgi Fadime Faruk Fatih Fatma Ferhat Figen Filiz Furkan Gamze Gizem Gonca Gökhan Gül Gülay Gülcan Gülşen Gürkan Güven Hacer Hakan Halil Halime Halit Hamza Handan Harun Hasan Hatice Havva Hayriye Hülya Hüseyin Ilgın İbrahim İlhan İlker İlknur İpek İrem İsmail Kadir Kaan Kemal Kenan Kerem Kübra Leyla Levent Mahmut Mehmet Melek Melike Melis Meltem Meral Merve Mert Meryem Mesut Metin Mine Muhammed Murat Musa Mustafa Mücahit Müge Nalan Nazlı Necati Nermin Neslihan Nihat Nilay Nilgün Nuray Nurcan Nuri Oğuz Oğuzhan Okan Onur Orhan Osman Ozan Ömer Özge Özgür Özlem Pelin Pınar Ramazan Recep Refik Rıza Sabri Salih Sedat Seda Selçuk Selim Selin Selma Semih Semra Serap Serdar Serhat Serkan Sevda Sevgi Sevim Sevinç Sibel Sinan Songül Suat Sultan Süleyman Şahin Şebnem Şenay Şengül Şerife Şükrü Taner Tarık Tolga Tuğba Tuğçe Tuncay Turgut Tülay Türkan Ufuk Uğur Umut Ümit Veli Volkan Yağmur Yakup Yasemin Yasin Yaşar Yavuz Yeliz Yılmaz Yiğit Yunus Yusuf Zafer Zehra Zeliha Zeki Zeynep'.split(' ');
  const SL = new Set(ADLAR.concat(INSAN).map(slug)), adSes = ad => { const a = slug(ad); if (SL.has(a)) return a; const b = a.split('-'); return b.length > 1 && SL.has(b[0]) ? b[0] : ''; };
  // Her köylünün sesi: [ses, konuşma hızı/kalınlığı]
  const SESI = { 'hasan-dayi': ['e1', .93], 'emine-teyze': ['k1', .96], 'nuri-usta': ['e2', 1], 'fadime-nine': ['k2', .9], 'coban-ali': ['e1', 1.07], 'zeliha-abla': ['k1', 1.03], 'bakkal-riza': ['e2', 1.07], 'hatce-gelin': ['k2', 1.06], 'demirci-osman': ['e2', .92], 'naciye-hala': ['k2', .97], 'terzi-sukru': ['e1', 1], 'sultan-nine': ['k1', .89], 'temel-kaptan': ['e2', .96], 'kamil-amca': ['e1', .89] };
  g.KOY_SOZ = { HIKAYE, A, B, de, bir, dosyalar, slug, adSes, ADLAR, INSAN, SESI };
})(typeof globalThis !== 'undefined' ? globalThis : window);
