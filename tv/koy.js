// Üretilen dosya, kaynakları tv/yap.js içinde. Elle değiştirme: node tv/yap.js
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
(function (g) {
    'use strict';
    var e_1, _a;
    var HIKAYE = [
        'Karakoyak’ı haritada arama, bulamazsın. İki dağın arasında, güneşin geç gelip erken kaçtığı bir köydür. Dedelerimiz bu evleri eski bir mezarlığın üstüne kurdu. Biliyorlardı, kimseye söylemediler.',
        'O gün bugündür zemheri gelince kapılar çalınır. Ses tanıdıktır, adını söyler. Açmayacaksın.',
        'Bu kış Değirmenci açtı. Sabah sofrası kuruluydu, kendisi yoktu. Ertesi akşam kahveye geldi, çayını içti, herkesin hatırını sordu. Kimse bir şey demedi. Ama lambanın altında gölgesi yoktu.',
        'Şimdi aramızdan birileri bizden değil. Yüzleri aynı, sesleri aynı.',
        'Gece çöküyor. Kapını sürgüle. Tanıdığın sese de güvenme.'
    ];
    var A = {
        lobi1: 'Karakoyak’a hoş geldiniz. Yolunuz düşmüş. Çıkış yolu kardan kapandı.', lobi2: 'Oturun. Ocağa odun atın. Bu gece kimse yalnız kalmasın.',
        rol1: 'Kartını aç. Kim olduğunu yalnız sen bil.', rol2: 'Telefonuna bak. Yanındakine gösterme. Yanındaki, yanındaki olmayabilir.',
        gece0: 'İlk gece. Bu gece can alınmaz. Ama pencerelerden bakıyorlar, sizi sayıyorlar.',
        gece1: 'Gece çöktü. Kapınızı sürgüleyin.', gece2: 'Ocaklar söndü. Adınızı çağırana bakmayın.', gece3: 'Köpekler sustu. İyi saatte olsunlar geziyor.', gece4: 'Ay bulutun arkasına girdi. Üç harflilerin vaktidir.', gece5: 'Çeşme kendi kendine akmaya başladı. Kimse suya inmesin.', gece6: 'Rüzgâr kesildi. Yaprak kıpırdamıyor. Biri kapıları dinliyor.',
        ay1: 'Dolunay çıktı. Mezarlıktan duman yükseliyor.', ay2: 'Ay tepsi gibi. Mezar taşlarının gölgesi uzadı. Biri toprağı eşeliyor.', ay3: 'Dolunay var. Bu gece yalnız üç harflilerden değil, insandan da korkun.',
        iz1: 'Bakın. Köyde biri geziyor.', iz2: 'Kapılar gıcırdadı. Gölgelere iyi bakın.', iz3: 'Bir kandil yandı, bir kandil söndü. Kim çıktı, kim girdi?', iz4: 'Ayak sesi var. Topuğu önde basıyor.', iz5: 'Perdenizi aralayın. Ama sakın ses etmeyin.', yol1: 'Gece yarısı. Bir kapı çalınıyor. Ses tanıdık.', yol2: 'Kapılar çalınıyor. Açan da var, nefesini tutan da.', yol3: 'Yolda iki gölge karşılaştı. Biri selam verdi.', yol4: 'Dışarıda ayak sesi var. Fenerini kıs.',
        yuz1: 'İki kişi karşı karşıya. Biri yalan söylüyor. Belki ikisi de.', yuz2: 'Yüz yüze durun. Köy sizi dinliyor.', cel1: 'İki söz birbirini tutmadı.', cel2: 'Biri yalan söylüyor. Köy duydu.', ters1: 'Bir eşikte ters ayak izi var. Gerçek mi, birinin oyunu mu?',
        kahve: 'Kahvenin ışığı yanıyor. İki gölge karşı karşıya.', fenersiz: 'Dikkat edin. Birinin elinde fener yok.', mezar: 'Mezarlıkta biri var. Toprağı eşeliyor.', ses: 'Bir pencere açıldı. Biri sesleniyor.',
        sabah01: 'Gün ağardı. Herkes yerinde. Kapılar bir bir açıldı.', sabah02: 'Horozlar öttü. Bu gece kimse eksilmedi. Şükredin, ama sevinmeyin.', sabah11: 'Gün ağardı. Bir evin ocağı tütmüyor.', sabah12: 'Sabah oldu. Bir kapı açılmadı. Önünde kargalar bekliyor.', sabah21: 'Gün ağardı. Birden fazla kapı açılmadı. Köye kıran girmiş.',
        cin1: 'Yatağında buz gibiydi. Yüzü ters dönmüş, gözleri açık kalmıştı.', cin2: 'Kapısı içeriden sürgülüydü. Küllerin üstünde ayak izleri vardı. Topukları önde.', cin3: 'Sofra iki kişilik kurulmuştu. Karşısındaki tabağa kimse dokunmamıştı.', cin4: 'Aynası duvara çevrilmişti. Tırnaklarının altı is doluydu.', cin5: 'Gece kapıyı açmış. Gelen, anasının sesiyle seslenmiş.', cin6: 'Yorganın altında kendisi yoktu. Bir avuç saç, bir avuç kül vardı.',
        buyu1: 'Eşiğinden kırk düğümlü bir ip çıktı. Kendisi kaskatıydı.', buyu2: 'Yastığının altında adı yazılı bir muska bulundu. Mürekkebi daha kurumamıştı.', buyu3: 'Ağzı iplikle dikilmişti. Mezarlıkta bir çukur kazılmış, içi boştu.',
        avci1: 'Gece bir tüfek sesi duyuldu. Kendi eşiğinde yatıyordu.', avci2: 'Göğsünde saçma yarası vardı. Ateş eden karanlığa karıştı.', aga1: 'Ağa’nın mahzenine indi, bir daha çıkmadı.', aga2: 'Mahzenden gece boyu sesler geldi, sabah sustu.', kacti1: 'Bohçasını toplayıp köyden kaçtı.',
        surgun1: 'Ormana sürüldü. Feneri ağaçların arasında söndü.', surgun2: 'Ormana sürüldü. Gece yarısı bir çığlık duyuldu, sonra sessizlik.', surgun3: 'Ormana sürüldü. Arkasına bakmadan karanlığa yürüdü.',
        r_muhtar: 'O, köyün Muhtarıydı. Mühür sahipsiz kaldı.', r_sifaci: 'O, Şifacıydı. Artık yarayı saran yok.', r_bekci: 'O, Bekçiydi. Feneri daha sıcaktı.', r_jandarma: 'O, Jandarmaydı. Düdüğü avucunda kaldı.', r_aga: 'O, köyün Ağasıydı. Mahzenin anahtarı kayıp.', r_avci: 'O, Avcıydı. Tüfeği duvarda asılı kaldı.', r_falci: 'O, Falcıydı. Fincanı kapalı duruyor.', r_kahveci: 'O, Kahveciydi. Ocağın üstünde kahve taştı.', r_koylu: 'Sıradan bir köylüydü. Günahı yoktu.',
        r_karakon: 'O, Karakoncolostu. Üç harflilerin başı gitti.', r_cin: 'O, bizden değildi. Ayakları tersti.', r_korsak: 'O, Karakorşaktı. Kapınızı çalan sesin sahibi.', r_basan: 'O, Karabasandı. Göğsünüzdeki ağırlık kalktı.', r_deli: 'O, köyün Delisiydi. Kahkahası sokakta kaldı.', r_kanli: 'O, Kan Davalıydı. Davası yarım kaldı.', r_buyucu: 'O, Büyücüydü. Dolunayda toprağı eşeleyen oydu.', r_kacak: 'O, Kaçaktı. Kaçtığı şey onu buldu.',
        vasiyet: 'Yastığının altından vasiyeti çıktı.',
        konus1: 'Köy çınarın altında toplandı. Kim nerede gezdi, söylesin.', konus2: 'Konuşun. Susan da suçludur, çok konuşan da.', konus3: 'Bu çınar yüz yıldır dinler. Yalanı bilir.', konus4: 'Herkes burada. Ama herkes bizden değil.', konus5: 'Gece bir gölge gören varsa, şimdi söylesin.',
        oyla1: 'Vakit geldi. Aranızdaki üç harfli kim? Kimi suçluyorsunuz?', oyla2: 'Bir isim söyleyin. Suçlanan, köyün önüne çıkacak.', oyla3: 'Parmağınızı uzatın. Kim bizden değil?',
        savun1: 'Köy seni suçluyor. Ayağa kalk, kendini savun.', savun2: 'Son sözün varsa şimdi söyle. Köy dinliyor.', savundil: 'Ağzını açıyor, sesi çıkmıyor. Göğsüne Karabasan çökmüş.',
        karar1: 'Savunmasını duydunuz. Köyden kovulsun mu, kalsın mı?', karar2: 'Vebali boynunuza. Kovulsun mu, kalsın mı?',
        surul1: 'Karar verildi. Ormana gidecek, arkasına bakmayacak.', surul2: 'Köy onu istemedi. Ağaçların arası onu bekliyor.', beraat1: 'Köy onu kovmadı. Bu gece kapısını iyi kapatsın.', beraat2: 'Eller indi. Köyde kalıyor. Şimdilik.',
        muhur: 'Muhtar mührünü bastı. Artık sözü ağır, canı tehlikede.', kimse: 'Bugün kimse gönderilmedi. Onlar yine aranızda.', vakit: 'Vakit daralıyor.',
        deli: 'Deli güle güle gitti. İstediği de buydu.', k_koy: 'Gün ağardı. Üç harfliler çekildi. Karakoyak bu kışı da gördü.', k_cin: 'Son kandil de söndü. Karakoyak artık onların. Kapınızı çalarlarsa, açmayın.', k_buyucu: 'Mezarlıktan son duman yükseldi. Köyde bir tek Büyücü kaldı.', k_yok: 'Köyde nefes alan kalmadı. Çeşme kendi kendine akıyor.'
    };
    var B = {
        rl_muhtar: 'Ben Muhtarım.', rl_sifaci: 'Ben Şifacıyım.', rl_bekci: 'Ben Bekçiyim.', rl_jandarma: 'Ben Jandarmayım.', rl_aga: 'Ben Ağayım.', rl_avci: 'Ben Avcıyım.', rl_falci: 'Ben Falcıyım.', rl_kahveci: 'Ben Kahveciyim.', rl_koylu: 'Ben Köylüyüm.',
        jan_s1: 'Ben Jandarmayım. Gece bir eve girdim, eşikte ters ayak izi vardı. {}, o ev senin evin.', jan_s2: 'Artık saklamayacağım, Jandarma benim. {}, evini aradım, şüpheli çıktın.', jan_t1: '{}, kapısına ben baktım, temizdir. Ona dokunmayın.', jan_t2: 'Onu boşuna suçluyorsunuz. {}, temizdir, sebebini sormayın.',
        bek_s1: 'Ben Bekçiyim. Gece ölenin kapısında bekledim. {}, o eve sen girdin.', bek_s2: 'Gördüğümü bilirim, Bekçiyim ben. {}, gece ölenin kapısındaydın.', kah_s1: 'Kahveci benim. Gece birini kahvede oyaladım, köyde kimse ölmedi. {}, bu tesadüf mü?', kah_t1: '{}, gece karşımda oturdu. Ben onu oyalarken can alındı, demek ki o değil.',
        sif_1: 'Gece biri ölümden döndü. Kim olduğunu söylemem, bende kalsın.', fal_1: 'Ölüler bana bir isim fısıldadı. {}, ondan uzak durun.', avc_1: 'Gece duyduğunuz tüfek benimdi. Vurduğum bizden değildi, içim rahat.', mu_1: 'Bu mühür yıllardır bende. Bugün söz benim.',
        ol_g1: '{}, köyün gözü kulağıydı. Bizi kör ettiler.', ol_s1: '{}, yaramızı sarardı. Artık bize kim bakacak?', ol_m1: '{}, köyün büyüğüydü. Sıra kimde, bilen yok.', ol_k1: '{}, kimseye zararı yoktu. Yazık oldu.', ol_k2: '{}, daha dün yanımda oturuyordu. İçim buz kesti.', ol_c1: '{}, meğer bizden değilmiş. Kim hakkından geldiyse eli dert görmesin.', ol_y1: '{}, kim olduğunu hiç anlatmamış. Bu köyde herkesin bir sırrı var.',
        ol_01: 'Bu gece kimse ölmedi. Ya Şifacı yetişti, ya kapılar açılmadı.', ol_02: 'Herkes yerinde. Ama gece dolaşanları hepimiz gördük.', ol_03: 'İlk gece kan dökülmedi. Ama dolaşanları hepimiz gördük.', ol_21: 'Bir gecede kaç cenaze birden. Bu köy böyle gün görmedi.',
        dn_k1: 'Dün bir masumu ormana yolladık. {}, onu ilk sen suçladın.', dn_k2: '{}, dün kovulsun dedin, masum çıktı. Bugün sana niye inanalım?', dn_k3: 'Dün yanıldık, vebali hepimizin. Bugün acele etmeyelim.', dn_c1: 'Dün doğru kişiyi yolladık. {}, sen ona kalsın dedin. Neden?', dn_c2: 'Birinden kurtulduk. Ama yalnız değildi, gerisi aramızda.', dn_d1: 'Dün Deliye uyduk, güle oynaya gitti. Bugün aklımızı başımıza alalım.',
        vs_s1: 'Vasiyeti hepimiz duyduk. {}, rahmetli senin adını yazmış.', vs_s2: 'Rahmetli görmeden yazmazdı. {}, buna ne diyeceksin?', vs_t1: '{}, rahmetli onun için temiz yazmış. Ona dokunmayalım.',
        iz_f1: '{}, gece evinden elinde fenerle biri çıktı. Nereye gidiyordun?', iz_f2: '{}, gece kapın açıldı, gördüm. Hayırdır?', iz_s1: '{}, gece evinden fenersiz biri çıktı. Karanlıkta yolunu kim bulur?', iz_s2: 'Fenersiz gezen bir şey saklıyordur. {}, o gölge senin kapından çıktı.', iz_g1: '{}, gece evine fenerli biri girdi. Kimdi o?', iz_g2: '{}, gece evine fenersiz biri girdi. Sana bir şey oldu mu?', iz_o1: '{}, ölmeden önce evine bir gölge girdi. Hepimiz gördük.', iz_b1: '{}, gece kapının önünde biri bekledi. Haberin var mı?', iz_m1: 'Dolunayda mezarlıkta biri geziyordu. Büyücü aramızda.', iz_k1: 'Kahvenin ışığı yanıyordu. Kahveci kimi oyaladı, söylesin.', iz_ev: '{}, gece evdeyim diye bağırdın. Peki evinden çıkan kimdi?', iz_cok: '{}, bu kaçıncı gece evinden çıkıyorsun?',
        cv_su: 'Çeşmeye indim, evde su kalmamıştı.', cv_ah: 'Ahıra indim, hayvan huysuzlanmıştı.', cv_od: 'Odun almaya çıktım, ocak sönüyordu.', cv_ev: 'Ben evimden çıkmadım. Gözün seni yanıltmış.', cv_ka: 'Kahveye çağırdılar, oturdum, döndüm. Kahveci bilir.', cv_gi1: 'Kim girdi bilmiyorum. Uyuyordum, sabah eşikte çamur vardı.', cv_gi2: 'Kapım çalındı, açmadım. Sabaha kadar oturdum.', cv_gor: 'Gece evimdeydim, bir şey görmedim.', cv_isi: 'Gece işim vardı. Ne işi, onu sormayın, köyün iyiliği için.', cv_sak: 'Kim olduğumu söylersem gece kapımı çalarlar. Ama köyden yanayım.', cv_rol: 'Madem sordun, söyleyeyim.', cv_if1: 'İftira bu! Elinde ne var, onu söyle!', cv_if2: 'Beni suçlamak kolay. Delilin varsa göster.', cv_sen: 'Önce sen anlat. {}, gece sen neredeydin?', cv_son: 'Söyledim ya, bir daha sorma.', cv_oy: 'Dün yanıldım, saklamam. Hepimiz yanıldık.', cv_sz: 'Emin değildim, o yüzden kalsın dedim.', cv_jy1: 'Yalan söylüyor! Gerçek Jandarma o değil!', cv_jy2: 'Asıl Jandarma benim! {}, sen kimsin?', cv_sus: 'Çok konuşan çok yanılır. Ben dinliyordum.', cv_bil: 'Daha emin değilim. Acele etmem.', cv_kim: 'Benim gözüm birinde. {}, ondan şüpheleniyorum.', cv_bas: 'Evdeydim dedim, çünkü korktum. Bir ara çıktım, doğru.',
        kt_ev: 'Ben akşam evimden çıkmadım.', kt_ces: 'Akşam çeşmeye indim, suyumu doldurup döndüm.', kt_kah: 'Akşam kahvede oturdum, çayımı içip döndüm.', kt_mez: 'Akşam mezarlığa uğradım, rahmetlilere dua ettim.', kt_mhz: 'Gece Ağanın mahzeninde kilitliydim.',
        kt_gac: '{}, akşam onun evindeydim. Kapıyı açtı, oturduk.', kt_gyo: '{}, akşam kapısını çaldım. Evde yoktu.', kt_gse: '{}, akşam kapısını çaldım. İçeride ses vardı, açmadı.', kt_gel: '{}, akşam bana geldi. Oturduk, çay içtik.', kt_gla: '{}, akşam kapıma geldi. Açmadım.', kt_bos: 'Gece kapım çalındı. Açtım, kimse yoktu.', kt_cal: 'Gece kapım çalındı, açmadım. Ayak sesi uzaklaştı.',
        kt_gor: '{}, gece onu dışarıda gördüm. Evinde değildi.', kt_gcs: '{}, akşam çeşmenin başındaydı. Gözümle gördüm.', kt_gkh: '{}, akşam kahvedeydi. Ben de oradaydım.', kt_gmz: '{}, akşam mezarlıktaydı. Gözümle gördüm.', kt_kap: '{}, gece onun kapısı çalındı, sesini duydum.', kt_kil: 'Gece fenersiz birini gördüm. Yüzünü seçemedim.',
        kl_0: 'Kara çarşafa bürünmüştü.', kl_1: 'Başında kasket vardı.', kl_2: 'Omzunda yün şal vardı.', kl_3: 'Elinde uzun bir değnek vardı.', kl_4: 'Beli büküktü, bastonla yürüyordu.', kl_5: 'Sırtında çuval vardı.',
        cel_1: '{}, sözün başkasının sözüne uymuyor. Bir açıkla.', cel_2: 'İki söz birbirini tutmuyor. {}, yalan söyleyen sen misin?', cv_ce1: 'Ben doğruyu söyledim, sözümün arkasındayım.', cv_ce2: 'Karanlıktı, yanılmış olabilirim. Ama yalan söylemedim.',
        is_t: '{}, eşiğinde ters ayak izi var. Buna ne diyeceksin?', is_k: '{}, kapın sabaha kadar açık kalmış. Kim geldi?', cv_is: 'O izi başkası bırakmış. Beni yakmak istiyorlar.', kf_1: 'Kuyunun başında fısıldaşanları gördüm. Ne konuştunuz, söyleyin.',
        yz_c: '{}, çık karşıma, yüzüme söyle.', yz_1: 'Ben gördüğümü söylüyorum. Yalanım varsa iki gözüm aksın.', yz_2: 'Yüzüme bak da öyle söyle.', yz_3: 'Sen önce kendi gecenin hesabını ver.', yz_4: 'Bu köy beni bilir, yalanım olmaz.',
        yr_i1: 'Aklıma yattı. Onun üstüne gitmeyelim.', yr_i2: 'Doğru söylüyor olabilir. Başkasına da bakalım.', yr_k1: 'Bu cevap bana yetmedi.', yr_k2: 'Hep aynı bahane. Ben inanmadım.', yr_j1: 'Jandarma söylüyorsa bildiği vardır. {}, sana yol göründü.', yr_j2: 'Her Jandarmayım diyene inanmam. Önce bir düşünelim.', yr_r1: 'İki kişi aynı işi sahiplenemez. Biri yalan söylüyor.', yr_r2: '{}, o dediğin bu köyde yok. Yalanını yakaladık.', yr_r3: 'Onu toprağa verdik, sen nereden çıktın? {}, yalan söylüyorsun.', yr_b1: 'O dediğin benim. {}, yalanını herkesin önünde yakaladım.', yr_s1: '{}, sana soruldu, niye susuyorsun?', yr_d1: '{}, ağzını açıyor, sesi çıkmıyor. Göğsüne Karabasan çökmüş.', yr_de: 'Onun dediğine bakmayın, aklı başında değil.',
        sp_s1: '{}, hiç sesin çıkmıyor. Bir şey mi saklıyorsun?', sp_o1: '{}, masumu sürerken senin de elin havadaydı. Unutmadım.', sp_z1: 'Elimde bir şey yok, içime doğuyor. {}, sana güvenemiyorum.', sp_z2: '{}, bu sabah yüzüme bakamadın.', sp_z3: '{}, gece lamban çok geç söndü.', sp_k1: 'Ben de ondan şüpheleniyorum. {}, seni bir daha dinleyelim.', sp_k2: '{}, o gölgeyi ben de gördüm.', sp_t1: 'Ben aynı fikirde değilim. {}, bana köyden yana geliyor.', sp_t2: 'Acele etmeyin. {}, suçlu olsa böyle konuşmazdı.', sp_y1: '{}, bir öyle bir böyle konuşuyorsun. Hangisine inanalım?',
        sr_1: '{}, sen hiç konuşmadın. Gece ne gördün?', sr_2: '{}, gece neredeydin?', sr_3: '{}, sen kimsin, açık konuş.', sr_4: '{}, sen kimden şüpheleniyorsun?',
        oy_1: 'Ben kararımı verdim. {}, oyum sana.', oy_2: '{}, elimizdeki tek isim o. Oyum ona.', oy_3: 'Elimizde bir şey yok. Boş yere kimseyi sürmeyelim.', oy_4: 'Köy bölünmesin. {}, benim oyum da sana.',
        ps_s1: 'Kapımın altından pusula attılar. {}, senin adın yazıyor.', ps_t1: 'Biri bana pusula yazmış. {}, ona güven diyor.', ps_1: 'Gece bana imzasız bir pusula geldi. Yazan çıksın, yüzüme söylesin.',
        del1: 'Ben dün gece kurtlarla horon teptim, size ne!', del2: 'Ayağı ters olan parmak kaldırsın! Ben kaldırdım, hah hah!', del3: '{}, bana bakıp duruyor. O üç harfliyse ben de padişahım.', del4: 'Sürün beni, sürün! Ormanda baykuşlar bekliyor.', del5: 'Çeşmenin başında bir gelin saçını tarıyordu. Ayakları keçi ayağıydı.', del6: 'Gece fenersiz gezen bendim! Ne yapacaksınız?', cde1: 'Bildin! Ya da bilemedin. Sür de gör.', cde2: 'Üç harfliyim desem inanır mısınız? Demem ki!', sde1: 'Sonunda! Ormana giderim, baykuşlara sizi anlatırım.', sde2: 'Evet benim! Yok yok, değilim. Neyse, sürün gitsin.',
        kan1: '{}, uğursuzluk bu köye seninle girdi.', kan2: '{}, gece seni dışarıda gördüm. Yalansa gözüm çıksın.', kan3: '{}, sen gitmeden bu köy rahat etmez.',
        bos1: 'Gece köpekler susmadı, uyuyamadım.', bos2: 'Gece kapımı çaldılar. Anamın sesiydi. Anam öleli on yıl oldu.', bos3: 'Değirmenci gideli değirmen geceleri kendi dönüyor.', bos4: 'Mezarlığın kapısı sabah açıktı. Dün ben kapatmıştım.', bos5: 'Bir şey bilen varsa şimdi söylesin. Akşama geç olur.', bos6: 'Kapımı sürgüledim, duamı ettim, sabahı buldum.',
        sv_1: 'Yanlış kişiyi yargılıyorsunuz, vebalim boynunuza.', sv_2: 'Ayaklarıma bakın, düz basıyorum.', sv_3: 'Beni sürerseniz, bu gece kapınızı çalan yine gelir.', sv_4: 'Bir gölgeye bakıp adam sürülmez.', sv_5: 'Bana değil ona bakın. {}, gece asıl senin evinden çıktılar.', sv_6: 'Asıl suçlu karşınızda. {}, herkes sana bakıyor.', sv_7: 'Beni suçlayan kendini saklıyor. {}, neden bu kadar acele ettin?',
        gs_kap: 'Kapımda biri var! Duyan yok mu?', gs_ev: 'Ben evimdeyim, ışığım yanıyor!', gs_tuf: 'Kapıma gelene tüfek sıkarım, haberiniz olsun!', gs_gor: 'Pencereden bakıyorum, dışarıda biri geziyor!', gs_ac: 'Kimseye kapı açmayın! Ses tanıdık da olsa açmayın!', gs_kop: 'Köpekler deliye döndü, bir şey var bu gece!', gs_mez: 'Mezarlıktan toprak sesi geliyor!', gs_ses: 'Kimin kapısı çalındıysa seslensin!', gs_kork: 'Beni unutmayın, burada yalnızım!', gs_del: 'Uyumayın! Uyuyanın ayağı ters döner, hah hah!',
        v_t: '{}, temizdir.', v_s: '{}, şüphelidir. Eşiğinde ters ayak izi vardı.', vg1: 'Birinci gece evine baktım.', vg2: 'İkinci gece evine baktım.', vg3: 'Üçüncü gece evine baktım.', vg4: 'Dördüncü gece evine baktım.', vg5: 'Beşinci gece evine baktım.', vg6: 'Altıncı gece evine baktım.', vg7: 'Yedinci gece evine baktım.', vg8: 'Sekizinci gece evine baktım.', v_b: '{}, ölenin evine giren oydu. Gözümle gördüm.', v_k: '{}, onu kahvede oyaladığım gece kimse ölmedi.', v_su: '{}, ondan şüpheleniyordum.', vr_iz: 'Gece evinden fenersiz biri çıkmıştı.', vr_oy: 'Masumu sürerken onun da eli havadaydı.', vr_ic: 'Delilim yok, içime doğmuştu.', v_y: 'Kimseyi göremedim. Hakkınızı helal edin.',
        v_c1: 'Ben gittim, kapınız yine çalınacak.', v_c2: '{}, o da bizdendi. İster inanın, ister inanmayın.', v_c3: 'Yüzüme güldünüz, ayağıma bakmadınız.', v_de: 'Ayakkabılarımı baykuşlara bırakıyorum.', v_kn: 'Davam yarım kaldı. {}, onun yakasını bırakmayın.', v_bu: 'Muskalarımı yakmayın, dumanı sizi de alır.', v_ka: 'Çok kaçtım. Kaçtığım şey beni burada buldu.'
    };
    var M = { jan_s1: { k: 's', nd: 'jan', rol: 'jandarma' }, jan_s2: { k: 's', nd: 'jan', rol: 'jandarma' }, jan_t1: { k: 't', nd: 'jan' }, jan_t2: { k: 't', nd: 'jan' }, bek_s1: { k: 's', nd: 'bek', rol: 'bekci' }, bek_s2: { k: 's', nd: 'bek', rol: 'bekci' }, kah_s1: { k: 's', nd: 'kah', rol: 'kahveci' }, kah_t1: { k: 't', nd: 'kah', rol: 'kahveci' }, fal_1: { k: 's', nd: 'fal' }, dn_k1: { k: 's', z: 1, nd: 'oy' }, dn_k2: { k: 's', z: 1, nd: 'oy' }, dn_c1: { k: 's', z: 1, nd: 'sz' }, vs_s1: { k: 's', z: 1, nd: 'vs' }, vs_s2: { k: 's', z: 1, nd: 'vs' }, vs_t1: { k: 't', z: 1, nd: 'vs' },
        iz_f1: { k: 's', z: 1, nd: 'iz' }, iz_f2: { k: 's', z: 1, nd: 'iz' }, iz_s1: { k: 's', z: 1, nd: 'iz' }, iz_s2: { k: 's', z: 1, nd: 'iz' }, iz_g1: { sr: 'gir' }, iz_g2: { sr: 'gir' }, iz_b1: { sr: 'gir' }, iz_ev: { k: 's', z: 1, nd: 'ev' }, iz_cok: { k: 's', z: 1, nd: 'iz' },
        cv_su: { cv: 'iz' }, cv_ah: { cv: 'iz' }, cv_od: { cv: 'iz' }, cv_ev: { cv: 'yok' }, cv_ka: { cv: 'iz' }, cv_gi1: { cv: 'gir' }, cv_gi2: { cv: 'gir' }, cv_gor: { cv: 'yok' }, cv_isi: { cv: 'isi' }, cv_sak: { cv: 'sak' }, cv_rol: { cv: 'rol' }, cv_if1: { cv: 'ift' }, cv_if2: { cv: 'ift' }, cv_sen: { cv: 'ift', sr: 'gece' }, cv_son: { cv: 'son' }, cv_oy: { cv: 'oy' }, cv_sz: { cv: 'oy' }, cv_jy1: { cv: 'jan' }, cv_jy2: { cv: 'jan', rol: 'jandarma', k: 's', z: 1, nd: 'yal' }, cv_sus: { cv: 'sus' }, cv_bil: { cv: 'kim' }, cv_kim: { cv: 'kim', k: 's', z: 1, nd: 'ic' }, cv_bas: { cv: 'iz' },
        yr_i1: { yr: 'i' }, yr_i2: { yr: 'i' }, yr_k1: { yr: 'k' }, yr_k2: { yr: 'k' }, yr_j1: { k: 's', z: 1, nd: 'kat' }, yr_r2: { k: 's', nd: 'yal' }, yr_r3: { k: 's', nd: 'yal' }, yr_b1: { k: 's', nd: 'yal' }, yr_s1: { sr: 'sus' },
        sp_s1: { k: 's', z: 1, nd: 'sus' }, sp_o1: { k: 's', z: 1, nd: 'oy' }, sp_z1: { k: 's', z: 1, nd: 'ic' }, sp_z2: { k: 's', z: 1, nd: 'ic' }, sp_z3: { k: 's', z: 1, nd: 'ic' }, sp_k1: { k: 's', z: 1, nd: 'kat' }, sp_k2: { k: 's', z: 1, nd: 'kat' }, sp_t1: { k: 't', z: 1, nd: 'ic' }, sp_t2: { k: 't', z: 1, nd: 'ic' }, sp_y1: { k: 's', z: 1, nd: 'yal' },
        kt_gyo: { sr: 'gece' }, kt_gor: { sr: 'gece' }, kt_gmz: { sr: 'gece' }, kt_gse: { sr: 'gir' }, kt_kap: { sr: 'gir' }, cel_1: { k: 's', z: 1, nd: 'cel' }, cel_2: { k: 's', z: 1, nd: 'cel' }, is_t: { k: 's', z: 1, nd: 'is' }, is_k: { sr: 'gir' }, cv_ce1: { cv: 'ift' }, cv_ce2: { cv: 'iz' }, cv_is: { cv: 'ift' },
        sr_1: { sr: 'sus' }, sr_2: { sr: 'gece' }, sr_3: { sr: 'rol' }, sr_4: { sr: 'kim' }, oy_1: { oy: 1 }, oy_2: { oy: 1 }, oy_3: { oy: -1 }, oy_4: { oy: 1 }, ps_s1: { k: 's', z: 1, nd: 'ps' }, ps_t1: { k: 't', z: 1, nd: 'ps' }, del3: { k: 's', z: 1, nd: 'deli' }, kan1: { k: 's', z: 1, nd: 'ic' }, kan2: { k: 's', z: 1, nd: 'ic' }, kan3: { k: 's', z: 1, nd: 'ic' }, sv_5: { k: 's', z: 1, nd: 'iz' }, sv_6: { k: 's', z: 1, nd: 'ic' }, sv_7: { k: 's', z: 1, nd: 'ic' } };
    try {
        for (var _b = __values(['muhtar', 'sifaci', 'bekci', 'jandarma', 'aga', 'avci', 'falci', 'kahveci', 'koylu']), _c = _b.next(); !_c.done; _c = _b.next()) {
            var r = _c.value;
            M['rl_' + r] = { rol: r, cv: 'rol' };
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        }
        finally { if (e_1) throw e_1.error; }
    }
    var MENU = {
        suc: [['iz_s1', 'Gece evinden fenersiz biri çıktı'], ['iz_f1', 'Gece evinden fenerli biri çıktı'], ['jan_s2', 'Jandarmayım, evini aradım: şüpheli', 'jandarma'], ['bek_s2', 'Bekçiyim, ölenin evine girdi', 'bekci'], ['kah_s1', 'Kahveciyim, onu oyaladım, kimse ölmedi', 'kahveci'], ['iz_ev', '“Evdeyim” dedi ama evinden biri çıktı'], ['sp_o1', 'Masumu sürerken o da el kaldırdı'], ['sp_y1', 'Bir öyle bir böyle konuşuyor'], ['sp_s1', 'Hiç sesi çıkmıyor'], ['sp_z1', 'Kanıtım yok, içime doğuyor']],
        kef: [['jan_t1', 'Evine baktım, temiz'], ['kah_t1', 'Kahveciyim, o gece yanımdaydı', 'kahveci'], ['sp_t1', 'Bana köyden yana geliyor'], ['sp_t2', 'Suçlu olsa böyle konuşmazdı']],
        sor: [['sr_2', 'Gece neredeydin?'], ['sr_3', 'Sen kimsin?'], ['sr_4', 'Kimden şüpheleniyorsun?'], ['sr_1', 'Hiç konuşmadın, ne gördün?']],
        cev: [['cv_su', 'Çeşmeye indim'], ['cv_ka', 'Kahveye çağırdılar'], ['cv_ev', 'Evimden çıkmadım'], ['cv_gor', 'Evdeydim, bir şey görmedim'], ['cv_gi1', 'Kim girdi bilmiyorum'], ['cv_gi2', 'Kapım çalındı, açmadım'], ['cv_ce1', 'Doğruyu söyledim, arkasındayım'], ['cv_ce2', 'Karanlıktı, yanılmış olabilirim'], ['cv_is', 'O izi başkası bıraktı'], ['cv_isi', 'İşim vardı, sormayın'], ['cv_sak', 'Kim olduğumu söyleyemem'], ['cv_if1', 'İftira bu, kanıtın ne?'], ['cv_jy1', 'O gerçek Jandarma değil'], ['cv_oy', 'Dün yanıldım, saklamam'], ['cv_sus', 'Dinliyordum']],
        oy: [['oy_1', 'Oyum sana']], bos: [['oy_3', 'Bugün kimseyi sürmeyelim'], ['ol_01', 'Kimse ölmedi, Şifacı yetişmiştir'], ['iz_k1', 'Kahveci kimi oyaladı, söylesin'], ['iz_m1', 'Mezarlıkta biri geziyordu'], ['kf_1', 'Kuyu başında ne fısıldaştınız?'], ['bos5', 'Bir şey bilen şimdi söylesin']],
        sav: [['sv_1', 'Yanlış kişiyi yargılıyorsunuz'], ['sv_2', 'Ayaklarıma bakın, düz basıyorum'], ['sv_3', 'Beni sürseniz de kapınız çalınır'], ['sv_4', 'Bir gölgeye bakıp adam sürülmez'], ['cv_sak', 'Kim olduğumu söyleyemem, köydenim']], svk: [['sv_5', 'Ona bakın, asıl onun evinden çıktılar'], ['sv_6', 'Asıl suçlu o'], ['sv_7', 'Beni suçlayan kendini saklıyor']],
        yuz: [['yz_1', 'Gördüğümü söylüyorum, yalanım yok'], ['yz_2', 'Yüzüme bak da öyle söyle'], ['yz_3', 'Önce kendi gecenin hesabını ver'], ['yz_4', 'Bu köy beni bilir'], ['cv_ce2', 'Karanlıktı, yanılmış olabilirim']],
        gece: [['gs_kap', 'Kapımda biri var!'], ['gs_ev', 'Evdeyim, ışığım yanıyor!'], ['gs_gor', 'Dışarıda biri geziyor!'], ['gs_tuf', 'Kapıma gelene tüfek sıkarım!'], ['gs_ac', 'Kimseye kapı açmayın!'], ['gs_kop', 'Köpekler deliye döndü!'], ['gs_mez', 'Mezarlıktan ses geliyor!'], ['gs_ses', 'Kapısı çalınan seslensin!'], ['gs_kork', 'Beni unutmayın!']]
    };
    var KT = { ev: ['Evimden çıkmadım', 0, '', 'Evdeydim'], ces: ['Çeşmeye indim', 0, '', 'Çeşmeye indim'], kah: ['Kahvede oturdum', 0, '', 'Kahvedeydim'], mez: ['Mezarlığa uğradım', 0, '', 'Mezarlığa uğradım'], mhz: ['Ağa’nın mahzenindeydim', 0, '', 'Mahzendeydim'],
        gac: ['# evindeydim, oturduk', 1, 'git', '#, beni içeri aldı'], gyo: ['# kapısını çaldım, evde yoktu', 1, 'git', '#, evde yoktu'], gse: ['# kapısını çaldım, içeride ses vardı, açmadı', 1, 'git', '#, kapıyı açmadı'], gel: ['# bana geldi, oturduk', 1, 'gel', '#, bana geldi'], gla: ['# kapıma geldi, açmadım', 1, 'gel', '#, kapıma geldi'],
        bos: ['Kapım çalındı, açtım, kimse yoktu', 0, '', 'Kapım çalındı, kimse yoktu'], cal: ['Kapım çalındı, açmadım', 0, '', 'Kapım çalındı, açmadım'], gor: ['# dışarıdaydı, gördüm', 1, 'gor', '#, dışarıdaydı'], gcs: ['# çeşmenin başındaydı', 1, 'gor', '#, çeşmedeydi'], gkh: ['# kahvedeydi', 1, 'gor', '#, kahvedeydi'], gmz: ['# mezarlıktaydı', 1, 'gor', '#, mezarlıktaydı'], kap: ['# kapısı çalındı, duydum', 1, 'gor', '#, kapısı çalındı'], kil: ['Fenersiz birini gördüm', 0, '', 'Fenersiz birini gördüm'] };
    var KILIK = ['Kara çarşaflı', 'Kasketli', 'Yün şallı', 'Uzun değnekli', 'Beli bükük, bastonlu', 'Sırtı çuvallı'];
    var olgu = function (n, c) { var h = c.h; switch (c.k) {
        case 'ev': return [[n, 1, 'ev']];
        case 'ces':
        case 'kah':
        case 'mez': return [[n, 1, c.k]];
        case 'mhz': return [[n, 1, 'mah']];
        case 'gac':
        case 'gse': return [[n, 1, 'm' + h], [h, 1, 'ev']];
        case 'gyo': return [[n, 1, 'm' + h], [h, 0, 'ev']];
        case 'gel':
        case 'gla': return [[n, 1, 'ev'], [h, 1, 'm' + n]];
        case 'gor': return [[h, 0, 'ev']];
        case 'gcs': return [[h, 1, 'ces']];
        case 'gkh': return [[h, 1, 'kah']];
        case 'gmz': return [[h, 1, 'mez']];
    } return []; };
    var celisir = function (a, x, b, y) {
        var e_2, _a, e_3, _b;
        try {
            for (var _c = __values(olgu(a, x)), _d = _c.next(); !_d.done; _d = _c.next()) {
                var p = _d.value;
                try {
                    for (var _e = (e_3 = void 0, __values(olgu(b, y))), _f = _e.next(); !_f.done; _f = _e.next()) {
                        var q = _f.value;
                        if (p[0] === q[0] && (p[1] && q[1] ? p[2] !== q[2] : p[1] !== q[1] && p[2] === q[2]))
                            return p[0];
                    }
                }
                catch (e_3_1) { e_3 = { error: e_3_1 }; }
                finally {
                    try {
                        if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
                    }
                    finally { if (e_3) throw e_3.error; }
                }
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_2) throw e_2.error; }
        }
        return -1;
    };
    var PUS = [['sup', '#, ona dikkat et. Bizden değil.', 'Şu kişi şüpheli'], ['tem', '#, temiz. Ona güvenebilirsin.', 'Şu kişi temiz'], ['oy', 'Bugün oyunu # için kullan.', 'Oyunu şuna ver'], ['oyma', 'Bugün # için el kaldırma.', 'Şuna oy verme'], ['koru', 'Bu gece # korunmalı, sıra onda.', 'Bu gece şunu koru'], ['bak', 'Bu gece # evinde olacak mı, bir bak.', 'Bu gece şunun evine bak'], ['uyar', 'Bu gece kapını sakın açma. Sıra sende.', 'Bu gece sıra sende'], ['kim', 'Sen kimsin? Bana söyle, kimseye demem.', 'Sen kimsin?'], ['bil', 'Kim olduğunu biliyorum.', 'Kim olduğunu biliyorum'], ['dost', 'İkimiz aynı taraftayız. Birbirimizi kollayalım.', 'Aynı taraftayız']];
    var parca = function (m) { return m.split('{}').map(function (x) { return x.replace(/^[.,!]\s*/, '').trim(); }); }, pid = function (id, i, n) { return n > 1 ? id + '_' + i : id; };
    function de(ad, id) {
        var K = [];
        for (var _i = 2; _i < arguments.length; _i++) {
            K[_i - 2] = arguments[_i];
        }
        var t = B[id], L = parca(t), s = [];
        var j = 0;
        var m = t.replace(/\{\}/g, function () { return ad(K[j++]); });
        j = 0;
        L.forEach(function (x, i) { if (x)
            s.push(pid(id, i, L.length)); if (i < L.length - 1)
            s.push(K[j++]); });
        return { m: m, s: s };
    }
    var bir = function () {
        var P = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            P[_i] = arguments[_i];
        }
        return ({ m: P.map(function (p) { return p.m; }).join(' '), s: [].concat.apply([], __spreadArray([], __read(P.map(function (p) { return p.s; })), false)) });
    };
    var dosyalar = function () { var L = {}; var _loop_1 = function (id) {
        var P = parca(B[id]);
        P.forEach(function (x, i) { if (x)
            L[pid(id, i, P.length)] = x; });
    }; for (var id in B) {
        _loop_1(id);
    } return L; };
    var IZ = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' }, slug = function (s) { return String(s).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase().replace(/[çğıöşüâîû]/g, function (c) { return IZ[c]; }).replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''); };
    var ADLAR = ['Hasan Dayı', 'Emine Teyze', 'Nuri Usta', 'Fadime Nine', 'Çoban Ali', 'Zeliha Abla', 'Bakkal Rıza', 'Hatçe Gelin', 'Demirci Osman', 'Naciye Hala', 'Terzi Şükrü', 'Sultan Nine', 'Temel Kaptan', 'Cemil Amca'];
    var INSAN = 'Gökay Ayşe Barış Emre Abdullah Adem Ahmet Akın Ali Alper Arda Arif Asım Aslı Asuman Atakan Ayhan Aydın Aylin Aynur Aysel Aysun Ayten Banu Batuhan Bayram Begüm Bekir Belgin Berk Berna Bilal Birol Buğra Burak Burcu Burhan Bülent Büşra Can Canan Cem Cemal Cemre Cengiz Ceren Cihan Cüneyt Çağla Çağrı Çetin Çiğdem Damla Defne Demet Deniz Derya Dilek Doğan Duygu Ebru Ece Eda Ege Ekrem Elif Emel Emin Emine Engin Ercan Erdem Erdoğan Eren Erhan Erkan Erol Ersin Esin Esra Eylül Ezgi Fadime Faruk Fatih Fatma Ferhat Figen Filiz Furkan Gamze Gizem Gonca Gökhan Gül Gülay Gülcan Gülşen Gürkan Güven Hacer Hakan Halil Halime Halit Hamza Handan Harun Hasan Hatice Havva Hayriye Hülya Hüseyin Ilgın İbrahim İlhan İlker İlknur İpek İrem İsmail Kadir Kaan Kemal Kenan Kerem Kübra Leyla Levent Mahmut Mehmet Melek Melike Melis Meltem Meral Merve Mert Meryem Mesut Metin Mine Muhammed Murat Musa Mustafa Mücahit Müge Nalan Nazlı Necati Nermin Neslihan Nihat Nilay Nilgün Nuray Nurcan Nuri Oğuz Oğuzhan Okan Onur Orhan Osman Ozan Ömer Özge Özgür Özlem Pelin Pınar Ramazan Recep Refik Rıza Sabri Salih Sedat Seda Selçuk Selim Selin Selma Semih Semra Serap Serdar Serhat Serkan Sevda Sevgi Sevim Sevinç Sibel Sinan Songül Suat Sultan Süleyman Şahin Şebnem Şenay Şengül Şerife Şükrü Taner Tarık Tolga Tuğba Tuğçe Tuncay Turgut Tülay Türkan Ufuk Uğur Umut Ümit Veli Volkan Yağmur Yakup Yasemin Yasin Yaşar Yavuz Yeliz Yılmaz Yiğit Yunus Yusuf Zafer Zehra Zeliha Zeki Zeynep'.split(' ');
    var SL = new Set(ADLAR.concat(INSAN).map(slug)), adSes = function (ad) { var a = slug(ad); if (SL.has(a))
        return a; var b = a.split('-'); return b.length > 1 && SL.has(b[0]) ? b[0] : ''; };
    var KADIN = new Set('Ayşe Aslı Asuman Aylin Aynur Aysel Aysun Ayten Banu Begüm Belgin Berna Burcu Büşra Canan Cemre Ceren Çağla Çiğdem Damla Defne Demet Derya Dilek Duygu Ebru Ece Eda Elif Emel Emine Esin Esra Eylül Ezgi Fadime Fatma Figen Filiz Gamze Gizem Gonca Gül Gülay Gülcan Gülşen Hacer Halime Handan Hatice Havva Hayriye Hülya Ilgın İlknur İpek İrem Kübra Leyla Melek Melike Melis Meltem Meral Merve Meryem Mine Müge Nalan Nazlı Nermin Neslihan Nilay Nilgün Nuray Nurcan Özge Özlem Pelin Pınar Seda Selin Selma Semra Serap Sevda Sevgi Sevim Sevinç Sibel Songül Şebnem Şenay Şengül Şerife Tuğba Tuğçe Tülay Türkan Yağmur Yasemin Yeliz Zehra Zeliha Zeynep'.split(' ').map(slug)), cinsi = function (ad) { return KADIN.has(slug(ad).split('-')[0]) ? 'k' : 'e'; };
    var SESI = { 'hasan-dayi': ['e2', .95], 'emine-teyze': ['k2', 1], 'nuri-usta': ['e3', 1], 'fadime-nine': ['k2', .91], 'coban-ali': ['e1', 1.05], 'zeliha-abla': ['k1', .97], 'bakkal-riza': ['e3', 1.06], 'hatce-gelin': ['k1', 1.06], 'demirci-osman': ['e2', 1.02], 'naciye-hala': ['k2', 1.05], 'terzi-sukru': ['e1', .98], 'sultan-nine': ['k2', .88], 'temel-kaptan': ['e3', .94], 'cemil-amca': ['e2', .9], 'kamil-amca': ['e2', .9] };
    var sesi = function (k, n) { return k.bot ? SESI[slug(k.ad)] || ['e1', 1] : (k.c || cinsi(k.ad)) === 'k' ? [['k1', 1.01], ['k2', 1.07], ['k1', .94], ['k2', .97]][n % 4] : [['e1', 1.01], ['e3', 1.02], ['e2', 1.04], ['e1', .94]][n % 4]; };
    g.KOY_SOZ = { HIKAYE: HIKAYE, A: A, B: B, M: M, MENU: MENU, PUS: PUS, KT: KT, KILIK: KILIK, olgu: olgu, celisir: celisir, KADIN: KADIN, cinsi: cinsi, sesi: sesi, de: de, bir: bir, dosyalar: dosyalar, slug: slug, adSes: adSes, ADLAR: ADLAR, INSAN: INSAN, SESI: SESI };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
(function (g) {
    'use strict';
    var A = g.KOY_SOZ.A, KOY = 'Üç harflileri bul, köyden sürdür.', CIN = 'Sizin sayınız kalanlara eşitlenince köy sizindir.';
    var R = [
        { id: 'muhtar', ad: 'Muhtar', t: 'k', oz: 'Mührünü basınca oyu ağır çeker.', amac: KOY, gece: 'Gücün gündüz. Gece istediğin yere git, kim nerede öğren.', gunduz: 'Meydanda mührünü basarsan herkes muhtar olduğunu öğrenir, oyun katlanır. Ama cinler de seni tanır.' },
        { id: 'sifaci', ad: 'Şifacı', t: 'k', oz: 'Her gece birini ölümden korur.', amac: KOY, gece: 'Bu gece kimi koruyacaksın? Aynı kişiyi üst üste iki gece koruyamazsın. Kendini yalnız bir kez koruyabilirsin.' },
        { id: 'bekci', ad: 'Bekçi', t: 'k', oz: 'Bir evi gözetler, gelenleri görür.', amac: KOY, gece: 'Hangi evin önünde bekleyeceksin? O eve kim geldiyse sabah adını öğrenirsin.' },
        { id: 'jandarma', ad: 'Jandarma', t: 'k', oz: 'Birinin evini arar, şüpheli mi bakar.', amac: KOY, gece: 'Kimin evini arayacaksın? Sabah şüpheli mi, temiz mi öğrenirsin. Karakoncolos temiz görünür, aklında olsun.' },
        { id: 'aga', ad: 'Ağa', t: 'k', oz: 'Birini gece mahzenine kapatır, sorguya çeker.', amac: KOY, gece: 'Mahzendeki kişiyle yazış, sonra kararını ver. Kimseyi kapatmadıysan sen de köyde gezebilirsin.', gunduz: 'Gündüz birini seç. Gece mahzeninde kilitli kalır: gücünü kullanamaz, ona kimse de dokunamaz. Aynı kişiyi üst üste iki gece kapatamazsın. Masumu öldürürsen bir daha el kaldıramazsın.' },
        { id: 'avci', ad: 'Avcı', t: 'k', oz: 'Tüfeğinde sayılı fişek var.', amac: KOY, gece: 'Kime ateş edeceksin? Emin değilsen tüfeği indir. Köyden birini vurursan tüfeğini gömersin. İlk gece ateş edilmez.' },
        { id: 'falci', ad: 'Falcı', t: 'k', oz: 'Geceleri ölülerle konuşur.', amac: KOY, gece: 'Fincanı kapat, ruhlara yaz, sana cevap verirler. Bir yere gitmek de serbest.' },
        { id: 'kahveci', ad: 'Kahveci', t: 'k', oz: 'Gece birini kahvede lafa tutar, o kişi gücünü kullanamaz.', amac: KOY, gece: 'Kimi kahveye çağırıp lafa tutacaksın? Cini tutarsan can yanmaz, Şifacıyı tutarsan köy korumasız kalır. Birini üst üste değil, oyun boyunca en çok iki kez tutabilirsin.' },
        { id: 'koylu', ad: 'Köylü', t: 'k', oz: 'Gücü yok, aklı ve dili var.', amac: KOY, gece: 'Gücün yok ama ayağın var. Nereye gidersen sabah anlatacak bir sözün olur.' },
        { id: 'karakon', ad: 'Karakoncolos', t: 'v', oz: 'Cinlerin başı. Kurbanı o seçer, Jandarma’ya temiz görünür.', amac: CIN, gece: 'Zemheride çıkar, adamın önünü keser. Bu gece kimin kapısı çalınacak? Son söz senin.' },
        { id: 'cin', ad: 'Cin', t: 'v', oz: 'İnsan kılığındadır, ayakları terstir. Gece eve girer, canı o alır.', amac: CIN, gece: 'Bu gece kimin kapısını çalacaksın?' },
        { id: 'korsak', ad: 'Karakorşak', t: 'v', oz: 'Tanıdık bir sesle seslenir, birinin gerçekte kim olduğunu öğrenir.', amac: CIN, gece: 'Kimin kapısında, anasının sesiyle sesleneceksin? Sabah gerçek rolünü öğrenirsiniz.' },
        { id: 'basan', ad: 'Karabasan', t: 'v', oz: 'Birinin göğsüne çöker, ertesi gün sesi çıkmaz.', amac: CIN, gece: 'Kimin göğsüne çökeceksin? Yarın meydanda tek söz edemez.' },
        { id: 'deli', ad: 'Köyün Delisi', t: 'y', oz: 'Köyden sürülmek ister.', amac: 'Köyü kandır, seni sürsünler. Sürüldüğün an kazanırsın.', gece: 'Gez dolaş, kendini göster. Yarın ne saçmalayacağını da düşün.' },
        { id: 'kanli', ad: 'Kan Davalı', t: 'y', oz: 'Hasmını köyden sürdürmek ister.', amac: 'Hasmını meydanda suçla, köyden sürdür. Hasmın gece ölürse aklını kaçırır, Köyün Delisi olursun.', gece: 'Hasmının gecesini öğren, yarın yüzüne vur.' },
        { id: 'buyucu', ad: 'Büyücü', t: 'y', oz: 'Dolunayda mezarlıkta büyü yapar. Ona cinler bile dokunamaz.', amac: 'Köyde en sona sen kal.', gece: 'Dolunay var. Kimin adını muskaya yazacaksın? Büyü eşiğe gömülür, o gece o eve gelenler de sağ çıkmaz.' },
        { id: 'kacak', ad: 'Kaçak', t: 'y', oz: 'Tek derdi sağ kalmak.', amac: 'Oyun bittiğinde sağ ol, kim kazanırsa kazansın sen de kazanırsın.', gece: 'Muskanı takarsan bu gece kimse seni öldüremez. Muskan sayılı, iyi kullan.' }
    ];
    var B = {};
    R.forEach(function (r, i) { r.n = i; B[r.id] = r; });
    var TARAF = { k: 'Köy', v: 'Cinler', y: 'Yalnız' };
    var RENK = ['#B0603F', '#B8934A', '#5B7488', '#868455', '#A9766F', '#7D6A84', '#C08A62', '#6F8F84', '#A3A079', '#8C5A4E', '#8A95A0', '#9A7B3A', '#B59C86', '#667A5C', '#9C6F8A'];
    var cinSay = function (n) { return n < 8 ? 1 : n < 11 ? 2 : n < 14 ? 3 : 4; }, yalnizSay = function (n) { return n < 5 ? 0 : n < 10 ? 1 : n < 13 ? 2 : 3; };
    function dagit(n, rs) {
        var kar = function (L) { var a = L.slice(); for (var i = a.length - 1; i > 0; i--) {
            var j = rs(i + 1);
            var t = a[i];
            a[i] = a[j];
            a[j] = t;
        } return a; }, v = cinSay(n), y = yalnizSay(n);
        var V = v === 1 ? [kar(['cin', 'karakon'])[0]] : v === 2 ? ['cin', kar(['karakon', 'korsak', 'basan'])[0]] : v === 3 ? ['cin', 'karakon', kar(['korsak', 'basan'])[0]] : ['cin', 'karakon', 'korsak', 'basan'];
        var Y = kar(n < 6 ? ['deli', 'kacak'] : n < 8 ? ['deli', 'kanli', 'kacak'] : ['deli', 'kanli', 'kacak', 'buyucu']).slice(0, y), k = n - v - y, K = ['jandarma', 'sifaci'].concat(kar(n < 7 ? ['bekci', 'avci', 'muhtar', 'kahveci'] : ['bekci', 'avci', 'muhtar', 'kahveci', 'falci', 'aga']).slice(0, n < 8 ? Math.min(1, k - 3) : n < 11 ? 3 : k)).slice(0, k);
        while (K.length < k)
            K.push('koylu');
        return V.concat(K, Y);
    }
    var sira = function (k, n) { return Array.from({ length: n }, function (x, i) { return A[k + (i + 1)]; }); }, NED = { cin: sira('cin', 6), buyu: sira('buyu', 3), avci: sira('avci', 2), aga: sira('aga', 2), kacti: sira('kacti', 1), surgun: sira('surgun', 3) };
    var HIZ = { y: 1.5, n: 1, h: .7 }, sah = function (c) { return Math.max(.88, c || 1); };
    var izS = function (iz, kv, c) { var e = sah(c), L = [], t = (kv ? 7400 : 3700) * e; iz.forEach(function (q, i) { return L.push({ t: t + i * 4800 * e, s: 6200 * e, y: q[0], e: q[1], f: q[2], v: q[3] === undefined ? i % 6 : q[3] }); }); return { L: L, top: t + (Math.max(0, iz.length - 1) * 4800 + 7000) * e }; };
    var AC = 9800, VT = 14600, vasS = function (vs) { return vs ? Math.min(15000, 4200 + vs * 75) : 0; }, olS = function (o, e) { return (VT + 700 + vasS(o.vs)) * e; };
    var sabah = function (ol, c) { var e = sah(c), L = [{ t: 0, s: (ol.length ? 7600 : 8200) * e }]; var t = L[0].s; ol.forEach(function (o, i) { var s = olS(o, e); L.push({ t: t, s: s, i: i }); t += s; }); return { L: L, top: t, ac: AC * e, vt: VT * e }; };
    var SU = 5800, RO = SU + 6200, sonucS = function (s, c) { return (s.sur ? RO + 5000 + vasS(s.vs) + (s.deli ? 3800 : 0) : 7200) * sah(c); };
    var KAZ = { koy: ['Karakoyak kurtuldu', 'Üç harfliler çekildi. Karakoyak bu kışı da gördü.'], cin: ['Karakoyak artık onların', 'Ocaklar yine tütüyor. Ama ateşi yakan eller bizden değil.'], buyucu: ['Büyücü kazandı', 'Mezarlıktan son duman yükseldi. Köyde bir tek o kaldı.'], yok: ['Köyde kimse kalmadı', 'Evler boş, çeşme kendi kendine akıyor.'], yarim: ['Oyun yarıda kaldı', 'Kimin kim olduğu aşağıda.'] };
    var FAZ = { rol: 'Kimsin?', gece: 'Gece', yol: 'Gece yarısı', iz: 'Gölgeler', sabah: 'Sabah', konus: 'Meydan', yuz: 'Yüzleşme', oyla: 'Suçlama', savun: 'Savunma', karar: 'Köyden kovma', sonuc: 'Köyün kararı' };
    function anlat(v) {
        var e_1, _a;
        var L = [], S = v.S;
        var bos = 0;
        var se = function (k, n, x) { return k + ((x || 0) % n + 1); }, rol = function (id) { return 'r_' + id; }, t = S ? S.tur : 0;
        var vas = function (n, g) { var k = S.K[n]; if (k.vs) {
            var Z = k.vp && k.vp.length ? [{ v: n, L: k.vp }] : [];
            L.push([g, ['vasiyet'].concat(Z)]);
        } };
        var _loop_1 = function (a) {
            if (a.t === 'muhur')
                L.push([0, ['muhur']]);
            else if (a.t === 'celis')
                L.push([1200, [se('cel', 2, a.a + a.b)]]);
            else if (a.t === 'bosgec') {
                L.push([0, ['kimse']]);
                bos = 4200;
            }
            else if (a.t === 'macson') {
                if (a.trf !== 'yarim')
                    L.push([900, ['k_' + a.trf]]);
            }
            else if (a.t === 'faz' && S) {
                var f = a.f, e = sah(S.hk);
                if (f === 'rol')
                    L.push([1100, [se('rol', 2, v.mac)]]);
                else if (f === 'gece')
                    L.push([bos + 1500, [t === 1 ? 'gece0' : t % 2 ? se('gece', 6, (t - 3) / 2 + v.mac) : se('ay', 3, t / 2 - 1 + v.mac)]]);
                else if (f === 'yol')
                    L.push([500, [se('yol', 4, t - 1 + v.mac)]]);
                else if (f === 'yuz')
                    L.push([500, [se('yuz', 2, t + v.mac)]]);
                else if (f === 'iz') {
                    L.push([300, [se('iz', 5, t + v.mac)].concat(S.kv ? ['kahve'] : [])]);
                    var Q = izS(S.iz, S.kv, S.hk).L, m = Q.filter(function (q) { return q.y === 'm'; })[0], z = Q.filter(function (q) { return !q.f && q.y !== 'm'; })[0];
                    if (m)
                        L.push([m.t + 700, ['mezar']]);
                    if (z && (t < 3 || (t + v.mac) % 2))
                        L.push([z.t + 900, ['fenersiz']]);
                }
                else if (f === 'sabah') {
                    var q_1 = sabah(S.ol.map(function (n) { return ({ vs: (S.K[n].vs || '').length }); }), S.hk);
                    L.push([1500, [S.ol.length > 1 ? 'sabah21' : S.ol.length ? se('sabah1', 2, t) : se('sabah0', 2, t)]]);
                    S.ol.forEach(function (n, i) { var k = S.K[n], b = q_1.L[i + 1].t; L.push([b + 900, [{ n: n }, k.cik.n + (k.cik.c + 1)]]); L.push([b + q_1.ac + 300, [rol(k.rol)]]); vas(n, b + q_1.vt); });
                }
                else if (f === 'konus') {
                    if (!a.d)
                        L.push([500, [se('konus', 5, t - 1 + v.mac)]].concat((S.isr || []).some(function (q) { return q[1] === 'ters'; }) ? [[700, ['ters1']]] : []));
                }
                else if (f === 'oyla')
                    L.push([400, [se('oyla', 3, t + (S.mah || 0))]]);
                else if (f === 'savun')
                    L.push([500, [{ n: S.san }, S.dil ? 'savundil' : se('savun', 2, t)]]);
                else if (f === 'karar')
                    L.push([500, [se('karar', 2, t)]]);
                else if (f === 'sonuc') {
                    var q = S.sn, k = S.K[q.n];
                    L.push([600, [q.sur ? se('surul', 2, t) : se('beraat', 2, t)]]);
                    if (q.sur) {
                        L.push([(SU + 300) * e, [k.cik.n + (k.cik.c + 1)]]);
                        L.push([(RO + 200) * e, [rol(k.rol)].concat(q.deli ? ['deli'] : [])]);
                        vas(q.n, (RO + 4900 + (q.deli ? 3800 : 0)) * e);
                    }
                }
            }
        };
        try {
            for (var _b = __values(v.A || []), _c = _b.next(); !_c.done; _c = _b.next()) {
                var a = _c.value;
                _loop_1(a);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
        return L;
    }
    g.KOY = { R: R, B: B, TARAF: TARAF, RENK: RENK, NED: NED, KAZ: KAZ, FAZ: FAZ, HIZ: HIZ, SU: SU, RO: RO, sah: sah, anlat: anlat, izS: izS, sabah: sabah, sonucS: sonucS, dagit: dagit, cinSay: cinSay, yalnizSay: yalnizSay, buyuk: function (s) { try {
            return String(s).toLocaleUpperCase('tr');
        }
        catch (e) {
            return String(s).toUpperCase();
        } } };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
(function (g) { g.KOY_YER = { "ev": [{ "c": [548, 453], "t": [589, 619], "y": [360, 438, 387, 220], "k": [352, 0], "p": [[498, 516, 35, 32], [570, 511, 38, 23], [653, 500, 30, 30]], "g": [[597, 616], [660, 612], [716, 612], [765, 622]] }, { "c": [1338, 440], "t": [1301, 525], "y": [1247, 435, 204, 122], "k": [864, 268], "p": [[1342, 485, 24, 16], [1289, 482, 10, 18], [1302, 482, 9, 18]], "g": [[1300, 503], [1340, 514], [1392, 512]] }, { "c": [647, 317], "t": [574, 406], "y": [532, 295, 237, 153], "k": [941, 0], "p": [[678, 348, 11, 22], [637, 351, 11, 20], [654, 351, 10, 19]], "g": [[578, 424], [552, 418], [540, 388], [545, 362]] }, { "c": [1133, 887], "t": [1073, 1058], "y": [1085, 944, 295, 136], "k": [204, 268], "p": [[1144, 1045, 22, 20], [1304, 991, 15, 27], [1327, 994, 12, 20]], "g": [[1022, 985], [965, 962], [905, 950]] }, { "c": [1234, 334], "t": [1293, 406], "y": [1184, 316, 150, 123], "k": [710, 268], "p": [[1257, 364, 16, 14], [1210, 362, 12, 6], [1238, 363, 8, 9]], "g": [[1294, 408], [1304, 424], [1284, 448]] }, { "c": [365, 287], "t": [388, 388], "y": [278, 271, 186, 147], "k": [1182, 0], "p": [[362, 323, 19, 18], [406, 322, 18, 17], [323, 323, 13, 17]], "g": [[385, 372], [425, 380], [470, 382]] }, { "c": [789, 417], "t": [753, 574], "y": [671, 417, 194, 217], "k": [743, 0], "p": [[767, 529, 15, 35], [801, 537, 17, 24], [762, 473, 14, 25]], "g": [[776, 580], [762, 598], [792, 634]] }, { "c": [1442, 350], "t": [1342, 417], "y": [1318, 329, 158, 122], "k": [1072, 268], "p": [[1355, 374, 19, 12], [1416, 397, 21, 8], [1416, 374, 14, 12]], "g": [[1392, 402], [1432, 404], [1470, 400]] }, { "c": [455, 379], "t": [540, 447], "y": [341, 363, 203, 136], "k": [503, 268], "p": [[384, 420, 10, 22], [487, 411, 12, 18], [455, 413, 13, 16]], "g": [[388, 432], [430, 444], [505, 446]] }, { "c": [1498, 883], "t": [1401, 1066], "y": [1372, 992, 202, 88], "k": [467, 415], "p": [[1465, 1061, 48, 19], [1407, 1035, 9, 12]], "g": [[1392, 862], [1330, 850], [1262, 842]] }, { "c": [648, 257], "t": [641, 320], "y": [541, 245, 184, 110], "k": [144, 415], "p": [[614, 288, 10, 14], [631, 288, 9, 14], [672, 289, 8, 14]], "g": [[600, 312], [560, 322], [535, 345]] }, { "c": [1200, 368], "t": [1222, 440], "y": [1180, 360, 131, 103], "k": [332, 415], "p": [[1237, 400, 15, 13], [1217, 399, 7, 12], [1268, 397, 2, 13]], "g": [[1262, 432], [1278, 440], [1290, 452]] }, { "c": [991, 274], "t": [999, 335], "y": [909, 240, 140, 116], "k": [0, 415], "p": [[976, 299, 12, 11], [940, 269, 8, 9], [1002, 299, 6, 10]], "g": [[975, 338], [1010, 342], [1050, 344]] }, { "c": [729, 240], "t": [734, 270], "y": [680, 186, 132, 121], "k": [1234, 268], "p": [[738, 250, 16, 9], [739, 230, 15, 8], [718, 230, 12, 10]], "g": [[740, 268], [775, 270], [812, 266]] }, { "c": [394, 259], "t": [417, 306], "y": [297, 199, 200, 143], "k": [0, 268], "p": [[416, 255, 20, 13], [392, 254, 13, 13], [445, 255, 13, 13]], "g": [[445, 300], [475, 306], [512, 318]] }], "kh": { "y": [573, 704, 348, 264], "k": [0, 0], "p": [[638, 772, 66, 68], [793, 762, 59, 42], [730, 783, 36, 66]], "pg": [[[638, 782], [704, 772], [704, 826], [639, 840]], [[793, 778], [851, 762], [852, 792], [794, 804]], [[730, 790], [765, 783], [766, 842], [730, 848]]] }, "ag": [[785, 318, 370, 347, 0, 0, 0.5], [1420, 452, 182, 203, 372, 0, 1.1], [1300, 686, 225, 200, 556, 0, 1.2], [1668, 214, 124, 346, 783, 0, 0.9], [1460, 212, 80, 192, 909, 0, 0.9], [140, 150, 156, 566, 0, 349, 0.35], [246, 250, 152, 440, 158, 349, 0.4]] }; })(typeof globalThis !== 'undefined' ? globalThis : window);

;
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
(function (g) {
    'use strict';
    var W = 1920, H = 1080, Y = g.KOY_YER.ev, KH = g.KOY_YER.kh, AG = g.KOY_YER.ag, AD = ['kangal', 'tavuk', 'horoz', 'sarman', 'koyun', 'esek', 'inek', 'kaz', 'kurt', 'tilki', 'karakedi', 'kirpi', 'baykus', 'karga', 'leylek'], IN = ['adam', 'adam2', 'kadin', 'dede', 'k0', 'k1', 'k2', 'k3', 'k4', 'k5', 'f0', 'f1', 'f2', 'f3', 'f4', 'f5'], HC = 112;
    var HY = { tavuk: [.72, 1.3, 12], horoz: [1, 1.3, 11], koyun: [1.5, 1.2, 9], esek: [2.2, 1.2, 9], inek: [2.6, 1.2, 7], kaz: [1.05, 1.25, 10], kirpi: [.56, 1.35, 10], baykus: [1.5, 1.2, 14], karga: [1.15, 1.25, 16], leylek: [2, 1.3, 9], adam: [2, 1.15, 9], adam2: [2, 1.15, 9], kadin: [2, 1.12, 9], dede: [2, 1.12, 6] };
    for (var v = 0; v < 6; v++)
        HY['k' + v] = HY['f' + v] = [2, 1.15, 8];
    var H2 = { kurt: { r: 0, en: 2.12, b: 1.15, ad: .98, v: 1.25, ulu: 1 }, tilki: { r: 4, en: 1.19, b: 1.25, ad: .587, v: 1.05 }, karakedi: { r: 7, en: .672, b: 1.4, ad: .276, v: .62 }, sarman: { r: 10, en: .672, b: 1.4, ad: .276, v: .55 }, kangal: { r: 13, en: 2.27, b: 1.1, ad: .9, v: .95 } };
    var FN = [[.42, .9], [.44, .8], [.4, .76], [.42, .83], [.52, .66], [.5, .85]];
    var YOL = { meydan: [[905, 728], [1010, 745], [1090, 772], [1086, 850], [1020, 905], [900, 938], [760, 968]], onu: [[1180, 716], [1130, 736], [1060, 742], [960, 724], [884, 694]], toprak: [[90, 1078], [420, 1032], [640, 992], [860, 938], [1010, 902]], kopru: [[1935, 724], [1760, 707], [1640, 691], [1480, 663], [1400, 684], [1345, 700]], mezar: [[20, 872], [180, 862], [330, 884], [430, 930]], duvar: [[178, 1000], [300, 966], [430, 940], [560, 905], [648, 876]], cati: [[678, 622], [780, 657], [886, 694]], tarla: [[1930, 792], [1800, 776], [1692, 770]], tarla2: [[1930, 866], [1830, 858], [1760, 842]], cesme: [[820, 640], [900, 700], [1010, 740], [1110, 775], [1140, 790]], kahve: [[1390, 690], [1250, 715], [1120, 745], [1040, 800], [990, 850]], cami: [[790, 660], [900, 690], [1030, 690], [1110, 672]] };
    var GUNDUZ = [['kangal', 'meydan', 34], ['dede', 'kahve', 16, 60], ['horoz', 'toprak', 17], ['kadin', 'cesme', 24], ['tavuk', 'toprak', 14, 60], ['koyun', 'kopru', 19], ['adam', 'kopru', 26, 260], ['tavuk', 'toprak', 15, 100], ['tavuk', 'onu', 12, 190], ['sarman', 'duvar', 22], ['koyun', 'kopru', 19, 48], ['koyun', 'kopru', 18, 92], ['adam2', 'toprak', 25, 420], ['esek', 'kopru', 22, 190], ['inek', 'tarla', 10], ['koyun', 'tarla2', 9, 60], ['kaz', 'onu', 15], ['kaz', 'onu', 15, 40], ['kaz', 'onu', 15, 76], ['sarman', 'cati', 15, 30], ['dede', 'cami', 14, 120]];
    var GECE = [['kurt', 'toprak', 30], ['kurt', 'toprak', 27, 130], ['tilki', 'mezar', 34], ['karakedi', 'cati', 20], ['karakedi', 'duvar', 24, 70], ['kirpi', 'onu', 9], ['kirpi', 'meydan', 8, 260], ['tilki', 'kopru', 36, 90], ['kurt', 'tarla', 22, 60]];
    var MZ = [[200, 868], [262, 872], [330, 884], [384, 902], [436, 930]];
    var DERE = [[1612, 520, 12], [1604, 560, 20], [1590, 605, 24], [1572, 640, 24], [1545, 742, 26], [1556, 782, 28], [1590, 832, 34], [1640, 880, 40], [1712, 926, 46], [1790, 972, 50], [1858, 1020, 46]];
    var SES = { kangal: ['kopek', 4, .8], horoz: ['horoz', 3, .7], tavuk: ['tavuk', 3, .55], sarman: ['kedi', 3, .5], karakedi: ['kedi', 3, .6], koyun: ['koyun', 3, .6], esek: ['esek', 1, .7], inek: ['inek', 2, .7], kaz: ['kaz', 2, .5], kurt: ['kurt', 3, .9], tilki: ['tilki', 1, .6], baykus: ['baykus', 3, .8], karga: ['karga', 3, .7], leylek: ['leylek', 1, .7] };
    var mpx = function (y) { return Math.max(9, 22.8 + (y - 663) * .0974); }, rst = Math.random;
    function kur(kutu, o) {
        var kok = o.kok + 'koy/', V = '?v=' + (o.v || 1);
        kutu.innerHTML = '<div class="kyD"><img class="kyS" alt=""><canvas class="kyG"></canvas><div class="kyT gz_"></div><div class="kyT gc_"></div><div class="kyM"></div><div class="kyB"></div><div class="kyI i1"></div><div class="kyI i2"></div><canvas class="kyH"></canvas><div class="kyW"></div><div class="kyE"></div></div>';
        var D = kutu.firstChild, bul = function (s) { return D.querySelector(s); }, gc = bul('.kyG'), hc = bul('.kyH'), et = bul('.kyE'), gx = gc.getContext('2d'), hx = hc.getContext('2d');
        var en = 0, ol = 1, acik = true, R = {}, hazir = 0, durum = null, rf = 0, son = 0, mode = null, L = [], kirli = [], yar = [], kus = null, krg = -1, krgT = 0, kam = { x: .5, y: .5, z: 1 }, dur = false, az = o.hafif ? 1 : 0, yuk = 0, yukN = 0, sesT = 4, izl = null, per = [], perT = 2, yap = [], DM = [];
        var res = { gece: 'gece.webp', isik: 'isik.webp', ay: 'ay.webp', hay: 'hayvan.webp', hay2: 'hayvan2.webp', ins: 'insan.webp' }, tum = Object.keys(res);
        bul('.kyS').src = kok + 'sabah.webp' + V;
        for (var k in { i1: 1, i2: 1 })
            bul('.' + k).style.backgroundImage = 'url(' + kok + 'sis.webp' + V + ')';
        tum.forEach(function (k) { var r = new Image(); r.onload = function () { R[k] = k === 'hay' ? boya(r) : k === 'ins' ? boyaI(r) : k === 'hay2' ? boya2(r) : r; if (++hazir === tum.length) {
            gece();
            if (o.hazir)
                o.hazir();
        } }; r.src = kok + res[k] + V; });
        [['.gz_', 'agac-gunduz.webp'], ['.gc_', 'agac-gece.webp']].forEach(function (q) { var k = bul(q[0]), r = new Image(); r.onload = function () { if (!acik)
            return; AG.forEach(function (a, i) { var c = document.createElement('canvas'); c.width = a[2]; c.height = a[3]; c.getContext('2d').drawImage(r, a[4], a[5], a[2], a[3], 0, 0, a[2], a[3]); c.style.cssText = 'left:' + a[0] / W * 100 + '%;top:' + a[1] / H * 100 + '%;width:' + a[2] / W * 100 + '%;height:' + a[3] / H * 100 + '%'; c.className = 'kyY' + (a[6] > .8 ? 2 : 1) + ' d' + i % 3; k.appendChild(c); }); }; r.src = kok + q[1] + V; });
        var ND = (function () { var y = function (r, d) { var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); d.forEach(function (e) { return q.addColorStop(e[0], 'rgba(' + r + ',' + e[1] + ')'); }); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return c; }; return { g: y('208,210,212', [[0, .8], [.5, .4], [1, 0]]), n: y('150,166,194', [[0, .6], [.5, .28], [1, 0]]), s: y('214,228,244', [[0, 1], [.35, .5], [1, 0]]), i: y('255,160,64', [[0, .85], [.25, .34], [1, 0]]), k: y('255,196,110', [[0, 1], [.4, .6], [1, 0]]) }; })();
        function boya(r) { var c = document.createElement('canvas'); c.width = r.width; c.height = r.height; var x = c.getContext('2d'); x.drawImage(r, 0, 0); x.globalCompositeOperation = 'source-atop'; AD.forEach(function (a, i) { var n = ['kurt', 'tilki', 'karakedi', 'kirpi', 'baykus'].indexOf(a) >= 0; x.fillStyle = n ? a === 'tilki' ? 'rgba(14,18,30,.46)' : 'rgba(6,11,22,.14)' : 'rgba(74,77,80,.5)'; x.fillRect(0, i * HC, c.width, HC); }); return c; }
        function boya2(r) { var c = document.createElement('canvas'); c.width = r.width; c.height = r.height; var x = c.getContext('2d'); x.drawImage(r, 0, 0); x.globalCompositeOperation = 'source-atop'; for (var a in H2) {
            var q = H2[a];
            x.fillStyle = a === 'tilki' ? 'rgba(12,16,28,.34)' : a === 'kurt' ? 'rgba(8,12,22,.36)' : a === 'karakedi' ? 'rgba(6,11,22,.08)' : 'rgba(74,77,80,.34)';
            x.fillRect(0, q.r * HC, c.width, (q.ulu ? 4 : 3) * HC);
        } return c; }
        function boyaI(r) { var c = document.createElement('canvas'); c.width = r.width; c.height = r.height; var x = c.getContext('2d'); x.drawImage(r, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(62,64,66,.42)'; x.fillRect(0, 0, c.width, HC * 4); return c; }
        var yk = 1;
        var olcu = function () { D.style.width = en * yk + 'px'; D.style.height = en * yk * H / W + 'px'; };
        function tuval() { var c = Math.min(o.ek || 1, 1.6), q = Math.min(W, Math.round(en * c * Math.min(yk, 2.4))); if (gc.width === q)
            return; [gc, hc].forEach(function (t) { t.width = q; t.height = Math.round(q * H / W); }); kirli = []; gece(); }
        function boyut(w) { if (w)
            o.en = w; en = o.en; ol = en / W; olcu(); tuval(); kamera(); }
        function yakin(z, px, py, bit) { z = Math.max(1, Math.min(4, z)); var a = px === undefined ? kutu.clientWidth / 2 : px, b = py === undefined ? kutu.clientHeight / 2 : py, x = (kutu.scrollLeft + a) / yk, y = (kutu.scrollTop + b) / yk; yk = z; olcu(); kutu.scrollLeft = x * yk - a; kutu.scrollTop = y * yk - b; if (bit !== 0)
            tuval(); return yk; }
        if (o.kaydir) {
            var t0_1 = null;
            var ara_1 = function (e) { var a = e.touches[0], b = e.touches[1], k = kutu.getBoundingClientRect(); return [Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), (a.clientX + b.clientX) / 2 - k.left, (a.clientY + b.clientY) / 2 - k.top]; };
            kutu.ontouchstart = function (e) { if (e.touches.length === 2) {
                var q = ara_1(e);
                t0_1 = { d: q[0], z: yk, x: q[1], y: q[2] };
            } };
            kutu.addEventListener('touchmove', function (e) { if (!t0_1 || e.touches.length !== 2)
                return; e.preventDefault(); var q = ara_1(e); kutu.scrollLeft -= q[1] - t0_1.x; kutu.scrollTop -= q[2] - t0_1.y; t0_1.x = q[1]; t0_1.y = q[2]; yakin(t0_1.z * q[0] / t0_1.d, q[1], q[2], 0); }, { passive: false });
            kutu.ontouchend = kutu.ontouchcancel = function (e) { if (t0_1 && e.touches.length < 2) {
                t0_1 = null;
                tuval();
                if (o.yakinlik)
                    o.yakinlik(yk);
            } };
            kutu.ondblclick = function (e) { var k = kutu.getBoundingClientRect(); yakin(yk > 1.5 ? 1 : 2.3, e.clientX - k.left, e.clientY - k.top); if (o.yakinlik)
                o.yakinlik(yk); };
        }
        var ayTuval = (function () { var c = null, kk = ''; return function (dolu) { var a = dolu ? 'd' : 'h'; if (c && kk === a)
            return c; kk = a; c = document.createElement('canvas'); c.width = c.height = 276; var x = c.getContext('2d'); if (dolu)
            x.drawImage(R.ay, 0, 0);
        else {
            x.globalAlpha = .55;
            x.drawImage(R.ay, 0, 0);
            x.globalAlpha = 1;
            x.globalCompositeOperation = 'destination-out';
            x.beginPath();
            x.arc(138, 138, 47, 0, 7);
            x.fill();
            x.globalCompositeOperation = 'source-over';
            x.save();
            x.beginPath();
            x.arc(138, 138, 46, 0, 7);
            x.clip();
            x.drawImage(R.ay, 0, 0);
            x.globalCompositeOperation = 'destination-out';
            x.beginPath();
            x.arc(112, 126, 45, 0, 7);
            x.fill();
            x.restore();
        } return c; }; })();
        function gece() {
            if (hazir < tum.length || !en)
                return;
            var s = gc.width / W;
            gx.setTransform(s, 0, 0, s, 0, 0);
            gx.globalCompositeOperation = 'source-over';
            gx.drawImage(R.gece, 0, 0, W, H);
            var d = durum || { isik: [], tur: 1 };
            gx.drawImage(ayTuval(d.tur % 2 === 0), 1480 - 138, 50 - 138);
            gx.globalCompositeOperation = 'lighter';
            var E = d.isik.map(function (v, i) { return v && Y[i]; });
            if (d.kahve)
                E.push(KH);
            E.forEach(function (e) { if (e) {
                var y = e.y, k = e.k;
                gx.drawImage(R.isik, k[0], k[1], y[2], y[3], y[0], y[1], y[2], y[3]);
            } });
        }
        function ver(d) { var e = durum; durum = d; if (!e || e.tur !== d.tur || e.kahve !== d.kahve || String(e.isik) !== String(d.isik))
            gece(); gc.style.opacity = d.gece ? 1 : 0; D.className = 'kyD ' + (d.gece ? 'gc' + (d.tur % 2 ? '' : ' dl') : 'gz'); var m = d.gece ? 'g' : 's'; if (m !== mode) {
            mode = m;
            suru();
        } if (!e || String(e.isik) !== String(d.isik))
            duman0(); basla(); }
        function duman0() { DM = []; durum.isik.forEach(function (v, i) { if (v && Y[i])
            for (var k = 0, n = az ? 4 : 9; k < n; k++)
                DM.push({ i: i, u: k / n + rst() * .1, h: .11 + rst() * .04, s: rst() * 7 }); }); }
        function suru() { L = (mode === 'g' ? GECE : GUNDUZ).filter(function (q, i) { return !o.hafif || i % 2 === 0 || i < 6; }).map(function (q, i) { var P = YOL[q[1]], u = boyl(P); return { a: q[0], P: P, top: u, u: Math.min(u, (q[3] !== undefined ? q[3] * 1 : 0) + (i * 37) % 23), h: q[2], yon: 1, bek: 0, f: i * 3, x: 0, y: 0, v: 0, d: 'yur', z: 2 + rst() * 7 }; }); yar = []; if (mode === 'g')
            for (var i = 0; i < (o.hafif ? 4 : 7); i++)
                yar.push({ x: 1120 + rst() * 300, y: 180 + rst() * 160, a: rst() * 7, r: 60 + rst() * 190, h: .5 + rst() * .6, e: .35 + rst() * .3, b: 15 + rst() * 16 }); kus = null; per = []; yap = []; if (mode !== 'g')
            for (var i = 0; i < (az ? 5 : 11); i++)
                yap.push({ x: 820 + rst() * 320, y: 420 + rst() * 200, a: rst() * 7, h: 16 + rst() * 14, d: 620 + rst() * 90 }); sesT = 3; }
        var boyl = function (P) { var t = 0; for (var i = 1; i < P.length; i++)
            t += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return t; };
        function yer(P, u) { for (var i = 1; i < P.length; i++) {
            var d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
            if (u <= d || i === P.length - 1) {
                var t = Math.min(1, u / d);
                return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t, P[i][0] - P[i - 1][0]];
            }
            u -= d;
        } return [0, 0, 1]; }
        function ciz(a, k, x, y, s, ters, gl, sf) { var ins = IN.indexOf(a), i = ins >= 0 ? ins : AD.indexOf(a), q = HY[a], w = q[0] * q[1] * s * .88, h = w; if (sf !== undefined)
            hx.globalAlpha = sf; if (gl)
            golgeY(x, y, w * (ins >= 0 ? .2 : .36), gl); hx.save(); hx.translate(x, y); if (ters)
            hx.scale(-1, 1); hx.drawImage(ins >= 0 ? R.ins : R.hay, k * HC, i * HC, HC, HC, -w / 2, -h * (ins >= 0 ? .915 : .955), w, h); hx.restore(); hx.globalAlpha = 1; kirli.push([x - w * .6, y - h * 1.05, w * 1.2, h * 1.2]); }
        var golgeY = function (x, y, r, gl) { hx.fillStyle = 'rgba(0,0,0,' + gl * .55 + ')'; [1, .68].forEach(function (k) { hx.beginPath(); hx.ellipse(x, y, r * k, r * .2 * k, 0, 0, 7); hx.fill(); }); };
        function ciz2(a, kr, x, y, s, ters, gl) { var q = H2[a], w = q.en * q.b * s, h = w * .7; golgeY(x, y, w * .3, gl); hx.save(); hx.translate(x, y); if (ters)
            hx.scale(-1, 1); hx.drawImage(R.hay2, kr % 8 * 160, (q.r + Math.floor(kr / 8)) * HC, 160, HC, -w / 2, -h * .95, w, h); hx.restore(); kirli.push([x - w * .6, y - h * 1.02, w * 1.2, h * 1.15]); }
        function hayvan(q, dt, mp) {
            var h = H2[q.a];
            q.z -= dt;
            if (q.d === 'yur') {
                q.v += (1 - q.v) * Math.min(1, dt * 1.8);
                if (q.z <= 0)
                    q.d = 'yavas';
            }
            else if (q.d === 'yavas') {
                q.v += (.3 - q.v) * Math.min(1, dt * 3);
                if (q.v < .42 && q.f % 8 < 1.2) {
                    q.v = 0;
                    q.d = h.ulu && rst() < .22 ? 'ulu' : rst() < .6 ? 'kokla' : 'dur';
                    q.t = 0;
                    q.s = q.d === 'dur' ? 1.2 + rst() * 2.5 : q.d === 'ulu' ? 4.2 : 2.6 + rst() * 3;
                    if (q.d === 'ulu' && o.ses)
                        setTimeout(function () { return acik && duy('kurt', q.x, q.y); }, 700);
                }
            }
            else {
                q.t += dt;
                if (q.t >= q.s) {
                    if (q.don) {
                        q.yon = -q.yon;
                        q.don = 0;
                    }
                    q.d = 'yur';
                    q.z = 4 + rst() * 9;
                    q.f = 0;
                }
            }
            if (q.v > 0) {
                var yol = h.v * q.v * dt;
                q.u += yol * mp * h.b * q.yon;
                q.f += yol / h.ad * 16;
                var ucta = q.yon > 0 ? q.u > q.top - 12 : q.u < 12;
                if (ucta && !q.don) {
                    q.don = 1;
                    q.z = 0;
                }
                q.u = Math.max(0, Math.min(q.top, q.u));
            }
            if (q.d === 'yur' || q.d === 'yavas')
                return Math.floor(q.f) % 16;
            if (q.d === 'dur')
                return 16 + (q.t > .4 && q.t < q.s - .4 ? 1 : 0);
            var g_ = .9, e = Math.min(1, q.t / g_, (q.s - q.t) / g_), k = Math.max(0, Math.min(7, Math.round(e * 7)));
            return (q.d === 'ulu' ? 24 : 16) + (k === 7 && q.d === 'kokla' && Math.floor(q.t * 2.6) % 2 ? 6 : k);
        }
        var lek = function (r, x, y, w, h, a) { hx.globalAlpha = a; hx.drawImage(r, x - w / 2, y - h / 2, w, h); hx.globalAlpha = 1; kirli.push([x - w / 2, y - h / 2, w, h]); };
        function yarasa(b, t) { var k = Math.sin(t * 17 + b.a * 3) * .75, x = b.x + Math.cos(b.a) * b.r, y = b.y + Math.sin(b.a * 1.7) * b.r * .35, s = b.b / 20; hx.fillStyle = '#05070C'; hx.beginPath(); hx.moveTo(x, y - 3 * s); [1, -1].forEach(function (q) { hx.moveTo(x, y - 3 * s); hx.quadraticCurveTo(x + q * 8 * s, y - (6 + 14 * k) * s, x + q * 20 * s, y - 16 * k * s); hx.quadraticCurveTo(x + q * 12 * s, y + (1 - 4 * k) * s, x + q * 9 * s, y + (5 - 5 * k) * s); hx.quadraticCurveTo(x + q * 5 * s, y + 1 * s, x, y + 6 * s); hx.closePath(); }); hx.fill(); kirli.push([x - 24 * s, y - 24 * s, 48 * s, 48 * s]); }
        var duy = function (a, x, y, gc_) { var q = SES[a]; if (o.ses && q)
            o.ses(q[0] + (1 + Math.floor(rst() * q[1])), Math.max(-.85, Math.min(.85, x / W * 2 - 1)), q[2] * (gc_ || Math.min(1, .45 + mpx(y) / 50))); };
        function golge(x, y, h, e) { hx.beginPath(); hx.ellipse(x, y - h * .74, h * .13, h * .165, 0, 0, 7); hx.fill(); hx.beginPath(); hx.moveTo(x - h * .3 - e, y + h * .1); hx.quadraticCurveTo(x - h * .31, y - h * .5, x, y - h * .58); hx.quadraticCurveTo(x + h * .31, y - h * .5, x + h * .3 + e, y + h * .1); hx.closePath(); hx.fill(); }
        function oturan(x, y, h, yon, bas, kol) {
            hx.save();
            hx.translate(x, y);
            hx.scale(yon * h, h);
            hx.beginPath();
            hx.moveTo(-.34, .1);
            hx.quadraticCurveTo(-.38, -.32, -.2, -.47);
            hx.quadraticCurveTo(-.1, -.53, -.07, -.58);
            hx.quadraticCurveTo(-.16, -.66, -.13, -.79);
            hx.quadraticCurveTo(-.06, -.9, .05, -.86);
            hx.quadraticCurveTo(.11, -.82, .11, -.75);
            hx.lineTo(.155, -.695);
            hx.lineTo(.11, -.675);
            hx.lineTo(.11, -.61);
            hx.quadraticCurveTo(.08, -.57, .02, -.565);
            hx.quadraticCurveTo(.1, -.5, .13, -.38);
            hx.lineTo(.34, -.24 - kol);
            hx.lineTo(.44, -.25 - kol * 1.3);
            hx.lineTo(.44, -.19 - kol);
            hx.lineTo(.18, -.13);
            hx.quadraticCurveTo(.2, 0, .24, .1);
            hx.closePath();
            hx.fill();
            hx.beginPath();
            if (bas) {
                hx.moveTo(-.15, -.77);
                hx.quadraticCurveTo(-.15, -.95, .02, -.93);
                hx.quadraticCurveTo(.12, -.9, .12, -.81);
                hx.lineTo(.22, -.775);
                hx.lineTo(.1, -.765);
            }
            else {
                hx.moveTo(-.1, -.5);
                hx.quadraticCurveTo(-.22, -.62, -.16, -.82);
                hx.quadraticCurveTo(-.05, -.96, .07, -.87);
                hx.lineTo(.05, -.78);
                hx.lineTo(0, -.55);
            }
            hx.closePath();
            hx.fill();
            hx.restore();
        }
        function gecePerde(dt, t) {
            var I = durum.isik, C = [];
            I.forEach(function (v, i) { if (v && Y[i])
                C.push(i); });
            C.forEach(function (i, j) { if (az && j % 2)
                return; var p = Y[i].p[0], k = Math.sin(t * (2.3 + i * .31) + i) * Math.sin(t * (5.1 + i * .17)) + Math.sin(t * 13 + i * 2) * .25; if (k > .12)
                lek(ND.i, p[0] + p[2] / 2, p[1] + p[3] / 2, p[2] * 3.4, p[3] * 3, Math.min(.34, k * .4));
            else if (k < -.35) {
                hx.fillStyle = 'rgba(20,10,4,' + Math.min(.26, -k * .26) + ')';
                hx.fillRect(p[0], p[1], p[2], p[3]);
                kirli.push(p);
            } });
            perT -= dt;
            if (perT <= 0 && C.length && per.length < 3) {
                perT = 1.6 + rst() * 3.2;
                var i = C[Math.floor(rst() * C.length)], p = Y[i].p[Math.floor(rst() * Math.min(3, Y[i].p.length))];
                if (p[2] > 9)
                    per.push({ p: p, u: 0, h: .32 + rst() * .25, y: rst() < .5 ? 1 : -1, d: rst() < .3 ? 1 : 0 });
            }
            per = per.filter(function (q) { q.u += q.h * dt * (q.d && q.u > .45 && q.u < .55 ? .12 : 1); if (q.u > 1)
                return false; var p = q.p; hx.save(); hx.beginPath(); hx.rect(p[0], p[1], p[2], p[3]); hx.clip(); hx.fillStyle = 'rgba(8,4,2,.78)'; var w = p[2] * 1.7, x = p[0] + p[2] / 2 + (q.u - .5) * w * q.y; golge(x, p[1] + p[3] * 1.25, p[3] * 1.18, 0); hx.restore(); kirli.push([p[0] - 1, p[1] - 1, p[2] + 2, p[3] + 2]); return true; });
            if (durum.kahve) {
                KH.p.forEach(function (p, i) { var k = .5 + .5 * Math.sin(t * (3.1 + i) + i); lek(ND.i, p[0] + p[2] / 2, p[1] + p[3] / 2, p[2] * 2.2, p[3] * 2.4, .1 + k * .1); });
                if (durum.iki) {
                    var p = KH.p[0];
                    hx.save();
                    hx.beginPath();
                    KH.pg[0].forEach(function (n, i) { return i ? hx.lineTo(n[0], n[1]) : hx.moveTo(n[0], n[1]); });
                    hx.clip();
                    hx.fillStyle = 'rgba(10,5,2,.86)';
                    var n = Math.sin(t * .9) * 1.6, m = Math.max(0, Math.sin(t * .55)) * 3;
                    var hb = p[3] * .74;
                    oturan(p[0] + p[2] * .2 + n * .5, p[1] + p[3] * .99, hb, 1, 1, Math.max(0, Math.sin(t * .7)) * .12);
                    oturan(p[0] + p[2] * .82 - m * .5, p[1] + p[3] * .9, hb, -1, 0, Math.max(0, Math.sin(t * .7 + 2.4)) * .12);
                    hx.restore();
                    kirli.push([p[0] - 1, p[1] - 1, p[2] + 2, p[3] + 2]);
                }
            }
        }
        function iz(l, gec) { izl = l ? { l: l.map(function (q) { return (__assign({}, q)); }), t0: Date.now() - gec } : null; basla(); }
        function yuru(x, y, m, ters, f, z, sf, v) { var k = Math.floor(z / 120) % 8, n = FN[v]; if (f) {
            var fx = x + (ters ? -1 : 1) * m * n[0], fy = y - m * n[1];
            lek(ND.i, fx, fy, m * 5.2, m * 4.4, sf * (.5 + .12 * Math.sin(z / 90)));
            ciz('f' + v, k, x, y, m, ters, .5 * sf, sf);
            lek(ND.k, fx, fy, m * .7, m * .7, sf);
        }
        else {
            lek(ND.s, x, y - m * .8, m * 4, m * 3.6, sf * .34);
            ciz('k' + v, k, x, y, m, ters, .6 * sf, sf);
        } }
        function gecIz() {
            var z = Date.now() - izl.t0, kb = (o.hafif ? 58 : 42) / 1.75, al = function (ad, x, g_) { if (o.ses)
                o.ses(ad, x / W * 2 - 1, g_); }, yumus = function (a) { return a * a * (3 - 2 * a); };
            izl.l.forEach(function (q, qi) {
                var u = (z - q.t) / q.s, vr = q.v === undefined ? qi % 6 : q.v;
                if (u < 0 || u > 1)
                    return;
                if (q.y === 'm') {
                    if (!q.sg) {
                        q.sg = 1;
                        al('adim', MZ[0][0], .6);
                    }
                    var b_1 = boyl(MZ), w_1 = u < .36 ? yumus(u / .36) * .5 : u < .7 ? .5 : .5 + yumus((u - .7) / .3) * .5, p_1 = yer(MZ, w_1 * b_1), sf_1 = Math.min(1, u * 7) * Math.min(1, (1 - u) * 6), m = Math.max(kb, mpx(p_1[1])), dur_ = u >= .36 && u < .7;
                    if (dur_ && !q.sk) {
                        q.sk = 1;
                        al('adim', p_1[0], .8);
                    }
                    yuru(p_1[0], p_1[1] + (dur_ ? Math.abs(Math.sin(z / 230)) * m * .16 : 0), m * (dur_ ? .92 : 1), false, 0, dur_ ? 0 : z, sf_1, vr);
                    return;
                }
                var P = Y[q.e].g, b = boyl(P), k = P[0], s = Math.max(kb, mpx(k[1])), bh = s * 1.95;
                if (q.y === 'b') {
                    if (!q.sg) {
                        q.sg = 1;
                        al('adim', k[0], .6);
                    }
                    var w_2 = u < .3 ? 1 - yumus(u / .3) * .62 : u < .74 ? .38 : .38 + yumus((u - .74) / .26) * .62, p_2 = yer(P, w_2 * b), sf_2 = Math.min(1, u * 8) * Math.min(1, (1 - u) * 8), dur_ = u >= .3 && u < .74, don = u >= .74;
                    yuru(p_2[0], p_2[1], Math.max(kb, mpx(p_2[1])), dur_ ? Math.floor(z / 1100) % 2 === 0 : (p_2[2] < 0) === don, q.f, dur_ ? 0 : z, sf_2, vr);
                    return;
                }
                var c = q.y === 'c';
                if (!q.sg) {
                    q.sg = 1;
                    if (c)
                        al('gicir' + (1 + q.e % 2), k[0], .8);
                    al('adim', k[0], .55);
                }
                if (!c && u > .78 && !q.sk) {
                    q.sk = 1;
                    al('gicir' + (1 + q.e % 2), k[0], .8);
                }
                var ka = c ? u < .26 ? Math.sin(u / .26 * Math.PI) : 0 : u > .76 ? Math.sin((u - .76) / .24 * Math.PI) : 0;
                if (ka > 0) {
                    lek(ND.i, k[0], k[1] - bh * .4, bh * 3.4, bh * 2.6, .55 * ka);
                    lek(ND.i, k[0], k[1] - bh * .42, bh * 1.1, bh * 1.7, .8 * ka);
                    lek(ND.k, k[0], k[1] - bh * .44, bh * .4, bh * 1.15, .5 * ka);
                    lek(ND.i, k[0], k[1] + bh * .04, bh * 2.2, bh * .5, .6 * ka);
                }
                var w, bk = 0;
                if (c) {
                    var v = Math.max(0, (u - .12) / .88);
                    if (q.f)
                        w = v;
                    else {
                        w = v < .38 ? v / .38 * .45 : v < .58 ? .45 : .45 + (v - .58) / .42 * .55;
                        bk = v >= .42 && v < .55 ? 1 : 0;
                    }
                }
                else {
                    var v = Math.min(1, u / .92);
                    w = v < .62 ? v / .62 * .82 : v < .8 ? .82 : .82 + (v - .8) / .2 * .18;
                }
                var dr = c ? !q.f && w === .45 : w === .82, p = yer(P, c ? w * b : (1 - w) * b), sf = c ? Math.min(1, w * 9) * Math.min(1, (1 - w) * 2.6) : Math.min(1, w * 2.6) * Math.min(1, (1 - w) * 9);
                if (sf <= .01)
                    return;
                yuru(p[0], p[1], Math.max(kb, mpx(p[1])), ((c ? p[2] : -p[2]) < 0) !== !!bk, q.f, dr ? 0 : z, sf, vr);
            });
        }
        function kare(z) {
            rf = 0;
            if (!acik || dur)
                return;
            rf = requestAnimationFrame(kare);
            if (z - son < 48 || hazir < tum.length || document.visibilityState !== 'visible')
                return;
            var b0 = Date.now(), dt = Math.min(.12, (z - son) / 1000), t = z / 1000, G = mode === 'g';
            son = z;
            var s = hc.width / W;
            hx.setTransform(s, 0, 0, s, 0, 0);
            kirli.forEach(function (k) { return hx.clearRect(k[0] - 2, k[1] - 2, k[2] + 4, k[3] + 4); });
            kirli = [];
            DM.forEach(function (d) { d.u += d.h * dt; if (d.u > 1)
                d.u -= 1; var c = Y[d.i].c, m = Math.max(.85, mpx(c[1]) / 22), u = d.u, x = c[0] + (u * u * 78 + Math.sin(t * .7 + d.s + u * 4) * 7 * u) * m, y = c[1] - 2 - u * 108 * m, r = (11 + u * 44) * m; lek(G ? ND.n : ND.g, x, y, r, r, Math.min(1, u * 2.4) * (1 - u) * .95); });
            DERE.forEach(function (q, i) { for (var j = 0; j < (az ? 1 : 3); j++) {
                var f = t * (.5 + j * .13) + i * 1.7 + j * 2.3, n = Math.floor(f), a = Math.sin((f - n) * Math.PI), r = Math.abs(Math.sin(n * 12.9898 + i * 78.233 + j * 37.7) * 43758.5453) % 1, r2 = Math.abs(Math.sin(n * 39.346 + i * 11.13 + j * 7.7) * 24634.63) % 1, x = q[0] + (r - .5) * q[2] * 1.5, y = q[1] + (r2 - .5) * 30, w = 10 + q[2] * .5;
                lek(ND.s, x, y, w, 4.5, a * (G ? .5 : .6));
            } });
            if (G)
                gecePerde(dt, t);
            var C = [];
            L.forEach(function (q) { var d = HY[q.a]; if (H2[q.a]) {
                var p0 = yer(q.P, q.u);
                q.k = hayvan(q, dt, mpx(p0[1]));
            }
            else if (q.bek > 0) {
                q.bek -= dt;
                if (q.bek <= 0 && q.don) {
                    q.yon = -q.yon;
                    q.don = 0;
                }
            }
            else {
                var p0 = yer(q.P, q.u), m = mpx(p0[1]) / 30;
                q.u += q.h * m * dt * q.yon;
                q.f += d[2] * dt;
                if (q.u <= 0 || q.u >= q.top) {
                    q.u = Math.max(0, Math.min(q.top, q.u));
                    q.bek = 1.5 + rst() * 5;
                    q.don = 1;
                }
                else if (rst() < dt * .07)
                    q.bek = 1 + rst() * 4;
            } var p = yer(q.P, q.u); q.x = p[0]; q.y = p[1]; C.push([p[1], q, p]); });
            C.sort(function (a, b) { return a[0] - b[0]; });
            C.forEach(function (c) { var q = c[1], p = c[2]; if (H2[q.a])
                ciz2(q.a, q.k, p[0], p[1], mpx(p[1]), (p[2] * q.yon) < 0, G ? .62 : .5);
            else
                ciz(q.a, q.bek > 0 ? 0 : Math.floor(q.f) % 8, p[0], p[1], mpx(p[1]), (p[2] * q.yon) < 0, G ? .38 : .28); });
            yar.forEach(function (b) { b.a += b.h * dt; yarasa(b, t); });
            yap.forEach(function (q) { q.y += q.h * dt; q.x += (Math.sin(t * 1.3 + q.a) * 14 + 9) * dt; if (q.y > q.d) {
                q.y = 420 + rst() * 150;
                q.x = 820 + rst() * 320;
            } var k = Math.abs(Math.sin(t * 2.4 + q.a)); hx.fillStyle = 'rgba(120,98,44,.85)'; hx.beginPath(); hx.ellipse(q.x, q.y, 3.6, .8 + 1.9 * k, t + q.a, 0, 7); hx.fill(); kirli.push([q.x - 5, q.y - 5, 10, 10]); });
            if (!kus && rst() < dt * .09) {
                var y = rst() < .5 ? 1 : -1;
                kus = { a: G ? 'baykus' : 'leylek', x: y > 0 ? -80 : W + 80, y: G ? 380 + rst() * 260 : 120 + rst() * 160, yon: y, h: 120 + rst() * 50, f: 0 };
            }
            if (kus) {
                kus.x += kus.yon * kus.h * dt;
                kus.f += HY[kus.a][2] * dt;
                var n = Math.floor(kus.f) % 14;
                ciz(kus.a, kus.a === 'leylek' ? n < 8 ? n : 14 - n : n % 8, kus.x, kus.y + Math.sin(t * 1.3) * 12, 28, kus.yon < 0);
                if (kus.x < -120 || kus.x > W + 120)
                    kus = null;
            }
            if (krg >= 0) {
                krgT += dt;
                var c = Y[krg].c;
                for (var i = 0; i < 5; i++) {
                    var a = krgT * (.9 + i * .09) + i * 1.3, x = c[0] + Math.cos(a) * (70 + i * 16), y = c[1] - 26 + Math.sin(a) * 20 - i * 5;
                    ciz('karga', Math.floor(krgT * 15 + i * 3) % 8, x, y, 30, Math.sin(a) > 0);
                }
            }
            if (izl)
                gecIz();
            if (o.ses && (sesT -= dt) <= 0) {
                sesT = G ? 5 + rst() * 8 : 3.5 + rst() * 6;
                if (krg >= 0)
                    duy('karga', Y[krg].c[0], 800);
                else {
                    var B = L.filter(function (q) { return SES[q.a]; }).map(function (q) { return [q.a, q.x, q.y]; });
                    if (kus)
                        B.push([kus.a, kus.x, 800], [kus.a, kus.x, 800]);
                    var q = B[Math.floor(rst() * B.length)];
                    if (q)
                        duy(q[0], q[1], q[2]);
                }
            }
            yuk += Date.now() - b0;
            if (++yukN === 50) {
                if (!az && yuk / yukN > 24) {
                    az = 1;
                    duman0();
                    yap.length = Math.min(yap.length, 4);
                }
                yuk = yukN = 0;
            }
        }
        function basla() { if (!rf && acik && !dur)
            rf = requestAnimationFrame(kare); }
        function kamera() { var kw = kutu.clientWidth, kh = kutu.clientHeight, h = en * H / W; if (o.kaydir || !kw)
            return; var z = kam.z, w2 = en * z, h2 = h * z, x = Math.min(0, Math.max(kw - w2, kw / 2 - kam.x * ol * z)), y = Math.min(0, Math.max(kh - h2, kh * (kam.o || .5) - kam.y * ol * z)); D.style.webkitTransform = D.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + z + ')'; }
        function bak(n, z, ort) { var p = typeof n === 'number' ? Y[n] : null; kam = p ? { x: p.c[0], y: (p.c[1] + p.t[1]) / 2, z: z || 2, o: ort } : n ? { x: n[0], y: n[1], z: z || 1.5, o: ort } : { x: W / 2, y: H / 2, z: 1 }; if (o.kaydir) {
            var x = kam.x * ol * yk - kutu.clientWidth / 2, y = kam.y * ol * yk - kutu.clientHeight / 2;
            try {
                kutu.scrollTo({ left: x, top: y, behavior: 'smooth' });
            }
            catch (e) {
                kutu.scrollLeft = x;
                kutu.scrollTop = y;
            }
        }
        else
            kamera(); }
        var eH = '';
        function etiket(E) { var h = E.map(function (e) { var p = Y[e.i]; return '<div class="kyA ' + (e.s || '') + '" data-ev="' + e.i + '" style="left:' + (p.c[0] / W * 100).toFixed(2) + '%;top:' + (p.c[1] / H * 100).toFixed(2) + '%">' + e.h + '</div>'; }).join(''); if (h !== eH) {
            eH = h;
            et.innerHTML = h;
        } }
        var wH = '';
        var wy = bul('.kyW'), N1 = function (x) { return Math.round(x * 10) / 10; };
        function isaret(d) {
            d = d || {};
            var H_ = [], bo = (o.hafif ? 1.5 : 1), kapi = function (e) { return Y[e].g[0]; }, cat = function (e) { return [Y[e].c[0], Y[e].c[1] + 8]; }, mt = function (y) { return Math.max(o.hafif ? 46 : 40, mpx(y) * 1.2); };
            (d.perde || []).forEach(function (e) { if (!Y[e])
                return; var p = Y[e].p[0], k = Math.max(1, 26 / p[2]), x = p[0] + p[2] / 2, y = p[1] + p[3] / 2, w = p[2] * k, h = p[3] * k; H_.push('<g class="kyPr"><rect x="' + N1(x - w / 2) + '" y="' + N1(y - h / 2) + '" width="' + N1(w) + '" height="' + N1(h) + '" fill="#FFD27A" stroke="#FFF0C4" stroke-width="2"/><path d="M' + N1(x - w * .3) + ' ' + N1(y + h / 2) + 'q' + N1(w * .05) + ' ' + N1(-h * .4) + ' ' + N1(w * .2) + ' ' + N1(-h * .46) + 'a' + N1(w * .17) + ' ' + N1(h * .2) + ' 0 1 1 ' + N1(w * .2) + ' 0q' + N1(w * .15) + ' ' + N1(h * .06) + ' ' + N1(w * .2) + ' ' + N1(h * .46) + 'z" fill="#1A0F06"/></g>'); });
            (d.halka || []).forEach(function (e, i) { if (!Y[e])
                return; var k = kapi(e), m = mt(k[1]), y = k[1] - m * .55; H_.push('<g transform="translate(' + N1(k[0]) + ',' + N1(y) + ')"><circle r="' + N1(m * .42) + '" fill="rgba(255,190,96,.34)"/>' + [0, 1, 2].map(function (j) { return '<circle class="kyHl h' + j + ' b' + i % 3 + '" r="' + N1(m * 1.5) + '" fill="none" stroke="#FFC877" stroke-width="' + N1(3.4 * bo) + '"/>'; }).join('') + '<path d="M' + N1(-m * .2) + ' ' + N1(m * .5) + 'v' + N1(-m * .95) + 'h' + N1(m * .4) + 'v' + N1(m * .95) + 'z" fill="#2A1608" stroke="#FFD898" stroke-width="2"/></g>'); });
            (d.isr || []).forEach(function (q) {
                var e = q[0], t = q[1];
                if (!Y[e])
                    return;
                var P = Y[e].g, k = P[0], m = mt(k[1]);
                if (t === 'ayak' || t === 'ters') {
                    var T_ = t === 'ters', a = Math.atan2(k[1] - P[1][1], k[0] - P[1][0]), b = Math.min(boyl(P), m * 3.4), n = 6, ren = T_ ? '#8E1F12' : '#2B1A0D';
                    var s = '';
                    for (var i = 0; i < n; i++) {
                        var u = yer(P, b * (i + .4) / n), sg = i % 2 ? 1 : -1, sz = m * .25, x = u[0] - Math.sin(a) * sg * sz * 1.1, y = u[1] + Math.cos(a) * sg * sz * .8 + m * .08 - (e ? 0 : 12), an = a * 180 / Math.PI + 90 + (T_ ? 180 : 0);
                        s += '<g transform="translate(' + N1(x) + ',' + N1(y) + ') rotate(' + N1(an) + ') scale(' + N1(sz / 10 * 10) / 10 + ')"><path d="M0-11c4 0 5.500 4 5 8s-2 6-2 9 0 6-3 6-3-3-3-6-1.500-5-2-9 1-8 5-8z" fill="' + ren + '" stroke="' + (T_ ? '#FFC2A8' : '#F2E3C2') + '" stroke-width="1.600"/></g>';
                    }
                    H_.push('<g class="' + (T_ ? 'kyTi' : 'kyAi') + '">' + s + '</g>');
                }
                if (t === 'kapi')
                    H_.push('<g transform="translate(' + N1(k[0]) + ',' + N1(k[1]) + ')"><path d="M' + N1(-m * .34) + ' 0V' + N1(-m * 1.15) + 'H' + N1(m * .3) + 'V0z" fill="#070403" stroke="#F2D9A0" stroke-width="2.500"/><path d="M' + N1(m * .3) + ' 0V' + N1(-m * 1.15) + 'L' + N1(m * .78) + ' ' + N1(-m * 1.02) + 'V' + N1(m * .16) + 'z" fill="#6B4322" stroke="#F2D9A0" stroke-width="2.500"/></g>');
                if (t === 'fener') {
                    var f = P[1];
                    H_.push('<g transform="translate(' + N1(f[0]) + ',' + N1(f[1]) + ') rotate(74) scale(' + N1(m / 30) + ')"><circle r="17" fill="rgba(255,176,80,.25)"/><path d="M-6-9h12v3h-12zM-7 9h14v3h-14z" fill="#3A2817" stroke="#F2D9A0" stroke-width="1.200"/><path d="M-5-6h10l1 15h-12z" fill="#C99A52" stroke="#F2D9A0" stroke-width="1.200"/><path d="M-5-9c0-9 10-9 10 0" fill="none" stroke="#F2D9A0" stroke-width="1.800"/></g>');
                }
            });
            var egri = function (a, b, kv) { var dx = b[0] - a[0], dy = b[1] - a[1], u = Math.hypot(dx, dy) || 1; return [(a[0] + b[0]) / 2 - dy / u * u * kv, (a[1] + b[1]) / 2 + dx / u * u * kv - u * .08]; }, KL = { git: '#4FC0B0', gel: '#4FC0B0', gor: '#F0B44C' };
            (d.ok || []).forEach(function (q) { if (!Y[q[0]] || !Y[q[1]] || q[0] === q[1])
                return; var ge = q[2] === 'gel', a = cat(ge ? q[1] : q[0]), b = cat(ge ? q[0] : q[1]), m = egri(a, b, .16), c = KL[q[2]] || KL.gor, an = Math.atan2(b[1] - m[1], b[0] - m[0]), L_ = 26 * bo, e = [b[0] - Math.cos(an) * L_ * .7, b[1] - Math.sin(an) * L_ * .7], yol = 'M' + N1(a[0]) + ' ' + N1(a[1]) + 'Q' + N1(m[0]) + ' ' + N1(m[1]) + ' ' + N1(e[0]) + ' ' + N1(e[1]), w = 6 * bo; H_.push('<path d="' + yol + '" fill="none" stroke="rgba(20,12,6,.75)" stroke-width="' + (w + 5) + '" stroke-linecap="round"/><path class="' + (q[2] === 'gor' ? '' : 'kyOk') + '" d="' + yol + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (q[2] === 'gor' ? ' stroke-dasharray="' + 2 * bo + ' ' + 14 * bo + '"' : '') + '/><path transform="translate(' + N1(b[0]) + ',' + N1(b[1]) + ') rotate(' + N1(an * 180 / Math.PI) + ')" d="M2 0L' + -L_ + ' ' + -L_ * .5 + 'L' + -L_ * .72 + ' 0L' + -L_ + ' ' + L_ * .5 + 'z" fill="' + c + '" stroke="rgba(20,12,6,.8)" stroke-width="2.500"/>'); });
            var ip = function (q, s) { if (!Y[q[0]] || !Y[q[1]] || q[0] === q[1])
                return; var a = cat(q[0]), b = cat(q[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 74 + Math.hypot(a[0] - b[0], a[1] - b[1]) * .07], yol = 'M' + a.map(N1).join(' ') + 'Q' + m.map(N1).join(' ') + ' ' + b.map(N1).join(' '), w = 7 * bo; H_.push('<g class="' + s + '"><path d="' + yol + '" fill="none" stroke="rgba(24,4,2,.8)" stroke-width="' + (w + 6) + '" stroke-linecap="round"/><path d="' + yol + '" fill="none" stroke="#E2361F" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + yol + '" fill="none" stroke="#FFA08C" stroke-width="' + w * .3 + '" stroke-dasharray="5 9"/>' + [a, b].map(function (c) { return '<circle cx="' + N1(c[0]) + '" cy="' + N1(c[1]) + '" r="' + w * 1.7 + '" fill="#E2361F" stroke="#FFE3D6" stroke-width="3"/>'; }).join('') + '</g>'); };
            (d.ip || []).forEach(function (q) { return ip(q, 'kyIp'); });
            if (d.yuz)
                ip(d.yuz, 'kyIp yz');
            (d.kuyu || []).forEach(function (q, i) { var x = 1016 + i * 150, y = 842; [q[0], q[1]].forEach(function (e) { if (Y[e]) {
                var a = cat(e);
                H_.push('<path d="M' + N1(a[0]) + ' ' + N1(a[1]) + 'L' + x + ' ' + y + '" stroke="#CFE0EE" stroke-width="' + 3.5 * bo + '" stroke-dasharray="' + 3 * bo + ' ' + 12 * bo + '" stroke-linecap="round" fill="none"/>');
            } }); H_.push('<g transform="translate(' + x + ',' + y + ') scale(' + 1.5 * bo + ')"><ellipse cy="14" rx="30" ry="8" fill="rgba(0,0,0,.45)"/><path d="M-22-8v20c0 8 44 8 44 0v-20z" fill="#7C7468" stroke="#E9E0CC" stroke-width="2"/><ellipse cy="-8" rx="22" ry="7" fill="#0D1418" stroke="#E9E0CC" stroke-width="2"/><path d="M-18-9v-28M18-9v-28M0-36v20" fill="none" stroke="#E9E0CC" stroke-width="4"/><path d="M-27-35L0-52l27 17z" fill="#6B4322" stroke="#E9E0CC" stroke-width="2"/><path d="M-4-17h8l-1 8h-6z" fill="#8A6B45" stroke="#E9E0CC"/></g>'); });
            if (d.ko !== undefined && d.ko >= 0 && Y[d.ko]) {
                var p = Y[d.ko].p[0], x = p[0] + p[2] / 2, y = p[1] + p[3] / 2, m = mt(y) * .8;
                H_.push('<g class="kyKo" transform="translate(' + N1(x) + ',' + N1(y) + ')"><circle r="' + N1(m * 1.3) + '" fill="rgba(255,206,120,.3)"/><circle r="' + N1(m * .7) + '" fill="rgba(255,226,160,.5)"/></g>');
            }
            var h = H_.length ? '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" width="100%" height="100%">' + H_.join('') + '</svg>' : '';
            if (h !== wH) {
                wH = h;
                wy.innerHTML = h;
            }
        }
        if (o.en)
            boyut();
        return { ver: ver, bak: bak, isaret: isaret, etiket: etiket, boyut: boyut, iz: iz, yakin: function (k) { return yakin(yk * k); }, kat: function () { return yk; }, karga: function (i) { krg = i === undefined || i === null ? -1 : i; }, kapat: function () { acik = false; cancelAnimationFrame(rf); kutu.innerHTML = ''; }, durdur: function (d) { dur = d; if (!d)
                basla();
            else {
                cancelAnimationFrame(rf);
                rf = 0;
            } }, kutu: kutu };
    }
    g.KOY_SAHNE = { kur: kur, W: W, H: H };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
(function (g) {
    'use strict';
    var D = g.KOY_SOZ;
    function kur(o) {
        var BF = {}, sonK = [], V = '?v=' + (o.v || 1);
        var ana = null, yat = null, acik = true, hedef = {}, YT = {}, alt_ = null, simdiC = null, is = [], kuy = [], calan = null, son = 0;
        var cik = function () { return acik ? o.cikis() : null; };
        function dugum() { var ac = cik(); if (!ac)
            return null; if (!ana || ana.context !== ac) {
            ana = ac.createGain();
            ana.gain.value = 1;
            ana.connect(ac.destination);
            yat = ac.createGain();
            yat.gain.value = 1;
            yat.connect(ana);
            YT = {};
        } return ac; }
        function al(k) { if (!BF[k]) {
            var ac_1 = dugum();
            if (!ac_1)
                return Promise.resolve(null);
            BF[k] = fetch(o.kok + k + '.mp3' + V).then(function (r) { if (!r.ok)
                throw new Error(r.status); return r.arrayBuffer(); }).then(function (b) { return new Promise(function (ok, x) { ac_1.decodeAudioData(b, ok, x); }); }).catch(function (e) { delete BF[k]; console.warn('ses', k, e && e.message); return null; });
        } var i = sonK.indexOf(k); if (i >= 0)
            sonK.splice(i, 1); sonK.push(k); while (sonK.length > 70) {
            var e = sonK.shift();
            if (!YT[e])
                delete BF[e];
        } return BF[k]; }
        var yumusat = function (p, v, s, ac) { var t = ac.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + s); };
        function cal(b, guc, yon, hd, t, hiz) { var ac = dugum(), s = ac.createBufferSource(), k = ac.createGain(); s.buffer = b; if (hiz)
            s.playbackRate.value = hiz; k.gain.value = guc; s.connect(k); if (yon && ac.createStereoPanner) {
            var p = ac.createStereoPanner();
            p.pan.value = Math.max(-1, Math.min(1, yon));
            k.connect(p);
            p.connect(hd);
        }
        else
            k.connect(hd); s.start(t || 0); s.k = k; return s; }
        function efekt(ad, yon, guc) { if (!cik())
            return; var t = Date.now(); al('d/' + ad).then(function (b) { if (b && cik() && Date.now() - t < 2500)
            cal(b, guc === undefined ? .7 : guc, yon || 0, yat); }); }
        function ortam(h) { hedef = h || {}; tik(); }
        function tik() {
            var ac = dugum();
            if (!ac)
                return;
            var _loop_1 = function (k) {
                if (hedef[k] > 0 && !YT[k]) {
                    var q_1 = YT[k] = { v: 0, g: null };
                    al('d/' + k).then(function (b) { if (!b || YT[k] !== q_1 || !cik()) {
                        if (YT[k] === q_1)
                            delete YT[k];
                        return;
                    } var s = ac.createBufferSource(); q_1.g = ac.createGain(); q_1.g.gain.value = 0; s.buffer = b; s.loop = true; s.loopStart = .5; s.loopEnd = b.duration - .55; s.connect(q_1.g); q_1.g.connect(yat); s.start(0, .5 + Math.random() * 20); q_1.s = s; });
                }
            };
            for (var k in hedef) {
                _loop_1(k);
            }
            for (var k in YT) {
                var q = YT[k], v = hedef[k] || 0;
                if (q.g && q.v !== v) {
                    q.v = v;
                    q.z = Date.now();
                    yumusat(q.g.gain, v, 2.6, ac);
                }
                if (q.g && !v && Date.now() - q.z > 3200) {
                    try {
                        q.s.stop();
                    }
                    catch (e) {
                        void e;
                    }
                    delete YT[k];
                }
            }
        }
        function alt(ad, guc) {
            var ac = dugum(), L = ad ? [].concat(ad) : [], ky = L.join();
            if (alt_ && ky && alt_.ky === ky) {
                alt_.g = guc || .5;
                if (alt_.s && ac)
                    yumusat(alt_.s.k.gain, alt_.g, 1.6, ac);
                return;
            }
            if (alt_) {
                var e = alt_;
                alt_ = null;
                clearTimeout(e.t);
                if (e.s && ac) {
                    yumusat(e.s.k.gain, 0, 2.4, ac);
                    try {
                        e.s.stop(ac.currentTime + 2.6);
                    }
                    catch (x) {
                        void x;
                    }
                }
            }
            if (!ky || !ac)
                return;
            var q = alt_ = { ky: ky, g: guc || .5 }, oku = function (n) { al('d/' + L[n % L.length]).then(function (b) { if (!b || alt_ !== q || !cik())
                return; q.s = cal(b, 0, 0, ana); yumusat(q.s.k.gain, q.g, 1.6, dugum()); if (L.length > 1)
                q.t = setTimeout(function () { if (alt_ === q)
                    oku(n + 1); }, b.duration * 1000 + 5000); }); };
            oku(0);
        }
        function dosya(L) { var C = []; L.forEach(function (q) { if (typeof q === 'string')
            C.push(['a/' + q, 1, .95]);
        else if (q.n !== undefined) {
            var a = D.adSes(o.ad(q.n));
            if (a)
                C.push(['a/ad/' + a, 1, .95]);
        }
        else if (q.v !== undefined) {
            var s_1 = D.sesi(o.kisi(q.v) || { ad: o.ad(q.v) }, q.v);
            q.L.forEach(function (x) { if (typeof x === 'number') {
                var a = D.adSes(o.ad(x));
                if (a)
                    C.push([s_1[0] + '/ad/' + a, s_1[1], .07]);
            }
            else
                C.push([s_1[0] + '/' + x, s_1[1], .05]); });
        } }); return C; }
        function sustur(hemen) { kuy = []; if (calan) {
            var ac_2 = dugum();
            calan.S.forEach(function (s) { try {
                if (hemen || s.bas > (ac_2 ? ac_2.currentTime : 0))
                    s.stop();
            }
            catch (e) {
                void e;
            } });
            clearTimeout(calan.t);
            calan = null;
        } kis(0); }
        function kis(a) { var ac = dugum(); if (ac && yat)
            yumusat(yat.gain, a ? .34 : 1, a ? .35 : 1.1, ac); }
        function oyna() {
            if (calan || !kuy.length)
                return;
            var q = kuy.shift(), ac = dugum();
            if (!ac) {
                kuy = [];
                return;
            }
            var ben = calan = { S: [], t: 0, oy: q.oy };
            var C = dosya(q.L);
            if (!C.length) {
                calan = null;
                return oyna();
            }
            var t0 = Date.now();
            Promise.all(C.map(function (c) { return al(c[0]); })).then(function (B) { if (calan !== ben)
                return; if (!cik() || Date.now() - t0 > 6000) {
                calan = null;
                return oyna();
            } kis(1); if (o.parca)
                o.parca(q.L); var t = ac.currentTime + .05, e = t; B.forEach(function (b, i) { if (!b)
                return; var s = cal(b, q.oy ? .92 : 1, 0, ana, t, C[i][1]); s.bas = t; ben.S.push(s); e = t + b.duration / C[i][1]; t = Math.max(t + .1, e - C[i][2]); }); son = Date.now() + (e - ac.currentTime) * 1000; ben.t = setTimeout(function () { if (calan === ben) {
                calan = null;
                if (!kuy.length)
                    kis(0);
                oyna();
            } }, Math.max(60, (t - ac.currentTime) * 1000 + 120)); });
        }
        function anlat(L, gec) { is.forEach(clearTimeout); is = []; kuy = []; if (calan && calan.oy)
            sustur(); L.forEach(function (q) { var t = q[0] - (gec || 0); if (t < -1500)
            return; if (cik())
            dosya(q[1]).forEach(function (c) { return al(c[0]); }); is.push(setTimeout(function () { if (!acik)
            return; kuy.push({ L: q[1] }); oyna(); }, Math.max(0, t))); }); }
        function soz(n, L, gece) { if (!L || !L.length || !cik())
            return; if (gece)
            efekt('gicir' + (1 + n % 2), 0, .7); kuy = kuy.filter(function (q, i) { return !q.oy || i >= kuy.length - 1; }); kuy.push({ L: [{ v: n, L: L }], oy: 1 }); oyna(); }
        var zm = setInterval(tik, 900);
        return { efekt: efekt, ortam: ortam, alt: alt, anlat: anlat, soz: soz, sustur: sustur, al: al, konusuyor: function () { return !!calan; }, sonu: function () { return son; }, kapat: function () { sustur(1); alt(null); hedef = {}; for (var k in YT)
                try {
                    YT[k].s && YT[k].s.stop();
                }
                catch (e) {
                    void e;
                } acik = false; clearInterval(zm); is.forEach(clearTimeout); }, _: { YT: function () { return YT; }, kuy: function () { return kuy; } } };
    }
    var DUA = ['dua-e1', 'dua-k1', 'dua-e2', 'dua-k2'], dualar = function (d, S) { var n = ((d.mac || 0) * 3 + S.tur) % 4; return [0, 1, 2, 3].map(function (k) { return DUA[(n + k) % 4]; }); }, ezan = function (n) { return n % 2 ? 'ezan2' : 'ezan'; };
    function hava(d, i) {
        var S = d.S, f = S && S.faz;
        if (d.durum === 'lobi')
            return [{ gece: .7, derin: .5, ates: .5 }];
        if (d.durum !== 'oyun' || !S) {
            var t = d.sonuc && d.durum === 'son' ? d.sonuc.trf : '';
            return t === 'koy' ? [{ gunduz: .8 }, 'ezan', .5] : t === 'yarim' || !t ? [{ gece: .6, derin: .4 }] : [{ gece: .6, derin: .9 }, DUA, .45];
        }
        if (f === 'rol')
            return [{ gece: .7, derin: .55, ates: .4 }];
        if (f === 'gece')
            return [{ gece: 1, derin: .35 }, dualar(d, S), .36];
        if (f === 'yol')
            return [{ gece: .9, derin: .6 }, dualar(d, S), .36];
        if (f === 'yuz')
            return [{ derin: .9, gunduz: .25 }];
        if (f === 'iz')
            return [{ gece: .75, derin: .8 }, dualar(d, S), .36];
        if (f === 'sabah')
            return S.ol.length ? [{ gunduz: .55, derin: .7 }, i >= 0 ? ezan(S.tur + i) : null, .5] : [{ gunduz: .9 }];
        if (f === 'konus')
            return [{ gunduz: .5, derin: .8 }];
        if (f === 'oyla')
            return [{ gunduz: .3, derin: .95 }];
        if (f === 'savun')
            return [{ derin: 1, gunduz: .2 }];
        return [{ derin: 1, gunduz: .15 }, f === 'sonuc' && S.sn && S.sn.sur && i > 0 ? ezan(S.tur + 1) : f === 'karar' || S.sn && S.sn.sur ? ['dua-e1'] : null, .5];
    }
    g.KOY_SES = { kur: kur, hava: hava };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
(function (g) {
    'use strict';
    var X = g.KOY, RL = X.B, KT = g.KOY_SOZ.KT, KILIK = g.KOY_SOZ.KILIK, ISR = { ters: 'Ters ayak izi', kapi: 'Kapısı açık kalmış', fener: 'Feneri düşmüş' }, kac = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); };
    var resim = function (id, s) { var n = RL[id].n; return "<i class=\"ktR ".concat(s || '', "\" style=\"background-position:").concat(n % 4 * 33.333, "% ").concat(Math.floor(n / 4) * 25, "%\"></i>"); };
    function kur(T) {
        var kok = T.sahne, nota = T.nota, gur = T.gur, simdi = T.simdi;
        var D = null, acik = true, tikT = 0, yer = 0, dv = 0, an_ = '', sonSn = -1, kamK = '', havK = '', izK = 0, hik = -1, sonMes = 0, mesT = 0, popT = 0, seslen = -1, sesT = 0, konusan = -1, konT = 0;
        kok.innerHTML = '<div class="ktv"><div id="ktS"></div><div id="ktG"></div><div id="ktB"></div><div id="ktZ"></div><div id="ktP"></div><div id="ktO"></div><div id="ktA"></div><div id="ktM"></div><div id="ktK"></div></div>';
        var V = kok.firstChild, $ = function (s) { return kok.querySelector(s); }, yaz = function (s, h) { var e = $(s); if (e && e.getAttribute('data-h') !== h) {
            e.setAttribute('data-h', h);
            e.innerHTML = h;
            return true;
        } return false; };
        var SE = g.KOY_SES.kur({ kok: 'koy/ses/', v: 5, kisi: function (n) { return D && D.S && D.S.K[n]; }, cikis: function () { return T.sesCikis(); }, ad: function (n) { return D && D.S && D.S.K[n] ? D.S.K[n].ad : ''; }, parca: function (L) { var i = typeof L[0] === 'string' && /^h\d$/.test(L[0]) ? +L[0].slice(1) - 1 : -1; if (D && D.durum === 'lobi' && i !== hik) {
                hik = i;
                koy();
            } } });
        var boyN = function () { return Math.max(g.innerWidth, Math.round(g.innerHeight * 16 / 9)); }, SH = g.KOY_SAHNE.kur($('#ktS'), { kok: '', v: T.DV, en: boyN(), ek: 1, ses: function (a, y, k) { return SE.efekt(a, y, k); } }), boy = function () { return SH.boyut(boyN()); };
        g.addEventListener('resize', boy);
        var SES = {
            can: function () { [110, 138.6, 164.8].forEach(function (f, i) { return nota(i * .03, f * 2, 3.2, .09, 'sine'); }); nota(0, 55, 3.4, .16, 'sine'); }, kotu: function () { nota(0, 82, 2.6, .2, 'sawtooth'); nota(0, 87, 2.6, .12, 'sawtooth'); nota(.1, 41, 2.8, .22, 'sine'); }, oy: function () { gur(0, 2, 380, .06); nota(.02, 147, .3, .14); }, tik: function () { return gur(0, 1.5, 1600, .03, 3); }, karar: function () { nota(0, 73, .5, .22, 'sine'); gur(0, 2.4, 160, .18, .8); nota(.6, 73, .9, .22, 'sine'); gur(.6, 2.4, 160, .2, .8); }, mesaj: function () { return nota(0, 620, .12, .05); }, iyi: function () { return [294, 370, 440, 587].forEach(function (f, i) { return nota(i * .13, f, 1.1, .1); }); }
        }, cal = function (k) { try {
            SES[k]();
        }
        catch (e) {
            void e;
        } };
        var ad = function (n) { return D.S && D.S.K[n] ? kac(D.S.K[n].ad) : ''; }, nok = function (n) { return "<u style=\"background:".concat(X.RENK[n % X.RENK.length], "\"></u>"); }, oyu = function (h) { var S = D.S; var t = 0; for (var n in S.oy || {})
            if (S.oy[n] === h)
                t += S.K[n].mh ? S.agir : 1; return t; };
        function al(v) { if (v.v <= D.v)
            return; var e = D; D = v; yer = v.v; adimlar(v, e); T.bildir(); koy(); tik(); }
        function yerlestir(c) { D = c; yer = c.v; T.bildir(); koy(); tik(); hava(); }
        var sesI = function () { var S = D.S; if (!S || D.durum !== 'oyun')
            return -1; return S.faz === 'sabah' ? sabahAn().i : S.faz === 'sonuc' && suN() ? 1 : 0; };
        function hava() { if (!D || !T.sesCikis())
            return; var S = D.S, k = D.durum + (S ? S.faz + S.tur + '.' + (S.sn ? S.sn.sur : '') + '.' + sesI() : ''); if (k === havK)
            return; var e = havK; havK = k; var h = g.KOY_SES.hava(D, sesI()); SE.ortam(h[0]); SE.alt(h[1] || null, h[2] || .4); if (D.durum === 'lobi' && e.slice(0, 4) !== 'lobi') {
            if (!g.KOY_ANLATILDI) {
                g.KOY_ANLATILDI = 1;
                SE.anlat(g.KOY_SOZ.HIKAYE.map(function (x, i) { return [1500 + i, ['h' + (i + 1)]]; }).concat([[1600, ['lobi1']]]));
            }
            else
                SE.anlat([[1500, ['lobi' + (1 + D.mac % 2)]]]);
        } }
        function tik() {
            var _this = this;
            clearTimeout(tikT);
            if (D.durum !== 'oyun' || !D.uyan)
                return;
            var v = D.v;
            tikT = setTimeout(function () { return __awaiter(_this, void 0, void 0, function () { var c; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, T.iste({ is: 'tik', oyun: 'koy', izle: T.izle() })];
                    case 1:
                        c = _a.sent();
                        if (!acik || D.v !== v)
                            return [2];
                        if (!c || c.hata) {
                            tikT = setTimeout(tik, 2000);
                            return [2];
                        }
                        if (c.ayni) {
                            if (c.v > D.v)
                                return [2, void T.tazele()];
                            if (c.uyan) {
                                D.uyan = Math.max(c.uyan, simdi() + 500);
                                tik();
                            }
                        }
                        else
                            al(c);
                        return [2];
                }
            }); }); }, Math.max(40, D.uyan - simdi() + 450));
        }
        function adimlar(v, e) {
            var e_1, _a;
            var AN = X.anlat(v);
            if (AN.length)
                SE.anlat(AN);
            try {
                for (var _b = __values(v.A || []), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var a = _c.value;
                    if (a.t === 'faz') {
                        var f = a.f;
                        if (f === 'gece') {
                            cal('can');
                            if (v.S.tur % 2 === 0)
                                setTimeout(function () { return acik && SE.efekt('kurt1', .3, .8); }, 6500);
                        }
                        else if (f === 'sabah')
                            SE.efekt('horoz' + (1 + v.S.tur % 3), -.3, .8);
                        else if (f === 'savun' || f === 'yuz')
                            cal('kotu');
                        else if (f === 'yol') {
                            [700, 1150, 1500].forEach(function (t) { return setTimeout(function () { return acik && gur(0, 1.6, 190, .2, 1.2); }, t); });
                        }
                        else if (f === 'karar')
                            cal('karar');
                    }
                    else if (a.t === 'oy')
                        cal('oy');
                    else if (a.t === 'muhur')
                        pop("<b>".concat(kac(v.S.K[a.n].ad), "</b><p>m\u00FChr\u00FCn\u00FC bast\u0131. K\u00F6y\u00FCn muhtar\u0131 o, oyu ").concat(v.S.agir, " say\u0131l\u0131r.</p>"), 4200, 'muhtar');
                    else if (a.t === 'kacti')
                        pop("<b>".concat(kac(v.S.K[a.n].ad), "</b><p>boh\u00E7as\u0131n\u0131 toplay\u0131p k\u00F6yden ka\u00E7t\u0131. Rol\u00FC: ").concat(RL[v.S.K[a.n].rol].ad, ".</p>"), 4200, v.S.K[a.n].rol);
                    else if (a.t === 'hiz')
                        pop("<b>".concat({ y: 'Yavaş', n: 'Normal', h: 'Hızlı' }[a.h], "</b><p>Oyunun h\u0131z\u0131 de\u011Fi\u015Fti</p>"), 2200);
                    else if (a.t === 'bosgec')
                        pop('<b>Bugün kimse kovulmadı</b>', 2600);
                    else if (a.t === 'celis') {
                        cal('kotu');
                        pop(a.a === a.b ? "<b>".concat(kac(v.S.K[a.a].ad), "</b><p>Kendi s\u00F6z\u00FCyle \u00E7eli\u015Fti.</p>") : "<b>".concat(kac(v.S.K[a.a].ad), " ile ").concat(kac(v.S.K[a.b].ad), "</b><p>S\u00F6zleri birbirini tutmuyor. Biri yalan s\u00F6yl\u00FCyor.</p>"), 4200);
                    }
                    else if (a.t === 'yuzS')
                        pop(a.oa === a.ob ? "<b>K\u00F6y karar veremedi</b><p>".concat(kac(v.S.K[a.a].ad), " ").concat(a.oa, " ki\u015Fi, ").concat(kac(v.S.K[a.b].ad), " ").concat(a.ob, " ki\u015Fi.</p>") : "<b>".concat(kac(v.S.K[a.oa > a.ob ? a.a : a.b].ad), "</b><p>K\u00F6y\u00FCn \u00E7o\u011Fu ona inand\u0131: ").concat(Math.max(a.oa, a.ob), " ki\u015Fi.</p>"), 4600);
                    else if (a.t === 'kuyu')
                        SE.efekt('adim', 0, .7);
                    else if (a.t === 'macson')
                        cal(a.trf === 'koy' ? 'iyi' : 'kotu');
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_1) throw e_1.error; }
            }
            var Y = v.S && v.S.Y;
            if (Y && Y.length && Y[Y.length - 1].an > sonMes) {
                var y = Y[Y.length - 1];
                if (e.S) {
                    if (!y.gs) {
                        mesaj(v.S.K[y.i].ad, y.m, y.i);
                        konusan = y.i;
                        clearTimeout(konT);
                        konT = setTimeout(function () { konusan = -1; if (acik)
                            koy(); }, 7500);
                    }
                    v.S.Y.forEach(function (z) { if (z.an > sonMes && z.s && ['konus', 'yuz', 'oyla', 'savun', 'gece'].indexOf(v.S.faz) >= 0)
                        SE.soz(z.i, z.s, z.gs); if (z.an > sonMes && z.gs) {
                        seslen = z.i;
                        clearTimeout(sesT);
                        sesT = setTimeout(function () { seslen = -1; if (acik)
                            koy(); }, 7000);
                    } });
                }
                sonMes = y.an;
            }
        }
        function pop(h, ms, r) { clearTimeout(popT); yaz('#ktK', "<div class=\"ktk\">".concat(r ? resim(r) : '', "<div>").concat(h, "</div></div>")); popT = setTimeout(function () { return yaz('#ktK', ''); }, ms); }
        function mesaj(a, m, i) { clearTimeout(mesT); yaz('#ktM', "<div>".concat(nok(i), "<b>").concat(kac(a), "</b> ").concat(kac(m.length > 110 ? m.slice(0, 108) + '…' : m), "</div>")); cal('mesaj'); mesT = setTimeout(function () { return yaz('#ktM', ''); }, 8500); }
        function sabahAn() { var S = D.S; if (!S || S.faz !== 'sabah')
            return null; var q = X.sabah(S.ol.map(function (n) { return ({ vs: (S.K[n].vs || '').length }); }), S.hk), t = simdi() - S.bas; var j = 0; q.L.forEach(function (x, i) { if (t >= x.t)
            j = i; }); return { i: j - 1, a: j && t - q.L[j].t > q.ac ? 1 : 0 }; }
        var izN = function () { var S = D.S, t = simdi() - S.bas; var j = -1; X.izS(S.iz, S.kv, S.hk).L.forEach(function (q, i) { if (t >= q.t - 900)
            j = i; }); return j; }, suN = function () { var S = D.S, t = simdi() - S.bas, e = X.sah(S.hk); return !S.sn || !S.sn.sur || t < X.SU * e ? 0 : t < X.RO * e ? 1 : 2; };
        var olum = function (n, a) { var k = D.S.K[n]; return "<div class=\"ktol".concat(a ? ' ac' : '', "\"><h1>").concat(kac(k.ad), "</h1><p>").concat(X.NED[k.cik.n][k.cik.c], "</p>").concat(a ? "<div class=\"ktro rl".concat(RL[k.rol].t, "\">").concat(resim(k.rol), "<span>Asl\u0131nda<b>").concat(RL[k.rol].ad, "</b></span></div>").concat(k.vs ? "<blockquote><b>Vasiyeti</b>".concat(kac(k.vs).replace(/\n/g, '<br>'), "</blockquote>") : '') : '', "</div>"); };
        var balon = function (n) { var y = D.S.Y.filter(function (q) { return q.gs && q.i === n && q.g === D.S.tur && simdi() - q.an < 60000; }).pop(); return y ? "<q>".concat(kac(y.m), "</q>") : ''; };
        var bas = function (b, s) { return yaz('#ktB', "<h1>".concat(b, "</h1>").concat(s ? "<p>".concat(s, "</p>") : '')); }, kam = function (k, f) { if (kamK !== k) {
            kamK = k;
            f();
        } };
        function koy() {
            var du = D.durum, S = D.S;
            V.className = 'ktv o-' + du + (S ? ' f-' + S.faz : '') + (S && ['gece', 'rol', 'yol', 'iz'].indexOf(S.faz) >= 0 ? ' gc' : '') + (S && S.faz === 'sabah' && du === 'oyun' && sabahAn().i < 0 ? ' s0' : '');
            if (du !== 'oyun' || !S) {
                yaz('#ktZ', '');
                yaz('#ktP', '');
                yaz('#ktA', '');
                SH.karga(null);
                SH.isaret(null);
                kam('genel', function () { return SH.bak(null); });
                var K_1 = D.kisi, KB = K_1.concat((D.bot || []).map(function (ad) { return ({ ad: ad, bot: 1 }); }));
                if (du === 'lobi') {
                    SH.ver({ gece: 1, tur: 1, isik: KB.map(function () { return 1; }), kahve: 1 });
                    SH.etiket(KB.map(function (k, i) { return ({ i: i, s: k.bot ? 'bt' : '', h: "<b style=\"border-color:".concat(X.RENK[i % X.RENK.length], "\">").concat(kac(k.ad), "</b>") }); }));
                    bas('İzbe Köy', hik < 0 ? "".concat(KB.length, " hane dolu, ").concat(X.cinSay(KB.length), " ki\u015Fi bizden de\u011Fil") : '');
                    yaz('#ktO', hik < 0 ? '' : "<div class=\"kthk\"><p>".concat(g.KOY_SOZ.HIKAYE[hik], "</p></div>"));
                    return;
                }
                var Q_1 = D.sonuc;
                if (du === 'bitti' || !Q_1) {
                    var L = K_1.map(function (k, i) { return i; }).sort(function (a, b) { return K_1[b].g - K_1[a].g; });
                    SH.ver({ gece: 1, tur: 2, isik: K_1.map(function () { return 1; }) });
                    SH.etiket([]);
                    bas('Gecenin sonu');
                    yaz('#ktO', "<div class=\"ktson\"><h1>".concat(L.length ? kac(K_1[L[0]].ad) : '', "</h1><p>gecenin birincisi</p><ol>").concat(L.slice(0, 8).map(function (i) { return "<li><b>".concat(kac(K_1[i].ad), "</b><strong>").concat(K_1[i].g, " oyun</strong></li>"); }).join(''), "</ol></div>"));
                    return;
                }
                var Z = X.KAZ[Q_1.trf];
                SH.ver({ gece: Q_1.trf === 'koy' ? 0 : 1, tur: 2, isik: Q_1.K.map(function (k) { return Q_1.trf === 'koy' ? k.sag : 0; }) });
                SH.etiket([]);
                bas('');
                yaz('#ktO', "<div class=\"ktson z".concat(Q_1.trf, "\"><h1>").concat(Z[0], "</h1><p>").concat(Z[1], "</p><ul class=\"n").concat(Q_1.K.length > 10 ? 3 : Q_1.K.length > 5 ? 2 : 1, "\">").concat(Q_1.K.map(function (k, n) { return [k, n]; }).sort(function (a, b) { return (Q_1.kz.indexOf(b[1]) >= 0) - (Q_1.kz.indexOf(a[1]) >= 0) || RL[a[0].rol].n - RL[b[0].rol].n; }).map(function (q) { return "<li class=\"rl".concat(RL[q[0].rol].t).concat(Q_1.kz.indexOf(q[1]) >= 0 ? ' kz' : '').concat(q[0].sag ? '' : ' ol', "\">").concat(resim(q[0].rol), "<span><b>").concat(kac(q[0].ad), "</b><em>").concat(RL[q[0].rol].ad, "</em></span>").concat(Q_1.kz.indexOf(q[1]) >= 0 ? '<strong>Kazandı</strong>' : '', "</li>"); }).join(''), "</ul>").concat(Q_1.df ? "<p class=\"bur\">En do\u011Fru defter: <b>".concat(Q_1.dfK.map(function (n) { return kac(Q_1.K[n].ad); }).join(', '), "</b></p>") : '').concat(Q_1.yl ? "<p class=\"bur\">En usta yalanc\u0131: <b>".concat(Q_1.ylK.map(function (n) { return kac(Q_1.K[n].ad); }).join(', '), "</b></p>") : '').concat(Q_1.bur >= 0 ? "<p class=\"bur\">Burnu en iyi koku alan: <b>".concat(kac(Q_1.K[Q_1.bur].ad), "</b></p>") : '', "</div>"));
                return;
            }
            var f = S.faz, gz = f === 'iz', gc = f === 'gece' || f === 'rol' || f === 'yol' || gz, an = sabahAn(), yeni = an && an.i >= 0 ? S.ol[an.i] : -1, gizli = function (n) { return an && S.ol.indexOf(n) > an.i; };
            SH.ver({ gece: gc, tur: gc ? Math.max(1, S.tur) : S.tur, isik: S.K.map(function (k) { return k.sag; }), kahve: f === 'rol' || gz && S.kv ? 1 : 0, iki: gz && S.kv ? 1 : 0 });
            if (gz) {
                if (izK !== D.kn) {
                    izK = D.kn;
                    SH.iz(X.izS(S.iz, S.kv, S.hk).L, simdi() - S.bas);
                }
            }
            else if (izK) {
                izK = 0;
                SH.iz(null);
            }
            SH.karga(yeni >= 0 ? yeni : null);
            var sg = function (q) { return S.K[q.a].sag && S.K[q.b].sag && q.a !== q.b; }, ipler = (S.cel || []).filter(sg).map(function (q) { return [q.a, q.b]; }), ko = ['konus', 'yuz', 'oyla', 'savun'].indexOf(f) >= 0 && konusan >= 0 ? { ko: konusan } : {};
            SH.isaret(f === 'yol' ? { halka: S.cal } : gz ? { perde: S.per } : f === 'sabah' ? an.i < 0 ? { isr: S.isr } : {} : f === 'konus' ? __assign({ isr: S.isr, ok: (S.idd || []).filter(function (q) { return q.h !== undefined && S.K[q.h].sag && S.K[q.n].sag; }).slice(-8).map(function (q) { return [q.n, q.h, KT[q.k][2]]; }), ip: ipler, kuyu: S.kuy }, ko) : f === 'yuz' ? __assign({ yuz: [S.yz.a, S.yz.b] }, ko) : f === 'oyla' ? __assign({ ip: ipler }, ko) : {});
            SH.etiket(S.K.map(function (k, n) { var o = S.oy ? oyu(n) : 0, ie = !gc && !gizli(n) && ['sabah', 'konus'].indexOf(f) >= 0 ? (S.isr || []).filter(function (q) { return q[0] === n && ISR[q[1]]; }).map(function (q) { return "<i class=\"".concat(q[1], "\">").concat(ISR[q[1]], "</i>"); }).join('') : '', kd = f === 'konus' ? (S.idd || []).filter(function (q) { return q.n === n && q.h === undefined; }).slice(-1).map(function (q) { return "<i class=\"sz\">".concat(KT[q.k][3], "</i>"); }).join('') : ''; return { i: n, s: (k.sag || gizli(n) ? '' : 'ol') + (S.san === n ? ' sn' : '') + (yeni === n ? ' yn' : '') + (gc && balon(n) ? ' se' : '') + (konusan === n && !gc ? ' ko' : ''), h: "".concat(gc ? balon(n) : '', "<b style=\"border-color:").concat(X.RENK[n % X.RENK.length], "\">").concat(kac(k.ad)).concat(k.mh && k.sag ? '<em>Muhtar</em>' : '').concat(!k.sag && !gizli(n) ? "<em>".concat(RL[k.rol].ad, "</em>") : '').concat(o ? "<u>".concat(o, "</u>") : '', "</b>").concat(ie).concat(kd) }; }));
            var o = '', a = '', p = '';
            if (f === 'rol') {
                bas('İzbe Köy', 'Telefonuna bak, kim olduğunu öğren');
                a = "".concat(S.hz.length, " / ").concat(S.sagN, " ki\u015Fi haz\u0131r");
                kam('genel', function () { return SH.bak(null); });
            }
            else if (f === 'gece') {
                bas("".concat(S.tur, ". gece"), S.tur % 2 ? S.tur === 1 ? 'İlk gece kimse ölmez' : 'Herkes evinde, kapılar sürgülü' : 'Dolunay var');
                a = "".concat(S.hz, " / ").concat(S.sagN, " ki\u015Fi karar\u0131n\u0131 verdi");
                kam('gc' + seslen, function () { return seslen >= 0 ? SH.bak(seslen, 1.7, .6) : SH.bak(null); });
            }
            else if (f === 'yol') {
                bas('Gece yarısı', S.cal.length ? 'Işıklı kapılar çalınıyor. Telefonuna bak' : 'Telefonuna bak');
                a = "".concat(S.hz, " / ").concat(S.sagN, " ki\u015Fi karar\u0131n\u0131 verdi");
                kam('yol' + D.kn, function () { SH.bak(null); var H_ = S.cal.slice(0, 3); H_.forEach(function (h, i) { return setTimeout(function () { if (acik && D.S && D.S.faz === 'yol') {
                    SH.bak(h, 1.5, .66);
                    gur(0, 1.5, 180, .2, 1.2);
                } }, 2600 + i * 2600); }); if (H_.length)
                    setTimeout(function () { if (acik && D.S && D.S.faz === 'yol')
                        SH.bak(null); }, 2600 + H_.length * 2600); });
            }
            else if (gz) {
                var j_1 = izN(), P_1 = j_1 >= 0 ? S.iz[j_1][0] === 'm' ? [310, 870] : g.KOY_YER.ev[S.iz[j_1][1]].g[1] : S.kv ? [700, 790] : null;
                bas('Gölgelere bakın', S.kv && j_1 < 0 ? 'Kahvede iki kişi oturuyor' : S.per && S.per.length && j_1 < 0 ? 'Aralanan perdeler var' : j_1 >= 0 && !S.iz[j_1][2] ? "Fenersiz. ".concat(KILIK[S.iz[j_1][3]]) : j_1 >= 0 ? "Elinde fener var. ".concat(KILIK[S.iz[j_1][3]]) : 'Kim çıktı, kim girdi, kimin feneri yok?');
                kam('iz' + D.kn + '.' + j_1, function () { return P_1 ? SH.bak(P_1, j_1 < 0 ? 1.7 : 1.45, .55) : SH.bak(null); });
            }
            else if (f === 'sabah') {
                if (an.i < 0) {
                    var T_ = (S.isr || []).filter(function (q) { return q[1] === 'ters'; })[0];
                    if (T_)
                        a = "".concat(ad(T_[0]), ": e\u015Fi\u011Finde ters ayak izi var");
                    bas('Sabah oldu', S.ol.length ? S.ol.length > 1 ? "".concat(S.ol.length, " evin oca\u011F\u0131 t\u00FCtm\u00FCyor") : 'Bir evin ocağı tütmüyor' : 'Bu gece kimse ölmedi');
                    kam('genel', function () { return SH.bak(null); });
                }
                else {
                    bas('');
                    o = olum(yeni, an.a);
                    kam('ol' + yeni, function () { SH.bak(yeni, 2.3, .62); cal('kotu'); setTimeout(function () { return acik && SE.efekt('karga1', 0, .9); }, 900); });
                }
            }
            else if (f === 'konus') {
                bas('Meydan', "".concat(S.tur, ". g\u00FCn, k\u00F6y \u00E7\u0131nar\u0131n alt\u0131nda"));
                a = S.hz.length ? "".concat(S.hz.length, " ki\u015Fi su\u00E7lamaya ge\u00E7mek istiyor, ").concat(S.ist, " ki\u015Fi olunca ba\u015Flar") : S.kuy && S.kuy.length ? "Kuyu ba\u015F\u0131nda f\u0131s\u0131lda\u015Fanlar: ".concat(S.kuy.map(function (q) { return ad(q[0]) + ', ' + ad(q[1]); }).join('. ')) : 'Konuşun, suçlayın, sorun';
                kam('genel', function () { return SH.bak(null); });
                var C = S.cel || [], L = (S.idd || []).slice().reverse();
                if (L.length)
                    p = "<ul class=\"sz\">".concat(C.slice(-2).map(function (c) { return "<li class=\"ce\">".concat(c.a === c.b ? "<b>".concat(ad(c.a), "</b> kendi s\u00F6z\u00FCyle \u00E7eli\u015Fti") : "<b>".concat(ad(c.a), "</b> ile <b>").concat(ad(c.b), "</b> \u00E7eli\u015Fiyor"), "</li>"); }).join('')).concat(L.slice(0, C.length ? 4 : 5).map(function (q) { return "<li>".concat(nok(q.n), "<b>").concat(ad(q.n), "</b><em>").concat(KT[q.k][3].replace('#', q.h === undefined ? '' : ad(q.h))).concat(q.k === 'kil' ? ": ".concat(KILIK[q.v]) : '', "</em></li>"); }).join(''), "</ul>");
            }
            else if (f === 'yuz') {
                var z = S.yz;
                bas('Yüzleşme', 'Kime inandığını telefonundan seç');
                o = "<div class=\"ktyz\"><b>".concat(ad(z.a), "</b><i></i><b>").concat(ad(z.b), "</b></div>");
                a = "".concat(z.n, " / ").concat(S.sagN - 2, " ki\u015Fi karar\u0131n\u0131 verdi");
                kam('genel', function () { return SH.bak(null); });
            }
            else if (f === 'oyla') {
                bas('Suçlama', 'Aranızdaki üç harfli kim?');
                a = "San\u0131k olmak i\u00E7in ".concat(S.gr, " oy gerekir");
                kam('genel', function () { return SH.bak(null); });
                var H_1 = {};
                for (var n in S.oy)
                    (H_1[S.oy[n]] = H_1[S.oy[n]] || []).push(+n);
                var L = Object.keys(H_1).map(Number).sort(function (x, y) { return oyu(y) - oyu(x); });
                p = L.length ? "<ul>".concat(L.slice(0, 6).map(function (h) { return "<li><strong>".concat(oyu(h), "</strong><span><b>").concat(h < 0 ? 'Kimseyi suçlamıyor' : ad(h), "</b><em>").concat(H_1[h].map(ad).join(', '), "</em></span></li>"); }).join(''), "</ul>") : '';
            }
            else if (f === 'savun') {
                bas('');
                o = "<div class=\"ktol\"><h1>".concat(ad(S.san), "</h1><p>").concat(S.dil ? 'Ağzını açıyor ama sesi çıkmıyor. Göğsüne Karabasan çökmüş.' : 'Köy seni suçluyor. Kendini savun.', "</p></div>");
                kam('san' + S.san, function () { return SH.bak(S.san, 2, .62); });
            }
            else if (f === 'karar') {
                bas('');
                o = "<div class=\"ktol\"><h1>".concat(ad(S.san), " k\u00F6yden kovulsun mu?</h1><p>Herkes telefonundan gizlice karar veriyor</p><div class=\"ktkv\">").concat(Array(S.sagN - 1).fill(0).map(function (x, i) { return "<i class=\"".concat(i < S.kv.length ? 'v' : '', "\"></i>"); }).join(''), "</div></div>");
                kam('san' + S.san, function () { return SH.bak(S.san, 2, .62); });
            }
            else if (f === 'sonuc') {
                var q_1 = S.sn, u_1 = suN(), N = function (L) { return L.length ? L.map(ad).join(', ') : 'Kimse'; };
                bas('');
                o = !u_1 ? "<div class=\"ktol\"><h1>".concat(ad(q_1.n), "</h1><p>").concat(q_1.sur ? 'Köy kararını verdi, ormana gidiyor.' : 'Köyde kalıyor. Şimdilik.', "</p><div class=\"ktoy\"><section><b>Kovulsun</b><strong>").concat(q_1.a, "</strong><p>").concat(N(q_1.su), "</p></section><section class=\"z\"><b>Kals\u0131n</b><strong>").concat(q_1.b, "</strong><p>").concat(N(q_1.sz), "</p></section></div></div>") : olum(q_1.n, u_1 > 1 ? 1 : 0) + (q_1.deli && u_1 > 1 ? '<p class="ktdl">İstediği buydu. Köyün Delisi kazandı!</p>' : '');
                kam('hk' + (q_1.sur ? 1 : 0) + (u_1 > 0), function () { return q_1.sur ? SH.bak(u_1 ? [300, 130] : q_1.n, u_1 ? 1.7 : 2, u_1 ? .5 : .62) : SH.bak(null); });
            }
            yaz('#ktO', o);
            yaz('#ktA', a ? "<div>".concat(a, "</div>") : '');
            yaz('#ktP', p);
            saat(1);
        }
        function saat(z) { var S = D && D.S; if (!S || D.durum !== 'oyun')
            return; var t = S.biter && ['iz', 'sabah', 'sonuc'].indexOf(S.faz) < 0 ? Math.max(0, Math.ceil((S.biter - simdi()) / 1000)) : -1; if (t === sonSn && !z)
            return; if (t > 0 && t <= 10 && t !== sonSn)
            cal('tik'); sonSn = t; yaz('#ktZ', t < 0 ? '' : "<b class=\"".concat(t <= 10 ? 'az' : '', "\">").concat(t > 59 ? Math.floor(t / 60) + '.' + ('0' + t % 60).slice(-2) : t, "</b>")); }
        dv = setInterval(function () { if (!acik || !D)
            return; saat(); hava(); var S = D.S, q = S && D.durum === 'oyun' ? S.faz === 'sabah' ? JSON.stringify(sabahAn()) : S.faz === 'sonuc' ? 's' + suN() : S.faz === 'iz' ? 'z' + izN() : S.faz === 'gece' ? 'g' + S.Y.filter(function (y) { return y.gs && simdi() - y.an < 60000; }).length : '' : ''; if (q !== an_) {
            an_ = q;
            koy();
        } }, 250);
        function kapat() { acik = false; clearTimeout(tikT); clearTimeout(mesT); clearTimeout(popT); clearTimeout(sesT); clearTimeout(konT); clearInterval(dv); SE.kapat(); g.removeEventListener('resize', boy); SH.kapat(); kok.innerHTML = ''; }
        T.pano('');
        document.body.className = 'e-koy';
        return { al: al, yerlestir: yerlestir, kapat: kapat, sohbet: function () { }, sonV: function () { return D.v; }, yer: function () { return ({ v: yer, a: 99, b: 0 }); }, nabiz: function (y) { D.kisi.forEach(function (k, i) { k.yok = y.indexOf(i) >= 0 ? 1 : 0; }); }, bilgi: function () { return "koy v".concat(D && D.v); }, _: { D: function () { return D; }, mesgul: function () { return false; }, yer: function () { return yer; }, SH: SH, SE: SE } };
    }
    g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { koy: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
