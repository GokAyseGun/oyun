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
(function (g) {
    'use strict';
    var R = [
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
    var B = {};
    R.forEach(function (r, i) { r.n = i; B[r.id] = r; });
    var TARAF = { k: 'Köy', v: 'Vampirler', y: 'Yalnız' };
    var RENK = ['#D9A441', '#7FB0C9', '#C4634A', '#8FAE6B', '#B78AC0', '#D98F6A', '#6FA79A', '#C9BE8A', '#A7768A', '#8C97C4', '#C77F2E', '#9DB59A', '#B5544F', '#7E93A0', '#CBA7A0'];
    var vampirSay = function (n) { return n < 7 ? 1 : n < 11 ? 2 : n < 14 ? 3 : 4; }, yalnizSay = function (n) { return n < 5 ? 0 : n < 10 ? 1 : n < 13 ? 2 : 3; };
    function dagit(n, rs) {
        var kar = function (L) { var a = L.slice(); for (var i = a.length - 1; i > 0; i--) {
            var j = rs(i + 1);
            var t = a[i];
            a[i] = a[j];
            a[j] = t;
        } return a; }, v = vampirSay(n), y = yalnizSay(n);
        var V = v === 1 ? ['vampir'] : v === 2 ? ['vampir', kar(['bas', 'buyucu', 'dilbag'])[0]] : v === 3 ? ['vampir', 'bas', kar(['buyucu', 'dilbag'])[0]] : ['vampir', 'bas', 'buyucu', 'dilbag'];
        var Y = kar(n < 6 ? ['deli', 'kacak'] : n < 8 ? ['deli', 'kanli', 'kacak'] : ['deli', 'kanli', 'kacak', 'kurt']).slice(0, y), k = n - v - y, K = ['jandarma', 'sifaci'].concat(kar(n < 7 ? ['bekci', 'avci', 'muhtar'] : ['bekci', 'avci', 'muhtar', 'falci', 'aga'])).slice(0, k);
        while (K.length < k)
            K.push('koylu');
        return V.concat(K, Y);
    }
    var NED = {
        vampir: ['Sabaha çıkamadı. Boynunda iki diş izi vardı.', 'Yatağında bembeyaz bulundu, damarlarında kan kalmamıştı.', 'Kapısı kilitliydi ama penceresi ardına kadar açıktı.', 'Ocağı sönmüş, aynası kırılmıştı. Kendisi buz gibiydi.'],
        kurt: ['Evi altüst olmuştu. Duvarda derin pençe izleri vardı.', 'Kapısı menteşesinden sökülmüştü. Geriye kanlı bir yemeni kaldı.'],
        avci: ['Gece bir tüfek sesi duyuldu. Kendi eşiğinde yatıyordu.', 'Göğsünde saçma yarası vardı. Ateş eden karanlığa karıştı.'],
        aga: ['Ağa’nın mahzenine indi, bir daha çıkmadı.', 'Mahzenden gece boyu sesler geldi, sabah sustu.'],
        kacti: ['Bohçasını toplayıp köyden kaçtı.'],
        surgun: ['Ormana sürüldü. Feneri ağaçların arasında söndü.', 'Ormana sürüldü. Gece yarısı bir çığlık duyuldu, sonra sessizlik.', 'Ormana sürüldü. Arkasına bakmadan karanlığa yürüdü.']
    };
    var sabah = function (ol, c) { var e = c || 1, L = [{ t: 0, s: (ol.length ? 4600 : 6400) * e }]; var t = L[0].s; ol.forEach(function (o, i) { var s = 8200 * e + (o.vs ? Math.min(9000, 2200 + o.vs * 45) * e : 0); L.push({ t: t, s: s, i: i }); t += s; }); return { L: L, top: t }; };
    var sonucS = function (s, c) { return (s.sur ? 11000 + (s.vs ? Math.min(9000, 2200 + s.vs * 45) : 0) : 6500) * (c || 1); };
    var HIZ = { y: 1.6, n: 1, h: .7 };
    var KAZ = { koy: ['Köy kurtuldu', 'Son vampir de gitti. Ocaklar yeniden tütüyor.'], vampir: ['Köy vampirlerin', 'Son ışık da söndü. Artık kimse kapısını kilitlemiyor.'], kurt: ['Kurt Adam kazandı', 'Uluması dağları sardı, köyde ondan başka nefes yok.'], yok: ['Köyde kimse kalmadı', 'Evler boş, çeşme kendi kendine akıyor.'], yarim: ['Oyun yarıda kaldı', 'Kimin kim olduğu aşağıda.'] };
    function anlat(v) {
        var e_1, _a;
        var L = [];
        var bos = 0;
        try {
            for (var _b = __values(v.A || []), _c = _b.next(); !_c.done; _c = _b.next()) {
                var a = _c.value;
                var S = v.S;
                if (a.t === 'muhur')
                    L.push([0, 'muhur']);
                else if (a.t === 'bosgec') {
                    L.push([0, 'kimse']);
                    bos = 2600;
                }
                else if (a.t === 'macson') {
                    if (a.trf !== 'yarim')
                        L.push([600, a.trf]);
                }
                else if (a.t === 'faz' && S) {
                    var f = a.f;
                    if (f === 'rol')
                        L.push([900, 'giris']);
                    else if (f === 'gece')
                        L.push([bos + 700, S.tur % 2 ? 'gece' + ((S.tur - 1) / 2 % 4 + 1) : 'dolunay']);
                    else if (f === 'sabah')
                        L.push([900, 'sabah' + Math.min(2, S.ol.length)]);
                    else if (f === 'sonuc') {
                        L.push([500, S.sn.sur ? 'surgun' : 'beraat']);
                        if (S.sn.deli)
                            L.push([6200, 'deli']);
                    }
                    else
                        L.push([300, f]);
                }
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
    var FAZ = { rol: 'Kimsin?', gece: 'Gece', sabah: 'Sabah', konus: 'Meydan', oyla: 'Oylama', savun: 'Savunma', karar: 'Karar', sonuc: 'Köyün kararı' };
    g.KOY = { R: R, B: B, TARAF: TARAF, RENK: RENK, NED: NED, KAZ: KAZ, FAZ: FAZ, HIZ: HIZ, anlat: anlat, sabah: sabah, sonucS: sonucS, dagit: dagit, vampirSay: vampirSay, yalnizSay: yalnizSay, buyuk: function (s) { try {
            return String(s).toLocaleUpperCase('tr');
        }
        catch (e) {
            return String(s).toUpperCase();
        } } };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
(function (g) { g.KOY_YER = { "ev": [{ "c": [548, 453], "t": [589, 619], "y": [358, 444, 388, 217], "k": [198, 0] }, { "c": [1338, 440], "t": [1301, 525], "y": [1252, 432, 200, 125], "k": [494, 222] }, { "c": [647, 317], "t": [574, 406], "y": [528, 295, 234, 155], "k": [783, 0] }, { "c": [1133, 887], "t": [1073, 1058], "y": [1092, 941, 287, 139], "k": [0, 222] }, { "c": [1234, 334], "t": [1293, 406], "y": [1182, 319, 150, 116], "k": [1142, 222] }, { "c": [365, 287], "t": [388, 388], "y": [281, 266, 189, 156], "k": [590, 0] }, { "c": [789, 417], "t": [753, 574], "y": [675, 421, 194, 218], "k": [0, 0] }, { "c": [1442, 350], "t": [1342, 417], "y": [1318, 325, 156, 124], "k": [698, 222] }, { "c": [455, 379], "t": [540, 447], "y": [345, 363, 199, 133], "k": [291, 222] }, { "c": [1498, 883], "t": [1401, 1066], "y": [1373, 997, 195, 83], "k": [319, 365] }, { "c": [648, 257], "t": [641, 320], "y": [541, 243, 186, 112], "k": [0, 365] }, { "c": [1200, 368], "t": [1222, 440], "y": [1182, 367, 125, 91], "k": [190, 365] }, { "c": [991, 274], "t": [999, 335], "y": [906, 237, 144, 121], "k": [858, 222] }, { "c": [729, 240], "t": [734, 270], "y": [678, 186, 132, 120], "k": [1006, 222] }, { "c": [394, 259], "t": [417, 306], "y": [303, 199, 197, 144], "k": [1021, 0] }] }; })(typeof globalThis !== 'undefined' ? globalThis : window);

;
(function (g) {
    'use strict';
    var W = 1920, H = 1080, Y = g.KOY_YER.ev, AD = ['kangal', 'tavuk', 'horoz', 'sarman', 'koyun', 'esek', 'inek', 'kaz', 'kurt', 'tilki', 'karakedi', 'kirpi', 'baykus', 'karga', 'leylek'], HC = 112;
    var HY = { kangal: [2.1, 1.35, 11], tavuk: [.72, 1.9, 12], horoz: [1, 1.8, 11], sarman: [1.15, 1.6, 12], koyun: [1.5, 1.4, 9], esek: [2.2, 1.3, 9], inek: [2.6, 1.3, 7], kaz: [1.05, 1.6, 10], kurt: [2.1, 1.5, 9], tilki: [1.75, 1.5, 13], karakedi: [1.15, 1.7, 11], kirpi: [.56, 2, 10], baykus: [1.5, 1.6, 14], karga: [1.15, 1.5, 16], leylek: [2, 1.6, 9] };
    var YOL = { meydan: [[905, 728], [1010, 745], [1090, 772], [1086, 850], [1020, 905], [900, 938], [760, 968]], onu: [[1180, 716], [1130, 736], [1060, 742], [960, 724], [884, 694]], toprak: [[90, 1078], [420, 1032], [640, 992], [860, 938], [1010, 902]], kopru: [[1935, 724], [1760, 707], [1640, 691], [1480, 663], [1400, 684], [1345, 700]], mezar: [[20, 872], [180, 862], [330, 884], [430, 930]], duvar: [[178, 1000], [300, 966], [430, 940], [560, 905], [648, 876]], cati: [[678, 622], [780, 657], [886, 694]], tarla: [[1930, 792], [1800, 776], [1692, 770]], tarla2: [[1930, 866], [1830, 858], [1760, 842]] };
    var GUNDUZ = [['kangal', 'meydan', 34], ['horoz', 'toprak', 17], ['tavuk', 'toprak', 14, 60], ['tavuk', 'toprak', 15, 100], ['tavuk', 'onu', 12, 190], ['sarman', 'duvar', 22], ['koyun', 'kopru', 19], ['koyun', 'kopru', 19, 48], ['koyun', 'kopru', 18, 92], ['esek', 'kopru', 22, 190], ['inek', 'tarla', 10], ['koyun', 'tarla2', 9, 60], ['kaz', 'onu', 15], ['kaz', 'onu', 15, 40], ['kaz', 'onu', 15, 76], ['sarman', 'cati', 15, 30]];
    var GECE = [['kurt', 'toprak', 30], ['kurt', 'toprak', 27, 130], ['tilki', 'mezar', 34], ['karakedi', 'cati', 20], ['karakedi', 'duvar', 24, 70], ['kirpi', 'onu', 9], ['kirpi', 'meydan', 8, 260], ['tilki', 'kopru', 36, 90], ['kurt', 'tarla', 22, 60]];
    var mpx = function (y) { return Math.max(9, 22.8 + (y - 663) * .0974); };
    function kur(kutu, o) {
        var kok = o.kok + 'koy/', V = '?v=' + (o.v || 1);
        kutu.innerHTML = '<div class="kyD"><img class="kyS" alt=""><canvas class="kyG"></canvas><div class="kyI i1"></div><div class="kyI i2"></div><canvas class="kyH"></canvas><div class="kyE"></div></div>';
        var D = kutu.firstChild, bul = function (s) { return D.querySelector(s); }, gc = bul('.kyG'), hc = bul('.kyH'), et = bul('.kyE'), gx = gc.getContext('2d'), hx = hc.getContext('2d');
        var en = 0, ol = 1, acik = true, R = {}, hazir = 0, durum = null, rf = 0, son = 0, mode = null, L = [], kirli = [], yar = [], kus = null, krg = -1, krgT = 0, kam = { x: .5, y: .5, z: 1 }, dur = false;
        var res = { gece: 'gece.webp', isik: 'isik.webp', ay: 'ay.webp', hay: 'hayvan.webp' }, tum = Object.keys(res);
        bul('.kyS').src = kok + 'sabah.webp' + V;
        for (var k in { i1: 1, i2: 1 })
            bul('.' + k).style.backgroundImage = 'url(' + kok + 'sis.webp' + V + ')';
        tum.forEach(function (k) { var r = new Image(); r.onload = function () { R[k] = k === 'hay' ? boya(r) : r; if (++hazir === tum.length) {
            gece();
            if (o.hazir)
                o.hazir();
        } }; r.src = kok + res[k] + V; });
        function boya(r) { var c = document.createElement('canvas'); c.width = r.width; c.height = r.height; var x = c.getContext('2d'); x.drawImage(r, 0, 0); x.globalCompositeOperation = 'source-atop'; AD.forEach(function (a, i) { var n = ['kurt', 'tilki', 'karakedi', 'kirpi', 'baykus'].indexOf(a) >= 0; x.fillStyle = n ? a === 'tilki' ? 'rgba(14,18,30,.46)' : 'rgba(6,11,22,.14)' : 'rgba(74,77,80,.5)'; x.fillRect(0, i * HC, c.width, HC); }); return c; }
        function boyut(w) { if (w)
            o.en = w; en = o.en; ol = en / W; D.style.width = en + 'px'; D.style.height = en * H / W + 'px'; var c = Math.min(o.ek || 1, 1.6), q = Math.min(W, Math.round(en * c)); [gc, hc].forEach(function (t) { t.width = q; t.height = Math.round(q * H / W); }); gece(); kamera(); }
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
            d.isik.forEach(function (v, i) { if (v && Y[i]) {
                var y = Y[i].y, k = Y[i].k;
                gx.drawImage(R.isik, k[0], k[1], y[2], y[3], y[0], y[1], y[2], y[3]);
            } });
            if (d.tur % 2 === 0) {
                gx.globalCompositeOperation = 'lighter';
                gx.fillStyle = 'rgba(16,20,26,1)';
                gx.fillRect(0, 0, W, H);
            }
        }
        function ver(d) { var e = durum; durum = d; if (!e || e.tur !== d.tur || String(e.isik) !== String(d.isik))
            gece(); gc.style.opacity = d.gece ? 1 : 0; D.className = 'kyD ' + (d.gece ? 'gc' : 'gz'); var m = d.gece ? 'g' : 's'; if (m !== mode) {
            mode = m;
            suru();
        } basla(); }
        function suru() { L = (mode === 'g' ? GECE : GUNDUZ).filter(function (q, i) { return !o.hafif || i % 2 === 0 || i < 4; }).map(function (q, i) { var P = YOL[q[1]], u = boyl(P); return { a: q[0], P: P, top: u, u: (q[3] !== undefined ? q[3] * 1 : 0) + (i * 37) % 23, h: q[2], yon: 1, bek: 0, f: i }; }); yar = []; if (mode === 'g')
            for (var i = 0; i < (o.hafif ? 4 : 7); i++)
                yar.push({ x: 1120 + Math.random() * 300, y: 180 + Math.random() * 160, a: Math.random() * 7, r: 60 + Math.random() * 190, h: .5 + Math.random() * .6, e: .35 + Math.random() * .3, b: 15 + Math.random() * 16 }); kus = null; }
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
        function ciz(a, k, x, y, s, ters, gl) { var i = AD.indexOf(a), q = HY[a], w = q[0] * q[1] * s * .88, h = w; if (gl) {
            hx.fillStyle = 'rgba(0,0,0,' + gl + ')';
            hx.beginPath();
            hx.ellipse(x, y, w * .36, w * .075, 0, 0, 7);
            hx.fill();
        } hx.save(); hx.translate(x, y); if (ters)
            hx.scale(-1, 1); hx.drawImage(R.hay, k * HC, i * HC, HC, HC, -w / 2, -h * .955, w, h); hx.restore(); kirli.push([x - w * .6, y - h * 1.05, w * 1.2, h * 1.2]); }
        function yarasa(b, t) { var k = Math.sin(t * 17 + b.a * 3) * .75, x = b.x + Math.cos(b.a) * b.r, y = b.y + Math.sin(b.a * 1.7) * b.r * .35, s = b.b / 20; hx.fillStyle = '#05070C'; hx.beginPath(); hx.moveTo(x, y - 3 * s); [1, -1].forEach(function (q) { hx.moveTo(x, y - 3 * s); hx.quadraticCurveTo(x + q * 8 * s, y - (6 + 14 * k) * s, x + q * 20 * s, y - 16 * k * s); hx.quadraticCurveTo(x + q * 12 * s, y + (1 - 4 * k) * s, x + q * 9 * s, y + (5 - 5 * k) * s); hx.quadraticCurveTo(x + q * 5 * s, y + 1 * s, x, y + 6 * s); hx.closePath(); }); hx.fill(); kirli.push([x - 24 * s, y - 24 * s, 48 * s, 48 * s]); }
        function kare(z) {
            rf = 0;
            if (!acik || dur)
                return;
            rf = requestAnimationFrame(kare);
            if (z - son < 48 || hazir < tum.length || document.visibilityState !== 'visible')
                return;
            var dt = Math.min(.12, (z - son) / 1000), t = z / 1000;
            son = z;
            var s = hc.width / W;
            hx.setTransform(s, 0, 0, s, 0, 0);
            kirli.forEach(function (k) { return hx.clearRect(k[0] - 2, k[1] - 2, k[2] + 4, k[3] + 4); });
            kirli = [];
            var C = [];
            L.forEach(function (q) { var d = HY[q.a]; if (q.bek > 0) {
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
                    q.bek = 1.5 + Math.random() * 5;
                    q.don = 1;
                }
                else if (Math.random() < dt * .07)
                    q.bek = 1 + Math.random() * 4;
            } var p = yer(q.P, q.u); C.push([p[1], q, p]); });
            C.sort(function (a, b) { return a[0] - b[0]; });
            C.forEach(function (c) { var q = c[1], p = c[2]; ciz(q.a, q.bek > 0 ? 0 : Math.floor(q.f) % 8, p[0], p[1], mpx(p[1]), (p[2] * q.yon) < 0, mode === 'g' ? .38 : .28); });
            yar.forEach(function (b) { b.a += b.h * dt; yarasa(b, t); });
            if (!kus && Math.random() < dt * .09) {
                var y = Math.random() < .5 ? 1 : -1;
                kus = { a: mode === 'g' ? 'baykus' : 'leylek', x: y > 0 ? -80 : W + 80, y: mode === 'g' ? 380 + Math.random() * 260 : 120 + Math.random() * 160, yon: y, h: 120 + Math.random() * 50, f: 0 };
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
        }
        function basla() { if (!rf && acik && !dur)
            rf = requestAnimationFrame(kare); }
        function kamera() { var kw = kutu.clientWidth, kh = kutu.clientHeight, h = en * H / W; if (o.kaydir || !kw)
            return; var z = kam.z, w2 = en * z, h2 = h * z, x = Math.min(0, Math.max(kw - w2, kw / 2 - kam.x * ol * z)), y = Math.min(0, Math.max(kh - h2, kh * (kam.o || .5) - kam.y * ol * z)); D.style.webkitTransform = D.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + z + ')'; }
        function bak(n, z, ort) { var p = typeof n === 'number' ? Y[n] : null; kam = p ? { x: p.c[0], y: (p.c[1] + p.t[1]) / 2, z: z || 2, o: ort } : n ? { x: n[0], y: n[1], z: z || 1.5, o: ort } : { x: W / 2, y: H / 2, z: 1 }; if (o.kaydir) {
            var x = kam.x * ol - kutu.clientWidth / 2;
            try {
                kutu.scrollTo({ left: x, behavior: 'smooth' });
            }
            catch (e) {
                kutu.scrollLeft = x;
            }
        }
        else
            kamera(); }
        var eH = '';
        function etiket(E) { var h = E.map(function (e) { var p = Y[e.i]; return '<div class="kyA ' + (e.s || '') + '" data-ev="' + e.i + '" style="left:' + (p.c[0] / W * 100).toFixed(2) + '%;top:' + (p.c[1] / H * 100).toFixed(2) + '%">' + e.h + '</div>'; }).join(''); if (h !== eH) {
            eH = h;
            et.innerHTML = h;
        } }
        if (o.en)
            boyut();
        return { ver: ver, bak: bak, etiket: etiket, boyut: boyut, karga: function (i) { krg = i === undefined || i === null ? -1 : i; }, kapat: function () { acik = false; cancelAnimationFrame(rf); kutu.innerHTML = ''; }, durdur: function (d) { dur = d; if (!d)
                basla();
            else {
                cancelAnimationFrame(rf);
                rf = 0;
            } }, kutu: kutu };
    }
    g.KOY_SAHNE = { kur: kur, W: W, H: H };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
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
    var X = g.KOY, RL = X.B, kac = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); };
    var resim = function (id, s) { var n = RL[id].n; return "<i class=\"ktR ".concat(s || '', "\" style=\"background-position:").concat(n % 4 * 33.333, "% ").concat(Math.floor(n / 4) * 33.333, "%\"></i>"); };
    function kur(T) {
        var kok = T.sahne, nota = T.nota, gur = T.gur, simdi = T.simdi;
        var D = null, acik = true, tikT = 0, yer = 0, sesL = [], dv = 0, an_ = '', sonSn = -1, kamK = '', ortam = 0, sonMes = 0, mesT = 0, popT = 0;
        kok.innerHTML = '<div class="ktv"><div id="ktS"></div><div id="ktG"></div><div id="ktB"></div><div id="ktZ"></div><div id="ktP"></div><div id="ktO"></div><div id="ktA"></div><div id="ktM"></div><div id="ktK"></div></div>';
        var V = kok.firstChild, $ = function (s) { return kok.querySelector(s); }, yaz = function (s, h) { var e = $(s); if (e && e.getAttribute('data-h') !== h) {
            e.setAttribute('data-h', h);
            e.innerHTML = h;
            return true;
        } return false; };
        var boyN = function () { return Math.max(g.innerWidth, Math.round(g.innerHeight * 16 / 9)); }, SH = g.KOY_SAHNE.kur($('#ktS'), { kok: '', v: T.DV, en: boyN(), ek: 1 }), boy = function () { return SH.boyut(boyN()); };
        g.addEventListener('resize', boy);
        var SES = {
            can: function () { [110, 138.6, 164.8].forEach(function (f, i) { return nota(i * .03, f * 2, 3.2, .09, 'sine'); }); nota(0, 55, 3.4, .16, 'sine'); }, kotu: function () { nota(0, 82, 2.6, .2, 'sawtooth'); nota(0, 87, 2.6, .12, 'sawtooth'); nota(.1, 41, 2.8, .22, 'sine'); }, oy: function () { gur(0, 2, 380, .06); nota(.02, 147, .3, .14); }, tik: function () { return gur(0, 1.5, 1600, .03, 3); }, karar: function () { nota(0, 73, .5, .22, 'sine'); gur(0, 2.4, 160, .18, .8); nota(.6, 73, .9, .22, 'sine'); gur(.6, 2.4, 160, .2, .8); }, mesaj: function () { return nota(0, 620, .12, .05); }, iyi: function () { return [294, 370, 440, 587].forEach(function (f, i) { return nota(i * .13, f, 1.1, .1); }); },
            baykus: function () { nota(0, 392, .3, .06, 'sine', 355); nota(.48, 392, .2, .05, 'sine', 370); nota(.72, 392, .7, .06, 'sine', 340); }, kurt: function () { nota(0, 250, .9, .045, 'sine', 560); nota(.85, 560, 1.5, .055, 'sine', 530); nota(2.3, 530, 1.3, .04, 'sine', 280); }, kopek: function () { [0, .3, 1.1].forEach(function (t) { gur(t, 1, 520, .1, 2); nota(t, 300, .1, .05, 'sawtooth', 180); }); }, ruzgar: function () { gur(0, .5, 260, 3, .6); gur(.9, .35, 420, 2.4, .8); }, horoz: function () { nota(0, 620, .16, .05, 'sawtooth', 760); nota(.2, 760, .16, .05, 'sawtooth', 820); nota(.42, 820, .3, .06, 'sawtooth', 1040); nota(.72, 1040, .75, .05, 'sawtooth', 600); }, karga: function () { [0, .34, .68].forEach(function (t) { nota(t, 470, .2, .05, 'sawtooth', 340); gur(t, .8, 1200, .14, 1.6); }); }, koyun: function () { for (var i = 0; i < 6; i++)
                nota(i * .09, 330 - i * 6, .1, .03, 'sawtooth', 300); }
        }, cal = function (k) { try {
            SES[k]();
        }
        catch (e) {
            void e;
        } };
        var ses = function (k) { return 'koy/ses/' + k + '.mp3'; }, konus = function (L) { sesL.forEach(clearTimeout); sesL = L.map(function (q) { return setTimeout(function () { if (acik)
            T.soyle(ses(q[1])); }, q[0]); }); };
        var ad = function (n) { return D.S && D.S.K[n] ? kac(D.S.K[n].ad) : ''; }, nok = function (n) { return "<u style=\"background:".concat(X.RENK[n % X.RENK.length], "\"></u>"); }, oyu = function (h) { var S = D.S; var t = 0; for (var n in S.oy || {})
            if (S.oy[n] === h)
                t += S.K[n].mh ? S.agir : 1; return t; };
        function al(v) { if (v.v <= D.v)
            return; var e = D; D = v; yer = v.v; adimlar(v, e); T.bildir(); koy(); tik(); }
        function yerlestir(c) { D = c; yer = c.v; T.bildir(); koy(); tik(); ['giris', 'gece1', 'dolunay', 'sabah0', 'sabah1', 'konus', 'oyla', 'savun', 'karar', 'surgun', 'beraat'].forEach(function (k) { var p = T.sesAl(ses(k)); if (p && p.catch)
            p.catch(function () { }); }); }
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
            konus(X.anlat(v));
            try {
                for (var _b = __values(v.A || []), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var a = _c.value;
                    if (a.t === 'faz') {
                        var f = a.f;
                        if (f === 'gece') {
                            cal('can');
                            setTimeout(function () { return acik && cal(v.S.tur % 2 ? 'baykus' : 'kurt'); }, 5200);
                        }
                        else if (f === 'sabah') {
                            cal('horoz');
                        }
                        else if (f === 'savun')
                            cal('kotu');
                        else if (f === 'karar')
                            cal('karar');
                    }
                    else if (a.t === 'oy')
                        cal('oy');
                    else if (a.t === 'muhur')
                        pop("<b>".concat(kac(v.S.K[a.n].ad), "</b><p>m\u00FChr\u00FCn\u00FC g\u00F6sterdi. K\u00F6y\u00FCn muhtar\u0131 o, oyu ").concat(v.S.agir, " say\u0131l\u0131r.</p>"), 4200, 'muhtar');
                    else if (a.t === 'kacti')
                        pop("<b>".concat(kac(v.S.K[a.n].ad), "</b><p>boh\u00E7as\u0131n\u0131 toplay\u0131p k\u00F6yden ka\u00E7t\u0131. Rol\u00FC: ").concat(RL[v.S.K[a.n].rol].ad, ".</p>"), 4200, v.S.K[a.n].rol);
                    else if (a.t === 'hiz')
                        pop("<b>".concat({ y: 'Yavaş', n: 'Normal', h: 'Hızlı' }[a.h], "</b><p>Oyunun h\u0131z\u0131 de\u011Fi\u015Fti</p>"), 2200);
                    else if (a.t === 'bosgec')
                        pop('<b>Bugün kimse sürülmedi</b>', 2600);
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
                if (e.S)
                    mesaj(v.S.K[y.i].ad, y.m, y.i);
                sonMes = y.an;
            }
        }
        function pop(h, ms, r) { clearTimeout(popT); yaz('#ktK', "<div class=\"ktk\">".concat(r ? resim(r) : '', "<div>").concat(h, "</div></div>")); popT = setTimeout(function () { return yaz('#ktK', ''); }, ms); }
        function mesaj(a, m, i) { clearTimeout(mesT); yaz('#ktM', "<div>".concat(nok(i), "<b>").concat(kac(a), "</b> ").concat(kac(m.length > 110 ? m.slice(0, 108) + '…' : m), "</div>")); cal('mesaj'); mesT = setTimeout(function () { return yaz('#ktM', ''); }, 7000); }
        function sabahAn() { var S = D.S; if (!S || S.faz !== 'sabah')
            return null; var q = X.sabah(S.ol.map(function (n) { return ({ vs: (S.K[n].vs || '').length }); }), S.hk), t = simdi() - S.bas; var j = 0; q.L.forEach(function (x, i) { if (t >= x.t)
            j = i; }); return { i: j - 1, a: j && t - q.L[j].t > 4200 * S.hk ? 1 : 0 }; }
        var olum = function (n, a) { var k = D.S.K[n]; return "<div class=\"ktol".concat(a ? ' ac' : '', "\"><h1>").concat(kac(k.ad), "</h1><p>").concat(X.NED[k.cik.n][k.cik.c], "</p>").concat(a ? "<div class=\"ktro rl".concat(RL[k.rol].t, "\">").concat(resim(k.rol), "<span>Asl\u0131nda<b>").concat(RL[k.rol].ad, "</b></span></div>").concat(k.vs ? "<blockquote><b>Vasiyeti</b>".concat(kac(k.vs).replace(/\n/g, '<br>'), "</blockquote>") : '') : '', "</div>"); };
        var bas = function (b, s) { return yaz('#ktB', "<h1>".concat(b, "</h1>").concat(s ? "<p>".concat(s, "</p>") : '')); }, kam = function (k, f) { if (kamK !== k) {
            kamK = k;
            f();
        } };
        function koy() {
            var du = D.durum, S = D.S;
            V.className = 'ktv o-' + du + (S ? ' f-' + S.faz : '') + (S && (S.faz === 'gece' || S.faz === 'rol') ? ' gc' : '');
            if (du !== 'oyun' || !S) {
                yaz('#ktZ', '');
                yaz('#ktP', '');
                yaz('#ktA', '');
                SH.karga(null);
                kam('genel', function () { return SH.bak(null); });
                var K_1 = D.kisi, KB = K_1.concat((D.bot || []).map(function (ad) { return ({ ad: ad, bot: 1 }); }));
                if (du === 'lobi') {
                    SH.ver({ gece: 1, tur: 1, isik: KB.map(function () { return 1; }) });
                    SH.etiket(KB.map(function (k, i) { return ({ i: i, s: k.bot ? 'bt' : '', h: "<b style=\"border-color:".concat(X.RENK[i % X.RENK.length], "\">").concat(kac(k.ad), "</b>") }); }));
                    bas('Karanlık Köy', "".concat(KB.length, " ki\u015Fi k\u00F6ye yerle\u015Fti, ").concat(X.vampirSay(KB.length), " vampir gizlenecek"));
                    yaz('#ktO', '');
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
                yaz('#ktO', "<div class=\"ktson z".concat(Q_1.trf, "\"><h1>").concat(Z[0], "</h1><p>").concat(Z[1], "</p><ul class=\"n").concat(Q_1.K.length > 10 ? 3 : Q_1.K.length > 5 ? 2 : 1, "\">").concat(Q_1.K.map(function (k, n) { return [k, n]; }).sort(function (a, b) { return (Q_1.kz.indexOf(b[1]) >= 0) - (Q_1.kz.indexOf(a[1]) >= 0) || RL[a[0].rol].n - RL[b[0].rol].n; }).map(function (q) { return "<li class=\"rl".concat(RL[q[0].rol].t).concat(Q_1.kz.indexOf(q[1]) >= 0 ? ' kz' : '').concat(q[0].sag ? '' : ' ol', "\">").concat(resim(q[0].rol), "<span><b>").concat(kac(q[0].ad), "</b><em>").concat(RL[q[0].rol].ad, "</em></span>").concat(Q_1.kz.indexOf(q[1]) >= 0 ? '<strong>Kazandı</strong>' : '', "</li>"); }).join(''), "</ul>").concat(Q_1.bur >= 0 ? "<p class=\"bur\">Burnu en iyi koku alan: <b>".concat(kac(Q_1.K[Q_1.bur].ad), "</b></p>") : '', "</div>"));
                return;
            }
            var f = S.faz, gc = f === 'gece' || f === 'rol', an = sabahAn(), yeni = an && an.i >= 0 ? S.ol[an.i] : -1, gizli = function (n) { return an && S.ol.indexOf(n) > an.i; };
            SH.ver({ gece: gc, tur: gc ? Math.max(1, S.tur) : S.tur, isik: S.K.map(function (k) { return k.sag; }) });
            SH.karga(yeni >= 0 ? yeni : null);
            SH.etiket(S.K.map(function (k, n) { var o = S.oy ? oyu(n) : 0; return { i: n, s: (k.sag || gizli(n) ? '' : 'ol') + (S.san === n ? ' sn' : '') + (yeni === n ? ' yn' : ''), h: "<b style=\"border-color:".concat(X.RENK[n % X.RENK.length], "\">").concat(kac(k.ad)).concat(k.mh && k.sag ? '<em>Muhtar</em>' : '').concat(!k.sag && !gizli(n) ? "<em>".concat(RL[k.rol].ad, "</em>") : '').concat(o ? "<u>".concat(o, "</u>") : '', "</b>") }; }));
            var o = '', a = '', p = '';
            if (f === 'rol') {
                bas('Karanlık Köy', 'Telefonuna bak, kim olduğunu öğren');
                a = "".concat(S.hz.length, " / ").concat(S.sagN, " ki\u015Fi haz\u0131r");
                kam('genel', function () { return SH.bak(null); });
            }
            else if (f === 'gece') {
                bas("".concat(S.tur, ". gece"), S.tur % 2 ? S.tur === 1 ? 'İlk gece kimse ölmez' : 'Herkes evinde, kapılar kilitli' : 'Dolunay var');
                a = "".concat(S.hz, " / ").concat(S.sagN, " ki\u015Fi karar\u0131n\u0131 verdi");
                kam('genel', function () { return SH.bak(null); });
            }
            else if (f === 'sabah') {
                if (an.i < 0) {
                    bas('Sabah oldu', S.ol.length ? S.ol.length > 1 ? "".concat(S.ol.length, " evin oca\u011F\u0131 t\u00FCtm\u00FCyor") : 'Bir evin ocağı tütmüyor' : 'Bu gece kimse ölmedi');
                    kam('genel', function () { return SH.bak(null); });
                }
                else {
                    bas('');
                    o = olum(yeni, an.a);
                    kam('ol' + yeni, function () { SH.bak(yeni, 2.3, .62); cal('kotu'); setTimeout(function () { return acik && cal('karga'); }, 1200); });
                }
            }
            else if (f === 'konus') {
                bas('Meydan', "".concat(S.tur, ". g\u00FCn, k\u00F6y \u00E7\u0131nar\u0131n alt\u0131nda"));
                a = S.hz.length ? "".concat(S.hz.length, " ki\u015Fi oylama istiyor, ").concat(S.ist, " ki\u015Fi olunca ba\u015Flar") : 'Konuşun, suçlayın, sorun';
                kam('genel', function () { return SH.bak(null); });
            }
            else if (f === 'oyla') {
                bas('Oylama', 'Köyden kim gidecek?');
                a = "San\u0131k olmak i\u00E7in ".concat(S.gr, " oy gerekir");
                kam('genel', function () { return SH.bak(null); });
                var H_1 = {};
                for (var n in S.oy)
                    (H_1[S.oy[n]] = H_1[S.oy[n]] || []).push(+n);
                var L = Object.keys(H_1).map(Number).sort(function (x, y) { return oyu(y) - oyu(x); });
                p = L.length ? "<ul>".concat(L.slice(0, 6).map(function (h) { return "<li><strong>".concat(oyu(h), "</strong><span><b>").concat(h < 0 ? 'Kimse sürülmesin' : ad(h), "</b><em>").concat(H_1[h].map(ad).join(', '), "</em></span></li>"); }).join(''), "</ul>") : '';
            }
            else if (f === 'savun') {
                bas('');
                o = "<div class=\"ktol\"><h1>".concat(ad(S.san), "</h1><p>").concat(S.dil ? 'Ağzını açıyor ama sesi çıkmıyor. Dili bağlanmış.' : 'Köy seni suçluyor. Kendini savun.', "</p></div>");
                kam('san' + S.san, function () { return SH.bak(S.san, 2, .62); });
            }
            else if (f === 'karar') {
                bas('');
                o = "<div class=\"ktol\"><h1>".concat(ad(S.san), " su\u00E7lu mu?</h1><p>Herkes telefonundan gizlice karar veriyor</p><div class=\"ktkv\">").concat(Array(S.sagN - 1).fill(0).map(function (x, i) { return "<i class=\"".concat(i < S.kv.length ? 'v' : '', "\"></i>"); }).join(''), "</div></div>");
                kam('san' + S.san, function () { return SH.bak(S.san, 2, .62); });
            }
            else if (f === 'sonuc') {
                var q_1 = S.sn, ac_1 = simdi() - S.bas > 4600 * S.hk, N = function (L) { return L.length ? L.map(ad).join(', ') : 'Kimse'; };
                bas('');
                o = !ac_1 || !q_1.sur ? "<div class=\"ktol\"><h1>".concat(ad(q_1.n), "</h1><p>").concat(q_1.sur ? 'Köy kararını verdi, ormana sürülüyor.' : 'Köyde kalıyor. Şimdilik.', "</p><div class=\"ktoy\"><section><b>Su\u00E7lu</b><strong>").concat(q_1.a, "</strong><p>").concat(N(q_1.su), "</p></section><section class=\"z\"><b>Su\u00E7suz</b><strong>").concat(q_1.b, "</strong><p>").concat(N(q_1.sz), "</p></section></div></div>") : olum(q_1.n, 1) + (q_1.deli ? '<p class="ktdl">İstediği buydu. Köyün Delisi kazandı!</p>' : '');
                kam('hk' + (q_1.sur ? 1 : 0) + ac_1, function () { return q_1.sur ? SH.bak(ac_1 ? [300, 130] : q_1.n, ac_1 ? 1.7 : 2, ac_1 ? .5 : .62) : SH.bak(null); });
            }
            yaz('#ktO', o);
            yaz('#ktA', a ? "<div>".concat(a, "</div>") : '');
            yaz('#ktP', p);
            saat(1);
        }
        function saat(z) { var S = D && D.S; if (!S || D.durum !== 'oyun')
            return; var t = S.biter && ['sabah', 'sonuc'].indexOf(S.faz) < 0 ? Math.max(0, Math.ceil((S.biter - simdi()) / 1000)) : -1; if (t === sonSn && !z)
            return; if (t > 0 && t <= 10 && t !== sonSn)
            cal('tik'); sonSn = t; yaz('#ktZ', t < 0 ? '' : "<b class=\"".concat(t <= 10 ? 'az' : '', "\">").concat(t > 59 ? Math.floor(t / 60) + '.' + ('0' + t % 60).slice(-2) : t, "</b>")); }
        dv = setInterval(function () { if (!acik || !D)
            return; saat(); var S = D.S, q = S && D.durum === 'oyun' ? S.faz === 'sabah' ? JSON.stringify(sabahAn()) : S.faz === 'sonuc' ? 's' + (simdi() - S.bas > 4600 * S.hk) : '' : ''; if (q !== an_) {
            an_ = q;
            koy();
        } if (++ortam > 70 && Math.random() < .03) {
            ortam = 0;
            var gc = D.durum === 'lobi' || S && S.faz === 'gece', L = gc ? ['baykus', 'kurt', 'kopek', 'ruzgar', 'ruzgar'] : ['karga', 'kopek', 'koyun', 'ruzgar'];
            if (!S || ['gece', 'konus'].indexOf(S.faz) >= 0)
                cal(L[Math.floor(Math.random() * L.length)]);
        } }, 250);
        function kapat() { acik = false; clearTimeout(tikT); clearTimeout(mesT); clearTimeout(popT); clearInterval(dv); sesL.forEach(clearTimeout); g.removeEventListener('resize', boy); SH.kapat(); kok.innerHTML = ''; }
        T.pano('');
        document.body.className = 'e-koy';
        return { al: al, yerlestir: yerlestir, kapat: kapat, sohbet: function () { }, sonV: function () { return D.v; }, yer: function () { return ({ v: yer, a: 99, b: 0 }); }, nabiz: function (y) { D.kisi.forEach(function (k, i) { k.yok = y.indexOf(i) >= 0 ? 1 : 0; }); }, bilgi: function () { return "koy v".concat(D && D.v); }, _: { D: function () { return D; }, mesgul: function () { return false; }, yer: function () { return yer; }, SH: SH } };
    }
    g.TV_OYUN = Object.assign(g.TV_OYUN || {}, { koy: kur });
})(typeof globalThis !== 'undefined' ? globalThis : window);
