# GG Oyun

Aile ve arkadaşlarla telefonda ve televizyonda oynanan oyunlar. Adres: https://gokaysegun.github.io/oyun/ , televizyon: https://gokaysegun.github.io/oyun/tv

## Düzen

- `index.html`, `ortak/cati.*`: çatı. Logo açılışı, oyun kutuları, şifre, masalar, kodla katılma, açık masalar (herkes görür ve katılır; kilit ve kapatma yalnız şifreyle girilmiş telefonda).
- `ortak/`: bütün oyunların kullandığı motor. `ortak.js` (kayıt, sunucu, ses, TV eşleşmesi, oyunlar arası geçiş), `baglanti.js` (anlık bağlantı), `piyon.js`, `logo3b.js`, `zar3b.js` ve `elzar.js` (üç boyutlu zar, TV'ye fırlatma), `taban.css`, `oyunlar.js` (oyun listesi).
- `monopoly/`, `tombala/`, `tavla/`, `okey/`, `yuzbir/` (101), `tabu/`, `bil/` (Kim Bu), `scrabble/`, `ada/` (Uzak Ada), `koy/` (İzbe Köy): her oyunun telefon sayfası. Birbirini bilmezler. `monopoly/masa.html` gerçek tahtada oynarken kasa ve zardır.
- `tv/`: televizyon. `kaynak/` elle yazılır, klasördeki `.js` dosyaları `node tv/yap.js` ile üretilir.
- `sunucu/`: Supabase uç fonksiyonu `gg-oyun`. `cekirdek.js` masaları, şifreyi ve bağlantıyı yürütür, oyun kuralı bilmez. Her oyunun kuralı kendi dosyasındadır. Tablolar `sema.sql` içindedir.
- `deneme/`: bilgisayarda denemeler. Oyunda kullanılmaz.

## Yeni oyun eklemek

1. `<oyun>/index.html`, telefon ekranı ve `kapak.webp`.
2. `ortak/oyunlar.js` içine bir satır.
3. `sunucu/<oyun>.js`: kalıbı `monopoly.js` ve `tombala.js` dosyalarının sonundadır (`EN, veri, kisi, ayarAl, gorunum, yayin, ek, katil, bosMu, tik, is`). `sunucu/index.ts` içine bir import.
4. `tv/kaynak/tv<oyun>.js` ve `tv/<oyun>.css`, `tv/yap.js` içine bir satır.
5. `sw.js` listesine dosyaları.

## Yayın

Sayfalar değişince `?v=` ve `sw.js` içindeki `SURUM` artar. Telefon ile sunucunun birlikte değişmesi gerekiyorsa `ortak.js` ve `tvcati.js` içindeki `SR` ile `cekirdek.js` içindeki `SURUMU` da birlikte artar. Önce sayfalar yayınlanır, 10 dakika sonra uç fonksiyon.

## Deneme

`npm install`, sonra `npm run dene` bütün oyunların kurallarını sunucusuz dener. Tarayıcılı denemeler: `node deneme/cati.js` (çatı ve ekranlar), `node deneme/gece.js 80` (TV ve iki telefonla bütün bir akşam), `node deneme/kasa.js` (gerçek tahta), `node deneme/tavla.js` ve `tavla2.js`, `node deneme/okey.js` ve `okey2.js` (ekran boyları), `node deneme/yuzbir.js` ve `yuzbir2.js`, `node deneme/tabu.js`, `node deneme/bil.js`. Resimler `deneme/` altına düşer, depoya girmez.

Tavlada `motor.js` kuralları telefon, TV ve sunucu için ortaktır. `tavla/uret/` tahta dokusunu ve zar yollarını üretir; `sunucu/tavla-zeka.js` bilgisayar oyuncunun öğrenilmiş ağırlıklarıdır.

Okeyde `motor.js` kuralları, `tas.js` taşların görünüşünü, `masa3b.js` masayı çizer; üçü de telefon ve TV için ortaktır. Eller yayına girmez, her telefon kendi elini `benim` alanında alır. Oyun sürerken ekran yandır: telefon dik duruyorsa sayfa kendini çevirir (`okey.js` içindeki `cevir`, parmak yerleri `yr` ve `ku` ile çevrilir). `okey/uret/doku.py` masa, çuha ve ıstaka dokularını üretir.

101, okeyin `motor.js`, `tas.js`, `masa3b.js` ve `okey.css` dosyalarını kullanır; perlerin okunuşu, değeri ve işleme `yuzbir/motor.js` içindedir. `masa3b.js` içindeki `yb` seçeneği 22 taşlık ıstakayı ve ortada açılan perleri çizer. Bu dosyalar değişince iki oyun da denenmelidir.

Tabuda kartlar `sunucu/tabu-kelime.js` içindedir ve telefona inmez; kelimeyi yalnız anlatan ve karşı takım `benim` alanında alır. Çıkmış kartlar `ayar.cik` içinde kart başına bir bit olarak durur, masayı açanın telefonu bunu saklayıp yeni masaya taşır. Yeni kartlar bu yüzden listenin sonuna eklenir. `tabu/kum.js` kum saati, dijital sayaç ve harf kutularıdır, telefon ile TV ortak kullanır. Kapak `node tabu/uret/kapak.js` ile üretilir.

Kim Bu'da 60 kişinin özellikleri ve soru listesi `bil/kisiler.js` içindedir; telefon, TV ve sunucu aynı dosyayı kullanır. Gizli kişi yayına girmez, herkes yalnız kendi tarafınınkini `benim` alanında alır, el bitince açılır. Yüzler `bil/yuz/` (büyük) ve `bil/yuz/k/` (küçük) içinde, arka planı saydam webp olarak durur. Resimleri `bil/uret/` üretir: Blender'ın Python paketi (`bpy`), baş kalıbı ve değişim hedefleri MakeHuman'dan (CC0), ten, saç, sakal, diş, kıyafet ve ışık bu klasördeki koddan gelir. Özellik değişirse `kisiler.json` ile `bil/kisiler.js` birlikte değişir ve o kişi yeniden çizilir; resim adı aynı kalırsa telefonlar eskisini saklar, bu yüzden ad da değişmelidir. Kapak `node bil/uret/kapak.js` ile üretilir.

Scrabble'ın sözlüğü ve ek çözümleyicisi `scrabble/sozluk.js`, tahta kuralları `scrabble/motor.js` içindedir; telefon ve sunucu aynı dosyaları kullanır. Sözlük `scrabble/uret/sozluk.py` ile üretilir: kaynakları zemberek-nlp (Ahmet A. Akın, Mehmet D. Akın, Apache License 2.0) ve Vikisözlük kelime listesi (CC BY-SA 4.0), eklemeler `scrabble/uret/ek-kelimeler.txt`. `Z` işaretli kaba kelimeler geçerlidir ama bilgisayar oynamaz. Masada oylanıp kabul edilen kelimeler `oyun_kelime` tablosunda durur. Istakalar yayına girmez, herkes yalnız kendi tarafınınkini `benim` alanında alır.

Uzak Ada'nın ortak motoru `ada/motor.js` (geometri, haritalar, yapı kuralları, ek paketler), tahta çizimi `ada/tahta.js` ve `ada/tahta.css` içindedir; telefon ve TV aynı çizimi kullanır. Sunucu kuralları `sunucu/ada.js`, bilgisayar oyuncu `sunucu/ada-zeka.js`. Ek paketler `MOD` listesindedir: `deniz` hazır, `yakin: 1` olanlar sırada. Resimler `ada/uret/resim.py` (Blender) ile çizilir, `birlestir.py` atlasları, `doku.py` ahşap ve parşömen dokularını kurar. Yazı tipleri New Rocker ve Alegreya Sans, ikisi de OFL lisanslı, `ada/font` içinde. Eldeki kaynaklar ve fırsat kartları yayına girmez, yalnız `benim` alanında gider.

İzbe Köy gizli rollü bir köylü vampir oyunudur; Karakoyak köyünde geçer, kötüler üç harflilerdir (15 kişiye kadar, tek kişi bilgisayarlarla oynar). Bütün sözler tek yerdedir: `koy/soz.js` (anlatıcı, köylüler, hikâye). Sunucu yazıyı buradan kurar, ses üretici sesleri buradan üretir, telefon ve TV aynı adla çalar; bir cümle değişince sesi de yeniden üretilmelidir. Roller, bölüm süreleri ve anlatıcının neyi ne zaman okuyacağı `koy/roller.js` içindedir. Kurallar `sunucu/koy.js`, bilgisayar köylülerin aklı `sunucu/koy-zeka.js`: gece seçimleri, roller, gizli yazışmalar ve yaşayanların vasiyeti yayına girmez, yalnız sahibinin `benim` alanında gider. Gece bitince `izler()` gerçek gidişlerin bir kısmını ya evden çıkarken ya eve girerken gösterir, araya masum gölgeler katar. Canlı sahne (`koy/sahne.js`, `sahne.css`) ve ses motoru (`koy/sesler.js`) telefonda ve TV'de ortaktır. Hikâye ekranı `koy/hikaye.js`.

İzbe Köy'ün üreticileri `koy/uret` içindedir: `koy.py <köy görseli>` sahne ve `yer.js`, `rol.py` rol eşyaları, `hayvan.py` ve `insan.py` yürüyenler (Blender), `birlestir.py` atlaslar ve kutu, `doku.py` ahşap, oyma, kilim, dantel ve kâğıt, `ses.py` anlatıcı ve köylüler, `doga.py` hayvan ve rüzgâr kayıtları, `ezan.py` uzaktan ezan ve dua. Ses kaynaklarının listesi `koy/ses/KAYNAK.md`. Yazı tipleri Alegreya SC ve Vollkorn, OFL lisanslı, `koy/font` içinde. Denemeler: `deneme/koy_sim.js` (kurallar), `deneme/koy_bot_sim.js` (bilgisayarlar ve kazanma oranları), `deneme/koy_tar.js` (telefonlar ve TV; `UZAK=1` TV'siz, `KISI`, `GEN`), `deneme/koy_bot.js` (tek kişi).
